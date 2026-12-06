// आजचा सुविचार — 60 well-known sayings of Maharashtra's saints.
// One is shown per day (same on the Home screen and in the daily notification),
// cycling through the list every 60 days.
// Each entry: [Marathi text, English meaning, saint key]

export const SAINTS = {
  tukaram: { mr: "संत तुकाराम महाराज", en: "Sant Tukaram Maharaj" },
  dnyaneshwar: { mr: "संत ज्ञानेश्वर महाराज", en: "Sant Dnyaneshwar Maharaj" },
  namdev: { mr: "संत नामदेव महाराज", en: "Sant Namdev Maharaj" },
  eknath: { mr: "संत एकनाथ महाराज", en: "Sant Eknath Maharaj" },
  ramdas: { mr: "समर्थ रामदास स्वामी", en: "Samarth Ramdas Swami" },
  muktabai: { mr: "संत मुक्ताबाई", en: "Sant Muktabai" },
  janabai: { mr: "संत जनाबाई", en: "Sant Janabai" },
  chokhamela: { mr: "संत चोखामेळा", en: "Sant Chokhamela" },
  savata: { mr: "संत सावता माळी", en: "Sant Savata Mali" },
  bahinabai: { mr: "संत बहिणाबाई", en: "Sant Bahinabai" },
  sai: { mr: "श्री साईबाबा, शिर्डी", en: "Shri Sai Baba of Shirdi" },
  swami: { mr: "श्री स्वामी समर्थ, अक्कलकोट", en: "Shri Swami Samarth of Akkalkot" },
  gajanan: { mr: "श्री गजानन महाराज, शेगाव", en: "Shri Gajanan Maharaj of Shegaon" },
  gadge: { mr: "संत गाडगे बाबा", en: "Sant Gadge Baba" },
  tukdoji: { mr: "राष्ट्रसंत तुकडोजी महाराज", en: "Rashtrasant Tukdoji Maharaj" },
};

const RAW = [
  // संत तुकाराम महाराज
  ["वृक्षवल्ली आम्हां सोयरीं वनचरें । पक्षीही सुस्वरें आळविती ॥", "Trees, creepers and forest creatures are our kin; even the birds sing sweetly to us.", "tukaram"],
  ["जे का रंजले गांजले । त्यांसी म्हणे जो आपुले ॥ तो चि साधु ओळखावा । देव तेथें चि जाणावा ॥", "One who embraces the suffering and troubled as his own is a true saint; know that God lives there.", "tukaram"],
  ["बोले तैसा चाले । त्याची वंदावी पाउलें ॥", "Bow to the feet of the one who lives as he speaks.", "tukaram"],
  ["आनंदाचे डोहीं आनंद तरंग । आनंदचि अंग आनंदाचें ॥", "In the lake of bliss rise waves of bliss; bliss is the very form of bliss.", "tukaram"],
  ["असाध्य तें साध्य करितां सायास । कारण अभ्यास तुका म्हणे ॥", "With sincere effort even the impossible becomes possible; practice is the key, says Tuka.", "tukaram"],
  ["शुद्ध बीजापोटीं । फळें रसाळ गोमटीं ॥", "From a pure seed grow sweet and beautiful fruits.", "tukaram"],
  ["मन करा रे प्रसन्न । सर्व सिद्धीचें कारण ॥", "Keep your mind joyful; it is the source of every success.", "tukaram"],
  ["सुख पाहतां जवापाडें । दुःख पर्वताएवढें ॥", "Worldly happiness is as small as a grain; sorrow is as big as a mountain.", "tukaram"],
  ["ठेविलें अनंतें तैसेंचि राहावें । चित्तीं असों द्यावें समाधान ॥", "Live as the Lord has placed you, and keep contentment in your heart.", "tukaram"],
  ["नाहीं निर्मळ जीवन । काय करील साबण ॥", "If the life within is not pure, what can soap do?", "tukaram"],
  ["पुण्य परउपकार पाप ते परपीडा । आणिक नाहीं जोडा दुजा यासी ॥", "Helping others is virtue, hurting others is sin; there is no truer pair than this.", "tukaram"],
  ["जेथें जातों तेथें तूं माझा सांगाती । चालविसी हातीं धरोनियां ॥", "Wherever I go, You are my companion, leading me by the hand.", "tukaram"],
  ["आम्हां घरीं धन शब्दांचींच रत्नें । शब्दांचींच शस्त्रें यत्न करूं ॥", "Our only wealth is jewels of words; with words as our tools we strive.", "tukaram"],
  ["दया क्षमा शांति । तेथें देवाची वसती ॥", "Where there is compassion, forgiveness and peace, there God resides.", "tukaram"],
  ["तुका म्हणे उगी राहावें । जें जें होईल तें तें पाहावें ॥", "Says Tuka: stay calm, and simply watch whatever comes to pass.", "tukaram"],
  ["लहानपण देगा देवा । मुंगी साखरेचा रवा ॥", "O God, give me humility; the tiny ant gets the grain of sugar.", "tukaram"],
  ["साधुसंत येती घरा । तोचि दिवाळी दसरा ॥", "The day saints visit our home is our Diwali and Dasara.", "tukaram"],
  ["हेंचि दान देगा देवा । तुझा विसर न व्हावा ॥", "Grant me only this gift, O God: may I never forget You.", "tukaram"],
  ["कुळी कन्या पुत्र होती जे सात्विक । तयाचा हरिख वाटे देवा ॥", "When virtuous children are born in a family, even God rejoices.", "tukaram"],
  ["काळ सारावा चिंतनें । एकांतवासी गंगास्नानें । देवाचिया पूजनें । प्रदक्षिणा तुळसीच्या ॥", "Spend time in contemplation and solitude, in holy bathing, worship of God and circling the Tulsi.", "tukaram"],

  // संत ज्ञानेश्वर महाराज
  ["जो जें वांछील तो तें लाहो । प्राणिजात ॥", "May every living being receive what it truly longs for.", "dnyaneshwar"],
  ["दुरितांचें तिमिर जावो । विश्व स्वधर्मसूर्यें पाहो ॥", "May the darkness of wrongdoing vanish, and the world see the sun of righteous duty.", "dnyaneshwar"],
  ["जे खळांची व्यंकटी सांडो । तयां सत्कर्मीं रती वाढो ॥", "May the wicked give up their crookedness and grow to love good deeds.", "dnyaneshwar"],
  ["भूतां परस्परें जडो । मैत्र जीवांचें ॥", "May all beings be bound together in friendship.", "dnyaneshwar"],
  ["किंबहुना सर्वसुखीं । पूर्ण होऊनि तिहीं लोकीं ॥", "May all three worlds be filled with every kind of happiness.", "dnyaneshwar"],
  ["अवघाचि संसार सुखाचा करीन । आनंदें भरीन तिन्ही लोक ॥", "I will make the whole of life happy and fill the three worlds with joy.", "dnyaneshwar"],
  ["देवाचिये द्वारीं उभा क्षणभरी । तेणें मुक्ति चारी साधियेल्या ॥", "Standing even a moment at God's door, one gains all four kinds of liberation.", "dnyaneshwar"],
  ["हरि मुखें म्हणा हरि मुखें म्हणा । पुण्याची गणना कोण करी ॥", "Chant Hari's name with your lips; who can count the merit it brings?", "dnyaneshwar"],
  ["आजि सोनियाचा दिनु । वर्षे अमृताचा घनु ॥", "Today is a golden day; a cloud of nectar is raining down.", "dnyaneshwar"],
  ["रूप पाहतां लोचनीं । सुख जालें वो साजणी ॥", "Seeing the Lord's form with my own eyes, my heart filled with joy.", "dnyaneshwar"],
  ["माझा मराठाचि बोलु कवतिकें । परि अमृतातेंहि पैजा जिंके ॥", "My Marathi speech is so sweet that it can win a wager even against nectar.", "dnyaneshwar"],
  ["दशेची वाट न पाहता । वयसेचिया गावा न येता । बालपणीच सर्वज्ञता । वरी तयातें ॥", "Without waiting for age or maturity, true wisdom can bloom even in childhood.", "dnyaneshwar"],

  // संत नामदेव महाराज
  ["नाचूं कीर्तनाचे रंगीं । ज्ञानदीप लावूं जगीं ॥", "Let us dance in the joy of kirtan and light the lamp of knowledge in the world.", "namdev"],

  // संत एकनाथ महाराज
  ["माझें माहेर पंढरी । आहे भिवरेच्या तीरीं ॥", "Pandharpur on the banks of the Bhima is my true home.", "eknath"],
  ["कोटी जन्माची पुण्यसंपत्ती । जरी गांठी असेल आइती । तै जोडे माझ्या संतांची संगती । सत्संगें भक्ती उल्हासे ॥", "Only with the merit of countless births does one gain the company of saints; in their company devotion blossoms.", "eknath"],

  // समर्थ रामदास स्वामी
  ["मना सज्जना भक्तिपंथेंचि जावें । तरी श्रीहरी पाविजे तो स्वभावें ॥", "O good mind, walk the path of devotion, and you will naturally reach Shri Hari.", "ramdas"],
  ["जनीं निंद्य तें सर्व सोडूनि द्यावें । जनीं वंद्य तें सर्व भावें करावें ॥", "Give up all that is shameful; do wholeheartedly all that is worthy of respect.", "ramdas"],
  ["प्रभातें मनीं राम चिंतीत जावा । पुढें वैखरी राम आधीं वदावा ॥", "At dawn, think of Ram first; let His name be the first word you speak.", "ramdas"],
  ["जगीं सर्व सुखी असा कोण आहे । विचारीं मना तूंचि शोधूनि पाहें ॥", "Who in this world is entirely happy? Think, O mind, and search for yourself.", "ramdas"],
  ["मना चंदनाचे परी त्वां झिजावें । परी अंतरीं सज्जना नीववावें ॥", "Like sandalwood, wear yourself out in service, yet bring coolness to good hearts.", "ramdas"],
  ["नको रे मना क्रोध हा खेदकारी । नको रे मना काम नाना विकारी ॥", "O mind, avoid anger, it only brings grief; avoid desire, it breeds many faults.", "ramdas"],
  ["सदा सर्वदा योग तुझा घडावा । तुझे कारणीं देह माझा पडावा ॥", "May I be united with You always, and may this body be spent in Your service.", "ramdas"],
  ["केल्यानें होत आहे रे । आधीं केलेंचि पाहिजे ॥", "Things get done by doing; first, you must begin.", "ramdas"],
  ["यत्न तो देव जाणावा ।", "Know that sincere effort is itself God.", "ramdas"],
  ["मरावें परी कीर्तिरूपें उरावें ।", "We all must die, but live on through good deeds.", "ramdas"],
  ["दिसामाजीं काहीतरी तें लिहावें । प्रसंगीं अखंडित वाचीत जावें ॥", "Write something every day, and keep reading always.", "ramdas"],

  // संत मुक्ताबाई, जनाबाई, चोखामेळा, सावता माळी, बहिणाबाई
  ["विश्व रागें झालें वन्ही । संतें सुखें व्हावें पाणी ॥", "When the world burns with anger, the saint should become cool water.", "muktabai"],
  ["दळितां कांडितां । तुज गाईन अनंता ॥", "Even while grinding and pounding grain, I will sing of You, O Infinite One.", "janabai"],
  ["ऊंस डोंगा परी रस नोहे डोंगा । काय भुललासी वरलिया रंगा ॥", "The sugarcane may be crooked, but its juice is not; why be fooled by outward looks?", "chokhamela"],
  ["कांदा मुळा भाजी । अवघी विठाई माझी ॥", "Onion, radish and greens — all of it is my Vitthal.", "savata"],
  ["संतकृपा झाली । इमारत फळा आली ॥", "By the grace of the saints, the temple of devotion was completed.", "bahinabai"],

  // श्री साईबाबा, श्री स्वामी समर्थ, श्री गजानन महाराज
  ["श्रद्धा आणि सबुरी ।", "Faith and patience.", "sai"],
  ["सबका मालिक एक ।", "There is one Master of all.", "sai"],
  ["भिऊ नकोस, मी तुझ्या पाठीशी आहे ।", "Do not fear, I am always behind you.", "swami"],
  ["गण गण गणांत बोते ।", "The Divine is present in every being.", "gajanan"],

  // संत गाडगे बाबा
  ["भुकेलेल्यांना अन्न, तहानलेल्यांना पाणी, उघड्यानागड्यांना वस्त्र द्या ।", "Give food to the hungry, water to the thirsty and clothes to those who have none.", "gadge"],
  ["गरीब मुलामुलींना शिक्षणासाठी मदत करा ।", "Help poor children get an education.", "gadge"],
  ["देव दगडात नाही, देव माणसात आहे ।", "God is not in stone; God is in human beings.", "gadge"],

  // राष्ट्रसंत तुकडोजी महाराज
  ["राजास जी महालीं सौख्यें कधी मिळालीं । ती सर्व प्राप्त झालीं या झोपडींत माझ्या ॥", "The joys a king never found in his palace, I have found in my humble hut.", "tukdoji"],
  ["गाव हा विश्वाचा नकाशा ।", "The village is a map of the whole world.", "tukdoji"],
];

export const SUVICHAR = RAW.map(([mr, en, saint], i) => ({ id: i + 1, mr, en, saint }));

const DAY_MS = 24 * 60 * 60 * 1000;

// Index of the suvichar for a given local calendar day. Counts whole days since
// 1 Jan 1970 so the cycle never jumps at New Year.
export function getSuvicharIndex(date = new Date()) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
  return Number.isFinite(day) ? day % SUVICHAR.length : 0;
}

export function getSuvicharForDate(date = new Date(), lang = "mr") {
  const item = SUVICHAR[getSuvicharIndex(date)];
  const isEn = lang === "en";
  return {
    id: item.id,
    text: item.mr, // the original Marathi words are always shown
    meaning: isEn ? item.en : null, // English users also get the meaning
    author: SAINTS[item.saint][isEn ? "en" : "mr"],
  };
}
