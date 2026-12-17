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
Port Blair|Andaman and Nicobar Islands|11.62|92.73
Dwarka|Gujarat|22.24|68.97
Dwarka|Delhi|28.59|77.05
Somnath|Gujarat|20.89|70.40
Veraval|Gujarat|20.91|70.37
Porbandar|Gujarat|21.64|69.60
Bhuj|Gujarat|23.25|69.67
Mehsana|Gujarat|23.60|72.37
Anand|Gujarat|22.56|72.93
Nadiad|Gujarat|22.69|72.86
Bharuch|Gujarat|21.71|72.99
Navsari|Gujarat|20.95|72.93
Valsad|Gujarat|20.59|72.93
Morbi|Gujarat|22.82|70.84
Palanpur|Gujarat|24.17|72.43
Surendranagar|Gujarat|22.73|71.64
Pushkar|Rajasthan|26.49|74.55
Sikar|Rajasthan|27.61|75.14
Bhilwara|Rajasthan|25.35|74.64
Sri Ganganagar|Rajasthan|29.92|73.88
Pali|Rajasthan|25.77|73.33
Tonk|Rajasthan|26.17|75.79
Chittorgarh|Rajasthan|24.88|74.63
Nathdwara|Rajasthan|24.93|73.82
Mount Abu|Rajasthan|24.59|72.71
Vrindavan|Uttar Pradesh|27.58|77.70
Etawah|Uttar Pradesh|26.78|79.02
Rae Bareli|Uttar Pradesh|26.22|81.23
Sultanpur|Uttar Pradesh|26.26|82.07
Azamgarh|Uttar Pradesh|26.07|83.19
Mirzapur|Uttar Pradesh|25.15|82.57
Basti|Uttar Pradesh|26.80|82.76
Bijnor|Uttar Pradesh|29.37|78.14
Rampur|Uttar Pradesh|28.80|79.03
Shahjahanpur|Uttar Pradesh|27.88|79.91
Sitapur|Uttar Pradesh|27.57|80.68
Hardoi|Uttar Pradesh|27.40|80.13
Budaun|Uttar Pradesh|28.04|79.12
Banda|Uttar Pradesh|25.48|80.34
Chitrakoot|Uttar Pradesh|25.20|80.90
Darjeeling|West Bengal|27.04|88.26
Kharagpur|West Bengal|22.35|87.23
Haldia|West Bengal|22.07|88.07
Bardhaman|West Bengal|23.23|87.86
Malda|West Bengal|25.01|88.14
Cooch Behar|West Bengal|26.32|89.45
Bodh Gaya|Bihar|24.70|84.99
Arrah|Bihar|25.56|84.67
Chapra|Bihar|25.78|84.75
Begusarai|Bihar|25.42|86.13
Katihar|Bihar|25.55|87.57
Hazaribagh|Jharkhand|23.99|85.36
Deoghar|Jharkhand|24.48|86.70
Dumka|Jharkhand|24.27|87.25
Berhampur|Odisha|19.31|84.79
Balasore|Odisha|21.49|86.93
Jagdalpur|Chhattisgarh|19.07|82.02
Korba|Chhattisgarh|22.36|82.75
Durg|Chhattisgarh|21.19|81.28
Khandwa|Madhya Pradesh|21.83|76.35
Burhanpur|Madhya Pradesh|21.31|76.23
Dewas|Madhya Pradesh|22.97|76.05
Chhindwara|Madhya Pradesh|22.06|78.94
Mandsaur|Madhya Pradesh|24.07|75.07
Neemuch|Madhya Pradesh|24.47|74.87
Vidisha|Madhya Pradesh|23.52|77.81
Hoshiarpur|Punjab|31.53|75.91
Pathankot|Punjab|32.27|75.65
Sangrur|Punjab|30.25|75.84
Moga|Punjab|30.82|75.17
Sirsa|Haryana|29.53|75.03
Bhiwani|Haryana|28.79|76.13
Sonipat|Haryana|28.99|77.02
Yamunanagar|Haryana|30.13|77.27
Rewari|Haryana|28.20|76.62
Mandi|Himachal Pradesh|31.71|76.93
Solan|Himachal Pradesh|30.91|77.10
Kullu|Himachal Pradesh|31.96|77.11
Pithoragarh|Uttarakhand|29.58|80.21
Almora|Uttarakhand|29.60|79.66
Mussoorie|Uttarakhand|30.46|78.07
Anantnag|Jammu and Kashmir|33.73|75.15
Baramulla|Jammu and Kashmir|34.20|74.34
Kargil|Ladakh|34.56|76.13
Sangli|Maharashtra|16.85|74.56
Satara|Maharashtra|17.68|74.00
Latur|Maharashtra|18.41|76.56
Nanded|Maharashtra|19.14|77.32
Jalgaon|Maharashtra|21.01|75.57
Akola|Maharashtra|20.71|77.00
Ahmednagar|Maharashtra|19.09|74.74
Shirdi|Maharashtra|19.77|74.48
Dhule|Maharashtra|20.90|74.78
Chandrapur|Maharashtra|19.96|79.30
Wardha|Maharashtra|20.75|78.60
Ratnagiri|Maharashtra|16.99|73.30
Karwar|Karnataka|14.81|74.13
Udupi|Karnataka|13.34|74.74
Shivamogga|Karnataka|13.93|75.57
Davangere|Karnataka|14.47|75.92
Tumakuru|Karnataka|13.34|77.10
Hassan|Karnataka|13.01|76.10
Vijayapura|Karnataka|16.83|75.71
Raichur|Karnataka|16.21|77.36
Thoothukudi|Tamil Nadu|8.76|78.13
Kanyakumari|Tamil Nadu|8.09|77.54
Dindigul|Tamil Nadu|10.37|77.98
Karur|Tamil Nadu|10.96|78.08
Tiruppur|Tamil Nadu|11.11|77.34
Kumbakonam|Tamil Nadu|10.96|79.38
Rameswaram|Tamil Nadu|9.29|79.31
Alappuzha|Kerala|9.49|76.34
Kottayam|Kerala|9.59|76.52
Malappuram|Kerala|11.07|76.07
Ongole|Andhra Pradesh|15.50|80.05
Anantapur|Andhra Pradesh|14.68|77.60
Kadapa|Andhra Pradesh|14.47|78.82
Eluru|Andhra Pradesh|16.71|81.10
Machilipatnam|Andhra Pradesh|16.19|81.14
Bhimavaram|Andhra Pradesh|16.54|81.52
Chittoor|Andhra Pradesh|13.22|79.10
Srikakulam|Andhra Pradesh|18.30|83.90
Vizianagaram|Andhra Pradesh|18.11|83.40
Mahabubnagar|Telangana|16.74|77.99
Adilabad|Telangana|19.66|78.53
Nalgonda|Telangana|17.06|79.27`;
  const WORLD = `Kathmandu|Nepal|27.72|85.32|5.75|Asia/Kathmandu
Pokhara|Nepal|28.21|83.99|5.75|Asia/Kathmandu
Colombo|Sri Lanka|6.93|79.86|5.5|Asia/Colombo
Dhaka|Bangladesh|23.81|90.41|6|Asia/Dhaka
Karachi|Pakistan|24.86|67.00|5|Asia/Karachi
Lahore|Pakistan|31.52|74.36|5|Asia/Karachi
Islamabad|Pakistan|33.68|73.05|5|Asia/Karachi
Thimphu|Bhutan|27.47|89.64|6|Asia/Thimphu
Dubai|United Arab Emirates|25.20|55.27|4|Asia/Dubai
Abu Dhabi|United Arab Emirates|24.45|54.38|4|Asia/Dubai
Doha|Qatar|25.29|51.53|3|Asia/Qatar
Muscat|Oman|23.59|58.41|4|Asia/Muscat
Riyadh|Saudi Arabia|24.71|46.68|3|Asia/Riyadh
Singapore|Singapore|1.35|103.82|8|Asia/Singapore
Kuala Lumpur|Malaysia|3.14|101.69|8|Asia/Kuala_Lumpur
London|United Kingdom|51.51|-0.13|0|Europe/London
New York|United States|40.71|-74.01|-5|America/New_York
Chicago|United States|41.88|-87.63|-6|America/Chicago
Los Angeles|United States|34.05|-118.24|-8|America/Los_Angeles
San Francisco|United States|37.77|-122.42|-8|America/Los_Angeles
Houston|United States|29.76|-95.37|-6|America/Chicago
Toronto|Canada|43.65|-79.38|-5|America/Toronto
Sydney|Australia|-33.87|151.21|10|Australia/Sydney
Melbourne|Australia|-37.81|144.96|10|Australia/Melbourne
Johannesburg|South Africa|-26.20|28.05|2|Africa/Johannesburg
Nairobi|Kenya|-1.29|36.82|3|Africa/Nairobi`;
  const out = [];
  IN.split('\n').forEach(l => { const [n, s, la, lo] = l.split('|'); out.push({ name: n, label: n + ', ' + s + ', India', lat: +la, lon: +lo, tz: 5.5, tzName: 'Asia/Kolkata' }); });
  WORLD.split('\n').forEach(l => { const [n, s, la, lo, tz, zn] = l.split('|'); out.push({ name: n, label: n + ', ' + s, lat: +la, lon: +lo, tz: +tz, tzName: zn }); });
  return out;
})();