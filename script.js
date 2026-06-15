const quizData = {
    unit1: [
        { q: "The earliest verifiable evidence of Imperial Mauryan rule in Gujarat is provided by which of the following?", a: ["The accounts of the Chinese traveler Xuanzang", "The Junagadh Rock Inscription of Rudradaman I", "The coins of the Western Kshatrapas", "The texts of the Jain scholar Hemachandra"], correct: 1 },
        { q: "The Sudarshana Lake, an important irrigation project near Girnar, was initially constructed under the orders of:", a: ["Ashoka's governor, Tuşāspha", "The Gupta emperor Skandagupta", "The Mauryan governor, Puşyagupta", "The Maitraka rulers of Valabhi"], correct: 2 },
        { q: "The reign of the Western Kshatrapa ruler Rudradaman I is historically significant for the Junagadh inscription because it is:", a: ["The first inscription to mention the Mauryan emperor Ashoka.", "Written in the Prakrit language, continuing the tradition of Ashokan edicts.", "One of the earliest and most important long inscriptions in classical Sanskrit.", "The first record of a foreign ruler converting to Buddhism."], correct: 2 },
        { q: "The Gupta emperor whose conquest of Gujarat gave his empire direct access to the Arabian Sea trade was:", a: ["Chandragupta II (Vikramaditya)", "Samudragupta", "Skandagupta", "Chandragupta Maurya"], correct: 0 },
        { q: "The Maitraka dynasty of Valabhi is particularly renowned in the history of Gujarat for:", a: ["Defeating Mahmud of Ghazni and protecting the Somnath temple.", "Founding the city of Ahmedabad as their capital.", "Patronizing the famous Valabhi University, a center for Buddhist and Jain studies.", "Being the first dynasty to establish a navy to challenge the Portuguese."], correct: 2 },
        { q: "The dynasty that is credited with unifying Gujarat and leading it to its medieval 'golden age' of cultural achievement and temple architecture is the:", a: ["Vaghela Dynasty", "Chaulukya (Solanki) Dynasty", "Gujarat Sultanate", "Gurjara-Pratihara Dynasty"], correct: 1 },
        { q: "The Sun Temple at Modhera and the Rani ki Vav stepwell in Patan are exemplary architectural marvels from the period of which dynasty?", a: ["The Mauryan Dynasty", "The Mughal Empire", "The Gujarat Sultanate", "The Chaulukya (Solanki) Dynasty"], correct: 3 },
        { q: "The famous Jain scholar Hemachandra was a key influence in the court of which Chaulukya ruler, leading to the promotion of Jainism?", a: ["Mularaja", "Bhima I", "Jayasimha Siddharaja", "Kumarapala"], correct: 3 },
        { q: "The establishment of the independent Gujarat Sultanate in 1407 was a direct consequence of:", a: ["The successful invasion of Gujarat by Mahmud of Ghazni.", "The weakening of the Delhi Sultanate after Timur's invasion.", "The defeat of the Vaghela dynasty by Alauddin Khalji.", "A treaty signed with the Portuguese for control of Diu."], correct: 1 },
        { q: "The founding of the city of Ahmedabad on the banks of the Sabarmati River in 1411 is attributed to which Sultan?", a: ["Mahmud Begada", "Bahadur Shah", "Ahmad Shah", "Muzaffar Shah I"], correct: 2 },
        { q: "Which Mauryan ruler's edicts were found on a rock at Junagadh?", a: ["Chandragupta Maurya", "Bindusara", "Ashoka", "Brihadratha"], correct: 2 },
        { q: "The Maitraka dynasty's capital was located at:", a: ["Patan", "Valabhi", "Ahmedabad", "Junagadh"], correct: 1 },
        { q: "Which Solanki ruler faced the invasion of Mahmud of Ghazni?", a: ["Mularaja", "Bhima I", "Jayasimha Siddharaja", "Kumarapala"], correct: 1 },
        { q: "The last Vaghela ruler, Karna Vaghela, was defeated in 1299 by:", a: ["Mahmud of Ghazni", "Timur", "Alauddin Khalji's army", "Babur"], correct: 2 },
        { q: "The Portuguese killed the last independent Gujarat Sultan in 1537. Who was he?", a: ["Mahmud Begada", "Ahmad Shah I", "Muzaffar Shah I", "Bahadur Shah"], correct: 3 },
        { q: "Which British policy allowed the annexation of princely states whose rulers died without a natural heir?", a: ["The Inam Commission", "The Salt Tax", "The Doctrine of Lapse", "The Subsidiary Alliance"], correct: 2 },
        { q: "The Inam Commission, established in 1852, was tasked with investigating what?", a: ["The murder of British officers", "The titles by which landlords held their rent-free lands", "The trading rights of merchants", "The boundaries of princely states"], correct: 1 },
        { q: "The Surat Salt Riots of 1844 were a protest against what?", a: ["The doubling of tax on salt", "The arrest of local leaders", "The Doctrine of Lapse", "The demolition of temples"], correct: 0 },
        { q: "In the Kheda district, who led the revolt by claiming the throne of Lunawada in July 1857?", a: ["Jodha Manek", "Rupa Naik", "Surajmal", "Mulu Manek"], correct: 2 },
        { q: "The Thakore Jivabhai of Khanpur (near Anand) gathered an army of 2,000 soldiers from which communities?", a: ["Pathans and Arabs only", "Kolis, Bhils, and Nayakadas", "Brahmins and Rajputs", "Merchants and traders"], correct: 1 },
        { q: "The most significant and sustained rebellion in Gujarat took place in which region, led by the Wagher community?", a: ["The Panchmahals", "Kheda", "Okhamandal in Kathiawar", "Surat"], correct: 2 },
        { q: "Who declared himself the 'king of Dwarka' after liberating it from the Gaekwad's forces?", a: ["Mulu Manek", "Jodha Manek", "Rupa Naik", "Kewal Naik"], correct: 1 },
        { q: "In which year did the British launch a massive punitive expedition with warships to recapture Bet Dwarka?", a: ["1857", "1858", "1859", "1860"], correct: 2 },
        { q: "Which of the following was a major reason for the failure of the uprisings in Gujarat?", a: ["Lack of brave leaders", "Support for the British from many powerful princely states", "The rebels had no weapons", "The British promised them freedom"], correct: 1 },
        { q: "Dadabhai Naoroji is popularly known by which title?", a: ["The Father of the Nation", "The Grand Old Man of India", "The Iron Man of India", "The Peasant Leader"], correct: 1 },
        { q: "Dadabhai Naoroji's 'Drain of Wealth' theory was prompted by which tragic event?", a: ["The Kheda Satyagraha", "The Orissa famine of 1866", "The Surat Salt Riots", "The Jallianwala Bagh massacre"], correct: 1 },
        { q: "In which year did Dadabhai Naoroji become the first Indian to be elected to the British Parliament?", a: ["1852", "1886", "1892", "1906"], correct: 2 },
        { q: "Indulal Yagnik is better known by which affectionate name?", a: ["Indu Bhai", "Indu Chacha", "Indu Kaka", "Indu Babu"], correct: 1 },
        { q: "Indulal Yagnik led which major post-independence movement demanding a separate Gujarat state?", a: ["The Navnirman Movement", "The Mahagujarat Movement", "The Kheda Satyagraha", "The Bardoli Movement"], correct: 1 },
        { q: "Narhari Parikh left his legal practice in 1916 to join which leader's movements?", a: ["Sardar Patel", "Dadabhai Naoroji", "Mahatma Gandhi", "Indulal Yagnik"], correct: 2 },
        { q: "Which of the following was NOT a field of reform work for Narhari Parikh?", a: ["Untouchability", "Alcoholism", "Women's freedom", "Salt manufacturing"], correct: 3 },
        { q: "Ravishankar Maharaj was born in which district of Gujarat?", a: ["Ahmedabad", "Kheda", "Surat", "Panchmahal"], correct: 1 },
        { q: "What was the age of Ravishankar Maharaj at the time of his death in 1984?", a: ["90 years", "95 years", "100 years", "105 years"], correct: 2 },
        { q: "Mohanlal Pandya was nicknamed 'Onion Thief' by Gandhi because he:", a: ["Stole onions from a British officer's kitchen", "Sold onions without a license", "Harvested onions from land seized by the British government", "Refused to share onions with fellow prisoners"], correct: 2 },
        { q: "The tribal uprising at Jambughoda in 1868 was led by which spiritual leader?", a: ["Rupsinh Nayak", "Bhaiji Bariya", "Joriya Parmeshwar", "Vechat Bariya"], correct: 2 },
        { q: "According to folklore and oral tradition, how many tribal leaders were killed after the Jambughoda uprising of 1868?", a: ["51 persons", "15 persons", "5 persons", "105 persons"], correct: 0 },
        { q: "The brutal campaign launched against tribals after the Jambughoda uprising was called:", a: ["'Khooni March'", "'Dhundhi Maro'", "'Jungle Maro'", "'Nayak Maro'"], correct: 1 },
        { q: "Who was the founder of the Bombay Association, India's first political association, established in 1852?", a: ["Mahatma Gandhi", "Sardar Patel", "Dadabhai Naoroji", "Indulal Yagnik"], correct: 2 },
        { q: "Which Gujarati monthly did Indulal Yagnik hand over to Mahatma Gandhi in 1919?", a: ["Young India", "Yugadharm", "Navjivan ane Satya", "Rast Goftar"], correct: 2 },
        { q: "In which year did the historic partnership between Gandhi and Patel begin at the Gujarat Club in Ahmedabad?", a: ["1915", "1917", "1918", "1920"], correct: 1 },
        { q: "Where was Mahatma Gandhi born on 2nd October 1869?", a: ["Nadiad", "Ahmedabad", "Porbandar", "Rajkot"], correct: 2 },
        { q: "In which country did Gandhi first develop and refine his philosophy of Satyagraha?", a: ["India", "England", "South Africa", "Burma"], correct: 2 },
        { q: "The Sabarmati Ashram, established by Gandhi in 1917, was located in which city?", a: ["Porbandar", "Ahmedabad", "Nadiad", "Surat"], correct: 1 },
        { q: "What was the profession of Sardar Vallabhbhai Patel before he joined the freedom movement?", a: ["Teacher", "Doctor", "Barrister", "Journalist"], correct: 2 },
        { q: "Sardar Patel received the title 'Sardar' (Chief) from the women of which place after his successful leadership in a Satyagraha?", a: ["Bardoli", "Borsad", "Kheda", "Dandi"], correct: 0 },
        { q: "The Bardoli Satyagraha of 1928 was a protest against what?", a: ["The salt tax", "A 30% increase in land tax", "The imprisonment of Gandhi", "The Doctrine of Lapse"], correct: 1 },
        { q: "As India's first Home Minister, what was Sardar Patel's monumental achievement?", a: ["Leading the Dandi March", "Writing the Constitution of India", "Integrating over 565 princely states into the Indian Union", "Launching the Quit India Movement"], correct: 2 },
        { q: "Sardar Patel is remembered as the 'patron saint of India's civil servants' for his role in establishing which services?", a: ["The Defence Services", "The Railway Services", "IAS and IPS", "The Foreign Service"], correct: 2 },
        { q: "If Gandhi was the heart and soul of the freedom movement, what was Patel?", a: ["Its voice and vision", "Its backbone and sinew", "Its international face", "Its financial manager"], correct: 1 },
        { q: "The historic Karachi Resolution on Fundamental Rights and Economic Policy was passed in 1931 under the presidentship of whom?", a: ["Mahatma Gandhi", "Jawaharlal Nehru", "Dadabhai Naoroji", "Sardar Vallabhbhai Patel"], correct: 3 },
        { q: "On which date was Gujarat officially established as a separate state?", a: ["15th August 1947", "26th January 1950", "1st May 1960", "1st November 1956"], correct: 2 },
        { q: "The term 'Mahagujarat' was first coined by Kanaiyalal Munshi in which year?", a: ["1947", "1937", "1952", "1948"], correct: 1 },
        { q: "Which Commission appointed in 1948 recommended against the formation of provinces on linguistic considerations?", a: ["The Fazal Ali Commission", "The Simon Commission", "The Dhar Commission", "The Hunter Commission"], correct: 2 },
        { q: "The police firing on student protesters on 8th August 1956 took place outside which building in Ahmedabad?", a: ["Sabarmati Ashram", "Gujarat Vidyapith", "Congress House near Lal Darwaja", "Gujarat Club"], correct: 2 },
        { q: "Who was the veteran freedom fighter who came out of retirement to lead the Mahagujarat Movement and was lovingly called 'Indu Chacha'?", a: ["Indulal Yagnik", "Dinkar Mehta", "Ravishankar Maharaj", "Umashankar Joshi"], correct: 0 },
        { q: "The Mahagujarat Janata Parishad adopted which election symbol for the 1957 elections?", a: ["Lotus", "Hand", "Rooster", "Bicycle"], correct: 2 },
        { q: "The 226-day continuous Satyagraha launched during the movement is known by which name?", a: ["Dandi Satyagraha", "Khambhi (Pillar) Satyagraha", "Bardoli Satyagraha", "Salt Satyagraha"], correct: 1 },
        { q: "Which district was a major point of contention between Gujarat and Maharashtra, ultimately going to Gujarat after negotiations?", a: ["Belgaum", "Dang", "Nasik", "Karwar"], correct: 1 },
        { q: "Who became the first Chief Minister of Gujarat on 1st May 1960?", a: ["Indulal Yagnik", "Morarji Desai", "Dr. Jivraj Narayan Mehta", "Balwantrai Mehta"], correct: 2 },
        { q: "Which city served as the temporary capital of Gujarat after its formation in 1960?", a: ["Gandhinagar", "Surat", "Vadodara", "Ahmedabad"], correct: 3 }
    ],
    unit2: [
        { q: "Where is Rani ki Vav located?", a: ["Ahmedabad", "Patan", "Surat", "Rajkot"], correct: 1 },
        { q: "Who built Rani ki Vav?", a: ["Queen Udayamati", "Emperor Akbar", "Raja Bhoj", "King Ashoka"], correct: 0 },
        { q: "The Sun Temple at Modhera is dedicated to which deity?", a: ["Lord Shiva", "Lord Vishnu", "Sun God (Surya)", "Lord Krishna"], correct: 2 },
        { q: "In which district is the Sun Temple located?", a: ["Bhavnagar", "Mehsana", "Kutch", "Junagadh"], correct: 1 },
        { q: "The step tank in front of the Sun Temple is known as:", a: ["Brahma Kund", "Surya Kund", "Ganga Kund", "Vishnu Kund"], correct: 1 },
        { q: "Somnath Temple is dedicated to which Hindu god?", a: ["Lord Vishnu", "Lord Shiva", "Lord Rama", "Lord Hanuman"], correct: 1 },
        { q: "Somnath Temple is one of the:", a: ["Seven Wonders of India", "Twelve Jyotirlingas", "Eight Sacred Temples", "Ten Holy Shrines"], correct: 1 },
        { q: "The famous 'Tree of Life' stone carving is found in:", a: ["Sun Temple", "Somnath Temple", "Sidi Saiyyed Mosque", "Palitana Temples"], correct: 2 },
        { q: "Sidi Saiyyed Mosque is located in:", a: ["Ahmedabad", "Surat", "Vadodara", "Bhuj"], correct: 0 },
        { q: "Palitana Temples are located on which hill?", a: ["Girnar Hill", "Shatrunjaya Hill", "Aravalli Hill", "Saputara Hill"], correct: 1 },
        { q: "The Palitana temple complex mainly belongs to which religion?", a: ["Hinduism", "Buddhism", "Jainism", "Sikhism"], correct: 2 },
        { q: "Approximately how many temples are there in Palitana?", a: ["200", "400", "600", "800+"], correct: 3 },
        { q: "Rani ki Vav is famous for its:", a: ["Paintings", "Stepwell architecture and sculptures", "Gardens", "Fort walls"], correct: 1 },
        { q: "Which festival is celebrated at the Sun Temple in Modhera?", a: ["Navratri Festival", "Modhera Dance Festival", "Kite Festival", "Rann Festival"], correct: 1 },
        { q: "Which of the following monuments is a mosque?", a: ["Rani ki Vav", "Sun Temple", "Sidi Saiyyed Mosque", "Palitana Temple"], correct: 2 },
        { q: "What does folk culture represent?", a: ["Modern technology", "Traditional customs and lifestyle", "Political systems", "Industrial development"], correct: 1 },
        { q: "Which dance is most famous in Gujarat?", a: ["Kathak", "Bharatanatyam", "Garba", "Odissi"], correct: 2 },
        { q: "Garba is performed during which festival?", a: ["Holi", "Navratri", "Diwali", "Shivratri"], correct: 1 },
        { q: "Which dance uses sticks?", a: ["Garba", "Dandiya Raas", "Hudo", "Tippani"], correct: 1 },
        { q: "Bhavai is a form of:", a: ["Drama", "Dance", "Music", "Painting"], correct: 0 },
        { q: "Who started Bhavai?", a: ["Kalidasa", "Tansen", "Asaita Thakar", "Kabir"], correct: 2 },
        { q: "Bandhani is related to:", a: ["Music", "Drama", "Dance", "Textile art"], correct: 3 },
        { q: "Kutchi embroidery belongs to which region?", a: ["Kutch", "Rajasthan", "Punjab", "Bengal"], correct: 0 },
        { q: "Folk dances are usually performed in:", a: ["Groups", "Alone", "Secret", "Silence"], correct: 0 },
        { q: "Tarnetar Fair is famous for:", a: ["Cultural activities", "Technology", "Sports", "Agriculture"], correct: 0 },
        { q: "Rann Utsav is celebrated in:", a: ["Ahmedabad", "Kutch", "Surat", "Rajkot"], correct: 1 },
        { q: "Folk songs are usually sung during:", a: ["Festivals", "Weddings", "Ceremonies", "All of the above"], correct: 3 },
        { q: "Folk culture helps to:", a: ["Destroy traditions", "Preserve traditions", "Ignore history", "Stop festivals"], correct: 1 },
        { q: "Patola is a type of:", a: ["Dance", "Saree", "Music", "Theatre"], correct: 1 },
        { q: "Folk traditions are passed through:", a: ["Books only", "Generations", "Television", "Internet"], correct: 1 },
        { q: "Which community is commonly known as the tribal people of Gujarat?", a: ["Rajputs", "Adivasis", "Jains", "Parsis"], correct: 1 },
        { q: "Which district of Gujarat has a large tribal population?", a: ["Ahmedabad", "Dang", "Rajkot", "Jamnagar"], correct: 1 },
        { q: "Which is one of the largest tribal groups in Gujarat?", a: ["Bhil", "Brahmin", "Maratha", "Patel"], correct: 0 },
        { q: "What is the main occupation of tribal people in Gujarat?", a: ["Fishing", "Agriculture", "Banking", "Industry"], correct: 1 },
        { q: "Which crop is commonly grown by tribal farmers?", a: ["Wheat", "Maize", "Tea", "Coffee"], correct: 1 },
        { q: "Pithora painting is mainly practiced by which tribes?", a: ["Bhil and Rathwa", "Naga and Mizo", "Khasi and Garo", "Toda and Kota"], correct: 0 },
        { q: "Tribal people mainly depend on forests for:", a: ["Fruits and honey", "Gold", "Petroleum", "Diamonds"], correct: 0 },
        { q: "Which musical instrument is commonly used in tribal dances?", a: ["Piano", "Drum", "Violin", "Guitar"], correct: 1 },
        { q: "Tribal people often worship:", a: ["Machines", "Nature and ancestors", "Buildings", "Vehicles"], correct: 1 },
        { q: "Which of the following fairs includes tribal participation in Gujarat?", a: ["Kumbh Mela", "Tarnetar Fair", "Pushkar Fair", "Surajkund Fair"], correct: 1 },
        { q: "Which art form is associated with tribal communities of Gujarat?", a: ["Warli painting", "Madhubani painting", "Tanjore painting", "Kalamkari painting"], correct: 0 },
        { q: "Tribal women participate actively in:", a: ["Agriculture and household work", "Space research", "Banking sector", "Stock market"], correct: 0 },
        { q: "Which material is commonly used in tribal handicrafts?", a: ["Bamboo", "Plastic", "Steel", "Aluminium"], correct: 0 },
        { q: "Tribal villages are generally located in:", a: ["Industrial areas", "Hilly and forest regions", "Desert cities", "Coastal ports"], correct: 1 },
        { q: "Tribal life of Gujarat shows harmony with:", a: ["Technology", "Nature", "Machines", "Factories"], correct: 1 },
        { q: "Which temple in Gujarat is one of the twelve Jyotirlingas of Lord Shiva?", a: ["Dwarkadhish Temple", "Ambaji Temple", "Somnath Temple", "Dakor Temple"], correct: 2 },
        { q: "Somnath Temple is located on the coast of which sea?", a: ["Arabian Sea", "Bay of Bengal", "Red Sea", "Mediterranean Sea"], correct: 0 },
        { q: "Which temple is dedicated to Lord Krishna in Gujarat?", a: ["Somnath Temple", "Dwarkadhish Temple", "Ambaji Temple", "Modhera Temple"], correct: 1 },
        { q: "Dwarka is considered one of the following pilgrimage sites:", a: ["Sapta Puri", "Char Dham", "Jyotirlinga", "Panch Kedar"], correct: 1 },
        { q: "Which pilgrimage site in Gujarat is famous for Jain temples?", a: ["Palitana", "Modhera", "Saputara", "Lothal"], correct: 0 },
        { q: "The Jain temples of Palitana are located on which hill?", a: ["Girnar Hill", "Shatrunjaya Hill", "Pavagadh Hill", "Saputara Hill"], correct: 1 },
        { q: "Which temple is known as an important Shakti Peeth in Gujarat?", a: ["Ambaji Temple", "Somnath Temple", "Dakor Temple", "Dwarkadhish Temple"], correct: 0 },
        { q: "Ranchhodraiji Temple is dedicated to which deity?", a: ["Lord Shiva", "Lord Vishnu", "Lord Krishna", "Goddess Durga"], correct: 2 },
        { q: "Which national park in Gujarat is famous for Asiatic lions?", a: ["Blackbuck National Park", "Gir National Park", "Vansda National Park", "Marine National Park"], correct: 1 },
        { q: "The Asiatic lion is mainly found in which place?", a: ["Gir National Park", "Saputara", "Kutch Desert", "Lothal"], correct: 0 },
        { q: "Which is the tallest statue in the world located in Gujarat?", a: ["Statue of Liberty", "Statue of Unity", "Buddha Statue", "Shiv Statue"], correct: 1 },
        { q: "The Statue of Unity is dedicated to:", a: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Vallabhbhai Patel", "Subhas Chandra Bose"], correct: 2 },
        { q: "Which temple in Gujarat is dedicated to the Sun God?", a: ["Somnath Temple", "Dwarkadhish Temple", "Modhera Sun Temple", "Ambaji Temple"], correct: 2 },
        { q: "Rani ki Vav is famous as a:", a: ["Temple", "Stepwell", "Fort", "Palace"], correct: 1 },
        { q: "Which hill station is located in Gujarat?", a: ["Saputara", "Ooty", "Shimla", "Darjeeling"], correct: 0 }
    ],
    unit3: [
        { q: "The Constitution of India was adopted on:", a: ["15 August 1947", "26 January 1950", "26 November 1949", "2 October 1950"], correct: 2 },
        { q: "The Constitution of India came into force on:", a: ["26 January 1950", "15 August 1947", "26 November 1949", "2 October 1949"], correct: 0 },
        { q: "Who is known as the Chief Architect of the Indian Constitution?", a: ["Sardar Patel", "Rajendra Prasad", "B. R. Ambedkar", "Jawaharlal Nehru"], correct: 2 },
        { q: "The Constitution of India originally contained:", a: ["500 Articles", "350 Articles", "450 Articles", "395 Articles"], correct: 3 },
        { q: "Originally the Constitution had how many schedules?", a: ["9", "8", "7", "6"], correct: 1 },
        { q: "The Preamble declares India to be:", a: ["Democratic Republic only", "Socialist Democratic Monarchy", "Secular Parliamentary Monarchy", "Sovereign Socialist Secular Democratic Republic"], correct: 3 },
        { q: "The Parliamentary system in India is mentioned under:", a: ["Article 32", "Article 79", "Article 14", "Article 74"], correct: 3 },
        { q: "The Council of Ministers is headed by:", a: ["Governor", "Chief Justice", "Prime Minister", "President"], correct: 2 },
        { q: "The Constitution was handwritten by:", a: ["Rajendra Prasad", "Nandalal Bose", "Prem Behari Narain Raizada", "B. N. Rau"], correct: 2 },
        { q: "How long did it take to complete the Constitution?", a: ["5 years", "1 year", "3 years", "2 years 11 months 18 days"], correct: 3 },
        { q: "The Constituent Assembly first met on:", a: ["26 January 1950", "26 November 1949", "9 December 1946", "15 August 1947"], correct: 2 },
        { q: "The temporary President of the Constituent Assembly was:", a: ["Vallabhbhai Patel", "Rajendra Prasad", "Jawaharlal Nehru", "Sachchidananda Sinha"], correct: 3 },
        { q: "The permanent President of the Constituent Assembly was:", a: ["Sardar Patel", "B. R. Ambedkar", "Jawaharlal Nehru", "Rajendra Prasad"], correct: 3 },
        { q: "Who presented the Objective Resolution?", a: ["Sardar Patel", "B. R. Ambedkar", "Jawaharlal Nehru", "Rajendra Prasad"], correct: 2 },
        { q: "The Drafting Committee was formed on:", a: ["29 August 1947", "9 December 1946", "26 January 1950", "15 August 1947"], correct: 0 },
        { q: "Fundamental Rights are mentioned in:", a: ["Part II", "Part IV", "Part V", "Part III"], correct: 3 },
        { q: "Right to Equality is given under Articles:", a: ["25-30", "14-18", "20-25", "10-15"], correct: 1 },
        { q: "Untouchability is abolished under:", a: ["Article 18", "Article 16", "Article 17", "Article 14"], correct: 2 },
        { q: "Article 19 provides:", a: ["Right to education", "Six freedoms", "Cultural rights", "Right to Equality"], correct: 1 },
        { q: "Protection against double jeopardy is under:", a: ["Article 20", "Article 22", "Article 19", "Article 21"], correct: 0 },
        { q: "Right to life and personal liberty is given in:", a: ["Article 23", "Article 21", "Article 22", "Article 20"], correct: 1 },
        { q: "Right to Education was added by which amendment?", a: ["44th", "86th", "73rd", "42nd"], correct: 1 },
        { q: "Article 21A provides education for children aged:", a: ["8-16", "6-14", "7-15", "5-12"], correct: 1 },
        { q: "Human trafficking is prohibited under:", a: ["Article 26", "Article 23", "Article 25", "Article 24"], correct: 1 },
        { q: "Child labour in hazardous industries is prohibited under:", a: ["Article 25", "Article 23", "Article 24", "Article 22"], correct: 2 },
        { q: "Freedom of religion is guaranteed under Articles:", a: ["32-35", "25-28", "29-32", "20-24"], correct: 1 },
        { q: "Article 27 prohibits:", a: ["Religious education", "Religious institutions", "Tax for promotion of religion", "Religious practice"], correct: 2 },
        { q: "Cultural and Educational Rights are in:", a: ["Articles 32-35", "Articles 30-32", "Articles 29-30", "Articles 27-29"], correct: 2 },
        { q: "Right to Constitutional Remedies is under:", a: ["Article 33", "Article 31", "Article 32", "Article 30"], correct: 2 },
        { q: "Dr. Ambedkar called Article 32 the:", a: ["Judicial right", "Legal right", "Natural right", "Heart and Soul of Constitution"], correct: 3 },
        { q: "Directive Principles are mentioned in:", a: ["Part VI", "Part IV", "Part V", "Part III"], correct: 1 },
        { q: "DPSP are:", a: ["Temporary", "Non-justiciable", "Fundamental", "Justiciable"], correct: 1 },
        { q: "DPSP aim to establish:", a: ["Monarchy", "Socialist State", "Welfare State", "Police State"], correct: 2 },
        { q: "DPSP are inspired by:", a: ["British Constitution", "USA Constitution", "French Constitution", "Irish Constitution"], correct: 3 },
        { q: "Uniform Civil Code is mentioned in:", a: ["Article 48", "Article 42", "Article 44", "Article 40"], correct: 2 },
        { q: "Parliament consists of:", a: ["President + Council of Ministers", "Lok Sabha + Rajya Sabha", "President + Rajya Sabha + Lok Sabha", "President + Lok Sabha"], correct: 2 },
        { q: "Article dealing with Parliament is:", a: ["100", "70", "85", "79"], correct: 3 },
        { q: "Rajya Sabha is also called:", a: ["People's Assembly", "Lower House", "Council of States", "House of People"], correct: 2 },
        { q: "Maximum strength of Rajya Sabha:", a: ["250", "238", "200", "220"], correct: 0 },
        { q: "Maximum strength of Lok Sabha:", a: ["600", "550", "500", "520"], correct: 1 },
        { q: "The President is elected by:", a: ["Supreme Court judges", "MLAs only", "MPs and MLAS", "MPs only"], correct: 2 },
        { q: "Ordinance making power is under:", a: ["Article 125", "Article 123", "Article 124", "Article 120"], correct: 1 },
        { q: "The President is the Supreme Commander of:", a: ["Parliament", "Armed Forces", "Judiciary", "Police"], correct: 1 },
        { q: "National Emergency is declared under:", a: ["Article 368", "Article 356", "Article 360", "Article 352"], correct: 3 },
        { q: "Financial Emergency is under:", a: ["Article 370", "Article 356", "Article 360", "Article 352"], correct: 2 },
        { q: "The highest court in India is:", a: ["Tribunal", "District Court", "Supreme Court", "High Court"], correct: 2 },
        { q: "India has a:", a: ["Independent judiciary only", "Military judiciary", "Single integrated judiciary", "Dual judiciary system"], correct: 2 },
        { q: "High Courts are:", a: ["Local courts", "International courts", "State courts", "National courts"], correct: 2 },
        { q: "District courts function under:", a: ["President", "Supreme Court", "High Court", "Parliament"], correct: 2 },
        { q: "The judiciary interprets and:", a: ["Cancels laws", "Implements laws", "Executes laws", "Makes laws"], correct: 1 }
    ],
    unit4: [
        { q: "The mountain ranges of Gujarat are extensions of:", a: ["Himalayan system", "Larger Indian mountain systems", "European Alps", "Andes Mountains"], correct: 1 },
        { q: "The Aravalli Range extends into which part of Gujarat?", a: ["Southern Gujarat", "Western Gujarat", "Northeastern Gujarat", "Central Gujarat"], correct: 2 },
        { q: "The Aravalli Range mainly extends into which districts?", a: ["Surat and Bharuch", "Banaskantha and Sabarkantha", "Rajkot and Jamnagar", "Kachchh and Bhuj"], correct: 1 },
        { q: "The Aravalli Range acts as:", a: ["Water reservoir", "Climatic barrier", "River delta", "Coastal plain"], correct: 1 },
        { q: "The Satpura Range extends into which district of Gujarat?", a: ["Kachchh", "Dang", "Ahmedabad", "Rajkot"], correct: 1 },
        { q: "The Satpura region is known for:", a: ["Desert climate", "Dense forests", "Coastal plains", "Salt production"], correct: 1 },
        { q: "The Western Ghats influence rainfall in:", a: ["Northern Gujarat", "Central Gujarat", "Southern Gujarat", "Kachchh"], correct: 2 },
        { q: "Girnar Hills are located near:", a: ["Ahmedabad", "Junagadh", "Surat", "Bhuj"], correct: 1 },
        { q: "Girnar Hills are:", a: ["Sedimentary in origin", "Volcanic in origin", "Coastal plains", "Desert hills"], correct: 1 },
        { q: "Rivers are considered the _______ of Gujarat's economy.", a: ["Backbone", "Lifelines", "Boundaries", "Barriers"], correct: 1 },
        { q: "The Narmada River flows into the:", a: ["Bay of Bengal", "Arabian Sea", "Indian Ocean", "Gulf of Mannar"], correct: 1 },
        { q: "The Sardar Sarovar Dam is built on the:", a: ["Tapi River", "Sabarmati River", "Narmada River", "Mahi River"], correct: 2 },
        { q: "The Tapi River mainly supports agriculture in:", a: ["Northern Gujarat", "Southern Gujarat", "Kachchh region", "Saurashtra"], correct: 1 },
        { q: "The Sabarmati River flows through:", a: ["Surat", "Rajkot", "Ahmedabad", "Vadodara"], correct: 2 },
        { q: "The Mahi River originates in:", a: ["Gujarat", "Rajasthan", "Madhya Pradesh", "Maharashtra"], correct: 2 },
        { q: "The Luni River flows mainly in the:", a: ["Coastal region", "Arid region", "Forest region", "Plateau region"], correct: 1 },
        { q: "Gujarat has approximately _______ km of coastline.", a: ["1000 km", "1200 km", "1600 km", "2000 km"], correct: 2 },
        { q: "The Gulf of Kachchh is located along the:", a: ["Eastern coast", "Northern border", "Western coastline", "Southern plateau"], correct: 2 },
        { q: "Which of the following is a major port of Gujarat?", a: ["Chennai", "Kochi", "Mundra", "Kolkata"], correct: 2 },
        { q: "Gujarat is the largest producer of:", a: ["Rice", "Wheat", "Salt", "Tea"], correct: 2 },
        { q: "The Great Rann of Kachchh is a:", a: ["Mountain plateau", "River delta", "Salt marsh desert", "Forest area"], correct: 2 },
        { q: "The Rann of Kachchh appears as white salt plains during:", a: ["Summer", "Monsoon", "Winter", "Spring"], correct: 2 },
        { q: "The Little Rann of Kachchh is famous for:", a: ["Tiger Reserve", "Indian Wild Ass Sanctuary", "Lion Safari", "Bird Sanctuary"], correct: 1 },
        { q: "The Rann of Kachchh experiences:", a: ["Moderate climate", "Heavy rainfall", "Extreme temperatures", "Snowfall"], correct: 2 },
        { q: "Rann Utsav is organized mainly to promote:", a: ["Agriculture", "Industrialization", "Tourism", "Mining"], correct: 2 },
        { q: "Which sea lies to the west of Gujarat?", a: ["Bay of Bengal", "Arabian Sea", "Red Sea", "Mediterranean Sea"], correct: 1 },
        { q: "Which state lies to the south of Gujarat?", a: ["Maharashtra", "Rajasthan", "Haryana", "Uttar Pradesh"], correct: 0 },
        { q: "Which state lies to the east of Gujarat?", a: ["Rajasthan", "Madhya Pradesh", "Goa", "Punjab"], correct: 1 },
        { q: "Which state lies to the north of Gujarat?", a: ["Maharashtra", "Madhya Pradesh", "Rajasthan", "Punjab"], correct: 2 },
        { q: "Gujarat lies between which longitudes?", a: ["60°E to 65°E", "65°E to 70°E", "68°04' E to 74°47'E", "75°E to 80°E"], correct: 2 },
        { q: "Gujarat lies between which latitudes?", a: ["18°N to 22°N", "20°01'N to 24°07'N", "22°N to 28°N", "15°N to 20°N"], correct: 1 },
        { q: "The natural geography of Gujarat influences its:", a: ["Agriculture", "Climate", "Settlement patterns", "All of the above"], correct: 3 },
        { q: "Gujarat is located on the _______ coast of India.", a: ["Eastern", "Western", "Northern", "Southern"], correct: 1 },
        { q: "Forests help in maintaining:", a: ["Industrial growth", "Ecological balance", "Population growth", "Urban development"], correct: 1 },
        { q: "Approximately what percentage of Gujarat's geographical area is covered by forests?", a: ["5-6%", "7-8%", "9-10%", "15-20%"], correct: 2 },
        { q: "Forests in Gujarat are mainly concentrated in which regions?", a: ["Northern and western", "Eastern and southern", "Central and northern", "Western and southern"], correct: 1 },
        { q: "Which district of Gujarat is well known for its extensive forests?", a: ["Mehsana", "Dang", "Kutch", "Rajkot"], correct: 1 },
        { q: "Which national park in Gujarat is famous for the Asiatic Lion?", a: ["Gir National Park", "Kanha National Park", "Corbett National Park", "Kaziranga National Park"], correct: 0 },
        { q: "Tropical deciduous forests are mainly found in which parts of Gujarat?", a: ["Northern and western Gujarat", "Southern and eastern Gujarat", "Central Gujarat only", "Kutch region"], correct: 1 },
        { q: "Thorn forests are mostly found in which regions of Gujarat?", a: ["Southern Gujarat", "Eastern Gujarat", "Kutch and northern Gujarat", "Central Gujarat"], correct: 2 },
        { q: "Mangrove forests in Gujarat are mainly found near the:", a: ["Himalayas", "Gulf of Kutch", "Aravalli Hills", "Satpura Range"], correct: 1 },
        { q: "Cultural forests in Gujarat are protected mainly due to:", a: ["Industrial use", "Religious and cultural beliefs", "Tourism development", "Urban expansion"], correct: 1 },
        { q: "Sacred groves are:", a: ["Large national parks", "Small patches of forests protected for religious reasons", "Agricultural lands", "Desert areas"], correct: 1 },
        { q: "In sacred groves, which activity is traditionally prohibited?", a: ["Farming", "Fishing", "Cutting trees", "Grazing animals"], correct: 2 },
        { q: "Pavagadh Hill is famous for which temple?", a: ["Somnath Temple", "Kalika Mata Temple", "Dwarkadhish Temple", "Akshardham Temple"], correct: 1 },
        { q: "Which hill in Gujarat is considered a sacred forest region?", a: ["Mount Abu", "Girnar Hills", "Aravalli Hills", "Nilgiri Hills"], correct: 1 },
        { q: "Cultural forests show the relationship between nature and:", a: ["Industry", "Religion and local communities", "Transportation", "Technology"], correct: 1 },
        { q: "Sacred groves in Gujarat are often connected with:", a: ["Airports", "Village deities", "Schools", "Factories"], correct: 1 },
        { q: "Cultural forests are usually associated with:", a: ["Factories", "Temples and deities", "Markets", "Rivers only"], correct: 1 },
        { q: "Many tribal communities in Gujarat worship:", a: ["Buildings", "Rivers only", "Trees and forests", "Roads"], correct: 2 }
    ],
    unit5: [
        { q: "Which of the following is an effect of climate change?", a: ["Stable sea levels", "Rising sea levels", "Decreased temperature", "Reduced storms"], correct: 1 },
        { q: "What is the main cause of global warming?", a: ["Oxygen", "Carbon dioxide", "Nitrogen", "Helium"], correct: 1 },
        { q: "Which day is celebrated as Independence Day in India?", a: ["26 January", "15 August", "2 October", "14 November"], correct: 1 },
        { q: "Republic Day is celebrated on:", a: ["15 August", "26 January", "2 October", "14 May"], correct: 1 },
        { q: "Which festival is celebrated on 2nd October?", a: ["Children's Day", "Teachers' Day", "Gandhi Jayanti", "Republic Day"], correct: 2 },
        { q: "Which international sports event is held every four years?", a: ["IPL", "Olympic Games", "Ranji Trophy", "Asia Cup"], correct: 1 },
        { q: "Which organization conducts the Cricket World Cup?", a: ["FIFA", "ICC", "BCCI", "IOC"], correct: 1 },
        { q: "Which organization is responsible for India's space research and satellite launches?", a: ["DRDO", "ISRO", "NASA", "BARC"], correct: 1 },
        { q: "What is the purpose of disaster management?", a: ["Increase damage", "Reduce risk and losses", "Promote tourism", "Increase rainfall"], correct: 1 },
        { q: "Which scheme promotes digital services in India?", a: ["Green India", "Digital India", "Make in India", "Skill India"], correct: 1 },
        { q: "Aadhaar provides:", a: ["Passport", "Unique Identification Number", "Driving License", "Ration Card"], correct: 1 },
        { q: "Which platform provides multiple government services through a mobile app?", a: ["Facebook", "UMANG", "Twitter", "Flipkart"], correct: 1 },
        { q: "E-Governance mainly uses:", a: ["Manual records", "ICT tools", "Postal services", "Typewriters"], correct: 1 },
        { q: "G2C stands for:", a: ["Government to Company", "Government to Citizen", "Group to Citizen", "Government to Court"], correct: 1 },
        { q: "Which technology is transforming communication, work systems, and access to services?", a: ["Mechanical technology", "Digital technology", "Agricultural technology", "Textile technology"], correct: 1 },
        { q: "Which is a renewable energy source?", a: ["Coal", "Petroleum", "Solar energy", "Diesel"], correct: 2 },
        { q: "Artificial Intelligence is mainly used for:", a: ["Farming manually", "Data analysis and automation", "Road construction", "Mining"], correct: 1 },
        { q: "Biotechnology is mainly applied in:", a: ["Medicine and agriculture", "Textile industry", "Mining", "Tourism"], correct: 0 },
        { q: "Which technology provides high-speed internet?", a: ["2G", "3G", "5G", "Dial-up"], correct: 2 },
        { q: "Union Budget is presented by the:", a: ["President", "Prime Minister", "Finance Minister", "Governor"], correct: 2 },
        { q: "Scientists are developing crop varieties resistant to:", a: ["Diseases", "Climate change", "Pests", "Both A and B"], correct: 3 },
        { q: "Online tax filing is an example of:", a: ["G2C", "G2B", "G2G", "Private service"], correct: 0 },
        { q: "Which sector benefits most from e-governance?", a: ["Agriculture", "Citizens and businesses", "Mining", "Textile"], correct: 1 },
        { q: "The main objective of environmental protection is to:", a: ["Increase pollution", "Preserve natural resources", "Reduce industries", "Stop development"], correct: 1 },
        { q: "Which of the following promotes transparency in governance?", a: ["Manual paperwork", "E-Governance", "Offline services", "Paper files"], correct: 1 },
        { q: "What is the angle between the hands of a clock at 3:00?", a: ["60°", "90°", "120°", "180°"], correct: 1 },
        { q: "How many degrees does the minute hand move in one minute?", a: ["5°", "6°", "0.5°", "30°"], correct: 1 },
        { q: "How many degrees does the hour hand move per minute?", a: ["6°", "1°", "0.5°", "30°"], correct: 2 },
        { q: "A leap year contains:", a: ["364 days", "365 days", "366 days", "367 days"], correct: 2 },
        { q: "A century year is a leap year if divisible by:", a: ["4", "100", "200", "400"], correct: 3 },
        { q: "Probability of an impossible event is:", a: ["1", "0", "1/2", "2"], correct: 1 },
        { q: "Probability of a certain event is:", a: ["0", "1/2", "1", "2"], correct: 2 },
        { q: "Probability formula is:", a: ["Favorable outcomes / Total outcomes", "Total/Favorable", "Mean / Total", "Sum/Number"], correct: 0 },
        { q: "Mean is calculated by:", a: ["Sum * Number", "Sum / Number", "Number / Sum", "Product / Number"], correct: 1 },
        { q: "If mean of 5 numbers is 10, total sum is:", a: ["40", "45", "50", "55"], correct: 2 },
        { q: "Ratio compares:", a: ["Three quantities", "Two quantities", "Four quantities", "Five quantities"], correct: 1 },
        { q: "When two ratios are equal, it forms:", a: ["Fraction", "Proportion", "Percentage", "Mean"], correct: 1 },
        { q: "In a : b = c : d then:", a: ["a * b = c * d", "a * d = b * c", "a + b = c + d", "a - b = c - d"], correct: 1 },
        { q: "Direct proportion means:", a: ["One increases, other decreases", "Both increase or decrease", "No relation", "Constant value"], correct: 1 },
        { q: "Inverse proportion means:", a: ["Both increase", "Both decrease", "One increases, other decreases", "No change"], correct: 2 },
        { q: "Mirror time formula is:", a: ["12:00 - Given time", "11:60 - Given time", "10:60 - Given time", "24:00 - Given time"], correct: 1 },
        { q: "1 ordinary year has:", a: ["0 odd day", "1 odd day", "2 odd days", "3 odd days"], correct: 1 },
        { q: "1 leap year has:", a: ["1 odd day", "2 odd days", "3 odd days", "4 odd days"], correct: 1 },
        { q: "If ages are in ratio 2:3 and total age is 50, smaller age is:", a: ["15", "20", "25", "30"], correct: 1 },
        { q: "If probability of event is 1, it is:", a: ["Impossible", "Certain", "Unlikely", "Random"], correct: 1 },
        { q: "The average of 4, 6, 8 is:", a: ["5", "6", "7", "8"], correct: 1 },
        { q: "If speed increases, time decreases (fixed distance). This is:", a: ["Direct proportion", "Inverse proportion", "Equal proportion", "No relation"], correct: 1 },
        { q: "What is the angle at 6:00?", a: ["90°", "120°", "180°", "60°"], correct: 2 },
        { q: "What is probability range?", a: ["0 to 2", "1 to 10", "0 to 1", "5 to 10"], correct: 2 },
        { q: "If total of numbers is 100 and count is 5, mean is:", a: ["10", "15", "20", "25"], correct: 2 }
    ]
};

let currentQuiz = [];

function startQuiz(type) {
    document.getElementById('menu').classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    
    const infoBox = document.getElementById('quiz-info');
    
    if (type === 'mix') {
        infoBox.innerHTML = "Mode: Mix Quiz (60 Random Questions)";
        // Sabhi units ke questions ek array mein combine karein
        let allQuestions = [
            ...quizData.unit1, 
            ...quizData.unit2, 
            ...quizData.unit3, 
            ...quizData.unit4, 
            ...quizData.unit5
        ];
        // Array ko randomly shuffle karke pehle 60 questions slice karein
        currentQuiz = allQuestions.sort(() => Math.random() - 0.5).slice(0, 60);
    } else {
        const titleMap = {
            unit1: "Unit 1: History of Gujarat",
            unit2: "Unit 2: Cultural Heritage of Gujarat",
            unit3: "Unit 3: Constitution of India",
            unit4: "Unit 4: Geography of Gujarat",
            unit5: "Unit 5: Current Affairs and Logical Reasoning"
        };
        infoBox.innerHTML = `Mode: ${titleMap[type]} (${quizData[type].length} Questions)`;
        currentQuiz = [...quizData[type]];
    }
    
    renderQuestions();
}

function renderQuestions() {
    const container = document.getElementById('question-box');
    container.innerHTML = '';
    
    currentQuiz.forEach((item, index) => {
        let optionsHTML = item.a.map((opt, i) => `
            <label class="option-layout">
                <input type="radio" name="q${index}" value="${i}">
                ${opt}
            </label>
        `).join('');
        
        container.innerHTML += `
            <div class="quiz-card">
                <div class="question-text">Q${index + 1}: ${item.q}</div>
                <div class="options-container">${optionsHTML}</div>
            </div>
        `;
    });
    window.scrollTo(0, 0);
}

function finishQuiz() {
    let score = 0;
    let wrongHTML = "<h3>⚠️ Incorrect/Skipped Questions Review:</h3>";
    let hasWrong = false;
    
    currentQuiz.forEach((item, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        const userVal = selected ? parseInt(selected.value) : -1;
        
        if (userVal === item.correct) {
            score++;
        } else {
            hasWrong = true;
            wrongHTML += `
                <div class="report-item">
                    <div class="report-q"><strong>Q${index + 1}:</strong> ${item.q}</div>
                    <div class="report-user">❌ Your Answer: ${userVal === -1 ? '<i>Not Attempted</i>' : item.a[userVal]}</div>
                    <div class="report-correct">✅ Correct Answer: ${item.a[item.correct]}</div>
                </div>
            `;
        }
    });
    
    if (!hasWrong) {
        wrongHTML += "<p style='color:green; font-weight:bold;'>🎉 Brilliant! You got everything right!</p>";
    }
    
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('result-container').classList.remove('hidden');
    
    document.getElementById('score-board').innerHTML = `Final Score: ${score} / ${currentQuiz.length}`;
    document.getElementById('wrong-answers').innerHTML = wrongHTML;
    window.scrollTo(0, 0);
}