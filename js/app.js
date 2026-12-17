(function () {
  const K = window.Kundli, CITIES = window.CITIES, $ = id => document.getElementById(id);
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const MON = MONTHS.map(m => m.slice(0, 3));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fd = jd => { const d = K.jdToDate(jd); return String(d.getUTCDate()).padStart(2, '0') + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
  const pad = n => String(n).padStart(2, '0');
  const sgn = n => (n >= 0 ? '+' : '') + n;

  /* ---------- form setup ---------- */
  const opts = (first, arr) => '<option value="">' + first + '</option>' + arr.map(x => '<option value="' + x[0] + '">' + x[1] + '</option>').join('');
  $('day').innerHTML = opts('Day', Array.from({ length: 31 }, (_, i) => [i + 1, i + 1]));
  $('month').innerHTML = opts('Month', MONTHS.map((m, i) => [i + 1, m]));
  $('hour').innerHTML = opts('Hour', Array.from({ length: 12 }, (_, i) => [i + 1, i + 1]));
  $('min').innerHTML = opts('Min', Array.from({ length: 60 }, (_, i) => [i, pad(i)]));

  /* ---------- place search (custom dropdown) ---------- */
  const pIn = $('place'), box = $('suggest');
  let shown = [], sel = -1, filled = null; // filled = label of the city whose coordinates are in the fields

  function search(q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    const a = [], b = [];
    for (const c of CITIES) {
      if (c.name.toLowerCase().startsWith(q)) a.push(c);
      else if (c.label.toLowerCase().includes(q)) b.push(c);
    }
    return a.concat(b).slice(0, 8);
  }
  function hide() { box.hidden = true; pIn.setAttribute('aria-expanded', 'false'); sel = -1; }
  function show() {
    const q = pIn.value;
    shown = search(q);
    if (!q.trim()) { hide(); return; }
    if (shown.length) {
      box.innerHTML = shown.map((c, i) => '<li role="option" data-i="' + i + '">' + esc(c.name) + ' <small>' + esc(c.label.slice(c.name.length + 2)) + '</small></li>').join('');
    } else {
      box.innerHTML = '<li class="none">No match. Type latitude, longitude and UTC offset under “Coordinates and time zone”.</li>';
    }
    sel = -1; box.hidden = false; pIn.setAttribute('aria-expanded', 'true');
  }
  function mark() {
    [...box.querySelectorAll('li[role=option]')].forEach((li, i) => li.setAttribute('aria-selected', i === sel));
  }
  function choose(c) {
    pIn.value = c.label; filled = c.label;
    $('lat').value = c.lat; $('lon').value = c.lon; $('tz').value = c.tz;
    $('placeNote').textContent = 'Using ' + c.lat.toFixed(2) + '°, ' + c.lon.toFixed(2) + '°, UTC' + sgn(c.tz) + '. Change the offset under “Coordinates and time zone” if daylight saving applied.';
    hide();
  }
  pIn.addEventListener('input', () => {
    if (filled && pIn.value !== filled) { filled = null; $('lat').value = ''; $('lon').value = ''; $('tz').value = ''; $('placeNote').textContent = 'Choose a city from the list. Not listed? Open “Coordinates and time zone” below and type them in.'; }
    show();
  });
  pIn.addEventListener('focus', () => { if (pIn.value && !filled) show(); });
  pIn.addEventListener('keydown', e => {
    if (box.hidden) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); }
    else if (e.key === 'Enter' && shown.length) { e.preventDefault(); choose(shown[sel >= 0 ? sel : 0]); }
    else if (e.key === 'Escape') hide();
  });
  box.addEventListener('mousedown', e => { // mousedown so it fires before the input loses focus
    const li = e.target.closest('li[data-i]'); if (li) { e.preventDefault(); choose(shown[+li.dataset.i]); }
  });
  pIn.addEventListener('blur', () => setTimeout(hide, 120));

  /* ---------- chart drawing ---------- */
  function chartData(r, kind) {
    const signs = Array.from({ length: 12 }, () => []);
    const ls = kind === 'D1' ? r.lagna.sign : r.lagna.navamsa;
    signs[ls].push({ asc: 1 });
    r.planets.forEach(p => signs[kind === 'D1' ? p.sign : p.navamsa].push({ t: p.abbr + (p.retro && p.name !== 'Rahu' && p.name !== 'Ketu' ? '*' : '') }));
    return { ls, signs };
  }
  function textBlock(items, cx, cy, per) {
    const rows = []; for (let i = 0; i < items.length; i += per) rows.push(items.slice(i, i + per));
    const lh = 17, y0 = cy - (rows.length - 1) * lh / 2 + 5, small = items.length > 4 ? ' style="font-size:13px"' : '';
    return rows.map((row, i) => '<text x="' + cx + '" y="' + (y0 + i * lh) + '" class="pl"' + small + '>' +
      row.map(it => it.asc ? '<tspan class="asc">Asc</tspan>' : esc(it.t)).join(' ') + '</text>').join('');
  }
  // [polygon, text centre, sign-number position, planets per line]
  const NH = [
    ['200,0 300,100 200,200 100,100', [200, 92], [200, 178], 3],
    ['0,0 200,0 100,100', [100, 38], [100, 86], 2],
    ['0,0 100,100 0,200', [40, 100], [84, 100], 2],
    ['0,200 100,100 200,200 100,300', [100, 200], [160, 200], 2],
    ['0,200 100,300 0,400', [40, 300], [84, 300], 2],
    ['0,400 100,300 200,400', [100, 362], [100, 316], 2],
    ['200,400 100,300 200,200 300,300', [200, 308], [200, 222], 3],
    ['200,400 300,300 400,400', [300, 362], [300, 316], 2],
    ['400,400 300,300 400,200', [360, 300], [316, 300], 2],
    ['400,200 300,300 200,200 300,100', [300, 200], [240, 200], 2],
    ['400,200 300,100 400,0', [360, 100], [316, 100], 2],
    ['400,0 300,100 200,0', [300, 38], [300, 86], 2]
  ];
  function northSVG(d, title) {
    let s = '<svg class="chart" viewBox="-4 -4 408 408" role="img" aria-label="' + esc(title) + ', North Indian style">';
    s += '<polygon class="hl" points="' + NH[0][0] + '"/><rect class="ln" x="0" y="0" width="400" height="400"/><path class="ln" d="M0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z"/>';
    NH.forEach((h, i) => {
      const sign = (d.ls + i) % 12;
      s += '<text class="sn" x="' + h[2][0] + '" y="' + (h[2][1] + 4) + '">' + (sign + 1) + '</text>' + textBlock(d.signs[sign], h[1][0], h[1][1], h[3]);
    });
    return s + '</svg>';
  }
  const SPOS = { 11: [0, 0], 0: [1, 0], 1: [2, 0], 2: [3, 0], 3: [3, 1], 4: [3, 2], 5: [3, 3], 6: [2, 3], 7: [1, 3], 8: [0, 3], 9: [0, 2], 10: [0, 1] };
  const SAB = ['Ar', 'Ta', 'Ge', 'Cn', 'Le', 'Vi', 'Li', 'Sc', 'Sg', 'Cp', 'Aq', 'Pi'];
  function southSVG(d, title, center) {
    let s = '<svg class="chart" viewBox="-4 -4 408 408" role="img" aria-label="' + esc(title) + ', South Indian style">';
    for (let sg = 0; sg < 12; sg++) {
      const x = SPOS[sg][0] * 100, y = SPOS[sg][1] * 100;
      s += '<rect class="' + (sg === d.ls ? 'hl ' : '') + 'ln" x="' + x + '" y="' + y + '" width="100" height="100"/>' +
        '<text class="sn" x="' + (x + 22) + '" y="' + (y + 16) + '">' + SAB[sg] + ' ' + (sg + 1) + '</text>' + textBlock(d.signs[sg], x + 50, y + 56, 3);
    }
    return s + '<rect class="ln" x="100" y="100" width="200" height="200"/><text class="ti" x="200" y="205">' + esc(center) + '</text></svg>';
  }
  let style = 'N', last = null;
  function drawCharts() {
    if (!last) return;
    const mk = (k, t, c) => '<figure><figcaption>' + t + '</figcaption>' + (style === 'N' ? northSVG(chartData(last, k), t) : southSVG(chartData(last, k), t, c)) + '</figure>';
    $('charts').innerHTML = mk('D1', 'Lagna Kundli (D1)', 'Lagna') + mk('D9', 'Navamsa (D9)', 'Navamsa');
  }
  function setStyle(s) { style = s; $('bN').setAttribute('aria-selected', s === 'N'); $('bS').setAttribute('aria-selected', s === 'S'); drawCharts(); }
  $('bN').onclick = () => setStyle('N'); $('bS').onclick = () => setStyle('S');

  /* ---------- text content ---------- */
  const TRAIT = ['bold, energetic and direct, quick to take the initiative', 'steady, patient and comfort-loving, valuing stability and loyalty', 'curious, quick-witted and communicative, adaptable and fond of variety', 'nurturing, emotional and protective, closely tied to home and family', 'confident, warm-hearted and generous, drawn to leadership', 'analytical, practical and detail-minded, with a service-oriented streak', 'balanced, diplomatic and relationship-focused, with an eye for harmony', 'intense, determined and private, with strong emotional depth', 'optimistic, freedom-loving and philosophical, always looking for meaning', 'disciplined, ambitious and responsible, building slowly toward goals', 'independent, inventive and humanitarian, a thinker of the unconventional', 'compassionate, intuitive and imaginative, sensitive to the unseen'];
  const HOUSE = ['the self, body and personality', 'wealth, speech and family', 'effort, courage and siblings', 'home, mother and inner peace', 'creativity, learning and children', 'service, health routines and obstacles to overcome', 'partnerships and marriage', 'change, research and the unseen', 'fortune, higher learning and dharma', 'career and public standing', 'gains, friends and networks', 'retreat, foreign lands and expenses'];
  const ord = n => n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)]);

  function render(inp, r) {
    last = r;
    const P = n => r.planets.find(p => p.name === n), moon = P('Moon'), sun = P('Sun'), lg = r.lagna;
    $('who').textContent = inp.name ? 'Basic details of ' + inp.name : 'Basic details';
    const h12 = inp.hour % 12 || 12, ap = inp.hour >= 12 ? 'PM' : 'AM';
    const kv = rows => rows.map(x => '<tr><th>' + x[0] + '</th><td>' + x[1] + '</td></tr>').join('');
    $('kv1').innerHTML = kv([
      ['Date of birth', inp.day + ' ' + MONTHS[inp.month - 1] + ' ' + inp.year],
      ['Time of birth', h12 + ':' + pad(inp.minute) + ' ' + ap],
      ['Place', esc(inp.place)],
      ['Latitude / Longitude', inp.lat.toFixed(4) + '° / ' + inp.lon.toFixed(4) + '°'],
      ['Time zone', 'UTC' + sgn(inp.tz)]
    ]);
    $('kv2').innerHTML = kv([
      ['Lagna (Ascendant)', K.SIGNS[lg.sign] + ' (' + K.SIGN_HI[lg.sign] + ') ' + K.fmtDeg(lg.lon)],
      ['Rashi (Moon sign)', K.SIGNS[moon.sign] + ' (' + K.SIGN_HI[moon.sign] + ')'],
      ['Nakshatra', moon.nak.name + ', pada ' + moon.nak.pada + ' (lord ' + moon.nak.lord + ')'],
      ['Sun sign', K.SIGNS[sun.sign] + ' (' + K.SIGN_HI[sun.sign] + ')'],
      ['Ayanamsa', 'Lahiri, ' + r.ayanamsa.toFixed(4) + '°']
    ]);

    const ll = K.SIGN_LORD[lg.sign], llp = P(ll);
    const now = Date.now() / 86400000 + 2440587.5, cur = r.dasha.find(d => d.start <= now && now < d.end);
    const items = [
      'Your Lagna is <b>' + K.SIGNS[lg.sign] + '</b>, which tends to give a personality that is ' + TRAIT[lg.sign] + '.',
      'Your Moon is in <b>' + K.SIGNS[moon.sign] + '</b> in the nakshatra <b>' + moon.nak.name + '</b>, shaping your emotional nature: ' + TRAIT[moon.sign] + '.',
      'The lord of your Lagna, <b>' + ll + '</b>, is in <b>' + K.SIGNS[llp.sign] + '</b> in the <b>' + ord(llp.house) + ' house</b>, so much of your life energy goes toward ' + HOUSE[llp.house - 1] + '.',
      'Your Sun is in <b>' + K.SIGNS[sun.sign] + '</b> in the ' + ord(sun.house) + ' house (identity and drive: ' + HOUSE[sun.house - 1] + ').'
    ];
    if (cur) { const a = cur.sub.find(s => s.start <= now && now < s.end); items.push('You are in the <b>' + cur.lord + ' Mahadasha</b>' + (a ? ', <b>' + a.lord + '</b> sub-period' : '') + ', running until ' + fd(cur.end) + '.'); }
    const retro = r.planets.filter(p => p.retro && p.name !== 'Rahu' && p.name !== 'Ketu').map(p => p.name);
    if (retro.length) items.push('Retrograde at birth: ' + retro.join(', ') + '.');
    const comb = r.planets.filter(p => p.combust).map(p => p.name);
    if (comb.length) items.push('Combust (very close to the Sun): ' + comb.join(', ') + '.');
    $('plain').innerHTML = items.map(t => '<li>' + t + '</li>').join('');

    $('tbl').tBodies[0].innerHTML = [{ name: 'Lagna', lon: lg.lon, sign: lg.sign, house: 1, nak: lg.nak, navamsa: lg.navamsa }].concat(r.planets).map(p => {
      const st = [p.retro ? 'Retrograde' : '', p.combust ? 'Combust' : ''].filter(Boolean).join(', ') || '–';
      return '<tr><td><b>' + p.name + '</b></td><td>' + K.SIGNS[p.sign] + '</td><td>' + K.fmtDeg(p.lon) + '</td><td>' + p.nak.name + ' (' + p.nak.pada + ')</td><td>' + p.house + '</td><td>' + K.SIGNS[p.navamsa] + '</td><td>' + st + '</td></tr>';
    }).join('');

    $('dnote').textContent = 'Born in ' + r.dasha[0].lord + ' Mahadasha, with ' + r.dasha[0].years.toFixed(2) + ' years balance at birth (Moon in ' + moon.nak.name + '). The current period is highlighted.';
    $('maha').innerHTML = r.dasha.map(d => '<tr' + (d === cur ? ' class="now"' : '') + '><td>' + d.lord + '</td><td>' + fd(d.start) + '</td><td>' + fd(d.end) + '</td></tr>').join('');
    const sd = cur || r.dasha[0];
    $('antH').textContent = 'Antardasha in ' + sd.lord + ' Mahadasha';
    $('antar').innerHTML = sd.sub.map(s => '<tr' + (s.start <= now && now < s.end ? ' class="now"' : '') + '><td>' + s.lord + '</td><td>' + fd(s.start) + '</td><td>' + fd(s.end) + '</td></tr>').join('');
    const u = r.utc;
    $('calcNote').textContent = 'Birth time in UTC: ' + u.getUTCFullYear() + '-' + pad(u.getUTCMonth() + 1) + '-' + pad(u.getUTCDate()) + ' ' + pad(u.getUTCHours()) + ':' + pad(u.getUTCMinutes()) + ' · Julian Day ' + r.jd.toFixed(4);
    drawCharts();
    $('out').hidden = false;
    $('out').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- submit ---------- */
  $('f').addEventListener('submit', e => {
    e.preventDefault(); $('err').textContent = '';
    const fail = (msg, adv) => { if (adv) $('advd').open = true; $('err').textContent = msg; };
    const day = +$('day').value, month = +$('month').value, year = +$('year').value;
    if (!day || !month || !year) return fail('Please select the day and month and type the year of birth.');
    const chk = new Date(Date.UTC(year, month - 1, day));
    if (year < 1800 || year > 2100 || chk.getUTCDate() !== day) return fail('That date does not exist. Please check the day, month and year.');
    if ($('hour').value === '' || $('min').value === '') return fail('Please select the hour and minute of birth.');
    const hour = (+$('hour').value % 12) + ($('ampm').value === 'PM' ? 12 : 0), minute = +$('min').value;
    const lat = parseFloat($('lat').value), lon = parseFloat($('lon').value), tz = parseFloat($('tz').value);
    if (isNaN(lat) || isNaN(lon) || isNaN(tz)) return fail('Please choose your birth place from the list, or enter latitude, longitude and UTC offset.', true);
    if (Math.abs(lat) > 66 || Math.abs(lon) > 180 || tz < -12 || tz > 14) return fail('Check the coordinates: latitude must be within ±66° and the UTC offset between −12 and +14.', true);
    const inp = { name: $('name').value.trim(), place: pIn.value.trim() || 'Custom location', year, month, day, hour, minute, tz, lat, lon };
    try { render(inp, K.compute(inp)); } catch (x) { fail('Could not calculate this chart: ' + x.message); }
  });
  $('sample').onclick = () => {
    $('name').value = 'Sample'; $('day').value = 15; $('month').value = 8; $('year').value = 1947;
    $('hour').value = 12; $('min').value = 0; $('ampm').value = 'AM';
    choose(CITIES.find(c => c.name === 'New Delhi'));
  };
})();
