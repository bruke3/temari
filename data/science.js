/* Grade 9 – Natural sciences & Mathematics
   Format: { t: topic, q: question, o: [RIGHT answer first, wrong, wrong, wrong], e: explanation }
   The app shuffles the options, so always put the correct answer first. */
window.TEMARI = window.TEMARI || { subjects: [] };

TEMARI.subjects.push({
  id: "math",
  name: "Mathematics",
  icon: "📐",
  color: "#6366f1",
  blurb: "Numbers, equations, trigonometry, geometry & statistics",
  questions: [
    { t: "The Number System", q: "Which of the following is an irrational number?", o: ["√2", "√16", "0.25", "3/7"], e: "√2 cannot be written as a fraction p/q. √16 = 4, 0.25 = 1/4 and 3/7 are all rational." },
    { t: "The Number System", q: "Which fraction is equal to the repeating decimal 0.333…?", o: ["1/3", "3/10", "33/100", "1/9"], e: "Let x = 0.333…, then 10x = 3.333…. Subtracting gives 9x = 3, so x = 3/9 = 1/3." },
    { t: "The Number System", q: "What is the value of |−7| + |3|?", o: ["10", "−4", "4", "−10"], e: "Absolute value is the distance from zero, so |−7| = 7 and |3| = 3. 7 + 3 = 10." },
    { t: "The Number System", q: "Simplify 2³ × 2⁴.", o: ["2⁷", "2¹²", "4⁷", "4¹²"], e: "When multiplying powers with the same base, add the exponents: 2³⁺⁴ = 2⁷ = 128." },
    { t: "The Number System", q: "Write 0.00045 in scientific notation.", o: ["4.5 × 10⁻⁴", "4.5 × 10⁴", "45 × 10⁻⁵", "0.45 × 10⁻³"], e: "Move the decimal point 4 places right to get 4.5 (between 1 and 10), so the power is 10⁻⁴." },
    { t: "The Number System", q: "Simplify √50.", o: ["5√2", "25√2", "2√5", "10√5"], e: "√50 = √(25 × 2) = √25 × √2 = 5√2." },
    { t: "Solving Equations", q: "Solve: 3x − 5 = 16", o: ["x = 7", "x = 11/3", "x = 3", "x = 21"], e: "Add 5 to both sides: 3x = 21. Divide by 3: x = 7." },
    { t: "Solving Equations", q: "What are the solutions of x² − 5x + 6 = 0?", o: ["x = 2 or x = 3", "x = −2 or x = −3", "x = 1 or x = 6", "x = −1 or x = 6"], e: "Factorise: (x − 2)(x − 3) = 0, so x = 2 or x = 3." },
    { t: "Solving Equations", q: "How many real solutions does x² + 4x + 4 = 0 have?", o: ["One (a repeated root)", "Two", "None", "Infinitely many"], e: "The discriminant b² − 4ac = 16 − 16 = 0, so there is exactly one repeated root, x = −2." },
    { t: "Solving Equations", q: "Solve the system: x + y = 10 and x − y = 4", o: ["x = 7, y = 3", "x = 3, y = 7", "x = 6, y = 4", "x = 5, y = 5"], e: "Add the equations: 2x = 14, so x = 7. Then y = 10 − 7 = 3." },
    { t: "Solving Equations", q: "If the discriminant of a quadratic equation is negative, the equation has…", o: ["no real solutions", "two equal real solutions", "two different real solutions", "exactly three solutions"], e: "b² − 4ac < 0 means the square root of a negative number appears, so there is no real solution." },
    { t: "Solving Inequalities", q: "Solve: 2x + 3 > 11", o: ["x > 4", "x < 4", "x > 7", "x > 14"], e: "Subtract 3: 2x > 8. Divide by 2: x > 4." },
    { t: "Solving Inequalities", q: "Solve: −3x ≤ 12", o: ["x ≥ −4", "x ≤ −4", "x ≥ 4", "x ≤ 4"], e: "Divide both sides by −3. Dividing by a negative number reverses the inequality sign: x ≥ −4." },
    { t: "Solving Inequalities", q: "Which value of x satisfies |x| < 3?", o: ["x = −2", "x = −3", "x = 3", "x = 5"], e: "|x| < 3 means −3 < x < 3. Only −2 lies strictly between −3 and 3." },
    { t: "Introduction to Trigonometry", q: "In a right-angled triangle, sin θ equals…", o: ["opposite ÷ hypotenuse", "adjacent ÷ hypotenuse", "opposite ÷ adjacent", "hypotenuse ÷ opposite"], e: "Remember SOH-CAH-TOA: Sine = Opposite / Hypotenuse." },
    { t: "Introduction to Trigonometry", q: "What is the exact value of sin 30°?", o: ["1/2", "√3/2", "√2/2", "1"], e: "sin 30° = 1/2. This is one of the special angles worth memorising (30°, 45°, 60°)." },
    { t: "Introduction to Trigonometry", q: "What is tan 45°?", o: ["1", "0", "√3", "1/2"], e: "In a 45°–45°–90° triangle the two legs are equal, so opposite ÷ adjacent = 1." },
    { t: "Introduction to Trigonometry", q: "A ladder 10 m long leans against a wall and makes a 60° angle with the ground. How far is its foot from the wall?", o: ["5 m", "10 m", "5√3 m", "20 m"], e: "Distance = 10 × cos 60° = 10 × 1/2 = 5 m." },
    { t: "Regular Polygons", q: "What is the sum of the interior angles of a hexagon?", o: ["720°", "540°", "360°", "1080°"], e: "Use (n − 2) × 180°. For n = 6: 4 × 180° = 720°." },
    { t: "Regular Polygons", q: "What is the size of each exterior angle of a regular octagon?", o: ["45°", "135°", "60°", "40°"], e: "Exterior angles of any polygon add up to 360°. 360° ÷ 8 = 45°." },
    { t: "Regular Polygons", q: "A regular polygon has interior angles of 108°. How many sides does it have?", o: ["5", "6", "7", "8"], e: "Exterior angle = 180° − 108° = 72°. Number of sides = 360° ÷ 72° = 5 (a pentagon)." },
    { t: "Congruency and Similarity", q: "Two similar triangles have a scale factor of 2. What is the ratio of their areas?", o: ["4 : 1", "2 : 1", "8 : 1", "1 : 1"], e: "Areas scale by the square of the scale factor: 2² = 4." },
    { t: "Congruency and Similarity", q: "Which condition is NOT enough to prove two triangles congruent?", o: ["AAA (three equal angles)", "SSS", "SAS", "ASA"], e: "Three equal angles only prove the triangles are similar. They can still be different sizes." },
    { t: "Vectors in Two Dimensions", q: "What is the magnitude of the vector (3, 4)?", o: ["5", "7", "12", "25"], e: "|v| = √(3² + 4²) = √25 = 5." },
    { t: "Vectors in Two Dimensions", q: "If a = (2, 1) and b = (3, −4), what is a + b?", o: ["(5, −3)", "(−1, 5)", "(6, −4)", "(5, 5)"], e: "Add matching components: (2 + 3, 1 + (−4)) = (5, −3)." },
    { t: "Statistics and Probability", q: "What is the mean of 2, 4, 6, 8, 10?", o: ["6", "5", "8", "30"], e: "Sum = 30. There are 5 numbers, so the mean = 30 ÷ 5 = 6." },
    { t: "Statistics and Probability", q: "What is the median of 3, 7, 1, 9, 5?", o: ["5", "7", "3", "25"], e: "Order the data first: 1, 3, 5, 7, 9. The middle value is 5." },
    { t: "Statistics and Probability", q: "What is the mode of 2, 3, 3, 5, 7, 3, 5?", o: ["3", "5", "2", "7"], e: "The mode is the value that appears most often. 3 appears three times." },
    { t: "Statistics and Probability", q: "A fair die is rolled once. What is the probability of getting a number greater than 4?", o: ["1/3", "1/2", "2/3", "1/6"], e: "Favourable outcomes are 5 and 6, so 2 out of 6 = 1/3." },
    { t: "Statistics and Probability", q: "A coin is tossed twice. What is the probability of getting two heads?", o: ["1/4", "1/2", "1/3", "3/4"], e: "The outcomes are HH, HT, TH and TT. Only 1 of the 4 is HH." }
  ]
});

TEMARI.subjects.push({
  id: "physics",
  name: "Physics",
  icon: "⚡",
  color: "#f59e0b",
  blurb: "Measurement, motion, forces, energy & fluids",
  questions: [
    { t: "Physical Quantities", q: "What is the SI unit of force?", o: ["Newton (N)", "Joule (J)", "Watt (W)", "Pascal (Pa)"], e: "Force is measured in newtons. 1 N = 1 kg·m/s²." },
    { t: "Physical Quantities", q: "Which of these is a vector quantity?", o: ["Velocity", "Speed", "Mass", "Time"], e: "A vector has both magnitude and direction. Velocity has a direction; speed, mass and time do not." },
    { t: "Physical Quantities", q: "Which of these is NOT a fundamental (base) SI quantity?", o: ["Force", "Length", "Mass", "Time"], e: "Force is a derived quantity (mass × acceleration). Length, mass and time are base quantities." },
    { t: "Physical Quantities", q: "Convert 72 km/h to m/s.", o: ["20 m/s", "72 m/s", "7.2 m/s", "259.2 m/s"], e: "Divide by 3.6: 72 ÷ 3.6 = 20 m/s." },
    { t: "Physical Quantities", q: "Which instrument measures small lengths (like the diameter of a wire) most precisely?", o: ["Micrometer screw gauge", "Metre rule", "Measuring tape", "Beam balance"], e: "A micrometer screw gauge can measure to 0.01 mm, much finer than a ruler." },
    { t: "Motion in a Straight Line", q: "A car speeds up from rest to 20 m/s in 5 s. What is its acceleration?", o: ["4 m/s²", "100 m/s²", "25 m/s²", "0.25 m/s²"], e: "a = (v − u) / t = (20 − 0) / 5 = 4 m/s²." },
    { t: "Motion in a Straight Line", q: "An object starts from rest and accelerates at 2 m/s² for 3 s. How far does it travel?", o: ["9 m", "6 m", "18 m", "3 m"], e: "s = ut + ½at² = 0 + ½ × 2 × 3² = 9 m." },
    { t: "Motion in a Straight Line", q: "The slope of a velocity–time graph gives the…", o: ["acceleration", "displacement", "speed", "force"], e: "Slope = change in velocity ÷ time, which is acceleration." },
    { t: "Motion in a Straight Line", q: "The area under a velocity–time graph gives the…", o: ["displacement", "acceleration", "force", "mass"], e: "Velocity × time = displacement, so the area under the graph is the displacement." },
    { t: "Motion in a Straight Line", q: "A ball is dropped from rest. Ignoring air resistance, what is its speed after 2 s? (g = 10 m/s²)", o: ["20 m/s", "10 m/s", "5 m/s", "40 m/s"], e: "v = u + gt = 0 + 10 × 2 = 20 m/s." },
    { t: "Force and Newton's Laws", q: "Newton's first law of motion is also called the law of…", o: ["inertia", "acceleration", "action and reaction", "gravitation"], e: "An object stays at rest or keeps moving at constant velocity unless a net force acts on it. This resistance to change is inertia." },
    { t: "Force and Newton's Laws", q: "What force is needed to accelerate a 5 kg mass at 3 m/s²?", o: ["15 N", "8 N", "1.67 N", "2 N"], e: "F = ma = 5 × 3 = 15 N." },
    { t: "Force and Newton's Laws", q: "What is the weight of a 10 kg mass on Earth? (g = 9.8 m/s²)", o: ["98 N", "10 N", "9.8 N", "0.98 N"], e: "W = mg = 10 × 9.8 = 98 N. Mass is in kg; weight is a force in newtons." },
    { t: "Force and Newton's Laws", q: "\"For every action there is an equal and opposite reaction\" is Newton's…", o: ["third law", "first law", "second law", "law of gravitation"], e: "Newton's third law: forces always come in equal and opposite pairs acting on different objects." },
    { t: "Force and Newton's Laws", q: "Friction always acts…", o: ["opposite to the direction of motion", "in the direction of motion", "straight upward", "toward the centre of the Earth"], e: "Friction resists relative motion between surfaces, so it acts against the motion." },
    { t: "Work, Energy and Power", q: "A force of 50 N moves a box 4 m in the direction of the force. How much work is done?", o: ["200 J", "12.5 J", "54 J", "46 J"], e: "W = F × d = 50 × 4 = 200 J." },
    { t: "Work, Energy and Power", q: "What is the kinetic energy of a 2 kg ball moving at 3 m/s?", o: ["9 J", "6 J", "18 J", "3 J"], e: "KE = ½mv² = ½ × 2 × 3² = 9 J." },
    { t: "Work, Energy and Power", q: "A machine does 600 J of work in 30 s. What is its power?", o: ["20 W", "18,000 W", "630 W", "0.05 W"], e: "P = W / t = 600 / 30 = 20 W." },
    { t: "Work, Energy and Power", q: "A book is resting on a high shelf. What kind of energy does it mainly have?", o: ["Gravitational potential energy", "Kinetic energy", "Sound energy", "Chemical energy only"], e: "Because of its height above the ground, it stores gravitational potential energy (PE = mgh)." },
    { t: "Simple Machines", q: "A machine lifts a 400 N load with a 100 N effort. What is its mechanical advantage?", o: ["4", "300", "500", "0.25"], e: "MA = load ÷ effort = 400 ÷ 100 = 4." },
    { t: "Simple Machines", q: "Which of these is a simple machine?", o: ["Inclined plane", "Electric motor", "Car engine", "Generator"], e: "The six simple machines are the lever, pulley, wheel and axle, inclined plane, wedge and screw." },
    { t: "Fluid Statics", q: "A force of 100 N acts on an area of 2 m². What is the pressure?", o: ["50 Pa", "200 Pa", "102 Pa", "98 Pa"], e: "P = F / A = 100 / 2 = 50 Pa (N/m²)." },
    { t: "Fluid Statics", q: "Pressure in a liquid increases with…", o: ["depth", "the shape of the container", "the colour of the liquid", "the surface area"], e: "P = ρgh: pressure depends on depth (h), density and g, not on the container's shape." },
    { t: "Fluid Statics", q: "According to Archimedes' principle, the upthrust on a submerged object equals…", o: ["the weight of the fluid it displaces", "its own weight", "its volume", "the depth of the fluid"], e: "The buoyant force equals the weight of the fluid pushed aside by the object." },
    { t: "Temperature and Heat", q: "What is 25 °C on the Kelvin scale?", o: ["298 K", "248 K", "25 K", "−248 K"], e: "K = °C + 273, so 25 + 273 = 298 K." },
    { t: "Temperature and Heat", q: "Heat transfer through a vacuum (as from the Sun to Earth) happens by…", o: ["radiation", "conduction", "convection", "evaporation"], e: "Conduction and convection need a medium. Radiation travels as electromagnetic waves, even through empty space." }
  ]
});

TEMARI.subjects.push({
  id: "chemistry",
  name: "Chemistry",
  icon: "🧪",
  color: "#10b981",
  blurb: "Atoms, the periodic table, bonding & measurement",
  questions: [
    { t: "Chemistry and Measurement", q: "What is the SI unit for the amount of substance?", o: ["Mole (mol)", "Gram (g)", "Litre (L)", "Kelvin (K)"], e: "The mole is the SI base unit for amount of substance. One mole contains 6.02 × 10²³ particles." },
    { t: "Chemistry and Measurement", q: "A substance has a mass of 20 g and a volume of 5 cm³. What is its density?", o: ["4 g/cm³", "100 g/cm³", "0.25 g/cm³", "25 g/cm³"], e: "Density = mass ÷ volume = 20 ÷ 5 = 4 g/cm³." },
    { t: "Chemistry and Measurement", q: "A testable, possible explanation for an observation is called a…", o: ["hypothesis", "law", "conclusion", "variable"], e: "In the scientific method, you test a hypothesis by doing experiments." },
    { t: "Chemistry and Measurement", q: "Which of these is a physical change?", o: ["Melting ice", "Burning wood", "Rusting iron", "Cooking an egg"], e: "Melting only changes the state of water; no new substance forms. The others make new substances." },
    { t: "Chemistry and Measurement", q: "Which method best separates sand from water?", o: ["Filtration", "Evaporation only", "Distillation of the sand", "Magnetism"], e: "Sand is insoluble, so the filter paper keeps it while the water passes through." },
    { t: "Structure of the Atom", q: "Who discovered the electron, using cathode ray experiments?", o: ["J. J. Thomson", "Ernest Rutherford", "John Dalton", "Niels Bohr"], e: "In 1897, Thomson showed that cathode rays are made of tiny negative particles: electrons." },
    { t: "Structure of the Atom", q: "Rutherford's gold foil experiment showed that atoms have…", o: ["a small, dense, positive nucleus", "no empty space", "electrons inside a positive 'pudding'", "no charge at all"], e: "Most alpha particles passed straight through, but a few bounced back. This revealed a tiny, dense, positive nucleus." },
    { t: "Structure of the Atom", q: "The atomic number of an element equals the number of…", o: ["protons", "neutrons", "protons + neutrons", "electron shells"], e: "The atomic number (Z) is the number of protons, which identifies the element." },
    { t: "Structure of the Atom", q: "Sodium has atomic number 11 and mass number 23. How many neutrons does it have?", o: ["12", "11", "23", "34"], e: "Neutrons = mass number − atomic number = 23 − 11 = 12." },
    { t: "Structure of the Atom", q: "What is the electron configuration of sodium (Z = 11)?", o: ["2, 8, 1", "2, 9", "2, 8, 2", "8, 2, 1"], e: "Fill the shells in order: 2 in the first, 8 in the second, then 1 in the third." },
    { t: "Structure of the Atom", q: "Isotopes of an element have the same number of protons but different numbers of…", o: ["neutrons", "electrons", "protons", "shells"], e: "Examples are carbon-12 and carbon-14. Both have 6 protons but 6 and 8 neutrons." },
    { t: "Periodic Classification", q: "The modern periodic table arranges elements in order of increasing…", o: ["atomic number", "atomic mass", "density", "boiling point"], e: "Moseley's work showed that atomic number, not mass, is the right basis. This is the modern periodic law." },
    { t: "Periodic Classification", q: "The elements in Group 18 are called…", o: ["noble gases", "halogens", "alkali metals", "transition metals"], e: "He, Ne, Ar, Kr, Xe and Rn have full outer shells, so they are very unreactive." },
    { t: "Periodic Classification", q: "Lithium, sodium and potassium belong to which group?", o: ["Alkali metals (Group 1)", "Halogens (Group 17)", "Noble gases (Group 18)", "Alkaline earth metals (Group 2)"], e: "Group 1 metals each have one outer electron and react strongly with water." },
    { t: "Periodic Classification", q: "Across a period from left to right, atomic radius generally…", o: ["decreases", "increases", "stays the same", "doubles"], e: "The number of protons grows, so the nucleus pulls the electrons in the same shell closer." },
    { t: "Periodic Classification", q: "Going down a group, metallic character generally…", o: ["increases", "decreases", "stays the same", "disappears"], e: "The outer electrons are farther from the nucleus, so they are lost more easily. Metallic character increases." },
    { t: "Periodic Classification", q: "How many valence electrons does chlorine (Z = 17) have?", o: ["7", "17", "1", "8"], e: "Its configuration is 2, 8, 7, so there are 7 electrons in the outer shell (Group 17)." },
    { t: "Chemical Bonding", q: "An ionic bond forms when electrons are…", o: ["transferred from a metal to a non-metal", "shared equally between two non-metals", "shared by a 'sea' of electrons", "destroyed"], e: "For example, in NaCl, sodium gives one electron to chlorine, making Na⁺ and Cl⁻ ions." },
    { t: "Chemical Bonding", q: "Which compound has covalent bonds?", o: ["H₂O", "NaCl", "MgO", "KBr"], e: "In water, hydrogen and oxygen (both non-metals) share electrons. The others are ionic." },
    { t: "Chemical Bonding", q: "How many covalent bonds join the two atoms in an N₂ molecule?", o: ["3 (a triple bond)", "1", "2", "4"], e: "Each N atom needs 3 more electrons, so the two atoms share 3 pairs. This makes N₂ very stable." },
    { t: "Chemical Bonding", q: "Why do metals conduct electricity well?", o: ["They have delocalised (free) electrons", "They contain ions that cannot move", "They have no electrons", "They are always liquids"], e: "In metallic bonding, positive ions sit in a 'sea' of free electrons that can carry charge." }
  ]
});

TEMARI.subjects.push({
  id: "biology",
  name: "Biology",
  icon: "🧬",
  color: "#22c55e",
  blurb: "Cells, classification, human health & ecology",
  questions: [
    { t: "Cell Biology", q: "What is the basic structural and functional unit of life?", o: ["Cell", "Tissue", "Organ", "Atom"], e: "All living things are made of cells. This is the first idea of the cell theory." },
    { t: "Cell Biology", q: "Which organelle is known as the 'powerhouse of the cell'?", o: ["Mitochondrion", "Ribosome", "Nucleus", "Golgi body"], e: "Mitochondria release energy (ATP) from food through cellular respiration." },
    { t: "Cell Biology", q: "In which organelle does photosynthesis take place?", o: ["Chloroplast", "Mitochondrion", "Vacuole", "Cell membrane"], e: "Chloroplasts contain chlorophyll, which traps light energy to make glucose." },
    { t: "Cell Biology", q: "Which structure is found in plant cells but NOT in animal cells?", o: ["Cell wall", "Cell membrane", "Nucleus", "Mitochondria"], e: "Plant cells have a cellulose cell wall that gives support. Animal cells have only a membrane." },
    { t: "Cell Biology", q: "Which part of the cell contains DNA and controls the cell's activities?", o: ["Nucleus", "Cytoplasm", "Vacuole", "Cell wall"], e: "The nucleus holds the genetic material (DNA) that directs the cell." },
    { t: "Cell Biology", q: "Who first used the word 'cell' after looking at cork under a microscope?", o: ["Robert Hooke", "Charles Darwin", "Louis Pasteur", "Gregor Mendel"], e: "In 1665, Robert Hooke saw tiny box-like compartments in cork and called them 'cells'." },
    { t: "Cell Biology", q: "The movement of water across a partially permeable membrane is called…", o: ["osmosis", "diffusion of gases", "active transport", "photosynthesis"], e: "Osmosis moves water from a dilute solution to a more concentrated one through a membrane." },
    { t: "Cell Biology", q: "In diffusion, particles move from…", o: ["high to low concentration", "low to high concentration", "only into cells", "only out of cells"], e: "Diffusion is the net movement down a concentration gradient. It needs no energy." },
    { t: "Classification of Organisms", q: "Who introduced the binomial system of naming organisms?", o: ["Carolus Linnaeus", "Aristotle", "Robert Brown", "Anton van Leeuwenhoek"], e: "Linnaeus gave every species a two-part name: genus + species." },
    { t: "Classification of Organisms", q: "What is the scientific name of modern humans?", o: ["Homo sapiens", "Homo erectus", "Australopithecus afarensis", "Pan troglodytes"], e: "Homo is the genus and sapiens is the species. Pan troglodytes is the chimpanzee." },
    { t: "Classification of Organisms", q: "Which is the correct order from the largest to the smallest group?", o: ["Kingdom → Phylum → Class → Order → Family → Genus → Species", "Kingdom → Class → Phylum → Order → Genus → Family → Species", "Species → Genus → Family → Order → Class → Phylum → Kingdom", "Phylum → Kingdom → Class → Order → Family → Species → Genus"], e: "Memory trick: 'King Philip Came Over For Good Soup'." },
    { t: "Classification of Organisms", q: "Bacteria belong to which group of organisms?", o: ["Prokaryotes", "Eukaryotes", "Fungi", "Plants"], e: "Bacterial cells have no true nucleus, so they are prokaryotes." },
    { t: "Human Biology and Health", q: "Which disease is caused by a lack of vitamin C?", o: ["Scurvy", "Rickets", "Goitre", "Night blindness"], e: "Scurvy causes bleeding gums and weakness. Citrus fruits are rich in vitamin C." },
    { t: "Human Biology and Health", q: "Goitre (swelling of the thyroid gland) is caused by a lack of…", o: ["iodine", "iron", "calcium", "vitamin A"], e: "The thyroid needs iodine to make hormones. Iodised salt helps prevent goitre." },
    { t: "Human Biology and Health", q: "Kwashiorkor is mainly caused by a lack of…", o: ["protein", "carbohydrates", "water", "vitamin D"], e: "Kwashiorkor is protein malnutrition. It causes a swollen belly and is most common in young children." },
    { t: "Human Biology and Health", q: "Malaria is transmitted by the bite of an infected female…", o: ["Anopheles mosquito", "Tsetse fly", "House fly", "Culex mosquito"], e: "The Plasmodium parasite is carried by female Anopheles mosquitoes. Bed nets help prevent malaria." },
    { t: "Human Biology and Health", q: "Which enzyme in saliva starts the digestion of starch?", o: ["Amylase", "Pepsin", "Lipase", "Trypsin"], e: "Salivary amylase breaks starch down into maltose (a sugar) in the mouth." },
    { t: "Human Biology and Health", q: "Which substance in red blood cells carries oxygen?", o: ["Haemoglobin", "Plasma", "Insulin", "Fibrin"], e: "Haemoglobin is an iron-containing protein that binds oxygen in the lungs." },
    { t: "Human Biology and Health", q: "HIV mainly attacks which cells of the body?", o: ["White blood cells (T-helper cells)", "Red blood cells", "Nerve cells", "Bone cells"], e: "HIV destroys the CD4 T-helper cells, which weakens the immune system." },
    { t: "Ecology", q: "In a food chain, green plants are called…", o: ["producers", "primary consumers", "decomposers", "carnivores"], e: "Plants make their own food by photosynthesis, so they produce energy for the whole chain." },
    { t: "Ecology", q: "Organisms that break down dead material and return nutrients to the soil are…", o: ["decomposers", "producers", "herbivores", "predators"], e: "Bacteria and fungi are decomposers that recycle nutrients in an ecosystem." },
    { t: "Ecology", q: "Which gas do plants absorb from the air for photosynthesis?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], e: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, using light energy." }
  ]
});
