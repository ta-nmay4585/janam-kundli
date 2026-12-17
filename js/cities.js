/* Built-in place list: name | state/country | latitude | longitude | UTC offset (standard time).
   Indian entries use +5.5. For daylight saving or places not listed, enter coordinates manually. */
window.CITIES = (function () {
  const IN = `New Delhi|Delhi|28.61|77.21
Mumbai|Maharashtra|19.08|72.88
Pune|Maharashtra|18.52|73.86
Nagpur|Maharashtra|21.15|79.09
Nashik|Maharashtra|20.00|73.79
Aurangabad|Maharashtra|19.88|75.34
Solapur|Maharashtra|17.66|75.91
Kolhapur|Maharashtra|16.70|74.24
Thane|Maharashtra|19.22|72.98
Navi Mumbai|Maharashtra|19.03|73.03
Amravati|Maharashtra|20.93|77.75
Kolkata|West Bengal|22.57|88.36
Howrah|West Bengal|22.59|88.26
Durgapur|West Bengal|23.55|87.32
Asansol|West Bengal|23.68|86.98
Siliguri|West Bengal|26.73|88.40
Chennai|Tamil Nadu|13.08|80.27
Coimbatore|Tamil Nadu|11.02|76.96
Madurai|Tamil Nadu|9.93|78.12
Tiruchirappalli|Tamil Nadu|10.79|78.70
Salem|Tamil Nadu|11.66|78.15
Tirunelveli|Tamil Nadu|8.73|77.70
Erode|Tamil Nadu|11.34|77.72
Vellore|Tamil Nadu|12.92|79.13
Thanjavur|Tamil Nadu|10.79|79.14
Bengaluru|Karnataka|12.97|77.59
Mysuru|Karnataka|12.30|76.64
Hubballi|Karnataka|15.36|75.12
Mangaluru|Karnataka|12.91|74.86
Belagavi|Karnataka|15.85|74.50
Kalaburagi|Karnataka|17.33|76.83
Ballari|Karnataka|15.14|76.92
Hyderabad|Telangana|17.39|78.49
Warangal|Telangana|17.97|79.59
Nizamabad|Telangana|18.67|78.09
Karimnagar|Telangana|18.44|79.13
Khammam|Telangana|17.25|80.15
Visakhapatnam|Andhra Pradesh|17.69|83.22
Vijayawada|Andhra Pradesh|16.51|80.65
Guntur|Andhra Pradesh|16.31|80.44
Tirupati|Andhra Pradesh|13.63|79.42
Nellore|Andhra Pradesh|14.44|79.99
Kurnool|Andhra Pradesh|15.83|78.04
Rajahmundry|Andhra Pradesh|17.00|81.80
Kakinada|Andhra Pradesh|16.99|82.25
Thiruvananthapuram|Kerala|8.52|76.94
Kochi|Kerala|9.93|76.27
Kozhikode|Kerala|11.26|75.78
Thrissur|Kerala|10.53|76.21
Kollam|Kerala|8.89|76.61
Kannur|Kerala|11.87|75.37
Palakkad|Kerala|10.78|76.65
Ahmedabad|Gujarat|23.02|72.57
Surat|Gujarat|21.17|72.83
Vadodara|Gujarat|22.31|73.18
Rajkot|Gujarat|22.30|70.80
Bhavnagar|Gujarat|21.76|72.15
Jamnagar|Gujarat|22.47|70.07
Gandhinagar|Gujarat|23.22|72.65
Junagadh|Gujarat|21.52|70.46
Jaipur|Rajasthan|26.91|75.79
Jodhpur|Rajasthan|26.24|73.02
Udaipur|Rajasthan|24.59|73.71
Kota|Rajasthan|25.18|75.84
Bikaner|Rajasthan|28.02|73.31
Ajmer|Rajasthan|26.45|74.64
Alwar|Rajasthan|27.55|76.63
Bharatpur|Rajasthan|27.22|77.49
Lucknow|Uttar Pradesh|26.85|80.95
Kanpur|Uttar Pradesh|26.45|80.33
Varanasi|Uttar Pradesh|25.32|82.97
Agra|Uttar Pradesh|27.18|78.01
Prayagraj|Uttar Pradesh|25.44|81.85
Meerut|Uttar Pradesh|28.98|77.71
Ghaziabad|Uttar Pradesh|28.67|77.42
Noida|Uttar Pradesh|28.54|77.39
Gorakhpur|Uttar Pradesh|26.76|83.37
Bareilly|Uttar Pradesh|28.37|79.43
Aligarh|Uttar Pradesh|27.88|78.08
Moradabad|Uttar Pradesh|28.84|78.78
Mathura|Uttar Pradesh|27.49|77.67
Ayodhya|Uttar Pradesh|26.80|82.20
Jhansi|Uttar Pradesh|25.45|78.57
Saharanpur|Uttar Pradesh|29.97|77.55
Firozabad|Uttar Pradesh|27.15|78.40
Muzaffarnagar|Uttar Pradesh|29.47|77.70
Patna|Bihar|25.59|85.14
Gaya|Bihar|24.80|85.00
Bhagalpur|Bihar|25.24|86.97
Muzaffarpur|Bihar|26.12|85.39
Darbhanga|Bihar|26.15|85.90
Purnia|Bihar|25.78|87.47
Ranchi|Jharkhand|23.34|85.31
Jamshedpur|Jharkhand|22.80|86.20
Dhanbad|Jharkhand|23.80|86.43
Bokaro|Jharkhand|23.67|86.15
Bhubaneswar|Odisha|20.30|85.82
Cuttack|Odisha|20.46|85.88
Rourkela|Odisha|22.26|84.85
Puri|Odisha|19.81|85.83
Sambalpur|Odisha|21.47|83.97
Raipur|Chhattisgarh|21.25|81.63
Bhilai|Chhattisgarh|21.21|81.38
Bilaspur|Chhattisgarh|22.08|82.14
Bhopal|Madhya Pradesh|23.26|77.41
Indore|Madhya Pradesh|22.72|75.86
Gwalior|Madhya Pradesh|26.22|78.18
Jabalpur|Madhya Pradesh|23.18|79.99
Ujjain|Madhya Pradesh|23.18|75.79
Sagar|Madhya Pradesh|23.84|78.74
Rewa|Madhya Pradesh|24.53|81.30
Satna|Madhya Pradesh|24.60|80.83
Ratlam|Madhya Pradesh|23.33|75.04
Dehradun|Uttarakhand|30.32|78.03
Haridwar|Uttarakhand|29.95|78.16
Rishikesh|Uttarakhand|30.09|78.27
Haldwani|Uttarakhand|29.22|79.51
Nainital|Uttarakhand|29.38|79.46
Roorkee|Uttarakhand|29.85|77.89
Shimla|Himachal Pradesh|31.10|77.17
Manali|Himachal Pradesh|32.24|77.19
Dharamshala|Himachal Pradesh|32.22|76.32
Chandigarh|Chandigarh|30.73|76.78
Ludhiana|Punjab|30.90|75.86
Amritsar|Punjab|31.63|74.87
Jalandhar|Punjab|31.33|75.58
Patiala|Punjab|30.34|76.39
Bathinda|Punjab|30.21|74.95
Gurugram|Haryana|28.46|77.03
Faridabad|Haryana|28.41|77.31
Panipat|Haryana|29.39|76.97
Ambala|Haryana|30.38|76.78
Karnal|Haryana|29.69|76.99
Hisar|Haryana|29.15|75.72
Rohtak|Haryana|28.89|76.61
Kurukshetra|Haryana|29.97|76.88
Srinagar|Jammu and Kashmir|34.08|74.80
Jammu|Jammu and Kashmir|32.73|74.86
Leh|Ladakh|34.15|77.58
Guwahati|Assam|26.14|91.74
Dibrugarh|Assam|27.48|94.91
Silchar|Assam|24.83|92.78
Imphal|Manipur|24.82|93.94
Shillong|Meghalaya|25.58|91.89
Agartala|Tripura|23.83|91.28
Aizawl|Mizoram|23.73|92.72
Kohima|Nagaland|25.67|94.11
Gangtok|Sikkim|27.34|88.61
Itanagar|Arunachal Pradesh|27.08|93.61
Panaji|Goa|15.49|73.83
Margao|Goa|15.27|73.96
Puducherry|Puducherry|11.94|79.81
Port Blair|Andaman and Nicobar Islands|11.62|92.73`;
  const WORLD = `Kathmandu|Nepal|27.72|85.32|5.75
Pokhara|Nepal|28.21|83.99|5.75
Colombo|Sri Lanka|6.93|79.86|5.5
Dhaka|Bangladesh|23.81|90.41|6
Karachi|Pakistan|24.86|67.00|5
Lahore|Pakistan|31.52|74.36|5
Islamabad|Pakistan|33.68|73.05|5
Thimphu|Bhutan|27.47|89.64|6
Dubai|United Arab Emirates|25.20|55.27|4
Abu Dhabi|United Arab Emirates|24.45|54.38|4
Doha|Qatar|25.29|51.53|3
Muscat|Oman|23.59|58.41|4
Riyadh|Saudi Arabia|24.71|46.68|3
Singapore|Singapore|1.35|103.82|8
Kuala Lumpur|Malaysia|3.14|101.69|8
London|United Kingdom|51.51|-0.13|0
New York|United States|40.71|-74.01|-5
Chicago|United States|41.88|-87.63|-6
Los Angeles|United States|34.05|-118.24|-8
San Francisco|United States|37.77|-122.42|-8
Houston|United States|29.76|-95.37|-6
Toronto|Canada|43.65|-79.38|-5
Sydney|Australia|-33.87|151.21|10
Melbourne|Australia|-37.81|144.96|10
Johannesburg|South Africa|-26.20|28.05|2
Nairobi|Kenya|-1.29|36.82|3`;
  const out = [];
  IN.split('\n').forEach(l => { const [n, s, la, lo] = l.split('|'); out.push({ name: n, label: n + ', ' + s + ', India', lat: +la, lon: +lo, tz: 5.5 }); });
  WORLD.split('\n').forEach(l => { const [n, s, la, lo, tz] = l.split('|'); out.push({ name: n, label: n + ', ' + s, lat: +la, lon: +lo, tz: +tz }); });
  return out;
})();
