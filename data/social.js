/* Grade 9 – Social sciences, languages & ICT
   Format: { t: topic, q: question, o: [RIGHT answer first, wrong, wrong, wrong], e: explanation } */
window.TEMARI = window.TEMARI || { subjects: [] };

TEMARI.subjects.push({
  id: "english",
  name: "English",
  icon: "📚",
  color: "#ec4899",
  blurb: "Grammar, vocabulary & reading skills",
  questions: [
    { t: "Vocabulary", q: "Choose the word closest in meaning to 'enormous'.", o: ["Huge", "Tiny", "Ancient", "Narrow"], e: "'Enormous' means very large, so its synonym is 'huge'." },
    { t: "Vocabulary", q: "Choose the opposite of 'generous'.", o: ["Stingy", "Kind", "Giving", "Friendly"], e: "A generous person gives freely. A stingy person is unwilling to give." },
    { t: "Vocabulary", q: "What does the idiom 'break the ice' mean?", o: ["To make people feel relaxed at the start of a meeting", "To destroy something cold", "To end a friendship", "To make a serious mistake"], e: "You 'break the ice' when you say or do something that eases the tension between people who have just met." },
    { t: "Vocabulary", q: "Which word is spelled correctly?", o: ["Necessary", "Neccessary", "Necesary", "Neccesary"], e: "Memory trick: one Collar, two Sleeves: 1 'c' and 2 's's in 'necessary'." },
    { t: "Tenses", q: "She ___ to school every day.", o: ["goes", "go", "going", "gone"], e: "For a daily habit, use the simple present. With he/she/it, add -s/-es: 'goes'." },
    { t: "Tenses", q: "I have already ___ my homework.", o: ["finished", "finish", "finishing", "finishes"], e: "The present perfect is have/has + past participle: 'have finished'." },
    { t: "Tenses", q: "I have lived in Addis Ababa ___ 2015.", o: ["since", "for", "from", "at"], e: "Use 'since' with a starting point in time and 'for' with a length of time (for 10 years)." },
    { t: "Grammar", q: "Change to the passive voice: 'The teacher marked the papers.'", o: ["The papers were marked by the teacher.", "The papers are marked by the teacher.", "The teacher was marked by the papers.", "The papers marked the teacher."], e: "The object becomes the subject, and we use was/were + past participle for the past tense." },
    { t: "Grammar", q: "Change to reported speech: He said, \"I am tired.\"", o: ["He said that he was tired.", "He said that I am tired.", "He said that he is tire.", "He says he was tired yesterday."], e: "In reported speech, the pronoun changes (I → he) and the tense moves back (am → was)." },
    { t: "Grammar", q: "If I ___ rich, I would travel around the world.", o: ["were", "am", "will be", "had been being"], e: "The second conditional uses If + past simple ('were' for all subjects in formal English), then would + verb." },
    { t: "Grammar", q: "Neither the students nor the teacher ___ present.", o: ["was", "were", "are", "have been"], e: "With 'neither…nor', the verb agrees with the nearer subject. 'Teacher' is singular, so use 'was'." },
    { t: "Grammar", q: "This book is ___ than that one.", o: ["more interesting", "most interesting", "interestinger", "more interestinger"], e: "Long adjectives form the comparative with 'more': more interesting." },
    { t: "Grammar", q: "You are a student, ___?", o: ["aren't you", "are you", "isn't it", "don't you"], e: "A positive statement takes a negative question tag that uses the same verb: are → aren't you?" },
    { t: "Grammar", q: "Identify the adverb: 'She sings beautifully.'", o: ["beautifully", "She", "sings", "There is no adverb"], e: "'Beautifully' describes how she sings, so it modifies the verb. Many adverbs end in -ly." },
    { t: "Grammar", q: "Which is a compound sentence?", o: ["I wanted to go out, but it was raining.", "Because it was raining.", "The tall boy ran quickly.", "When I arrived home."], e: "A compound sentence joins two independent clauses with a conjunction such as and, but or so." },
    { t: "Grammar", q: "What is the plural of 'child'?", o: ["children", "childs", "childes", "childrens"], e: "'Child' has an irregular plural: 'children'." }
  ]
});

TEMARI.subjects.push({
  id: "geography",
  name: "Geography",
  icon: "🌍",
  color: "#0ea5e9",
  blurb: "Ethiopia's land, climate, maps & the Earth",
  questions: [
    { t: "Physical Geography of Ethiopia", q: "What is the highest mountain in Ethiopia?", o: ["Ras Dashen", "Mount Entoto", "Mount Zuqualla", "Mount Batu"], e: "Ras Dashen (about 4,550 m) is in the Simien Mountains of northern Ethiopia." },
    { t: "Physical Geography of Ethiopia", q: "The lowest part of Ethiopia, far below sea level, is the…", o: ["Danakil (Afar) Depression", "Ogaden plateau", "Gambela plain", "Lake Tana basin"], e: "The Danakil Depression drops to about 125 m below sea level. It is one of the hottest places on Earth." },
    { t: "Physical Geography of Ethiopia", q: "What is the largest lake in Ethiopia?", o: ["Lake Tana", "Lake Abaya", "Lake Ziway", "Lake Hawassa"], e: "Lake Tana, in the north-west, is Ethiopia's largest lake." },
    { t: "Physical Geography of Ethiopia", q: "The Abay (Blue Nile) river flows out of…", o: ["Lake Tana", "Lake Abaya", "Lake Chamo", "Lake Abbe"], e: "The Abay leaves Lake Tana near Bahir Dar and later joins the White Nile at Khartoum." },
    { t: "Physical Geography of Ethiopia", q: "Which Ethiopian river never reaches the sea and ends in Lake Abbe?", o: ["Awash", "Abay", "Baro", "Tekeze"], e: "The Awash is an inland drainage river. It ends in Lake Abbe on the border with Djibouti." },
    { t: "Physical Geography of Ethiopia", q: "The Great Rift Valley divides the Ethiopian highlands into…", o: ["the north-western and south-eastern highlands", "the northern and southern lowlands", "eastern and western deserts", "three equal plateaus"], e: "The Rift runs from north-east to south-west, separating the two big highland blocks." },
    { t: "Climate of Ethiopia", q: "The traditional climate zone 'Woina Dega' is found at about which altitude?", o: ["1,500 – 2,300 m", "Below 500 m", "500 – 1,500 m", "Above 3,200 m"], e: "Bereha (< 500 m), Kolla (500–1,500), Woina Dega (1,500–2,300), Dega (2,300–3,200), Wurch (> 3,200 m)." },
    { t: "Climate of Ethiopia", q: "Ethiopia's main rainy season, from about June to September, is called…", o: ["Kiremt", "Bega", "Belg", "Tseday"], e: "Kiremt is the long rainy season, Belg is the short rains and Bega is the dry season." },
    { t: "Climate of Ethiopia", q: "Why are the Ethiopian highlands cool even though Ethiopia is near the Equator?", o: ["Because of their high altitude", "Because they are near the sea", "Because they get no sunlight", "Because of strong ocean currents"], e: "Temperature falls by about 6.5 °C for every 1,000 m you go up, so high places stay cool." },
    { t: "Maps and Location", q: "Ethiopia is located in which part of Africa?", o: ["The Horn of Africa", "West Africa", "Southern Africa", "North Africa (Maghreb)"], e: "Ethiopia lies in the Horn of Africa, a peninsula in East Africa." },
    { t: "Maps and Location", q: "The line of 0° latitude is called the…", o: ["Equator", "Prime Meridian", "Tropic of Cancer", "International Date Line"], e: "Latitudes measure distance north or south of the Equator." },
    { t: "Maps and Location", q: "The Prime Meridian (0° longitude) passes through…", o: ["Greenwich, England", "Addis Ababa, Ethiopia", "Cairo, Egypt", "New York, USA"], e: "Longitudes are measured east and west of the Greenwich meridian." },
    { t: "Maps and Location", q: "On a map with a scale of 1:50,000, 1 cm represents…", o: ["0.5 km", "5 km", "50 km", "500 m²"], e: "1 cm = 50,000 cm = 500 m = 0.5 km on the ground." },
    { t: "The Earth", q: "The Earth turns 360° in 24 hours. How many degrees does it turn in one hour?", o: ["15°", "24°", "10°", "30°"], e: "360° ÷ 24 h = 15° per hour. This is why time zones are about 15° of longitude wide." },
    { t: "The Earth", q: "In which layer of the atmosphere does most weather happen?", o: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], e: "The troposphere is the lowest layer. It holds most of the water vapour, clouds and weather." },
    { t: "The Earth", q: "What is the largest ocean on Earth?", o: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], e: "The Pacific covers about a third of the Earth's surface." }
  ]
});

TEMARI.subjects.push({
  id: "history",
  name: "History",
  icon: "🏛️",
  color: "#b45309",
  blurb: "Human origins, ancient civilisations & early Ethiopia",
  questions: [
    { t: "Human Origins", q: "The famous fossil 'Lucy' (Dinkinesh) was found in 1974 in which region of Ethiopia?", o: ["Afar (Hadar)", "Tigray (Aksum)", "Amhara (Lalibela)", "Oromia (Bale)"], e: "Lucy, an Australopithecus afarensis about 3.2 million years old, was found at Hadar in the Afar region." },
    { t: "Human Origins", q: "Lucy belongs to which species?", o: ["Australopithecus afarensis", "Homo sapiens", "Homo erectus", "Ardipithecus ramidus"], e: "The species name 'afarensis' comes from the Afar region where it was found." },
    { t: "Human Origins", q: "The 'Old Stone Age' is also called the…", o: ["Paleolithic Age", "Neolithic Age", "Iron Age", "Bronze Age"], e: "Paleo = old, lithic = stone. Neolithic means 'New Stone Age'." },
    { t: "Human Origins", q: "The Neolithic Revolution is best known for the start of…", o: ["farming and the domestication of animals", "the use of iron weapons", "writing on paper", "industrial factories"], e: "People moved from hunting and gathering to farming and settled village life." },
    { t: "Ancient Civilisations", q: "Mesopotamia, 'the land between two rivers', lay between the…", o: ["Tigris and Euphrates", "Nile and Congo", "Indus and Ganges", "Awash and Abay"], e: "Mesopotamia, in modern Iraq, was one of the earliest civilisations." },
    { t: "Ancient Civilisations", q: "Cuneiform writing was developed by the…", o: ["Sumerians", "Egyptians", "Romans", "Chinese"], e: "The Sumerians of Mesopotamia pressed wedge-shaped marks into clay tablets." },
    { t: "Ancient Civilisations", q: "Ancient Egyptian civilisation grew up along which river?", o: ["The Nile", "The Euphrates", "The Niger", "The Zambezi"], e: "The Nile's yearly floods gave Egypt fertile soil for farming." },
    { t: "Ancient Civilisations", q: "Which ancient Greek city-state was famous for its strong military training?", o: ["Sparta", "Athens", "Corinth", "Troy"], e: "Spartan boys began military training at about age 7. Athens was known for democracy and philosophy." },
    { t: "Ancient Ethiopia", q: "Which pre-Aksumite site is famous for its ancient stone temple?", o: ["Yeha", "Gondar", "Harar", "Debre Berhan"], e: "The Great Temple of Yeha in Tigray is thought to date from around the 7th century BC." },
    { t: "Ancient Ethiopia", q: "Which ancient Ethiopian kingdom is famous for its giant stone obelisks (stelae)?", o: ["Aksum", "Zagwe", "Gondar", "Shewa"], e: "The Aksumite kingdom raised huge carved stelae, which are now a UNESCO World Heritage Site." },
    { t: "Ancient Ethiopia", q: "What was the main Red Sea port of the Aksumite kingdom?", o: ["Adulis", "Massawa", "Zeila", "Djibouti"], e: "Adulis linked Aksum to trade with Rome, Egypt, Arabia and India." },
    { t: "Ancient Ethiopia", q: "Which Aksumite king made Christianity the state religion in the 4th century AD?", o: ["King Ezana", "King Kaleb", "King Lalibela", "Emperor Tewodros"], e: "King Ezana converted, influenced by Frumentius, around the 330s AD. His coins changed from crescent symbols to the cross." },
    { t: "Ancient Ethiopia", q: "Around 615 AD, early followers of the Prophet Muhammad found refuge in Aksum. This is known as the…", o: ["First Hijra", "Battle of Adwa", "Zemene Mesafint", "Scramble for Africa"], e: "The Aksumite king (al-Najashi) welcomed and protected them, a famous example of tolerance." },
    { t: "Medieval Ethiopia", q: "The rock-hewn churches of Lalibela were built under which dynasty?", o: ["Zagwe dynasty", "Aksumite dynasty", "Solomonic dynasty of Gondar", "Ottoman dynasty"], e: "King Lalibela of the Zagwe dynasty (around the 12th–13th centuries) built the churches." },
    { t: "Ancient Ethiopia", q: "Ge'ez is important in Ethiopian history because it was…", o: ["the written language of Aksum and the church", "a type of ancient coin", "the name of a river", "a Zagwe king"], e: "Ge'ez script developed in Aksum and is the base of the Amharic, Tigrinya and other alphabets." }
  ]
});

TEMARI.subjects.push({
  id: "citizenship",
  name: "Citizenship",
  icon: "⚖️",
  color: "#8b5cf6",
  blurb: "Constitution, democracy, rights & responsibilities",
  questions: [
    { t: "Constitution and Government", q: "What is the supreme (highest) law of Ethiopia?", o: ["The FDRE Constitution", "The Civil Code", "Regional laws", "The Criminal Code"], e: "Article 9 of the FDRE Constitution says the Constitution is the supreme law of the land." },
    { t: "Constitution and Government", q: "In which year (G.C.) was the FDRE Constitution adopted?", o: ["1994", "1974", "1987", "2005"], e: "It was adopted in December 1994 and came into force in August 1995." },
    { t: "Constitution and Government", q: "Which body has the power to interpret the FDRE Constitution?", o: ["House of Federation", "House of Peoples' Representatives", "Council of Ministers", "Federal Supreme Court"], e: "Under the FDRE Constitution, the House of Federation interprets the Constitution, advised by the Council of Constitutional Inquiry." },
    { t: "Constitution and Government", q: "Which branch of government makes laws?", o: ["Legislative", "Executive", "Judicial", "Military"], e: "The legislature makes laws, the executive carries them out and the judiciary applies and interprets them." },
    { t: "Constitution and Government", q: "In Ethiopia's parliamentary system, the head of government is the…", o: ["Prime Minister", "President", "Speaker of the House", "Chief Justice"], e: "The Prime Minister leads the government. The President is the head of state, a mostly ceremonial role." },
    { t: "Democracy", q: "The word 'democracy' means…", o: ["rule by the people", "rule by one king", "rule by the army", "rule by the rich"], e: "From Greek: demos (people) + kratos (power/rule)." },
    { t: "Democracy", q: "'Rule of law' means that…", o: ["everyone, including leaders, is equal before the law", "only citizens follow the law", "leaders are above the law", "laws change every day"], e: "No one is above the law. It applies equally to all." },
    { t: "Democracy", q: "What is the minimum voting age in Ethiopia?", o: ["18 years", "16 years", "21 years", "25 years"], e: "Every Ethiopian citizen aged 18 or older has the right to vote." },
    { t: "Rights and Responsibilities", q: "Paying taxes is an example of a citizen's…", o: ["responsibility", "privilege only", "human right", "hobby"], e: "Rights come with responsibilities. Taxes fund schools, roads and health services." },
    { t: "Rights and Responsibilities", q: "The Universal Declaration of Human Rights was adopted by the UN in…", o: ["1948", "1919", "1963", "1995"], e: "The UN General Assembly adopted it on 10 December 1948, now celebrated as Human Rights Day." },
    { t: "Rights and Responsibilities", q: "Human rights are described as 'inherent' because…", o: ["every person has them simply by being human", "the government gives them only to adults", "they can be bought", "only citizens of rich countries have them"], e: "Human rights belong to everyone from birth, regardless of race, sex, religion or status." },
    { t: "Values and Ethics", q: "Accepting and respecting people whose views, cultures or religions differ from yours is called…", o: ["tolerance", "corruption", "discrimination", "patriotism"], e: "Tolerance is key to peace in a diverse country like Ethiopia, which has over 80 ethnic groups." },
    { t: "Values and Ethics", q: "Corruption is best defined as…", o: ["abusing entrusted power for private gain", "working hard for a promotion", "paying taxes on time", "reporting a crime"], e: "Bribery, embezzlement and favouritism are forms of corruption that harm development." },
    { t: "Values and Ethics", q: "Love for and loyalty to one's own country is called…", o: ["patriotism", "nepotism", "tribalism", "individualism"], e: "Patriotism can be shown by protecting public property, working hard and serving the community." }
  ]
});

TEMARI.subjects.push({
  id: "economics",
  name: "Economics",
  icon: "💰",
  color: "#14b8a6",
  blurb: "Scarcity, choice, demand, supply & markets",
  questions: [
    { t: "Introduction to Economics", q: "What is the basic economic problem?", o: ["Scarcity", "Inflation", "Taxation", "Unemployment"], e: "Human wants are unlimited, but resources are limited. So we must make choices." },
    { t: "Introduction to Economics", q: "Opportunity cost is…", o: ["the value of the next best alternative given up", "the price written on a product", "the total cost of production", "money saved in a bank"], e: "If you spend an evening studying instead of watching a match, the match is your opportunity cost." },
    { t: "Introduction to Economics", q: "Microeconomics studies…", o: ["individual households, firms and markets", "the whole national economy", "only government budgets", "international relations"], e: "Macroeconomics looks at the whole economy (GDP, inflation). Microeconomics looks at individual units." },
    { t: "Introduction to Economics", q: "Which is a normative economic statement?", o: ["The government should raise the minimum wage.", "Ethiopia's population is over 100 million.", "Prices rose last year.", "Coffee is a major Ethiopian export."], e: "Normative statements are opinions about what 'should' be. Positive statements can be tested with facts." },
    { t: "Introduction to Economics", q: "A production possibility frontier (PPF) shows…", o: ["the maximum combinations of two goods an economy can produce", "the prices of goods over time", "how many people are employed", "a country's exports"], e: "Points on the PPF use all resources efficiently. Points inside it mean resources are unused." },
    { t: "Factors of Production", q: "The reward (income) for labour is called…", o: ["wages", "rent", "interest", "profit"], e: "Land earns rent, labour earns wages, capital earns interest and entrepreneurship earns profit." },
    { t: "Factors of Production", q: "Which factor of production organises the others and takes risks?", o: ["Entrepreneurship", "Land", "Labour", "Capital"], e: "The entrepreneur combines land, labour and capital to start a business and earns profit (or bears loss)." },
    { t: "Demand and Supply", q: "According to the law of demand, when the price of a good rises (other things equal), the quantity demanded…", o: ["falls", "rises", "stays the same", "becomes zero"], e: "Price and quantity demanded have an inverse relationship, so the demand curve slopes downward." },
    { t: "Demand and Supply", q: "According to the law of supply, a higher price leads producers to supply…", o: ["more", "less", "the same amount", "nothing"], e: "Higher prices mean more profit, so producers supply more. The supply curve slopes upward." },
    { t: "Demand and Supply", q: "The price where quantity demanded equals quantity supplied is called the…", o: ["equilibrium price", "ceiling price", "floor price", "opportunity cost"], e: "At equilibrium, there is no shortage and no surplus in the market." },
    { t: "Demand and Supply", q: "If consumers' income rises, the demand for a normal good…", o: ["increases (shifts right)", "decreases (shifts left)", "does not change", "becomes perfectly inelastic"], e: "With more income, people buy more normal goods at every price." },
    { t: "Economic Systems", q: "In a command economy, the main economic decisions are made by…", o: ["the government", "individual consumers", "private firms only", "foreign countries"], e: "In a market economy, prices and private choices decide. A mixed economy combines both." },
    { t: "Money and Banking", q: "What is the central bank of Ethiopia?", o: ["National Bank of Ethiopia", "Commercial Bank of Ethiopia", "Development Bank of Ethiopia", "Awash Bank"], e: "The National Bank of Ethiopia issues the Birr and regulates the other banks." },
    { t: "Money and Banking", q: "A general and continuous rise in the price level is called…", o: ["inflation", "deflation", "recession", "devaluation"], e: "Inflation reduces the purchasing power of money: each Birr buys less." }
  ]
});

TEMARI.subjects.push({
  id: "ict",
  name: "Information Technology",
  icon: "💻",
  color: "#3b82f6",
  blurb: "Computers, networks, the internet & digital safety",
  questions: [
    { t: "Computer Basics", q: "Which part is often called the 'brain' of the computer?", o: ["CPU", "RAM", "Monitor", "Hard disk"], e: "The Central Processing Unit carries out the instructions of programs." },
    { t: "Computer Basics", q: "Which type of memory loses its data when the power is switched off?", o: ["RAM", "ROM", "Hard disk", "Flash drive"], e: "RAM is volatile, temporary working memory. ROM and storage drives keep their data." },
    { t: "Computer Basics", q: "Which of these is an input device?", o: ["Keyboard", "Printer", "Monitor", "Speaker"], e: "Input devices send data into the computer. Printers, monitors and speakers are output devices." },
    { t: "Computer Basics", q: "How many bits are in one byte?", o: ["8", "4", "16", "1024"], e: "1 byte = 8 bits. 1 kilobyte (KB) = 1,024 bytes." },
    { t: "Computer Basics", q: "Which of these is an operating system?", o: ["Windows", "Microsoft Excel", "Google Chrome", "Microsoft Word"], e: "An operating system (Windows, Linux, Android) manages the hardware. The others are applications." },
    { t: "Computer Basics", q: "What is the binary form of the decimal number 5?", o: ["101", "110", "111", "100"], e: "5 = 4 + 1 = (1 × 2²) + (0 × 2¹) + (1 × 2⁰) → 101." },
    { t: "Networks and the Internet", q: "A network that connects computers in one building or school is a…", o: ["LAN", "WAN", "MAN", "PAN"], e: "LAN = Local Area Network. A WAN covers a large area; the internet is the biggest WAN." },
    { t: "Networks and the Internet", q: "What does 'WWW' stand for?", o: ["World Wide Web", "World Wireless Web", "Wide World Window", "Web World Wide"], e: "The World Wide Web, invented by Tim Berners-Lee in 1989, is a system of linked pages on the internet." },
    { t: "Networks and the Internet", q: "What does 'URL' stand for?", o: ["Uniform Resource Locator", "Universal Read Link", "Unique Routing List", "User Resource Line"], e: "A URL is a web address, such as https://www.example.com." },
    { t: "Networks and the Internet", q: "Which device forwards data between different networks?", o: ["Router", "Monitor", "Scanner", "Keyboard"], e: "A router directs data packets between networks, for example between your home network and the internet." },
    { t: "Digital Safety", q: "A fake message pretending to be from a trusted source to steal your password is called…", o: ["phishing", "debugging", "formatting", "browsing"], e: "Never enter your password from a link in an unexpected message. Go to the website directly." },
    { t: "Digital Safety", q: "Which is the strongest password?", o: ["T!g3r#Lake92", "123456", "password", "abebe2008"], e: "Strong passwords are long and mix upper and lower case letters, numbers and symbols, with no personal info." },
    { t: "Digital Safety", q: "Malware that attaches itself to files and spreads when they are opened is a…", o: ["virus", "firewall", "browser", "spreadsheet"], e: "A computer virus copies itself into other files. Antivirus software helps protect against it." },
    { t: "Applications", q: "Which program is mainly used for spreadsheets and calculations?", o: ["Microsoft Excel", "Microsoft Word", "Paint", "Notepad"], e: "Spreadsheets arrange data in rows and columns and can calculate with formulas like =SUM(A1:A5)." },
    { t: "Applications", q: "The keyboard shortcut Ctrl + C is used to…", o: ["copy", "cut", "close", "create a new file"], e: "Ctrl + C copies, Ctrl + X cuts, Ctrl + V pastes and Ctrl + Z undoes." }
  ]
});
