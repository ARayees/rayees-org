/* Family quiz for grandma — big buttons, auto-advances, follows the site
   language toggle: Malayalam mode is all Malayalam (names included),
   English mode is all English (names included).
   Questions generated from the family tree: father / mother / son / daughter,
   siblings, grandparents, grandchildren, uncles / aunts, nieces / nephews,
   in-laws, husbands / wives — fully randomized each round.
   Self-contained: if anything here fails, the paper viewer is unaffected. */
(function () {
  "use strict";
  var QUESTIONS = [{"q":"റാബിയ ശംസുദ്ദീന്റെ അച്ഛൻ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"father","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0}]},{"q":"നസീറ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nazira Bai","rel":"father","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0}]},{"q":"ഇശാൻ സൈദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Ishan Zayd","rel":"father","options":[{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":1},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"q":"നാഹിദ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nahida Bai","rel":"father","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":0},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0}]},{"q":"സാനിയയുടെ അച്ഛൻ ആരാണ്?","qEn":"Saniya","rel":"father","options":[{"ml":"നവീദ് സൈത്ത്","en":"Naveed Sait","c":1},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"q":"ഇബ്രാഹിം റയീസിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Ibrahim Rayees","rel":"father","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":0}]},{"q":"നഹലിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Nahal","rel":"father","options":[{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":1},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0}]},{"q":"സഫയുടെ അച്ഛൻ ആരാണ്?","qEn":"Safa","rel":"father","options":[{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":1},{"ml":"നവീദ് സൈത്ത്","en":"Naveed Sait","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"q":"നുമൈറ ഫർഹാസ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Numaira Farhaz Sait","rel":"father","options":[{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":1},{"ml":"ഇബ്രാഹിം റയീസ്","en":"Ibrahim Rayees","c":0},{"ml":"നഹൽ","en":"Nahal","c":0}]},{"q":"ഷിഫാൻ റഫീഖിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Shifan Rafique","rel":"father","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0},{"ml":"നവീദ് സൈത്ത്","en":"Naveed Sait","c":0}]},{"q":"യഹ്യയുടെ അച്ഛൻ ആരാണ്?","qEn":"Yahya","rel":"father","options":[{"ml":"ആദിൽ സൈത്ത്","en":"Adil Sait","c":1},{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":0},{"ml":"ഇബ്രാഹിം റയീസ്","en":"Ibrahim Rayees","c":0}]},{"q":"നവീദ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Naveed Sait","rel":"father","options":[{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":1},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0}]},{"q":"റയീസ് ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Rayees Shamsuddin","rel":"mother","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0}]},{"q":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Mohamed Shafik Shamsuddin","rel":"mother","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0}]},{"q":"റാബിയ ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"mother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"സഫ","en":"Safa","c":0}]},{"q":"മുഹമ്മദ് റഫീഖിന്റെ അമ്മ ആരാണ്?","qEn":"Muhammed Rafique","rel":"mother","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0}]},{"q":"ലുഖ്മാൻ സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Luqman Sait","rel":"mother","options":[{"ml":"ഫാത്തിമ ബായി","en":"Fathima Bai","c":1},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0},{"ml":"സാനിയ","en":"Saniya","c":0}]},{"q":"ഇമ്രാന്റെ അമ്മ ആരാണ്?","qEn":"Imran","rel":"mother","options":[{"ml":"സകീന","en":"Sakeena","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0}]},{"q":"ഫർഹാസ് സാജിദിന്റെ അമ്മ ആരാണ്?","qEn":"Farhaz Sajid","rel":"mother","options":[{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":1},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0},{"ml":"സാനിയ","en":"Saniya","c":0}]},{"q":"സാറ ഖുറൈശിയുടെ അമ്മ ആരാണ്?","qEn":"Sarah Qureshi","rel":"mother","options":[{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0}]},{"q":"ഈസ അഹമ്മദ് ഖാന്റെ അമ്മ ആരാണ്?","qEn":"Isa Ahmed Khan","rel":"mother","options":[{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":1},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0},{"ml":"ഫാത്തിമ ബായി","en":"Fathima Bai","c":0}]},{"q":"സൈബുന്നിസ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Saibunisa Bai","rel":"mother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0}]},{"q":"നവീദ് സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Naveed Sait","rel":"mother","options":[{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":1},{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":0},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0}]},{"q":"ഇനാം ഖുറൈശിയുടെ അമ്മ ആരാണ്?","qEn":"Inam Qureshi","rel":"mother","options":[{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":1},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0}]},{"q":"റാബിയ ശംസുദ്ദീന്റെ മകൻ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"son","options":[{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0}]},{"q":"നദീം ജാഫർ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Nadeem Jaffer Sait","rel":"son","options":[{"ml":"ഫറാസ്","en":"Faraas","c":1},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0},{"ml":"ഇമ്രാൻ","en":"Imran","c":0}]},{"q":"സക്കറിയ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Jackaria Sait","rel":"son","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"ഈസ അഹമ്മദ് ഖാൻ","en":"Isa Ahmed Khan","c":0},{"ml":"ഇമ്രാൻ","en":"Imran","c":0}]},{"q":"ഷഫ്നയുടെ മകൻ ആരാണ്?","qEn":"Shafna","rel":"son","options":[{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":1},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0}]},{"q":"ഇസ്മായിൽ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Ismail Sait","rel":"son","options":[{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0}]},{"q":"നവീദ് സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Naveed Sait","rel":"son","options":[{"ml":"സാഹിൽ സൈത്ത്","en":"Sahil Sait","c":1},{"ml":"യഹ്യ","en":"Yahya","c":0},{"ml":"ലുഖ്മാൻ സൈത്ത്","en":"Luqman Sait","c":0}]},{"q":"സീശാൻ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Zeeshan Sait","rel":"son","options":[{"ml":"മുഹമ്മദ് ഹാസിഖ്","en":"Mohammed Haaziq","c":1},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0},{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":0}]},{"q":"നാഹിദ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Nahida Bai","rel":"son","options":[{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":1},{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"q":"ഉബൈദിന്റെ മകൻ ആരാണ്?","qEn":"Obaid","rel":"son","options":[{"ml":"ഇമ്രാൻ","en":"Imran","c":1},{"ml":"ലുഖ്മാൻ സൈത്ത്","en":"Luqman Sait","c":0},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0}]},{"q":"ആയിഷ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Aysha Bai","rel":"son","options":[{"ml":"ആദീൻ","en":"Aadheen","c":1},{"ml":"ലുഖ്മാൻ സൈത്ത്","en":"Luqman Sait","c":0},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0}]},{"q":"നൗഫൽ സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Noufal Sait","rel":"daughter","options":[{"ml":"ഇനായ ബായി","en":"Inaaya Bai","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"സഫ","en":"Safa","c":0}]},{"q":"കാസിം മേമന്റെ മകൾ ആരാണ്?","qEn":"Kassim Memon","rel":"daughter","options":[{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"q":"നഈമ അയ്യൂബിന്റെ മകൾ ആരാണ്?","qEn":"Naeema Ayoob","rel":"daughter","options":[{"ml":"ജെസ","en":"Jeza","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0}]},{"q":"സഫീദ ബായിയുടെ മകൾ ആരാണ്?","qEn":"Safeeda Bai","rel":"daughter","options":[{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":1},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0},{"ml":"ഷഫ്ന","en":"Shafna","c":0}]},{"q":"സന അമീന്റെ മകൾ ആരാണ്?","qEn":"Sana Ameen","rel":"daughter","options":[{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0}]},{"q":"നവീദ് സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Naveed Sait","rel":"daughter","options":[{"ml":"സാനിയ","en":"Saniya","c":1},{"ml":"ഫാത്തിമ ബായി","en":"Fathima Bai","c":0},{"ml":"സഫീദ ബായി","en":"Safeeda Bai","c":0}]},{"q":"റയീസ മോളൂയുടെ മകൾ ആരാണ്?","qEn":"Rayeesa Moloo","rel":"daughter","options":[{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":1},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0},{"ml":"നഈമ അയ്യൂബ്","en":"Naeema Ayoob","c":0}]},{"q":"ഫർഹാസ് സാജിദിന്റെ മകൾ ആരാണ്?","qEn":"Farhaz Sajid","rel":"daughter","options":[{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":1},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0},{"ml":"സാനിയ","en":"Saniya","c":0}]},{"q":"അൽത്താഫ് സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Althaf Sait","rel":"daughter","options":[{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":1},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0},{"ml":"സന അമീൻ","en":"Sana Ameen","c":0}]},{"q":"അറഫാത്ത് സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Arafath Sait","rel":"daughter","options":[{"ml":"സഫ","en":"Safa","c":1},{"ml":"ഇനായ ബായി","en":"Inaaya Bai","c":0},{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":0}]},{"q":"റാബിയ ശംസുദ്ദീന്റെ ഭർത്താവ് ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"husband","options":[{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":1},{"ml":"ഉബൈദ്","en":"Obaid","c":0},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0}]},{"q":"റോഷൻ ബായിയുടെ ഭർത്താവ് ആരാണ്?","qEn":"Roshan Bai","rel":"husband","options":[{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":1},{"ml":"ഇമ്രാൻ","en":"Imran","c":0},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0}]},{"q":"മുനീറ ബായിയുടെ ഭർത്താവ് ആരാണ്?","qEn":"Muneera Bai","rel":"husband","options":[{"ml":"നദീം ജാഫർ സൈത്ത്","en":"Nadeem Jaffer Sait","c":1},{"ml":"ഫറാസ്","en":"Faraas","c":0},{"ml":"നവീദ് സൈത്ത്","en":"Naveed Sait","c":0}]},{"q":"സന അമീന്റെ ഭർത്താവ് ആരാണ്?","qEn":"Sana Ameen","rel":"husband","options":[{"ml":"സഹീർ സൈത്ത്","en":"Zaheer Sait","c":1},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0}]},{"q":"ഫാത്തിമ ബായിയുടെ ഭർത്താവ് ആരാണ്?","qEn":"Fathima Bai","rel":"husband","options":[{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"യഹ്യ","en":"Yahya","c":0}]},{"q":"ഫരീസ ബായിയുടെ ഭർത്താവ് ആരാണ്?","qEn":"Fariza Bai","rel":"husband","options":[{"ml":"സമീർ","en":"Zameer","c":1},{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":0},{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":0}]},{"q":"സലീം സൈത്തിന്റെ ഭാര്യ ആരാണ്?","qEn":"Saleem Sait","rel":"wife","options":[{"ml":"ഫാത്തിമ ബായി","en":"Fathima Bai","c":1},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0},{"ml":"സഫീദ ബായി","en":"Safeeda Bai","c":0}]},{"q":"നയാബ് സൈത്തിന്റെ ഭാര്യ ആരാണ്?","qEn":"Nayab Sait","rel":"wife","options":[{"ml":"നീന","en":"Neena","c":1},{"ml":"സന അമീൻ","en":"Sana Ameen","c":0},{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":0}]},{"q":"സക്കറിയ സൈത്തിന്റെ ഭാര്യ ആരാണ്?","qEn":"Jackaria Sait","rel":"wife","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0}]},{"q":"ഖുർഷീദ് സൈത്തിന്റെ ഭാര്യ ആരാണ്?","qEn":"Kurshid Sait","rel":"wife","options":[{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":1},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0},{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":0}]},{"q":"ഇല്യാസിന്റെ ഭാര്യ ആരാണ്?","qEn":"Ilyas","rel":"wife","options":[{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":0}]},{"q":"സമീറിന്റെ ഭാര്യ ആരാണ്?","qEn":"Zameer","rel":"wife","options":[{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":1},{"ml":"മുനീറ ബായി","en":"Muneera Bai","c":0},{"ml":"സാനിയ","en":"Saniya","c":0}]},{"q":"അൽത്താഫ് സൈത്തിന്റെ സഹോദരൻ ആരാണ്?","qEn":"Althaf Sait","rel":"brother","options":[{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":1},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0},{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":0}]},{"q":"അബ്ദുല്ല റയീസിന്റെ സഹോദരൻ ആരാണ്?","qEn":"Abdullah Rayees","rel":"brother","options":[{"ml":"ഇബ്രാഹിം റയീസ്","en":"Ibrahim Rayees","c":1},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0}]},{"q":"സാറ ഖുറൈശിയുടെ സഹോദരൻ ആരാണ്?","qEn":"Sarah Qureshi","rel":"brother","options":[{"ml":"ഇനാം ഖുറൈശി","en":"Inam Qureshi","c":1},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0}]},{"q":"ഫരീസ ബായിയുടെ സഹോദരൻ ആരാണ്?","qEn":"Fariza Bai","rel":"brother","options":[{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":1},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0},{"ml":"ഇല്യാസ്","en":"Ilyas","c":0}]},{"q":"നൂറ മുഹമ്മദ് സഹീറിന്റെ സഹോദരൻ ആരാണ്?","qEn":"Noorah Mohamed Zaheer","rel":"brother","options":[{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":1},{"ml":"ഉബൈദ്","en":"Obaid","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"q":"നയാബ് സൈത്തിന്റെ സഹോദരൻ ആരാണ്?","qEn":"Nayab Sait","rel":"brother","options":[{"ml":"നവീദ് സൈത്ത്","en":"Naveed Sait","c":1},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0},{"ml":"ഇനാം ഖുറൈശി","en":"Inam Qureshi","c":0}]},{"q":"നൗഷാദ് സക്കറിയയുടെ സഹോദരൻ ആരാണ്?","qEn":"Noushad Zackaria","rel":"brother","options":[{"ml":"ആരിഫ് സക്കറിയ","en":"Arif Zackaria","c":1},{"ml":"സമീർ","en":"Zameer","c":0},{"ml":"നവീദ് സൈത്ത്","en":"Naveed Sait","c":0}]},{"q":"സമീഹ ഷഫീഖിന്റെ സഹോദരൻ ആരാണ്?","qEn":"Sameeha Shafik","rel":"brother","options":[{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":1},{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"q":"ഇമ്രാന്റെ സഹോദരി ആരാണ്?","qEn":"Imran","rel":"sister","options":[{"ml":"ഇമാൻ","en":"Eman","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":0}]},{"q":"ഫർഹാസ് സാജിദിന്റെ സഹോദരി ആരാണ്?","qEn":"Farhaz Sajid","rel":"sister","options":[{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":1},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0}]},{"q":"റയീസ മോളൂയുടെ സഹോദരി ആരാണ്?","qEn":"Rayeesa Moloo","rel":"sister","options":[{"ml":"സകീന","en":"Sakeena","c":1},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0}]},{"q":"ഇനാം ഖുറൈശിയുടെ സഹോദരി ആരാണ്?","qEn":"Inam Qureshi","rel":"sister","options":[{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":1},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0},{"ml":"സന അമീൻ","en":"Sana Ameen","c":0}]},{"q":"സുറൂർ സൈത്തിന്റെ സഹോദരി ആരാണ്?","qEn":"Suroor Sait","rel":"sister","options":[{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0}]},{"q":"സൈബുന്നിസ ബായിയുടെ സഹോദരി ആരാണ്?","qEn":"Saibunisa Bai","rel":"sister","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0},{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":0}]},{"q":"റുക്കിയ ബായിയുടെ സഹോദരി ആരാണ്?","qEn":"Rukiya Bai","rel":"sister","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"q":"സകീനയുടെ സഹോദരി ആരാണ്?","qEn":"Sakeena","rel":"sister","options":[{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":1},{"ml":"ഇമാൻ","en":"Eman","c":0},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0}]},{"q":"ഇശാൻ സൈദിന്റെ മുത്തച്ഛൻ ആരാണ്?","qEn":"Ishan Zayd","rel":"grandfather","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"ആദിൽ സൈത്ത്","en":"Adil Sait","c":0},{"ml":"ഇബ്രാഹിം റയീസ്","en":"Ibrahim Rayees","c":0}]},{"q":"ഷിഫാസ് കാസിമിന്റെ മുത്തച്ഛൻ ആരാണ്?","qEn":"Shifaz Kassim","rel":"grandfather","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"ഇല്യാസ്","en":"Ilyas","c":0},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0}]},{"q":"ആയിഷ ഷഫീഖിന്റെ മുത്തച്ഛൻ ആരാണ്?","qEn":"Aisha Shafik","rel":"grandfather","options":[{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":1},{"ml":"അബ്ദുല്ല റയീസ്","en":"Abdullah Rayees","c":0},{"ml":"ഇബ്രാഹിം റയീസ്","en":"Ibrahim Rayees","c":0}]},{"q":"സാഹിൽ സൈത്തിന്റെ മുത്തച്ഛൻ ആരാണ്?","qEn":"Sahil Sait","rel":"grandfather","options":[{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0}]},{"q":"സുറൂർ സൈത്തിന്റെ മുത്തച്ഛൻ ആരാണ്?","qEn":"Suroor Sait","rel":"grandfather","options":[{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":1},{"ml":"ഫറാസ്","en":"Faraas","c":0},{"ml":"സാഹിൽ സൈത്ത്","en":"Sahil Sait","c":0}]},{"q":"നവീദ് സൈത്തിന്റെ മുത്തച്ഛൻ ആരാണ്?","qEn":"Naveed Sait","rel":"grandfather","options":[{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":1},{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":0},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0}]},{"q":"നൂർമുഹമ്മദ് കരീമിന്റെ മുത്തശ്ശി ആരാണ്?","qEn":"Noormohammed Kareem","rel":"grandmother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0}]},{"q":"അബ്ദുല്ല റയീസിന്റെ മുത്തശ്ശി ആരാണ്?","qEn":"Abdullah Rayees","rel":"grandmother","options":[{"ml":"സഫീദ ബായി","en":"Safeeda Bai","c":1},{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":0},{"ml":"ഷഫ്ന","en":"Shafna","c":0}]},{"q":"സഫയുടെ മുത്തശ്ശി ആരാണ്?","qEn":"Safa","rel":"grandmother","options":[{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0}]},{"q":"സമീഹ ഷഫീഖിന്റെ മുത്തശ്ശി ആരാണ്?","qEn":"Sameeha Shafik","rel":"grandmother","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"q":"ആയിഷ ബായിയുടെ മുത്തശ്ശി ആരാണ്?","qEn":"Aysha Bai","rel":"grandmother","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0}]},{"q":"അറഫാത്ത് സൈത്തിന്റെ മുത്തശ്ശി ആരാണ്?","qEn":"Arafath Sait","rel":"grandmother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0},{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":0}]},{"q":"റാബിയ ശംസുദ്ദീന്റെ പേരക്കുട്ടി ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"grandchild","options":[{"ml":"അബ്ദുല്ല റയീസ്","en":"Abdullah Rayees","c":1},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"q":"നൂർമുഹമ്മദ് കരീമിന്റെ പേരക്കുട്ടി ആരാണ്?","qEn":"Noormohammed Kareem","rel":"grandchild","options":[{"ml":"സാറ ആസിഫ്","en":"Zara Asif","c":1},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0}]},{"q":"ഉസ്മാൻ കരീമിന്റെ പേരക്കുട്ടി ആരാണ്?","qEn":"Usman Kareem","rel":"grandchild","options":[{"ml":"റിഹാൻ","en":"Rehan","c":1},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0}]},{"q":"റയീസ മോളൂയുടെ പേരക്കുട്ടി ആരാണ്?","qEn":"Rayeesa Moloo","rel":"grandchild","options":[{"ml":"ഈസ അഹമ്മദ് ഖാൻ","en":"Isa Ahmed Khan","c":1},{"ml":"ആദീൻ","en":"Aadheen","c":0},{"ml":"സമീർ","en":"Zameer","c":0}]},{"q":"നസ്രീൻ ബായിയുടെ പേരക്കുട്ടി ആരാണ്?","qEn":"Nazreen Bai","rel":"grandchild","options":[{"ml":"ജെസ","en":"Jeza","c":1},{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":0},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0}]},{"q":"ജാൻ മുഹമ്മദിന്റെ പേരക്കുട്ടി ആരാണ്?","qEn":"Jaan Mohammed","rel":"grandchild","options":[{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":1},{"ml":"സമീർ","en":"Zameer","c":0},{"ml":"ഇനാം ഖുറൈശി","en":"Inam Qureshi","c":0}]},{"q":"സഫീദ ബായിയുടെ പേരക്കുട്ടി ആരാണ്?","qEn":"Safeeda Bai","rel":"grandchild","options":[{"ml":"ഇബ്രാഹിം റയീസ്","en":"Ibrahim Rayees","c":1},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0},{"ml":"സഹീർ സൈത്ത്","en":"Zaheer Sait","c":0}]},{"q":"ഫാത്തിമ ബായിയുടെ പേരക്കുട്ടി ആരാണ്?","qEn":"Fathima Bai","rel":"grandchild","options":[{"ml":"സുറൂർ സൈത്ത്","en":"Suroor Sait","c":1},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0}]},{"q":"നൗഷാദ് സൈത്തിന്റെ അച്ഛന്റെ സഹോദരൻ ആരാണ്?","qEn":"Noushad Sait","rel":"father's brother","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0}]},{"q":"അനീസ് സൈത്തിന്റെ അച്ഛന്റെ സഹോദരൻ ആരാണ്?","qEn":"Anis Sait","rel":"father's brother","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0},{"ml":"ഉസ്മാൻ കരീം","en":"Usman Kareem","c":0}]},{"q":"ഇബ്രാഹിം റയീസിന്റെ അച്ഛന്റെ സഹോദരൻ ആരാണ്?","qEn":"Ibrahim Rayees","rel":"father's brother","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0},{"ml":"ഷിഫാസ് കാസിം","en":"Shifaz Kassim","c":0}]},{"q":"ഇബ്രാഹിം സൈത്തിന്റെ അച്ഛന്റെ സഹോദരൻ ആരാണ്?","qEn":"Ibrahim Sait","rel":"father's brother","options":[{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":1},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0},{"ml":"ഇബ്രാഹിം റയീസ്","en":"Ibrahim Rayees","c":0}]},{"q":"റോഷൻ ബായിയുടെ അച്ഛന്റെ സഹോദരൻ ആരാണ്?","qEn":"Roshan Bai","rel":"father's brother","options":[{"ml":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്ത്","en":"Zackaria AbdulLatheef Sait","c":1},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"q":"മുനീറ ബായിയുടെ അച്ഛന്റെ സഹോദരൻ ആരാണ്?","qEn":"Muneera Bai","rel":"father's brother","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"നൂർമുഹമ്മദ് കരീം","en":"Noormohammed Kareem","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"q":"ഫർഹാസ് സാജിദിന്റെ അമ്മയുടെ സഹോദരൻ ആരാണ്?","qEn":"Farhaz Sajid","rel":"mother's brother","options":[{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":1},{"ml":"ഇമ്രാൻ","en":"Imran","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"q":"മുഹമ്മദ് റഫീഖിന്റെ അമ്മയുടെ സഹോദരൻ ആരാണ്?","qEn":"Muhammed Rafique","rel":"mother's brother","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"ഇനാം ഖുറൈശി","en":"Inam Qureshi","c":0},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0}]},{"q":"അബ്ദുല്ല റയീസിന്റെ അമ്മയുടെ സഹോദരൻ ആരാണ്?","qEn":"Abdullah Rayees","rel":"mother's brother","options":[{"ml":"സുറൂർ സൈത്ത്","en":"Suroor Sait","c":1},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0}]},{"q":"നുസ്ഹയുടെ അമ്മയുടെ സഹോദരൻ ആരാണ്?","qEn":"Nuzha","rel":"mother's brother","options":[{"ml":"അനീസ് സൈത്ത്","en":"Anis Sait","c":1},{"ml":"ഇമ്രാൻ","en":"Imran","c":0},{"ml":"നവീദ് സൈത്ത്","en":"Naveed Sait","c":0}]},{"q":"ബഷീർ അഹമ്മദിന്റെ അമ്മയുടെ സഹോദരൻ ആരാണ്?","qEn":"Basheer Ahmed","rel":"mother's brother","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"q":"സെൽമ ബായിയുടെ അമ്മയുടെ സഹോദരൻ ആരാണ്?","qEn":"Selma Bai","rel":"mother's brother","options":[{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":1},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"q":"നഗീന ബായിയുടെ അച്ഛന്റെ സഹോദരി ആരാണ്?","qEn":"Nageena Bai","rel":"father's sister","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":0},{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":0}]},{"q":"നസ്രീൻ ബായിയുടെ അച്ഛന്റെ സഹോദരി ആരാണ്?","qEn":"Nazreen Bai","rel":"father's sister","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0}]},{"q":"നാഹിദ ബായിയുടെ അച്ഛന്റെ സഹോദരി ആരാണ്?","qEn":"Nahida Bai","rel":"father's sister","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":0},{"ml":"സഫ","en":"Safa","c":0}]},{"q":"തൽഹ ഷഫീഖിന്റെ അച്ഛന്റെ സഹോദരി ആരാണ്?","qEn":"Talha Shafik","rel":"father's sister","options":[{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":1},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"q":"സുറൂർ സൈത്തിന്റെ അച്ഛന്റെ സഹോദരി ആരാണ്?","qEn":"Suroor Sait","rel":"father's sister","options":[{"ml":"നസീമ ബായി","en":"Naseema Bai","c":1},{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":0},{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":0}]},{"q":"നുമൈറ ഫർഹാസ് സൈത്തിന്റെ അച്ഛന്റെ സഹോദരി ആരാണ്?","qEn":"Numaira Farhaz Sait","rel":"father's sister","options":[{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":1},{"ml":"നസീമ ബായി","en":"Naseema Bai","c":0},{"ml":"സാറ ആസിഫ്","en":"Zara Asif","c":0}]},{"q":"ഇമ്രാന്റെ അമ്മയുടെ സഹോദരി ആരാണ്?","qEn":"Imran","rel":"mother's sister","options":[{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0}]},{"q":"റയീസ് ശംസുദ്ദീന്റെ അമ്മയുടെ സഹോദരി ആരാണ്?","qEn":"Rayees Shamsuddin","rel":"mother's sister","options":[{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":1},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0},{"ml":"സകീന","en":"Sakeena","c":0}]},{"q":"ഇനാം ഖുറൈശിയുടെ അമ്മയുടെ സഹോദരി ആരാണ്?","qEn":"Inam Qureshi","rel":"mother's sister","options":[{"ml":"സകീന","en":"Sakeena","c":1},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0}]},{"q":"മുഹമ്മദ് റഫീഖിന്റെ അമ്മയുടെ സഹോദരി ആരാണ്?","qEn":"Muhammed Rafique","rel":"mother's sister","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":0},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0}]},{"q":"സകീനയുടെ അമ്മയുടെ സഹോദരി ആരാണ്?","qEn":"Sakeena","rel":"mother's sister","options":[{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":1},{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":0},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0}]},{"q":"റോഷൻ ബായിയുടെ അമ്മയുടെ സഹോദരി ആരാണ്?","qEn":"Roshan Bai","rel":"mother's sister","options":[{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"q":"റയീസ് ശംസുദ്ദീന്റെ സഹോദരന്റെ മകൻ ആരാണ്?","qEn":"Rayees Shamsuddin","rel":"brother's son","options":[{"ml":"തൽഹ ഷഫീഖ്","en":"Talha Shafik","c":1},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0}]},{"q":"ആദിൽ സൈത്തിന്റെ സഹോദരന്റെ മകൻ ആരാണ്?","qEn":"Adil Sait","rel":"brother's son","options":[{"ml":"മുഹമ്മദ് ഹാസിഖ്","en":"Mohammed Haaziq","c":1},{"ml":"സാഹിൽ സൈത്ത്","en":"Sahil Sait","c":0},{"ml":"ആരിഫ് സക്കറിയ","en":"Arif Zackaria","c":0}]},{"q":"ലുഖ്മാൻ സൈത്തിന്റെ സഹോദരന്റെ മകൻ ആരാണ്?","qEn":"Luqman Sait","rel":"brother's son","options":[{"ml":"സുറൂർ സൈത്ത്","en":"Suroor Sait","c":1},{"ml":"ഇബ്രാഹിം സൈത്ത്","en":"Ibrahim Sait","c":0},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0}]},{"q":"അനസ് സൈത്തിന്റെ സഹോദരന്റെ മകൻ ആരാണ്?","qEn":"Anas Sait","rel":"brother's son","options":[{"ml":"സുറൂർ സൈത്ത്","en":"Suroor Sait","c":1},{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"q":"എ. ശംസുദ്ദീൻ സൈത്തിന്റെ സഹോദരന്റെ മകൻ ആരാണ്?","qEn":"A Shamsuddin Sait","rel":"brother's son","options":[{"ml":"ആരിഫ് സക്കറിയ","en":"Arif Zackaria","c":1},{"ml":"സമീർ","en":"Zameer","c":0},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0}]},{"q":"നസീമ ബായിയുടെ സഹോദരന്റെ മകൾ ആരാണ്?","qEn":"Naseema Bai","rel":"brother's daughter","options":[{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":1},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0}]},{"q":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്തിന്റെ സഹോദരന്റെ മകൾ ആരാണ്?","qEn":"Zackaria AbdulLatheef Sait","rel":"brother's daughter","options":[{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":1},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0},{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":0}]},{"q":"സൈബുന്നിസ ബായിയുടെ സഹോദരന്റെ മകൾ ആരാണ്?","qEn":"Saibunisa Bai","rel":"brother's daughter","options":[{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":1},{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":0},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0}]},{"q":"നൗഫൽ സൈത്തിന്റെ സഹോദരന്റെ മകൾ ആരാണ്?","qEn":"Noufal Sait","rel":"brother's daughter","options":[{"ml":"ജെസ","en":"Jeza","c":1},{"ml":"സാറ ആസിഫ്","en":"Zara Asif","c":0},{"ml":"ഇമാൻ","en":"Eman","c":0}]},{"q":"റാബിയ ശംസുദ്ദീന്റെ സഹോദരന്റെ മകൾ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"brother's daughter","options":[{"ml":"നഗീന ബായി","en":"Nageena Bai","c":1},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0},{"ml":"സഫ","en":"Safa","c":0}]},{"q":"ഷിഫാസ് കാസിമിന്റെ സഹോദരിയുടെ മകൻ ആരാണ്?","qEn":"Shifaz Kassim","rel":"sister's son","options":[{"ml":"അമീർ","en":"Ameer","c":1},{"ml":"ഉബൈദ്","en":"Obaid","c":0},{"ml":"ഇമ്രാൻ","en":"Imran","c":0}]},{"q":"റയീസ മോളൂയുടെ സഹോദരിയുടെ മകൻ ആരാണ്?","qEn":"Rayeesa Moloo","rel":"sister's son","options":[{"ml":"ഇമ്രാൻ","en":"Imran","c":1},{"ml":"ഇനാം ഖുറൈശി","en":"Inam Qureshi","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"q":"അനീസ് സൈത്തിന്റെ സഹോദരിയുടെ മകൻ ആരാണ്?","qEn":"Anis Sait","rel":"sister's son","options":[{"ml":"ഫറാസ്","en":"Faraas","c":1},{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":0},{"ml":"നൗഷാദ് സക്കറിയ","en":"Noushad Zackaria","c":0}]},{"q":"നാഹിദ ബായിയുടെ സഹോദരിയുടെ മകൻ ആരാണ്?","qEn":"Nahida Bai","rel":"sister's son","options":[{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":1},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0},{"ml":"ഉബൈദ്","en":"Obaid","c":0}]},{"q":"സാറ ഖുറൈശിയുടെ സഹോദരിയുടെ മകൻ ആരാണ്?","qEn":"Sarah Qureshi","rel":"sister's son","options":[{"ml":"ഈസ അഹമ്മദ് ഖാൻ","en":"Isa Ahmed Khan","c":1},{"ml":"നദീം ജാഫർ സൈത്ത്","en":"Nadeem Jaffer Sait","c":0},{"ml":"ആദീൻ","en":"Aadheen","c":0}]},{"q":"റാബിയ ശംസുദ്ദീന്റെ സഹോദരിയുടെ മകൾ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"sister's daughter","options":[{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":1},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0}]},{"q":"കാസിം മേമന്റെ സഹോദരിയുടെ മകൾ ആരാണ്?","qEn":"Kassim Memon","rel":"sister's daughter","options":[{"ml":"സകീന","en":"Sakeena","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0}]},{"q":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീന്റെ സഹോദരിയുടെ മകൾ ആരാണ്?","qEn":"Mohamed Shafik Shamsuddin","rel":"sister's daughter","options":[{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":1},{"ml":"ഇമാൻ","en":"Eman","c":0},{"ml":"നീന","en":"Neena","c":0}]},{"q":"റയീസ് ശംസുദ്ദീന്റെ സഹോദരിയുടെ മകൾ ആരാണ്?","qEn":"Rayees Shamsuddin","rel":"sister's daughter","options":[{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":1},{"ml":"സെൽമ ബായി","en":"Selma Bai","c":0},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0}]},{"q":"ജാൻ മുഹമ്മദിന്റെ സഹോദരിയുടെ മകൾ ആരാണ്?","qEn":"Jaan Mohammed","rel":"sister's daughter","options":[{"ml":"സകീന","en":"Sakeena","c":1},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0},{"ml":"സഫ","en":"Safa","c":0}]},{"q":"നീനയുടെ അമ്മായിയമ്മ ആരാണ്?","qEn":"Neena","rel":"mother-in-law","options":[{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":1},{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":0},{"ml":"സഫീദ ബായി","en":"Safeeda Bai","c":0}]},{"q":"എ. ശംസുദ്ദീൻ സൈത്തിന്റെ അമ്മായിയമ്മ ആരാണ്?","qEn":"A Shamsuddin Sait","rel":"mother-in-law","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0}]},{"q":"സെൽമ ബായിയുടെ അമ്മായിയമ്മ ആരാണ്?","qEn":"Selma Bai","rel":"mother-in-law","options":[{"ml":"നഗീന ബായി","en":"Nageena Bai","c":1},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0},{"ml":"സഫീദ ബായി","en":"Safeeda Bai","c":0}]},{"q":"അതിയ്യ ഗഫൂറിന്റെ അമ്മായിയമ്മ ആരാണ്?","qEn":"Athiya Gafoor","rel":"mother-in-law","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0}]},{"q":"ആലിയ ബായിയുടെ അമ്മായിയമ്മ ആരാണ്?","qEn":"Aaliya Bai","rel":"mother-in-law","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"q":"യാഖൂബ് ഇസ്മായിലിന്റെ അമ്മായിയമ്മ ആരാണ്?","qEn":"Yaqoob Ismail","rel":"mother-in-law","options":[{"ml":"നസീറ ബായി","en":"Nazira Bai","c":1},{"ml":"മുനീറ ബായി","en":"Muneera Bai","c":0},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0}]},{"q":"നീനയുടെ അമ്മായിയച്ഛൻ ആരാണ്?","qEn":"Neena","rel":"father-in-law","options":[{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":1},{"ml":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്ത്","en":"Zackaria AbdulLatheef Sait","c":0},{"ml":"ഇമ്രാൻ","en":"Imran","c":0}]},{"q":"സഫീദ ബായിയുടെ അമ്മായിയച്ഛൻ ആരാണ്?","qEn":"Safeeda Bai","rel":"father-in-law","options":[{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":1},{"ml":"സമീർ","en":"Zameer","c":0},{"ml":"ഫറാസ്","en":"Faraas","c":0}]},{"q":"ഷക്കീല ബായിയുടെ അമ്മായിയച്ഛൻ ആരാണ്?","qEn":"Shakeela Bai","rel":"father-in-law","options":[{"ml":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്ത്","en":"Zackaria AbdulLatheef Sait","c":1},{"ml":"അമീർ","en":"Ameer","c":0},{"ml":"യാഖൂബ് ഇസ്മായിൽ","en":"Yaqoob Ismail","c":0}]},{"q":"ഇല്യാസിന്റെ അമ്മായിയച്ഛൻ ആരാണ്?","qEn":"Ilyas","rel":"father-in-law","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"നൂർമുഹമ്മദ് കരീം","en":"Noormohammed Kareem","c":0},{"ml":"ഷിഫാസ് കാസിം","en":"Shifaz Kassim","c":0}]},{"q":"ഉസ്മാൻ കരീമിന്റെ അമ്മായിയച്ഛൻ ആരാണ്?","qEn":"Usman Kareem","rel":"father-in-law","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"q":"ഷഫ്നയുടെ അമ്മായിയച്ഛൻ ആരാണ്?","qEn":"Shafna","rel":"father-in-law","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"ഇനാം ഖുറൈശി","en":"Inam Qureshi","c":0},{"ml":"സുറൂർ സൈത്ത്","en":"Suroor Sait","c":0}]},{"q":"കാസിം മേമന്റെ മരുമകൻ ആരാണ്?","qEn":"Kassim Memon","rel":"son-in-law","options":[{"ml":"ഇല്യാസ്","en":"Ilyas","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"ആദിൽ സൈത്ത്","en":"Adil Sait","c":0}]},{"q":"സഫീദ ബായിയുടെ മരുമകൻ ആരാണ്?","qEn":"Safeeda Bai","rel":"son-in-law","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"നൂർമുഹമ്മദ് കരീം","en":"Noormohammed Kareem","c":0},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0}]},{"q":"ജാൻ മുഹമ്മദിന്റെ മരുമകൻ ആരാണ്?","qEn":"Jaan Mohammed","rel":"son-in-law","options":[{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":1},{"ml":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്ത്","en":"Zackaria AbdulLatheef Sait","c":0},{"ml":"സുറൂർ സൈത്ത്","en":"Suroor Sait","c":0}]},{"q":"സക്കറിയ സൈത്തിന്റെ മരുമകൻ ആരാണ്?","qEn":"Jackaria Sait","rel":"son-in-law","options":[{"ml":"ഉസ്മാൻ കരീം","en":"Usman Kareem","c":1},{"ml":"യാഖൂബ് ഇസ്മായിൽ","en":"Yaqoob Ismail","c":0},{"ml":"നൂർമുഹമ്മദ് കരീം","en":"Noormohammed Kareem","c":0}]},{"q":"റുക്കിയ ബായിയുടെ മരുമകൻ ആരാണ്?","qEn":"Rukiya Bai","rel":"son-in-law","options":[{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":1},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0}]},{"q":"നഗീന ബായിയുടെ മരുമകൾ ആരാണ്?","qEn":"Nageena Bai","rel":"daughter-in-law","options":[{"ml":"സെൽമ ബായി","en":"Selma Bai","c":1},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0},{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":0}]},{"q":"ഫാത്തിമ ബായിയുടെ മരുമകൾ ആരാണ്?","qEn":"Fathima Bai","rel":"daughter-in-law","options":[{"ml":"സഫീദ ബായി","en":"Safeeda Bai","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0}]},{"q":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്തിന്റെ മരുമകൾ ആരാണ്?","qEn":"Zackaria AbdulLatheef Sait","rel":"daughter-in-law","options":[{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":1},{"ml":"സെൽമ ബായി","en":"Selma Bai","c":0},{"ml":"ഇമാൻ","en":"Eman","c":0}]},{"q":"ഇസ്മായിൽ സൈത്തിന്റെ മരുമകൾ ആരാണ്?","qEn":"Ismail Sait","rel":"daughter-in-law","options":[{"ml":"സെൽമ ബായി","en":"Selma Bai","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":0}]},{"q":"നസ്രീൻ ബായിയുടെ മരുമകൾ ആരാണ്?","qEn":"Nazreen Bai","rel":"daughter-in-law","options":[{"ml":"ഫർസാന ബായി","en":"Farzana Bai","c":1},{"ml":"സഫീദ ബായി","en":"Safeeda Bai","c":0},{"ml":"സാറ ആസിഫ്","en":"Zara Asif","c":0}]}];

  var STR = {
    ml: {
      progress: function (n, total) { return "ചോദ്യം " + n + " / " + total; },
      idk: "അറിയില്ല",
      correct: "ശരിയാണ്! 🎉",
      wrongPrefix: "അല്ല. ",
      answerIs: "ശരിയായ ഉത്തരം: ",
      endScore: function (score, total) {
        return total + " ചോദ്യങ്ങളിൽ " + score + " എണ്ണം ശരിയാക്കി";
      },
      endNote: function (score) {
        return score >= 8 ? "അതിശയകരം! കുടുംബത്തെ നന്നായി അറിയാം!"
          : score >= 5 ? "നന്നായി ചെയ്തു!"
          : "കുഴപ്പമില്ല, വീണ്ടും ശ്രമിക്കൂ!";
      }
    },
    en: {
      progress: function (n, total) { return "Question " + n + " of " + total; },
      idk: "I don't know",
      correct: "Correct! 🎉",
      wrongPrefix: "No. ",
      answerIs: "The correct answer is: ",
      endScore: function (score, total) {
        return "You got " + score + " of " + total + " right";
      },
      endNote: function (score) {
        return score >= 8 ? "Amazing! You know the family well!"
          : score >= 5 ? "Well done!"
          : "No problem, try again!";
      }
    }
  };

  var bar = document.getElementById("quizBar");
  var startBtn = document.getElementById("quizStart");
  var quizView = document.getElementById("quiz");
  var viewer = document.getElementById("viewer");
  var gridView = document.getElementById("grid");
  var playArea = document.getElementById("quizPlay");
  var endArea = document.getElementById("quizEnd");
  var progressEl = document.getElementById("quizProgress");
  var questionEl = document.getElementById("quizQuestion");
  var optionsEl = document.getElementById("quizOptions");
  var feedbackEl = document.getElementById("quizFeedback");
  var endScoreEl = document.getElementById("quizEndScore");
  var endNoteEl = document.getElementById("quizEndNote");
  var exitBtn = document.getElementById("quizExit");
  var againBtn = document.getElementById("quizAgain");
  var backBtn = document.getElementById("quizBack");
  if (!bar || !startBtn || !quizView) return;

  var round = [];
  var index = 0;
  var score = 0;
  var timer = null;
  var currentOptions = [];   // shuffled options for the current question
  var picked = undefined;    // undefined = unanswered, null = "I don't know", else the option

  function lang() {
    try { return localStorage.getItem("kk-lang") === "en" ? "en" : "ml"; }
    catch (e) { return "ml"; }
  }
  function s() { return STR[lang()]; }
  function nameOf(opt) { return lang() === "en" ? opt.en : opt.ml; }
  function questionText(q) {
    return lang() === "en"
      ? "Who is " + q.qEn + "'s " + q.rel + "?"
      : q.q;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function clearTimer() {
    if (timer !== null) { clearTimeout(timer); timer = null; }
  }

  function startQuiz() {
    clearTimer();
    // 10 questions, fully randomized from the whole pool.
    round = shuffle(QUESTIONS).slice(0, 10);
    index = 0;
    score = 0;
    viewer.hidden = true;
    gridView.hidden = true;
    bar.hidden = true;
    quizView.hidden = false;
    endArea.hidden = true;
    playArea.hidden = false;
    window.scrollTo(0, 0);
    newQuestion();
  }

  function exitQuiz() {
    clearTimer();
    quizView.hidden = true;
    bar.hidden = false;
    viewer.hidden = false;
    window.scrollTo(0, 0);
  }

  function newQuestion() {
    picked = undefined;
    currentOptions = shuffle(round[index].options);
    renderQuestion();
    window.scrollTo(0, 0);
  }

  // Renders the current question in the current language. Safe to call again
  // after a language toggle: keeps the same option order and answered state.
  function renderQuestion() {
    var q = round[index];
    progressEl.textContent = s().progress(index + 1, round.length);
    questionEl.textContent = questionText(q);
    optionsEl.innerHTML = "";

    currentOptions.forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-option";
      b.textContent = nameOf(opt);
      b.addEventListener("click", function () { answer(opt); });
      optionsEl.appendChild(b);
    });

    var idk = document.createElement("button");
    idk.type = "button";
    idk.className = "quiz-option quiz-idk";
    idk.textContent = s().idk;
    idk.addEventListener("click", function () { answer(null); });
    optionsEl.appendChild(idk);

    if (picked !== undefined) paintAnswer();
    else {
      feedbackEl.textContent = "";
      feedbackEl.className = "quiz-feedback";
    }
  }

  function correctOption(q) {
    var found = null;
    q.options.forEach(function (o) { if (o.c) found = o; });
    return found;
  }

  // Paints the answered state: correct button green, wrong pick red, feedback.
  function paintAnswer() {
    var q = round[index];
    var correct = correctOption(q);
    var buttons = optionsEl.querySelectorAll("button");
    buttons.forEach(function (b, i) {
      b.disabled = true;
      if (i < currentOptions.length) {
        if (currentOptions[i].c) b.classList.add("correct");
        else if (picked === currentOptions[i]) b.classList.add("wrong");
      }
    });
    if (picked && picked.c) {
      feedbackEl.textContent = s().correct;
      feedbackEl.className = "quiz-feedback good";
    } else {
      feedbackEl.textContent =
        (picked ? s().wrongPrefix : "") + s().answerIs + nameOf(correct);
      feedbackEl.className = "quiz-feedback bad";
    }
  }

  function answer(opt) {
    if (picked !== undefined) return;
    picked = opt;
    var wasRight = !!(opt && opt.c);
    if (wasRight) score++;
    paintAnswer();
    // No Next button: move on by itself (a little longer when she was wrong,
    // so she has time to read the correct answer).
    clearTimer();
    timer = setTimeout(next, wasRight ? 2600 : 4500);
  }

  function next() {
    timer = null;
    index++;
    if (index < round.length) newQuestion();
    else showEnd();
  }

  function showEnd() {
    playArea.hidden = true;
    endArea.hidden = false;
    endScoreEl.textContent = s().endScore(score, round.length);
    endNoteEl.textContent = s().endNote(score);
    window.scrollTo(0, 0);
  }

  startBtn.addEventListener("click", startQuiz);
  againBtn.addEventListener("click", startQuiz);
  exitBtn.addEventListener("click", exitQuiz);
  backBtn.addEventListener("click", exitQuiz);

  // Language toggle mid-quiz: re-render everything in the new language.
  // (app.js updates the stored language first; its listener was added first.)
  var langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.addEventListener("click", function () {
    if (quizView.hidden) return;
    if (!endArea.hidden) { showEnd(); return; }
    var wasAnswered = picked !== undefined;
    var wasRight = !!(picked && picked.c);
    clearTimer();
    renderQuestion();
    if (wasAnswered) timer = setTimeout(next, wasRight ? 2600 : 4500);
  });

  // If she taps Pages / page navigation mid-quiz, leave the quiz cleanly.
  ["pagesBtn", "prevBtn", "nextBtn"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", function () {
      if (!quizView.hidden) {
        clearTimer();
        quizView.hidden = true;
        bar.hidden = false;
      }
    });
  });
})();
