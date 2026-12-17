/* Kundli calculation engine: approximate (Schlyter/Meeus-style) positions, Lahiri ayanamsa, whole-sign houses */
(function (root) {
  const RAD = Math.PI / 180, DEG = 180 / Math.PI;
  const n360 = x => ((x % 360) + 360) % 360;
  const sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD);

  const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  const SIGN_HI = ['Mesha','Vrishabha','Mithuna','Karka','Simha','Kanya','Tula','Vrishchika','Dhanu','Makara','Kumbha','Meena'];
  const SIGN_LORD = ['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
  const NAK = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
  const DASHA_ORDER = ['Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury'];
  const DASHA_YEARS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
  const ABBR = { Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke', Lagna: 'Asc' };

  function julianDay(y, m, d, hourUT) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5 + hourUT / 24;
  }
  function jdToDate(jd) { return new Date(Math.round((jd - 2440587.5) * 86400000)); }

  // Lahiri (Chitrapaksha) mean ayanamsa, anchored to the Swiss Ephemeris epoch value (1956-09-22)
  function lahiriAyanamsa(jd) {
    const years = (jd - 2435553.5) / 365.25;
    return 23.245524743 + years * 50.2765 / 3600;
  }

  function kepler(M, e) {
    let E = M + e * DEG * sin(M) * (1 + e * cos(M));
    for (let i = 0; i < 20; i++) {
      const dE = (E - e * DEG * sin(E) - M) / (1 - e * cos(E));
      E -= dE; if (Math.abs(dE) < 1e-9) break;
    }
    return E;
  }
  function elements(name, d) {
    switch (name) {
      case 'Sun': return { N: 0, i: 0, w: 282.9404 + 4.70935e-5 * d, a: 1, e: 0.016709 - 1.151e-9 * d, M: 356.0470 + 0.9856002585 * d };
      case 'Moon': return { N: 125.1228 - 0.0529538083 * d, i: 5.1454, w: 318.0634 + 0.1643573223 * d, a: 60.2666, e: 0.0549, M: 115.3654 + 13.0649929509 * d };
      case 'Mercury': return { N: 48.3313 + 3.24587e-5 * d, i: 7.0047 + 5e-8 * d, w: 29.1241 + 1.01444e-5 * d, a: 0.387098, e: 0.205635 + 5.59e-10 * d, M: 168.6562 + 4.0923344368 * d };
      case 'Venus': return { N: 76.6799 + 2.4659e-5 * d, i: 3.3946 + 2.75e-8 * d, w: 54.891 + 1.38374e-5 * d, a: 0.72333, e: 0.006773 - 1.302e-9 * d, M: 48.0052 + 1.6021302244 * d };
      case 'Mars': return { N: 49.5574 + 2.11081e-5 * d, i: 1.8497 - 1.78e-8 * d, w: 286.5016 + 2.92961e-5 * d, a: 1.523688, e: 0.093405 + 2.516e-9 * d, M: 18.6021 + 0.5240207766 * d };
      case 'Jupiter': return { N: 100.4542 + 2.76854e-5 * d, i: 1.303 - 1.557e-7 * d, w: 273.8777 + 1.64505e-5 * d, a: 5.20256, e: 0.048498 + 4.469e-9 * d, M: 19.895 + 0.0830853001 * d };
      case 'Saturn': return { N: 113.6634 + 2.3898e-5 * d, i: 2.4886 - 1.081e-7 * d, w: 339.3939 + 2.97661e-5 * d, a: 9.55475, e: 0.055546 - 9.499e-9 * d, M: 316.967 + 0.0334442282 * d };
    }
  }
  function helio(name, d) {
    const el = elements(name, d), M = n360(el.M), E = kepler(M, el.e);
    const xv = el.a * (cos(E) - el.e), yv = el.a * Math.sqrt(1 - el.e * el.e) * sin(E);
    const v = Math.atan2(yv, xv) * DEG, r = Math.sqrt(xv * xv + yv * yv), vw = v + el.w;
    return {
      x: r * (cos(el.N) * cos(vw) - sin(el.N) * sin(vw) * cos(el.i)),
      y: r * (sin(el.N) * cos(vw) + cos(el.N) * sin(vw) * cos(el.i)),
      z: r * sin(vw) * sin(el.i), r, M, el
    };
  }
  // tropical geocentric ecliptic longitude of date
  function tropicalLongitude(name, jd) {
    const d = jd - 2451543.5;
    const sunE = elements('Sun', d), Ms = n360(sunE.M);
    const sh = helio('Sun', d);
    const sunLon = n360(Math.atan2(sh.y, sh.x) * DEG);
    if (name === 'Sun') return sunLon;
    if (name === 'Moon') {
      const m = helio('Moon', d), el = m.el;
      let lon = Math.atan2(m.y, m.x) * DEG;
      const Mm = n360(el.M), Lm = el.N + el.w + el.M, Ls = sunE.w + sunE.M, D = Lm - Ls, F = Lm - el.N;
      lon += -1.274 * sin(Mm - 2 * D) + 0.658 * sin(2 * D) - 0.186 * sin(Ms) - 0.059 * sin(2 * Mm - 2 * D)
        - 0.057 * sin(Mm - 2 * D + Ms) + 0.053 * sin(Mm + 2 * D) + 0.046 * sin(2 * D - Ms) + 0.041 * sin(Mm - Ms)
        - 0.035 * sin(D) - 0.031 * sin(Mm + Ms) - 0.015 * sin(2 * F - 2 * D) + 0.011 * sin(Mm - 4 * D);
      return n360(lon);
    }
    const p = helio(name, d);
    const xs = sh.r * cos(sunLon), ys = sh.r * sin(sunLon);
    let lon = Math.atan2(p.y + ys, p.x + xs) * DEG;
    const Mj = n360(elements('Jupiter', d).M), Msa = n360(elements('Saturn', d).M);
    if (name === 'Jupiter') {
      lon += -0.332 * sin(2 * Mj - 5 * Msa - 67.6) - 0.056 * sin(2 * Mj - 2 * Msa + 21) + 0.042 * sin(3 * Mj - 5 * Msa + 21)
        - 0.036 * sin(Mj - 2 * Msa) + 0.022 * cos(Mj - Msa) + 0.023 * sin(2 * Mj - 3 * Msa + 52) - 0.016 * sin(Mj - 5 * Msa - 69);
    } else if (name === 'Saturn') {
      lon += 0.812 * sin(2 * Mj - 5 * Msa - 67.6) - 0.229 * cos(2 * Mj - 4 * Msa - 2) + 0.119 * sin(Mj - 2 * Msa - 3)
        + 0.046 * sin(2 * Mj - 6 * Msa - 69) + 0.014 * sin(Mj - 3 * Msa + 32);
    }
    return n360(lon);
  }
  function meanNode(jd) { return n360(125.1228 - 0.0529538083 * (jd - 2451543.5)); }

  function ascendant(jd, lat, lonEast) {
    const T = (jd - 2451545) / 36525;
    const gmst = n360(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T);
    const ramc = n360(gmst + lonEast);
    const eps = 23.4392911 - 0.0130042 * T;
    const asc = Math.atan2(cos(ramc), -(sin(ramc) * cos(eps) + Math.tan(lat * RAD) * sin(eps))) * DEG;
    return n360(asc);
  }

  const signOf = lon => Math.floor(n360(lon) / 30);
  const nakOf = lon => {
    const u = 360 / 27, i = Math.floor(n360(lon) / u);
    return { index: i, name: NAK[i], pada: Math.floor((n360(lon) % u) / (u / 4)) + 1, frac: (n360(lon) % u) / u, lord: DASHA_ORDER[i % 9] };
  };
  const navamsaSign = lon => Math.floor(n360(lon) / (30 / 9)) % 12;
  const fmtDeg = lon => {
    const x = n360(lon) % 30, dd = Math.floor(x), mm = Math.floor((x - dd) * 60), ss = Math.floor(((x - dd) * 60 - mm) * 60);
    return dd + '° ' + String(mm).padStart(2, '0') + "' " + String(ss).padStart(2, '0') + '"';
  };

  const COMBUST = { Moon: 12, Mars: 17, Mercury: 14, Jupiter: 11, Venus: 10, Saturn: 15 };
  const diff = (a, b) => { const x = Math.abs(n360(a) - n360(b)) % 360; return x > 180 ? 360 - x : x; };

  function vimshottari(moonLon, birthJD) {
    const nk = nakOf(moonLon), YR = 365.25;
    let idx = DASHA_ORDER.indexOf(nk.lord);
    const out = []; let start = birthJD;
    let balance = (1 - nk.frac) * DASHA_YEARS[nk.lord];
    for (let k = 0; k < 10; k++) {
      const lord = DASHA_ORDER[(idx + k) % 9];
      const years = k === 0 ? balance : DASHA_YEARS[lord];
      const full = DASHA_YEARS[lord];
      // antardashas: for the first dasha, only the part after birth
      const fullStart = k === 0 ? start - (full - balance) * YR : start;
      const sub = []; let s = fullStart;
      for (let j = 0; j < 9; j++) {
        const sl = DASHA_ORDER[(DASHA_ORDER.indexOf(lord) + j) % 9];
        const len = full * DASHA_YEARS[sl] / 120;
        const e = s + len * YR;
        if (e > birthJD) sub.push({ lord: sl, start: Math.max(s, birthJD), end: e });
        s = e;
      }
      out.push({ lord, start, end: start + years * YR, years, sub });
      start += years * YR;
    }
    return out;
  }

  // input: {year,month,day,hour,minute (local clock, 24h), tz (hours east of UTC), lat, lon (east +)}
  function compute(inp) {
    const hourLocal = inp.hour + inp.minute / 60;
    const jd = julianDay(inp.year, inp.month, inp.day, hourLocal - inp.tz);
    const ay = lahiriAyanamsa(jd);
    const sid = l => n360(l - ay);
    const names = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'];
    const lagnaLon = sid(ascendant(jd, inp.lat, inp.lon));
    const lagnaSign = signOf(lagnaLon);
    const sunSid = sid(tropicalLongitude('Sun', jd));
    const planets = names.map(n => {
      const lon = sid(tropicalLongitude(n, jd));
      let retro = false;
      if (n !== 'Sun' && n !== 'Moon') {
        const a = tropicalLongitude(n, jd - 0.5), b = tropicalLongitude(n, jd + 0.5);
        retro = ((b - a + 540) % 360) - 180 < 0;
      }
      const combust = COMBUST[n] ? diff(lon, sunSid) < (retro && (n === 'Mercury' || n === 'Venus') ? COMBUST[n] - 2 : COMBUST[n]) : false;
      return { name: n, lon, retro, combust };
    });
    const rahu = sid(meanNode(jd));
    planets.push({ name: 'Rahu', lon: rahu, retro: true, combust: false });
    planets.push({ name: 'Ketu', lon: n360(rahu + 180), retro: true, combust: false });
    planets.forEach(p => {
      p.sign = signOf(p.lon); p.house = ((p.sign - lagnaSign + 12) % 12) + 1;
      p.nak = nakOf(p.lon); p.navamsa = navamsaSign(p.lon); p.abbr = ABBR[p.name];
    });
    const moon = planets.find(p => p.name === 'Moon');
    return {
      jd, ayanamsa: ay, utc: jdToDate(jd),
      lagna: { lon: lagnaLon, sign: lagnaSign, nak: nakOf(lagnaLon), navamsa: navamsaSign(lagnaLon) },
      planets, dasha: vimshottari(moon.lon, jd)
    };
  }

  const api = { compute, julianDay, lahiriAyanamsa, tropicalLongitude, ascendant, fmtDeg, jdToDate, SIGNS, SIGN_HI, SIGN_LORD, NAK, ABBR, signOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Kundli = api;
})(typeof window !== 'undefined' ? window : this);
