/* Family quiz for grandma — big buttons, auto-advances, follows the site
   language toggle: Malayalam mode is all Malayalam (names included),
   English mode is all English (names included).
   Questions generated from the family tree: who is whose father / mother /
   son / daughter, easiest first (close family) to hardest (distant relatives).
   Self-contained: if anything here fails, the paper viewer is unaffected. */
(function () {
  "use strict";
  var QUESTIONS = [{"band":"easy","q":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Mohamed Shafik Shamsuddin","rel":"mother","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0}]},{"band":"easy","q":"റാബിയ ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"mother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"band":"easy","q":"റാബിയ ശംസുദ്ദീന്റെ അച്ഛൻ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"father","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0}]},{"band":"easy","q":"റാബിയ ശംസുദ്ദീന്റെ മകൻ ആരാണ്?","qEn":"Rabia Shamsuddin","rel":"son","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0}]},{"band":"easy","q":"റയീസ് ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Rayees Shamsuddin","rel":"mother","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Rukiya Bai","rel":"son","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"band":"easy","q":"സമീഹ ഷഫീഖിന്റെ അമ്മ ആരാണ്?","qEn":"Sameeha Shafik","rel":"mother","options":[{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":1},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"band":"easy","q":"സക്കറിയ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Jackaria Sait","rel":"son","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"easy","q":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീന്റെ അച്ഛൻ ആരാണ്?","qEn":"Mohamed Shafik Shamsuddin","rel":"father","options":[{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":1},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"band":"easy","q":"സൈബുന്നിസ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Saibunisa Bai","rel":"father","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"easy","q":"നാഹിദ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nahida Bai","rel":"father","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0}]},{"band":"easy","q":"അതിയ്യ ഗഫൂറിന്റെ മകൾ ആരാണ്?","qEn":"Athiya Gafoor","rel":"daughter","options":[{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"band":"easy","q":"രേഷ്മ കാസിമിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Reshma Kassim","rel":"father","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Rukiya Bai","rel":"mother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0}]},{"band":"easy","q":"സൈബുന്നിസ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Saibunisa Bai","rel":"son","options":[{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":1},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"band":"easy","q":"കാസിം മേമന്റെ അച്ഛൻ ആരാണ്?","qEn":"Kassim Memon","rel":"father","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0}]},{"band":"easy","q":"എ. ശംസുദ്ദീൻ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"A Shamsuddin Sait","rel":"son","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0}]},{"band":"easy","q":"മുഹമ്മദ് റഫീഖിന്റെ അമ്മ ആരാണ്?","qEn":"Muhammed Rafique","rel":"mother","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0}]},{"band":"easy","q":"ഷക്കീല ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Shakeela Bai","rel":"father","options":[{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"easy","q":"ഇഷ ബായിയുടെ മകൾ ആരാണ്?","qEn":"Isha Bai","rel":"daughter","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0}]},{"band":"easy","q":"നൗഷാദ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Noushad Sait","rel":"father","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0}]},{"band":"easy","q":"കാസിം മേമന്റെ അമ്മ ആരാണ്?","qEn":"Kassim Memon","rel":"mother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":0}]},{"band":"easy","q":"ഇഷ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Isha Bai","rel":"son","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"easy","q":"നഗീന ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nageena Bai","rel":"father","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0}]},{"band":"easy","q":"സൈബുന്നിസ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Saibunisa Bai","rel":"mother","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0}]},{"band":"easy","q":"സമീഹ ഷഫീഖിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Sameeha Shafik","rel":"father","options":[{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":1},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"easy","q":"റോഷൻ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Roshan Bai","rel":"mother","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Rukiya Bai","rel":"father","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"easy","q":"അൽത്താഫ് സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Althaf Sait","rel":"mother","options":[{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":1},{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":0},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ മകൾ ആരാണ്?","qEn":"Rukiya Bai","rel":"daughter","options":[{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":1},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0}]},{"band":"easy","q":"ആയിഷ ഷഫീഖിന്റെ അമ്മ ആരാണ്?","qEn":"Aisha Shafik","rel":"mother","options":[{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":1},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0}]},{"band":"easy","q":"നസ്രീൻ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nazreen Bai","rel":"father","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0}]},{"band":"easy","q":"ഉസ്മാൻ കരീമിന്റെ മകൻ ആരാണ്?","qEn":"Usman Kareem","rel":"son","options":[{"ml":"ബഷീർ അഹമ്മദ്","en":"Basheer Ahmed","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0}]},{"band":"easy","q":"ബഷീർ അഹമ്മദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Basheer Ahmed","rel":"father","options":[{"ml":"ഉസ്മാൻ കരീം","en":"Usman Kareem","c":1},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"easy","q":"ഷിഫാസ് കാസിമിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Shifaz Kassim","rel":"father","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"easy","q":"ആലിയ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Aaliya Bai","rel":"son","options":[{"ml":"അബ്ദുല്ല റയീസ്","en":"Abdullah Rayees","c":1},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"medium","q":"ഇമ്രാന്റെ അച്ഛൻ ആരാണ്?","qEn":"Imran","rel":"father","options":[{"ml":"ഉബൈദ്","en":"Obaid","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"medium","q":"നാഹിദ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Nahida Bai","rel":"son","options":[{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":1},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0}]},{"band":"medium","q":"മുഹ്സിൻ ഇസ്മായിലിന്റെ അമ്മ ആരാണ്?","qEn":"Mohsin Ismail","rel":"mother","options":[{"ml":"നഗീന ബായി","en":"Nageena Bai","c":1},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0}]},{"band":"medium","q":"നയാബ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Nayab Sait","rel":"father","options":[{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":1},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0}]},{"band":"medium","q":"അൽത്താഫ് സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Althaf Sait","rel":"daughter","options":[{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":1},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0}]},{"band":"medium","q":"സകീനയുടെ മകൻ ആരാണ്?","qEn":"Sakeena","rel":"son","options":[{"ml":"ഇമ്രാൻ","en":"Imran","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"ഉബൈദ്","en":"Obaid","c":0}]},{"band":"medium","q":"നൂറ മുഹമ്മദ് സഹീറിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Noorah Mohamed Zaheer","rel":"father","options":[{"ml":"സഹീർ സൈത്ത്","en":"Zaheer Sait","c":1},{"ml":"അബ്ദുല്ല റയീസ്","en":"Abdullah Rayees","c":0},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0}]},{"band":"medium","q":"സഹീർ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Zaheer Sait","rel":"son","options":[{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":1},{"ml":"ഷിഫാസ് കാസിം","en":"Shifaz Kassim","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"medium","q":"നാഹിദ ബായിയുടെ മകൾ ആരാണ്?","qEn":"Nahida Bai","rel":"daughter","options":[{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":1},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0},{"ml":"സകീന","en":"Sakeena","c":0}]},{"band":"medium","q":"അറഫാത്ത് സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Arafath Sait","rel":"daughter","options":[{"ml":"സഫ","en":"Safa","c":1},{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":0},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0}]},{"band":"medium","q":"നൗഫൽ സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Noufal Sait","rel":"mother","options":[{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":1},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0},{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":0}]},{"band":"medium","q":"മുഹ്സിൻ ഇസ്മായിലിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Mohsin Ismail","rel":"father","options":[{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":1},{"ml":"ഷിഫാസ് കാസിം","en":"Shifaz Kassim","c":0},{"ml":"ഉബൈദ്","en":"Obaid","c":0}]},{"band":"medium","q":"സഹീർ സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Zaheer Sait","rel":"daughter","options":[{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"സകീന","en":"Sakeena","c":0}]},{"band":"medium","q":"റയീസ മോളൂയുടെ മകൾ ആരാണ്?","qEn":"Rayeesa Moloo","rel":"daughter","options":[{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":1},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"band":"medium","q":"ഷിഫാൻ റഫീഖിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Shifan Rafique","rel":"father","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"medium","q":"ഇബ്രാഹിം സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Ibrahim Sait","rel":"father","options":[{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":1},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0}]},{"band":"medium","q":"സെൽമ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Selma Bai","rel":"mother","options":[{"ml":"നസീറ ബായി","en":"Nazira Bai","c":1},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0},{"ml":"സഫ","en":"Safa","c":0}]},{"band":"medium","q":"നസ്രീൻ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Nazreen Bai","rel":"son","options":[{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":1},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0}]},{"band":"medium","q":"ആയിഷ മുഹമ്മദ് സഹീറിന്റെ അമ്മ ആരാണ്?","qEn":"Ayesha Mohamed Zaheer","rel":"mother","options":[{"ml":"സന അമീൻ","en":"Sana Ameen","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0}]},{"band":"medium","q":"ഫരീസ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Fariza Bai","rel":"mother","options":[{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":1},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0}]},{"band":"medium","q":"ഇസ്മായിൽ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Ismail Sait","rel":"son","options":[{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"സഹീർ സൈത്ത്","en":"Zaheer Sait","c":0}]},{"band":"medium","q":"സീശാൻ സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Zeeshan Sait","rel":"father","options":[{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":1},{"ml":"ഇബ്രാഹിം സൈത്ത്","en":"Ibrahim Sait","c":0},{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":0}]},{"band":"medium","q":"ആയിഷ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Aysha Bai","rel":"mother","options":[{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":1},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0}]},{"band":"medium","q":"രേഷ്മ കാസിമിന്റെ മകൻ ആരാണ്?","qEn":"Reshma Kassim","rel":"son","options":[{"ml":"അമീർ","en":"Ameer","c":1},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0}]},{"band":"medium","q":"ഉബൈദിന്റെ മകൾ ആരാണ്?","qEn":"Obaid","rel":"daughter","options":[{"ml":"ഇമാൻ","en":"Eman","c":1},{"ml":"ആലിയ ബായി","en":"Aaliya Bai","c":0},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0}]},{"band":"medium","q":"ഇമാന്റെ അമ്മ ആരാണ്?","qEn":"Eman","rel":"mother","options":[{"ml":"സകീന","en":"Sakeena","c":1},{"ml":"ആയിഷ മുഹമ്മദ് സഹീർ","en":"Ayesha Mohamed Zaheer","c":0},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0}]},{"band":"medium","q":"റിഹാന്റെ അച്ഛൻ ആരാണ്?","qEn":"Rehan","rel":"father","options":[{"ml":"ബഷീർ അഹമ്മദ്","en":"Basheer Ahmed","c":1},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0},{"ml":"ഷിഫാസ് കാസിം","en":"Shifaz Kassim","c":0}]},{"band":"medium","q":"സന അമീന്റെ മകൻ ആരാണ്?","qEn":"Sana Ameen","rel":"son","options":[{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0}]},{"band":"medium","q":"അൽത്താഫ് സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Althaf Sait","rel":"son","options":[{"ml":"ഇബ്രാഹിം സൈത്ത്","en":"Ibrahim Sait","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0}]},{"band":"medium","q":"അമീറിന്റെ അമ്മ ആരാണ്?","qEn":"Ameer","rel":"mother","options":[{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":1},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0},{"ml":"ഇമാൻ","en":"Eman","c":0}]},{"band":"hard","q":"നാഹിയയുടെ അമ്മ ആരാണ്?","qEn":"Nahiya","rel":"mother","options":[{"ml":"നീന","en":"Neena","c":1},{"ml":"ആയിഷ മുഹമ്മദ് സഹീർ","en":"Ayesha Mohamed Zaheer","c":0},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0}]},{"band":"hard","q":"നഹലിന്റെ അമ്മ ആരാണ്?","qEn":"Nahal","rel":"mother","options":[{"ml":"നീന","en":"Neena","c":1},{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":0},{"ml":"ആയിഷ മുഹമ്മദ് സഹീർ","en":"Ayesha Mohamed Zaheer","c":0}]},{"band":"hard","q":"യഹ്യയുടെ അച്ഛൻ ആരാണ്?","qEn":"Yahya","rel":"father","options":[{"ml":"ആദിൽ സൈത്ത്","en":"Adil Sait","c":1},{"ml":"റിഹാൻ","en":"Rehan","c":0},{"ml":"അമീർ","en":"Ameer","c":0}]},{"band":"hard","q":"ഷഫ്നയുടെ മകൻ ആരാണ്?","qEn":"Shafna","rel":"son","options":[{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":1},{"ml":"നഹൽ","en":"Nahal","c":0},{"ml":"അമീർ","en":"Ameer","c":0}]},{"band":"hard","q":"നസീമ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Naseema Bai","rel":"father","options":[{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":1},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0}]},{"band":"hard","q":"ഐസൻ സൈദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Aizan Zayd","rel":"father","options":[{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":1},{"ml":"ഇബ്രാഹിം സൈത്ത്","en":"Ibrahim Sait","c":0},{"ml":"റിഹാൻ","en":"Rehan","c":0}]},{"band":"hard","q":"ലുഖ്മാൻ സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Luqman Sait","rel":"father","options":[{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0}]},{"band":"hard","q":"നുമൈറ ഫർഹാസ് സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Numaira Farhaz Sait","rel":"mother","options":[{"ml":"അഞ്ജല സുൽഫിക്കർ","en":"Anjala Zulfickar","c":1},{"ml":"സെൽമ ബായി","en":"Selma Bai","c":0},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0}]},{"band":"hard","q":"ആദീന്റെ അമ്മ ആരാണ്?","qEn":"Aadheen","rel":"mother","options":[{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":1},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0},{"ml":"നസീമ ബായി","en":"Naseema Bai","c":0}]},{"band":"hard","q":"സഫിയ കെ.പി.യുടെ മകൻ ആരാണ്?","qEn":"Safiya K.P.","rel":"son","options":[{"ml":"നമീഷ് കെ.പി.","en":"Nameesh K.P.","c":1},{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":0},{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":0}]},{"band":"hard","q":"ഇശാൻ സൈദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Ishan Zayd","rel":"father","options":[{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":1},{"ml":"ഉബൈദ്","en":"Obaid","c":0},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0}]},{"band":"hard","q":"നദീം ജാഫർ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Nadeem Jaffer Sait","rel":"son","options":[{"ml":"ഫറാസ്","en":"Faraas","c":1},{"ml":"ഇമ്രാൻ","en":"Imran","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"band":"hard","q":"നുമൈറ ഫർഹാസ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Numaira Farhaz Sait","rel":"father","options":[{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":1},{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":0},{"ml":"അമീർ","en":"Ameer","c":0}]},{"band":"hard","q":"സമീറിന്റെ മകൻ ആരാണ്?","qEn":"Zameer","rel":"son","options":[{"ml":"സൈൻ","en":"Zain","c":1},{"ml":"ലുഖ്മാൻ സൈത്ത്","en":"Luqman Sait","c":0},{"ml":"ഫറാസ്","en":"Faraas","c":0}]},{"band":"hard","q":"അഞ്ജല സുൽഫിക്കറിന്റെ മകൾ ആരാണ്?","qEn":"Anjala Zulfickar","rel":"daughter","options":[{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":1},{"ml":"സന അമീൻ","en":"Sana Ameen","c":0},{"ml":"ഇമാൻ","en":"Eman","c":0}]},{"band":"hard","q":"ഹിബ ഖുറൈശിയുടെ മകൻ ആരാണ്?","qEn":"Hiba Qureshi","rel":"son","options":[{"ml":"ഈസ അഹമ്മദ് ഖാൻ","en":"Isa Ahmed Khan","c":1},{"ml":"ആദീൻ","en":"Aadheen","c":0},{"ml":"സമീർ","en":"Zameer","c":0}]},{"band":"hard","q":"ഫർഹീന്റെ അച്ഛൻ ആരാണ്?","qEn":"Farheen","rel":"father","options":[{"ml":"അനീസ് സൈത്ത്","en":"Anis Sait","c":1},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0}]},{"band":"hard","q":"ഫർഹാസ് സാജിദിന്റെ മകൾ ആരാണ്?","qEn":"Farhaz Sajid","rel":"daughter","options":[{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":1},{"ml":"സന അമീൻ","en":"Sana Ameen","c":0},{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":0}]},{"band":"hard","q":"സലീം സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Saleem Sait","rel":"son","options":[{"ml":"അനസ് സൈത്ത്","en":"Anas Sait","c":1},{"ml":"നദീം ജാഫർ സൈത്ത്","en":"Nadeem Jaffer Sait","c":0},{"ml":"ഈസ അഹമ്മദ് ഖാൻ","en":"Isa Ahmed Khan","c":0}]},{"band":"hard","q":"നദീം ജാഫർ സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Nadeem Jaffer Sait","rel":"daughter","options":[{"ml":"നുസ്ഹ","en":"Nuzha","c":1},{"ml":"നസീമ ബായി","en":"Naseema Bai","c":0},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0}]},{"band":"hard","q":"സാറ ആസിഫിന്റെ അമ്മ ആരാണ്?","qEn":"Zara Asif","rel":"mother","options":[{"ml":"സഹ്ല","en":"Sahla","c":1},{"ml":"നസീമ ബായി","en":"Naseema Bai","c":0},{"ml":"ഷഫ്ന","en":"Shafna","c":0}]},{"band":"hard","q":"സിനാൻ സൈദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Zinan Zayd","rel":"father","options":[{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0}]},{"band":"hard","q":"സഹ്ലയുടെ മകൾ ആരാണ്?","qEn":"Sahla","rel":"daughter","options":[{"ml":"സാറ ആസിഫ്","en":"Zara Asif","c":1},{"ml":"ഹിബ ഖുറൈശി","en":"Hiba Qureshi","c":0},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0}]},{"band":"hard","q":"ആരിഫ് സക്കറിയയുടെ അച്ഛൻ ആരാണ്?","qEn":"Arif Zackaria","rel":"father","options":[{"ml":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്ത്","en":"Zackaria AbdulLatheef Sait","c":1},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0},{"ml":"അനീസ് സൈത്ത്","en":"Anis Sait","c":0}]}];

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

  function pick(band, n) {
    return shuffle(QUESTIONS.filter(function (q) { return q.band === band; })).slice(0, n);
  }

  function clearTimer() {
    if (timer !== null) { clearTimeout(timer); timer = null; }
  }

  function startQuiz() {
    clearTimer();
    // 10 questions, easiest first: 3 easy + 4 medium + 3 hard.
    round = pick("easy", 3).concat(pick("medium", 4), pick("hard", 3));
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
