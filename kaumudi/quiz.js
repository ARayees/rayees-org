/* Family quiz for grandma — Malayalam only, big buttons, auto-advances.
   Questions generated from the family tree: who is whose father / mother /
   son / daughter, easiest first (close family) to hardest (distant relatives).
   Self-contained: if anything here fails, the paper viewer is unaffected. */
(function () {
  "use strict";
  var QUESTIONS = [{"band":"easy","q":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Mohamed Shafik Shamsuddin","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"band":"easy","q":"റാബിയ ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Rabia Shamsuddin","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0}]},{"band":"easy","q":"റാബിയ ശംസുദ്ദീന്റെ അച്ഛൻ ആരാണ്?","qEn":"Rabia Shamsuddin","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"easy","q":"റാബിയ ശംസുദ്ദീന്റെ മകൻ ആരാണ്?","qEn":"Rabia Shamsuddin","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"easy","q":"റയീസ് ശംസുദ്ദീന്റെ അമ്മ ആരാണ്?","qEn":"Rayees Shamsuddin","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Rukiya Bai","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"band":"easy","q":"സമീഹ ഷഫീഖിന്റെ അമ്മ ആരാണ്?","qEn":"Sameeha Shafik","options":[{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":1},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0}]},{"band":"easy","q":"സക്കറിയ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Jackaria Sait","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"easy","q":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീന്റെ അച്ഛൻ ആരാണ്?","qEn":"Mohamed Shafik Shamsuddin","options":[{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":1},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0}]},{"band":"easy","q":"സൈബുന്നിസ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Saibunisa Bai","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"easy","q":"നാഹിദ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nahida Bai","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"easy","q":"അതിയ്യ ഗഫൂറിന്റെ മകൾ ആരാണ്?","qEn":"Athiya Gafoor","options":[{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0}]},{"band":"easy","q":"രേഷ്മ കാസിമിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Reshma Kassim","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Rukiya Bai","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0}]},{"band":"easy","q":"സൈബുന്നിസ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Saibunisa Bai","options":[{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":1},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"easy","q":"കാസിം മേമന്റെ അച്ഛൻ ആരാണ്?","qEn":"Kassim Memon","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"easy","q":"എ. ശംസുദ്ദീൻ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"A Shamsuddin Sait","options":[{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":1},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"easy","q":"മുഹമ്മദ് റഫീഖിന്റെ അമ്മ ആരാണ്?","qEn":"Muhammed Rafique","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0},{"ml":"ഇഷ ബായി","en":"Isha Bai","c":0}]},{"band":"easy","q":"ഷക്കീല ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Shakeela Bai","options":[{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0}]},{"band":"easy","q":"ഇഷ ബായിയുടെ മകൾ ആരാണ്?","qEn":"Isha Bai","options":[{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0}]},{"band":"easy","q":"നൗഷാദ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Noushad Sait","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0}]},{"band":"easy","q":"കാസിം മേമന്റെ അമ്മ ആരാണ്?","qEn":"Kassim Memon","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0}]},{"band":"easy","q":"ഇഷ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Isha Bai","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0},{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":0}]},{"band":"easy","q":"നഗീന ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nageena Bai","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0}]},{"band":"easy","q":"സൈബുന്നിസ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Saibunisa Bai","options":[{"ml":"ഇഷ ബായി","en":"Isha Bai","c":1},{"ml":"റാബിയ ശംസുദ്ദീൻ","en":"Rabia Shamsuddin","c":0},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0}]},{"band":"easy","q":"സമീഹ ഷഫീഖിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Sameeha Shafik","options":[{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":1},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"easy","q":"റോഷൻ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Roshan Bai","options":[{"ml":"റുക്കിയ ബായി","en":"Rukiya Bai","c":1},{"ml":"നസീറ ബായി","en":"Nazira Bai","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Rukiya Bai","options":[{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":1},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"easy","q":"അൽത്താഫ് സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Althaf Sait","options":[{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":1},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"band":"easy","q":"റുക്കിയ ബായിയുടെ മകൾ ആരാണ്?","qEn":"Rukiya Bai","options":[{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":1},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0}]},{"band":"easy","q":"ആയിഷ ഷഫീഖിന്റെ അമ്മ ആരാണ്?","qEn":"Aisha Shafik","options":[{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":1},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0},{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":0}]},{"band":"easy","q":"നസ്രീൻ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Nazreen Bai","options":[{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0}]},{"band":"easy","q":"ഉസ്മാൻ കരീമിന്റെ മകൻ ആരാണ്?","qEn":"Usman Kareem","options":[{"ml":"ബഷീർ അഹമ്മദ്","en":"Basheer Ahmed","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":0}]},{"band":"easy","q":"ബഷീർ അഹമ്മദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Basheer Ahmed","options":[{"ml":"ഉസ്മാൻ കരീം","en":"Usman Kareem","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"easy","q":"ഷിഫാസ് കാസിമിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Shifaz Kassim","options":[{"ml":"കാസിം മേമൻ","en":"Kassim Memon","c":1},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0}]},{"band":"easy","q":"ആലിയ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Aaliya Bai","options":[{"ml":"അബ്ദുല്ല റയീസ്","en":"Abdullah Rayees","c":1},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"medium","q":"ഇമ്രാന്റെ അച്ഛൻ ആരാണ്?","qEn":"Imran","options":[{"ml":"ഉബൈദ്","en":"Obaid","c":1},{"ml":"അബ്ദുല്ല റയീസ്","en":"Abdullah Rayees","c":0},{"ml":"ഷിഫാസ് കാസിം","en":"Shifaz Kassim","c":0}]},{"band":"medium","q":"നാഹിദ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Nahida Bai","options":[{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":1},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"medium","q":"മുഹ്സിൻ ഇസ്മായിലിന്റെ അമ്മ ആരാണ്?","qEn":"Mohsin Ismail","options":[{"ml":"നഗീന ബായി","en":"Nageena Bai","c":1},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0}]},{"band":"medium","q":"നയാബ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Nayab Sait","options":[{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"ജാൻ മുഹമ്മദ്","en":"Jaan Mohammed","c":0}]},{"band":"medium","q":"അൽത്താഫ് സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Althaf Sait","options":[{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":1},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0}]},{"band":"medium","q":"സകീനയുടെ മകൻ ആരാണ്?","qEn":"Sakeena","options":[{"ml":"ഇമ്രാൻ","en":"Imran","c":1},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0}]},{"band":"medium","q":"നൂറ മുഹമ്മദ് സഹീറിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Noorah Mohamed Zaheer","options":[{"ml":"സഹീർ സൈത്ത്","en":"Zaheer Sait","c":1},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0},{"ml":"ബഷീർ അഹമ്മദ്","en":"Basheer Ahmed","c":0}]},{"band":"medium","q":"സഹീർ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Zaheer Sait","options":[{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":1},{"ml":"ഉസ്മാൻ കരീം","en":"Usman Kareem","c":0},{"ml":"ബഷീർ അഹമ്മദ്","en":"Basheer Ahmed","c":0}]},{"band":"medium","q":"നാഹിദ ബായിയുടെ മകൾ ആരാണ്?","qEn":"Nahida Bai","options":[{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":1},{"ml":"സൈബുന്നിസ ബായി","en":"Saibunisa Bai","c":0},{"ml":"സകീന","en":"Sakeena","c":0}]},{"band":"medium","q":"അറഫാത്ത് സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Arafath Sait","options":[{"ml":"സഫ","en":"Safa","c":1},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0},{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":0}]},{"band":"medium","q":"നൗഫൽ സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Noufal Sait","options":[{"ml":"നസ്രീൻ ബായി","en":"Nazreen Bai","c":1},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0}]},{"band":"medium","q":"മുഹ്സിൻ ഇസ്മായിലിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Mohsin Ismail","options":[{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":1},{"ml":"അറഫാത്ത് സൈത്ത്","en":"Arafath Sait","c":0},{"ml":"ഇമ്രാൻ","en":"Imran","c":0}]},{"band":"medium","q":"സഹീർ സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Zaheer Sait","options":[{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":1},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0},{"ml":"നഗീന ബായി","en":"Nageena Bai","c":0}]},{"band":"medium","q":"റയീസ മോളൂയുടെ മകൾ ആരാണ്?","qEn":"Rayeesa Moloo","options":[{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":1},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0},{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":0}]},{"band":"medium","q":"ഷിഫാൻ റഫീഖിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Shifan Rafique","options":[{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":1},{"ml":"സക്കറിയ സൈത്ത്","en":"Jackaria Sait","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"medium","q":"ഇബ്രാഹിം സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Ibrahim Sait","options":[{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":1},{"ml":"എ. ശംസുദ്ദീൻ സൈത്ത്","en":"A Shamsuddin Sait","c":0},{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":0}]},{"band":"medium","q":"സെൽമ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Selma Bai","options":[{"ml":"നസീറ ബായി","en":"Nazira Bai","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0}]},{"band":"medium","q":"നസ്രീൻ ബായിയുടെ മകൻ ആരാണ്?","qEn":"Nazreen Bai","options":[{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":1},{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":0},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0}]},{"band":"medium","q":"ആയിഷ മുഹമ്മദ് സഹീറിന്റെ അമ്മ ആരാണ്?","qEn":"Ayesha Mohamed Zaheer","options":[{"ml":"സന അമീൻ","en":"Sana Ameen","c":1},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0}]},{"band":"medium","q":"ഫരീസ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Fariza Bai","options":[{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":1},{"ml":"റോഷൻ ബായി","en":"Roshan Bai","c":0},{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":0}]},{"band":"medium","q":"ഇസ്മായിൽ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Ismail Sait","options":[{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":1},{"ml":"ഷിഫാസ് കാസിം","en":"Shifaz Kassim","c":0},{"ml":"മുഹമ്മദ് റഫീഖ്","en":"Muhammed Rafique","c":0}]},{"band":"medium","q":"സീശാൻ സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Zeeshan Sait","options":[{"ml":"നൗഷാദ് സൈത്ത്","en":"Noushad Sait","c":1},{"ml":"ഇബ്രാഹിം സൈത്ത്","en":"Ibrahim Sait","c":0},{"ml":"റയീസ് ശംസുദ്ദീൻ","en":"Rayees Shamsuddin","c":0}]},{"band":"medium","q":"ആയിഷ ബായിയുടെ അമ്മ ആരാണ്?","qEn":"Aysha Bai","options":[{"ml":"ഷക്കീല ബായി","en":"Shakeela Bai","c":1},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0},{"ml":"അതിയ്യ ഗഫൂർ","en":"Athiya Gafoor","c":0}]},{"band":"medium","q":"രേഷ്മ കാസിമിന്റെ മകൻ ആരാണ്?","qEn":"Reshma Kassim","options":[{"ml":"അമീർ","en":"Ameer","c":1},{"ml":"ഉബൈദ്","en":"Obaid","c":0},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0}]},{"band":"medium","q":"ഉബൈദിന്റെ മകൾ ആരാണ്?","qEn":"Obaid","options":[{"ml":"ഇമാൻ","en":"Eman","c":1},{"ml":"റയീസ മോളൂ","en":"Rayeesa Moloo","c":0},{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":0}]},{"band":"medium","q":"ഇമാന്റെ അമ്മ ആരാണ്?","qEn":"Eman","options":[{"ml":"സകീന","en":"Sakeena","c":1},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0},{"ml":"സഫ","en":"Safa","c":0}]},{"band":"medium","q":"റിഹാന്റെ അച്ഛൻ ആരാണ്?","qEn":"Rehan","options":[{"ml":"ബഷീർ അഹമ്മദ്","en":"Basheer Ahmed","c":1},{"ml":"മുഹമ്മദ് ഷഫീഖ് ശംസുദ്ദീൻ","en":"Mohamed Shafik Shamsuddin","c":0},{"ml":"അൽത്താഫ് സൈത്ത്","en":"Althaf Sait","c":0}]},{"band":"medium","q":"സന അമീന്റെ മകൻ ആരാണ്?","qEn":"Sana Ameen","options":[{"ml":"ഹംദാൻ മുഹമ്മദ് സഹീർ","en":"Hamdan Mohamed Zaheer","c":1},{"ml":"റിഹാൻ","en":"Rehan","c":0},{"ml":"ഇമ്രാൻ","en":"Imran","c":0}]},{"band":"medium","q":"അൽത്താഫ് സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Althaf Sait","options":[{"ml":"ഇബ്രാഹിം സൈത്ത്","en":"Ibrahim Sait","c":1},{"ml":"റിഹാൻ","en":"Rehan","c":0},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0}]},{"band":"medium","q":"അമീറിന്റെ അമ്മ ആരാണ്?","qEn":"Ameer","options":[{"ml":"രേഷ്മ കാസിം","en":"Reshma Kassim","c":1},{"ml":"സകീന","en":"Sakeena","c":0},{"ml":"ഫരീസ ബായി","en":"Fariza Bai","c":0}]},{"band":"hard","q":"നാഹിയയുടെ അമ്മ ആരാണ്?","qEn":"Nahiya","options":[{"ml":"നീന","en":"Neena","c":1},{"ml":"ഇമാൻ","en":"Eman","c":0},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0}]},{"band":"hard","q":"നഹലിന്റെ അമ്മ ആരാണ്?","qEn":"Nahal","options":[{"ml":"നീന","en":"Neena","c":1},{"ml":"സമീഹ ഷഫീഖ്","en":"Sameeha Shafik","c":0},{"ml":"സെൽമ ബായി","en":"Selma Bai","c":0}]},{"band":"hard","q":"യഹ്യയുടെ അച്ഛൻ ആരാണ്?","qEn":"Yahya","options":[{"ml":"ആദിൽ സൈത്ത്","en":"Adil Sait","c":1},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0},{"ml":"ഖുർഷീദ് സൈത്ത്","en":"Kurshid Sait","c":0}]},{"band":"hard","q":"ഷഫ്നയുടെ മകൻ ആരാണ്?","qEn":"Shafna","options":[{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":1},{"ml":"നഹൽ","en":"Nahal","c":0},{"ml":"സീശാൻ സൈത്ത്","en":"Zeeshan Sait","c":0}]},{"band":"hard","q":"നസീമ ബായിയുടെ അച്ഛൻ ആരാണ്?","qEn":"Naseema Bai","options":[{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":1},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0}]},{"band":"hard","q":"ഐസൻ സൈദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Aizan Zayd","options":[{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":1},{"ml":"ഇമ്രാൻ","en":"Imran","c":0},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0}]},{"band":"hard","q":"ലുഖ്മാൻ സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Luqman Sait","options":[{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":1},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0},{"ml":"നൗഫൽ സൈത്ത്","en":"Noufal Sait","c":0}]},{"band":"hard","q":"നുമൈറ ഫർഹാസ് സൈത്തിന്റെ അമ്മ ആരാണ്?","qEn":"Numaira Farhaz Sait","options":[{"ml":"അഞ്ജല സുൽഫിക്കർ","en":"Anjala Zulfickar","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"ആയിഷ മുഹമ്മദ് സഹീർ","en":"Ayesha Mohamed Zaheer","c":0}]},{"band":"hard","q":"ആദീന്റെ അമ്മ ആരാണ്?","qEn":"Aadheen","options":[{"ml":"ആയിഷ ബായി","en":"Aysha Bai","c":1},{"ml":"ആയിഷ ഷഫീഖ്","en":"Aisha Shafik","c":0},{"ml":"നാഹിദ ബായി","en":"Nahida Bai","c":0}]},{"band":"hard","q":"സഫിയ കെ.പി.യുടെ മകൻ ആരാണ്?","qEn":"Safiya K.P.","options":[{"ml":"നമീഷ് കെ.പി.","en":"Nameesh K.P.","c":1},{"ml":"ആദീൻ","en":"Aadheen","c":0},{"ml":"ഉബൈദ്","en":"Obaid","c":0}]},{"band":"hard","q":"ഇശാൻ സൈദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Ishan Zayd","options":[{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":1},{"ml":"റിഹാൻ","en":"Rehan","c":0},{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":0}]},{"band":"hard","q":"നദീം ജാഫർ സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Nadeem Jaffer Sait","options":[{"ml":"ഫറാസ്","en":"Faraas","c":1},{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":0},{"ml":"നമീഷ് കെ.പി.","en":"Nameesh K.P.","c":0}]},{"band":"hard","q":"നുമൈറ ഫർഹാസ് സൈത്തിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Numaira Farhaz Sait","options":[{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":1},{"ml":"മുഹ്സിൻ ഇസ്മായിൽ","en":"Mohsin Ismail","c":0},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0}]},{"band":"hard","q":"സമീറിന്റെ മകൻ ആരാണ്?","qEn":"Zameer","options":[{"ml":"സൈൻ","en":"Zain","c":1},{"ml":"സലീം സൈത്ത്","en":"Saleem Sait","c":0},{"ml":"നഹൽ","en":"Nahal","c":0}]},{"band":"hard","q":"അഞ്ജല സുൽഫിക്കറിന്റെ മകൾ ആരാണ്?","qEn":"Anjala Zulfickar","options":[{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":1},{"ml":"ഇമാൻ","en":"Eman","c":0},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0}]},{"band":"hard","q":"ഹിബ ഖുറൈശിയുടെ മകൻ ആരാണ്?","qEn":"Hiba Qureshi","options":[{"ml":"ഈസ അഹമ്മദ് ഖാൻ","en":"Isa Ahmed Khan","c":1},{"ml":"ഇശാൻ സൈദ്","en":"Ishan Zayd","c":0},{"ml":"സമീർ","en":"Zameer","c":0}]},{"band":"hard","q":"ഫർഹീന്റെ അച്ഛൻ ആരാണ്?","qEn":"Farheen","options":[{"ml":"അനീസ് സൈത്ത്","en":"Anis Sait","c":1},{"ml":"ഫർഹാസ് സാജിദ്","en":"Farhaz Sajid","c":0},{"ml":"ഇമ്രാൻ","en":"Imran","c":0}]},{"band":"hard","q":"ഫർഹാസ് സാജിദിന്റെ മകൾ ആരാണ്?","qEn":"Farhaz Sajid","options":[{"ml":"നുമൈറ ഫർഹാസ് സൈത്ത്","en":"Numaira Farhaz Sait","c":1},{"ml":"സഫ","en":"Safa","c":0},{"ml":"ആസിയ ബായി","en":"Aasiya Bai","c":0}]},{"band":"hard","q":"സലീം സൈത്തിന്റെ മകൻ ആരാണ്?","qEn":"Saleem Sait","options":[{"ml":"അനസ് സൈത്ത്","en":"Anas Sait","c":1},{"ml":"യഹ്യ","en":"Yahya","c":0},{"ml":"ഈസ അഹമ്മദ് ഖാൻ","en":"Isa Ahmed Khan","c":0}]},{"band":"hard","q":"നദീം ജാഫർ സൈത്തിന്റെ മകൾ ആരാണ്?","qEn":"Nadeem Jaffer Sait","options":[{"ml":"നുസ്ഹ","en":"Nuzha","c":1},{"ml":"സഫിയ കെ.പി.","en":"Safiya K.P.","c":0},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0}]},{"band":"hard","q":"സാറ ആസിഫിന്റെ അമ്മ ആരാണ്?","qEn":"Zara Asif","options":[{"ml":"സഹ്ല","en":"Sahla","c":1},{"ml":"നീന","en":"Neena","c":0},{"ml":"സഫിയ കെ.പി.","en":"Safiya K.P.","c":0}]},{"band":"hard","q":"സിനാൻ സൈദിന്റെ അച്ഛൻ ആരാണ്?","qEn":"Zinan Zayd","options":[{"ml":"ഷിഫാൻ റഫീഖ്","en":"Shifan Rafique","c":1},{"ml":"ഇസ്മായിൽ സൈത്ത്","en":"Ismail Sait","c":0},{"ml":"അമീർ","en":"Ameer","c":0}]},{"band":"hard","q":"സഹ്ലയുടെ മകൾ ആരാണ്?","qEn":"Sahla","options":[{"ml":"സാറ ആസിഫ്","en":"Zara Asif","c":1},{"ml":"നൂറ മുഹമ്മദ് സഹീർ","en":"Noorah Mohamed Zaheer","c":0},{"ml":"സാറ ഖുറൈശി","en":"Sarah Qureshi","c":0}]},{"band":"hard","q":"ആരിഫ് സക്കറിയയുടെ അച്ഛൻ ആരാണ്?","qEn":"Arif Zackaria","options":[{"ml":"സക്കറിയ അബ്ദുൽലത്തീഫ് സൈത്ത്","en":"Zackaria AbdulLatheef Sait","c":1},{"ml":"നയാബ് സൈത്ത്","en":"Nayab Sait","c":0},{"ml":"ഉബൈദ്","en":"Obaid","c":0}]}];

  var bar = document.getElementById("quizBar");
  var startBtn = document.getElementById("quizStart");
  var quizView = document.getElementById("quiz");
  var viewer = document.getElementById("viewer");
  var gridView = document.getElementById("grid");
  var playArea = document.getElementById("quizPlay");
  var endArea = document.getElementById("quizEnd");
  var progressEl = document.getElementById("quizProgress");
  var questionEl = document.getElementById("quizQuestion");
  var questionEnEl = document.getElementById("quizQuestionEn");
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
  var answered = false;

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
    renderQuestion();
  }

  function exitQuiz() {
    clearTimer();
    quizView.hidden = true;
    bar.hidden = false;
    viewer.hidden = false;
    window.scrollTo(0, 0);
  }

  function renderQuestion() {
    answered = false;
    var q = round[index];
    progressEl.textContent = "ചോദ്യം " + (index + 1) + " / " + round.length;
    questionEl.textContent = q.q;
    questionEnEl.textContent = q.qEn;
    feedbackEl.textContent = "";
    feedbackEl.className = "quiz-feedback";
    optionsEl.innerHTML = "";

    shuffle(q.options).forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-option";
      var ml = document.createElement("span");
      ml.textContent = opt.ml;
      var en = document.createElement("span");
      en.className = "opt-en";
      en.textContent = opt.en;
      b.appendChild(ml);
      b.appendChild(en);
      b.addEventListener("click", function () { answer(b, opt, q); });
      optionsEl.appendChild(b);
    });

    var idk = document.createElement("button");
    idk.type = "button";
    idk.className = "quiz-option quiz-idk";
    idk.textContent = "അറിയില്ല";
    idk.addEventListener("click", function () { answer(idk, null, q); });
    optionsEl.appendChild(idk);
    window.scrollTo(0, 0);
  }

  function answer(btn, opt, q) {
    if (answered) return;
    answered = true;
    var correct = null;
    q.options.forEach(function (o) { if (o.c) correct = o; });

    // Lock all buttons; paint the correct one green, a wrong pick red.
    var buttons = optionsEl.querySelectorAll("button");
    buttons.forEach(function (b) { b.disabled = true; });
    buttons.forEach(function (b) {
      var label = b.querySelector("span");
      if (label && label.textContent === correct.ml) b.classList.add("correct");
    });

    var wasRight = !!(opt && opt.c);
    if (wasRight) {
      score++;
      feedbackEl.textContent = "ശരിയാണ്! 🎉";
      feedbackEl.className = "quiz-feedback good";
    } else {
      if (opt) btn.classList.add("wrong");
      feedbackEl.textContent = (opt ? "അല്ല. " : "") + "ശരിയായ ഉത്തരം: " + correct.ml;
      feedbackEl.className = "quiz-feedback bad";
    }
    // No Next button: move on by itself (a little longer when she was wrong,
    // so she has time to read the correct answer).
    timer = setTimeout(next, wasRight ? 2600 : 4500);
  }

  function next() {
    timer = null;
    index++;
    if (index < round.length) {
      renderQuestion();
    } else {
      showEnd();
    }
  }

  function showEnd() {
    playArea.hidden = true;
    endArea.hidden = false;
    endScoreEl.textContent = round.length + " ചോദ്യങ്ങളിൽ " + score + " എണ്ണം ശരിയാക്കി";
    endNoteEl.textContent = score >= 8
      ? "അതിശയകരം! കുടുംബത്തെ നന്നായി അറിയാം!"
      : score >= 5
        ? "നന്നായി ചെയ്തു!"
        : "കുഴപ്പമില്ല, വീണ്ടും ശ്രമിക്കൂ!";
    window.scrollTo(0, 0);
  }

  startBtn.addEventListener("click", startQuiz);
  againBtn.addEventListener("click", startQuiz);
  exitBtn.addEventListener("click", exitQuiz);
  backBtn.addEventListener("click", exitQuiz);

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
