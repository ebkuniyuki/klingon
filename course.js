// The course. Each item: [Klingon, English, syllables (^ marks the stressed one), word-by-word breakdown]
// Every Klingon line is checked against the boQwI' dictionary by check.py.
const COURSE = [
{ name:"First contact", lessons:[
 { name:"Say it like you mean it", tip:"Capital letters matter in Klingon. They mark different sounds, not the start of a sentence. The ' is a letter too: a hard stop, like the break in uh-oh.", items:[
  ["Qapla'","success","Qap-^la'","Also a farewell. It wishes someone success."],
  ["nuqneH","what do you want?","nuq-^neH","The closest thing to hello. Klingons skip the small talk."],
  ["HIja'","yes","HI-^ja'","Answers a yes or no question."],
  ["ghobe'","no","gho-^be'","Answers a yes or no question. To refuse an order, say Qo' instead."],
  ["tlhIngan","Klingon (person)","tlhI-^ngan","Start with the tongue set for a t, then force air out both sides."]]},
 { name:"Understood?", tip:"Verbs wear their subject on the front. jI- is I, bI- is you. Add -be' to the end to make it not.", items:[
  ["jIyaj.","I understand.","jI-^yaj","jI- I + yaj understand"],
  ["jIyajbe'.","I don't understand.","jI-yaj-^be'","jI- I + yaj understand + -be' not"],
  ["bIyaj'a'?","Do you understand?","bI-yaj-^'a'","bI- you + yaj understand + -'a' makes it a question"],
  ["yajchu'.","Understood clearly.","yaj-^chu'","yaj understand + -chu' perfectly. Clipped military Klingon, which drops the prefix."],
  ["majQa'","well done","maj-^Qa'","maj on its own is just good. majQa' is real praise."]]},
 { name:"Who are you?", tip:"Klingon has no verb for to be. Put the pronoun after the noun and it does the job: tlhIngan jIH, Klingon I.", items:[
  ["tlhIngan jIH.","I am a Klingon.","tlhI-^ngan ^jIH","tlhIngan Klingon + jIH I"],
  ["tlhIngan jIHbe'.","I am not a Klingon.","tlhI-^ngan jIH-^be'","jIH I + -be' not"],
  ["tlhIngan SoH'a'?","Are you a Klingon?","tlhI-^ngan SoH-^'a'","SoH you + -'a' question"],
  ["tlhIngan maH!","We are Klingons!","tlhI-^ngan ^maH","maH we. In Star Trek: Discovery it is followed by taHjaj, and subtitled Remain Klingon!"],
  ["SoH 'Iv?","Who are you?","^SoH ^'Iv","SoH you + 'Iv who"]]}]},
{ name:"On the bridge", lessons:[
 { name:"Beam aboard", tip:"yI- on the front of a verb makes it a command to one person. HI- is a command to do it to me.", items:[
  ["HoD","captain","^HoD","The rank."],
  ["Duj","ship","^Duj","Also means instinct."],
  ["HIjol!","Beam me aboard!","HI-^jol","HI- do it to me + jol beam"],
  ["jolpa' yIjaH!","Go to the transporter room!","jol-^pa' yI-^jaH","jolpa' transporter room + yI- command + jaH go"],
  ["yIHotlh!","Put him on screen.","yI-^Hotlh","yI- command + Hotlh project, put on screen"]]},
 { name:"Cloak and shields", tip:"The object comes first in Klingon. So'wI' yIchu' is literally cloaking device, activate it.", items:[
  ["So'wI' yIchu'!","Engage the cloaking device!","^So'-wI' yI-^chu'","So' cloak + -wI' thing that does it, then yI- command + chu' engage"],
  ["So'wI' yIchu'Ha'!","Disengage the cloaking device!","^So'-wI' yI-^chu'-Ha'","-Ha' undoes the verb: disengage"],
  ["botjan yIchu'!","Raise shields!","bot-^jan yI-^chu'","botjan shields + yI- command + chu' engage"],
  ["may' yIghuH!","Battle alert!","^may' yI-^ghuH","may' battle + yI- command + ghuH prepare for"],
  ["yIjuntaH!","Take evasive action!","yI-^jun-taH","jun evade + -taH keep doing it"]]},
 { name:"Weapons hot", tip:"-DI' means as soon as. qara'DI': as soon as I command you.", items:[
  ["cha yIghuS!","Stand by on torpedoes!","^cha yI-^ghuS","cha torpedoes + yI- command + ghuS be ready to launch"],
  ["qara'DI' cha yIbaH!","Fire the torpedoes at my command!","qa-^ra'-DI' ^cha yI-^baH","qa- I to you + ra' command + -DI' as soon as, then torpedoes, fire them"],
  ["chay' jura'?","What are your orders?","^chay' ju-^ra'","chay' how + ju- you to us + ra' command"],
  ["nom yIghoSqu'!","Maximum speed!","^nom yI-^ghoS-qu'","nom fast + ghoS proceed + -qu' very"],
  ["numagh!","They have betrayed us!","nu-^magh","nu- they to us + magh betray"]]}]},
{ name:"Among the crew", lessons:[
 { name:"Do you speak Klingon?", tip:"Some prefixes cover two people at once. Da- is you to it, vI- is I to it.", items:[
  ["tlhIngan Hol Dajatlh'a'?","Do you speak Klingon?","tlhI-^ngan ^Hol Da-jatlh-^'a'","Hol language + Da- you to it + jatlh speak + -'a' question"],
  ["tlhIngan Hol vIghoj.","I learn Klingon.","tlhI-^ngan ^Hol vI-^ghoj","vI- I to it + ghoj learn"],
  ["tlhIngan Hol vIjatlhbe'.","I don't speak Klingon.","tlhI-^ngan ^Hol vI-jatlh-^be'","vI- I to it + jatlh speak + -be' not"],
  ["DIvI' Hol Dajatlh'a'?","Do you speak Federation Standard?","DI-^vI' ^Hol Da-jatlh-^'a'","DIvI' federation + Hol language"],
  ["QIt yIjatlh!","Speak slowly!","^QIt yI-^jatlh","QIt slowly + yI- command + jatlh speak"]]},
 { name:"Shore leave", tip:"-'e' points at the topic of the sentence. nuqDaq 'oH ...'e' is the pattern for asking where anything is.", items:[
  ["nuq 'oH ponglIj'e'?","What is your name?","^nuq ^'oH ^pong-lIj-'e'","nuq what + 'oH it + pong name + -lIj your"],
  ["qaStaH nuq?","What's happening?","^qaS-taH ^nuq","qaS happen + -taH ongoing + nuq what"],
  ["nuqDaq 'oH puchpa''e'?","Where is the bathroom?","^nuq-Daq ^'oH puch-^pa'-'e'","nuqDaq where + 'oH it + puchpa' bathroom"],
  ["nuqDaq 'oH Qe' QaQ'e'?","Where is a good restaurant?","^nuq-Daq ^'oH ^Qe' ^QaQ-'e'","Qe' restaurant + QaQ be good"],
  ["naDev tlhInganpu' tu'lu'.","There are Klingons around here.","na-^Dev tlhI-^ngan-pu' ^tu'-lu'","naDev here + tlhIngan Klingon + -pu' plural + tu'lu' there are"]]},
 { name:"Count to five", tip:"Klingons once counted in threes. The Federation made the decimal system hard to avoid.", items:[
  ["wa'","one","^wa'","Stop hard at the end."],["cha'","two","^cha'","Also a verb: to show or display."],["wej","three","^wej","Also means not yet."],["loS","four","^loS","Also a verb: to wait for."],["vagh","five","^vagh","The gh is a gargle at the back of the throat."]]},
 { name:"Count to ten", tip:"Add maH for tens: wa'maH ten, cha'maH twenty, wejmaH thirty.", items:[
  ["jav","six","^jav","Also means prisoner."],["Soch","seven","^Soch","Curl the tongue back for the S."],["chorgh","eight","^chorgh","A trilled r, then a gargled gh."],["Hut","nine","^Hut","H is the ch in Bach."],["wa'maH","ten","wa'-^maH","wa' one + maH ten"]]}]},
{ name:"The feast", lessons:[
 { name:"On the table", tip:"The show spells it gagh. In proper Klingon it is qagh, and raktajino comes from ra'taj.", items:[
  ["'Iw HIq","blood wine","^'Iw ^HIq","'Iw blood + HIq ale, wine"],
  ["qagh","gagh, serpent worms","^qagh","Best served live. As a verb, it means interrupt."],
  ["ra'taj","coffee with liquor","ra'-^taj","The drink behind the Federation's raktajino."],
  ["wornagh","warnog, Klingon ale","wor-^nagh","The Klingon ale."],
  ["ro'qegh'Iwchab","rokeg blood pie","ro'-qegh-'Iw-^chab","'Iw blood + chab pie. ro'qegh is probably an animal."]]},
 { name:"Raise a glass", tip:"-jaj turns a verb into a wish: may it be so. Toasts put the subject before the verb, which ordinary sentences don't.", items:[
  ["'IwlIj jachjaj!","May your blood scream!","^'Iw-lIj ^jach-jaj","'Iw blood + -lIj your + jach scream + -jaj may it"],
  ["tachDaq maghom.","We will meet in the cocktail lounge.","^tach-Daq ma-^ghom","tach bar + -Daq in + ma- we + ghom meet"],
  ["bIjatlh 'e' yImev. yItlhutlh!","Stop talking! Drink!","bI-^jatlh 'e' yI-^mev yI-^tlhutlh","bIjatlh you speak + 'e' that + yImev stop it, then yI- command + tlhutlh drink"],
  ["'Iw HIq yap tu'lu'be'.","Sufficient blood wine does not exist.","^'Iw ^HIq ^yap tu'-lu'-^be'","yap be enough + tu'lu'be' there is not"],
  ["bIghung'a'?","Are you hungry?","bI-ghung-^'a'","bI- you + ghung be hungry + -'a' question"]]},
 { name:"Table manners", tip:"-laH means can. Put -be' after it and you have can't: vISoplaHbe', I can't eat it.", items:[
  ["qagh Sopbe'!","He doesn't eat gagh!","^qagh Sop-^be'","Sop eat + -be' not. No prefix means he, she or it."],
  ["Dochvetlh vISoplaHbe'.","I can't eat that.","^Doch-vetlh vI-Sop-laH-^be'","Doch thing + -vetlh that + vI- I to it + Sop eat + -laH can + -be' not"],
  ["reH HIvje'lIjDaq 'Iwghargh Datu'jaj!","May you always find a bloodworm in your glass!","^reH HIv-^je'-lIj-Daq 'Iw-^ghargh Da-^tu'-jaj","reH always + HIvje' glass + 'Iwghargh bloodworm + Datu'jaj may you find it"],
  ["QuvlIjDaq yIH tu'be'lu'jaj!","May your coordinates be free of tribbles!","^Quv-lIj-Daq ^yIH ^tu'-be'-lu'-jaj","Quv coordinates + yIH tribble + tu'be'lu'jaj may there not be"]]}]},
{ name:"Curse warfare", lessons:[
 { name:"Names to call people", tip:"Klingons treat cursing as an art. There is a whole word for it: mu'qaD veS, curse warfare.", items:[
  ["petaQ","an insult, often spelled p'takh","pe-^taQ","The one you hear most on the show. No exact meaning is given."],
  ["Ha'DIbaH","animal, dog","^Ha'-DI-baH","As an insult: cur, inferior person."],
  ["yIH","tribble","^yIH","Mortal enemy of the Klingon Empire."],
  ["verengan","Ferengi","ve-re-^ngan","Klingon has no f, so Ferengi starts with a v."],
  ["ghay'cha'","a general curse","^ghay'-cha'","For when things go wrong."]]},
 { name:"Put them in their place", tip:"-qu' adds force to whatever comes before it. bImoH, you're ugly. bImoHqu', you're very ugly.", items:[
  ["bImoHqu'.","You're very ugly.","bI-moH-^qu'","bI- you + moH be ugly + -qu' very"],
  ["bIlughbe'.","You are wrong.","bI-lugh-^be'","lugh be right + -be' not"],
  ["bIjatlh 'e' yImev!","Shut up!","bI-^jatlh 'e' yI-^mev","Literally: you speak, stop that"],
  ["naDevvo' yIghoS!","Go away!","na-^Dev-vo' yI-^ghoS","naDev here + -vo' away from + yIghoS go"],
  ["jISaHbe'.","I don't care.","jI-SaH-^be'","jI- I + SaH care + -be' not"]]},
 { name:"Fighting words", tip:"-bogh makes a describing clause. Dejpu'bogh Hov: a star which has collapsed.", items:[
  ["Hab SoSlI' Quch!","Your mother has a smooth forehead!","^Hab SoS-^lI' ^Quch","Hab be smooth + SoS mother + -lI' your + Quch forehead"],
  ["veQDuj 'oH DujlIj'e'.","Your ship is a garbage scow.","veQ-^Duj ^'oH ^Duj-lIj-'e'","veQ garbage + Duj ship + 'oH it + DujlIj your ship"],
  ["Dejpu'bogh Hov rur qablIj!","Your face looks like a collapsed star!","^Dej-pu'-bogh ^Hov ^rur ^qab-lIj","Dejpu'bogh which has collapsed + Hov star + rur resemble + qablIj your face"],
  ["notlh tonSaw'lIj.","Your argument is invalid.","^notlh ton-^Saw'-lIj","Literally: your fighting technique is obsolete"]]}]},
{ name:"Honor and battle", lessons:[
 { name:"What matters", tip:"-wI' turns a verb into the one who does it. Suv is fight, SuvwI' is a warrior.", items:[
  ["batlh","honor","^batlh","Also works as with honor in a sentence."],
  ["yay","victory","^yay","Rhymes with why."],
  ["jagh","enemy","^jagh","Ends in the gargled gh."],
  ["SuvwI'","warrior","^Suv-wI'","Suv fight + -wI' one who does"],
  ["betleH","bat'leth","bet-^leH","The curved sword. bat'leth is the show's spelling."]]},
 { name:"No surrender", tip:"-chugh means if. bIjeghbe'chugh: if you don't surrender.", items:[
  ["jeghbe' tlhInganpu'.","Klingons do not surrender.","jegh-^be' tlhI-^ngan-pu'","jegh surrender + -be' not + tlhInganpu' Klingons. The subject comes last."],
  ["bIjeghbe'chugh vaj bIHegh!","Surrender or die!","bI-jegh-^be'-chugh ^vaj bI-^Hegh","Literally: if you don't surrender, then you die"],
  ["may' vIloS.","I await battle.","^may' vI-^loS","From the Rite of Ascension, in The Icarus Factor."],
  ["DaHjaj SuvwI''e' jIH.","Today I am a warrior.","DaH-^jaj ^Suv-wI'-'e' ^jIH","DaHjaj today + SuvwI' warrior + jIH I. A Rite of Ascension line."],
  ["yIlop! wa'leS chaq maHegh!","Celebrate! Tomorrow we may die!","yI-^lop wa'-^leS ^chaq ma-^Hegh","lop celebrate + wa'leS tomorrow + chaq perhaps + maHegh we die"]]},
 { name:"A good day to die", tip:"-lu' means someone unnamed does it. Heghlu'meH: in order for one to die.", items:[
  ["Heghlu'meH QaQ jajvam.","It is a good day to die.","^Hegh-lu'-meH ^QaQ ^jaj-vam","Hegh die + -lu' one + -meH for + QaQ be good + jajvam this day"],
  ["bortaS bIr jablu'DI' reH QaQqu' nay'.","Revenge is a dish which is best served cold.","bor-^taS ^bIr ^jab-lu'-DI' ^reH QaQ-^qu' ^nay'","bortaS bIr cold revenge + jablu'DI' when served + reH always + QaQqu' very good + nay' dish"],
  ["batlh Daqawlu'taH.","You will be remembered with honor.","^batlh Da-^qaw-lu'-taH","batlh with honor + qaw remember + -lu' someone + -taH on and on"],
  ["batlh bIHeghjaj.","May you die well.","^batlh bI-^Hegh-jaj","batlh with honor + bIHegh you die + -jaj may it be"],
  ["not lay'Ha' tlhIngan.","No Klingon ever breaks his word.","^not ^lay'-Ha' tlhI-^ngan","not never + lay' keep a promise + -Ha' undone + tlhIngan Klingon"]]}]},
{ name:"House and family", lessons:[
 { name:"Your House", tip:"Klingon has two words for your. -lI' is for beings that can speak, -lIj for everything else. vavlI' is your father, DujlIj is your ship.", items:[
  ["vav","father","^vav","The v is an ordinary English v."],
  ["SoS","mother","^SoS","Handle with care. See curse warfare."],
  ["puqloD","son","puq-^loD","puq child + loD male"],
  ["puqbe'","daughter","puq-^be'","puq child + be' female"],
  ["qorDu'","family","qor-^Du'","tuq is the wider House."]]},
 { name:"Loyalty", tip:"cho- is you to me and qa- is I to you. You can say a whole sentence in one word: qavan, I salute you.", items:[
  ["qavan!","I salute you!","qa-^van","qa- I to you + van salute"],
  ["choquvmoH.","You honor me.","cho-^quv-moH","cho- you to me + quv be honored + -moH cause"],
  ["reH tay' ghot tuqDaj je.","One is always of his tribe.","^reH ^tay' ^ghot ^tuq-Daj ^je","reH always + tay' be together + ghot person + tuqDaj his House + je and"],
  ["pInaDqu' tuqlIj wInaDqu' je.","Glory to you and your House.","pI-naD-^qu' ^tuq-lIj wI-naD-^qu' ^je","pI- we to you + naD praise + tuqlIj your House + wI- we to it + je also"],
  ["'IwlIj ghogh yIQoy.","Listen to the voice of your blood.","^'Iw-lIj ^ghogh yI-^Qoy","'IwlIj your blood + ghogh voice + yIQoy hear it"]]},
 { name:"Father and son", tip:"Possession is simple: owner first, thing second. qeylIS qa' is the spirit of Kahless.", items:[
  ["reH DuSIgh vavlI'.","Your father is a part of you always.","^reH Du-^SIgh vav-^lI'","Literally: your father always influences you"],
  ["SoHDaq qeylIS qa' yInjaj.","May the spirit of Kahless live within you.","^SoH-Daq qey-^lIS ^qa' ^yIn-jaj","SoHDaq in you + qeylIS Kahless + qa' spirit + yInjaj may it live"],
  ["reH tlhInganpu' taHjaj!","Klingons forever!","^reH tlhI-^ngan-pu' ^taH-jaj","reH always + tlhInganpu' Klingons + taHjaj may they continue"],
  ["qoSlIj DatIvjaj!","Happy birthday!","^qoS-lIj Da-^tIv-jaj","Literally: may you enjoy your birthday"]]}]},
{ name:"The final frontier", lessons:[
 { name:"In the original Klingon", tip:"You have not experienced Shakespeare until you have read him in the original. Now you can manage four syllables of it.", items:[
  ["taH pagh taHbe'.","To be or not to be.","^taH ^pagh taH-^be'","taH continue + pagh or + taHbe' not continue"],
  ["yIn nI' yISIQ 'ej yIchep!","Live long and prosper!","^yIn ^nI' yI-^SIQ ^'ej yI-^chep","yIn nI' long life + yISIQ endure it + 'ej and + yIchep prosper"],
  ["veH Qav 'oH logh'e'","Space: the final frontier","^veH ^Qav ^'oH ^logh-'e'","veH boundary + Qav be final + 'oH it + logh space"],
  ["'entepray' yIghoS.","Follow the Enterprise.","'en-te-^pray' yI-^ghoS","'entepray' Enterprise + yIghoS follow it"]]},
 { name:"The trial", exam:true, tip:"Twenty questions from the whole course. No new words. Five shields.", items:[]}]}
];
if (typeof module !== "undefined") module.exports = COURSE;
