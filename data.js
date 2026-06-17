// data.js - Nobel Prize Digital Exhibition Database

const NOBEL_DATA = {
  // Information about Nobel Prize Origins
  history: {
    title: "How and When the Nobel Prize Started",
    established: 1895,
    firstAwarded: 1901,
    creator: "Alfred Nobel",
    description: `The Nobel Prizes were established by the will of Alfred Nobel, a Swedish chemist, engineer, and industrialist most famous for inventing dynamite. Nobel signed his last will and testament at the Swedish-Norwegian Club in Paris on November 27, 1895. Having amassed a massive fortune from his 355 inventions and business empires, Nobel was troubled by how the public would remember him, particularly after a French newspaper mistakenly published his obituary titled 'The Merchant of Death is Dead' in 1888.`,
    details: [
      {
        year: "1895",
        title: "Alfred Nobel's Last Will",
        content: "Alfred Nobel dedicates 94% of his total assets (31 million Swedish Kronor) to establish five annual prizes: Physics, Chemistry, Physiology or Medicine, Literature, and Peace."
      },
      {
        year: "1896",
        title: "Death of Alfred Nobel",
        content: "Alfred Nobel passes away on December 10 in Sanremo, Italy. His will sparks legal battles with relatives and requires negotiations with institutions named as award-giving bodies."
      },
      {
        year: "1900",
        title: "The Nobel Foundation is Established",
        content: "King Oscar II of Sweden approves the statutes of the newly created Nobel Foundation to manage the capital and administer the awards."
      },
      {
        year: "1901",
        title: "First Nobel Prizes Awarded",
        content: "On the fifth anniversary of Nobel's death, the first prizes are presented in Stockholm and Oslo. Winners include Wilhelm Röntgen (Physics) and Henry Dunant (Peace)."
      },
      {
        year: "1968",
        title: "Sveriges Riksbank Prize in Economic Sciences",
        content: "Sweden's central bank (Sveriges Riksbank) funds a sixth prize in Economic Sciences in Memory of Alfred Nobel, administered by the Nobel Foundation starting in 1969."
      }
    ]
  },

  // Nobel Prize Categories
  categories: [
    {
      id: "physics",
      name: "Physics",
      icon: "fa-atom",
      established: 1901,
      awardedBy: "Royal Swedish Academy of Sciences",
      description: "Awarded to individuals who have made the most outstanding contributions to mankind in the field of physics, uncovering the fundamental laws of nature.",
      famousInvention: "The Discovery of X-rays, The Transistor, Theory of Relativity."
    },
    {
      id: "chemistry",
      name: "Chemistry",
      icon: "fa-flask",
      established: 1901,
      awardedBy: "Royal Swedish Academy of Sciences",
      description: "Awarded for the most important chemical discovery or improvement, advancing our understanding of substances, structures, and chemical reactions.",
      famousInvention: "Discovery of Radium and Polonium, DNA Sequencing, Crispr-Cas9 Gene Editing."
    },
    {
      id: "medicine",
      name: "Physiology or Medicine",
      icon: "fa-dna",
      established: 1901,
      awardedBy: "Nobel Assembly at the Karolinska Institute",
      description: "Awarded for outstanding discoveries in physiology or medicine that have revolutionized human health, treated diseases, or explained life systems.",
      famousInvention: "Discovery of Penicillin, Structure of DNA, IVF (In Vitro Fertilization)."
    },
    {
      id: "literature",
      name: "Literature",
      icon: "fa-book-open",
      established: 1901,
      awardedBy: "Swedish Academy",
      description: "Awarded to the author who has produced in the field of literature the most outstanding work in an ideal direction, breaking linguistic and cultural barriers.",
      famousInvention: "Masterpieces of poetry, novels, and philosophical works."
    },
    {
      id: "peace",
      name: "Peace",
      icon: "fa-dove",
      established: 1901,
      awardedBy: "Norwegian Nobel Committee",
      description: "Awarded to the person who has done the most or best to advance fellowship among nations, the abolition or reduction of standing armies, and peace congresses.",
      famousInvention: "Humanitarian aids, international treaties, non-violent civil rights movements."
    },
    {
      id: "economics",
      name: "Economic Sciences",
      icon: "fa-chart-line",
      established: 1968,
      awardedBy: "Royal Swedish Academy of Sciences",
      description: "Established in 1968 by Sveriges Riksbank in memory of Alfred Nobel. Awarded for intellectual milestones in the understanding of economic systems and behaviors.",
      famousInvention: "Game Theory, Behavioral Economics, Microfinance Analysis."
    }
  ],

  // Nobel Winners (Laureates) database with Career Briefs
  laureates: [
    {
      id: "einstein-albert",
      name: "Albert Einstein",
      year: 1921,
      category: "physics",
      country: "Germany / Switzerland",
      motivation: "For his services to Theoretical Physics, and especially for his discovery of the law of the photoelectric effect.",
      brief: "Albert Einstein developed the theory of relativity, one of the two pillars of modern physics (alongside quantum mechanics). His work is also known for its influence on the philosophy of science. While he is most famous for his mass-equivalence formula E = mc², his Nobel Prize was awarded for his discovery of the law of the photoelectric effect, which laid the foundation for quantum theory.",
      accomplishments: [
        "Proposed the Special Theory of Relativity (1905) and General Theory of Relativity (1915).",
        "Explained Brownian motion, proving the existence of atoms.",
        "Formulated the photoelectric effect, demonstrating that light behaves as packets of energy (photons)."
      ],
      gender: "male",
      image: "images/einstein.png"
    },
    {
      id: "curie-marie",
      name: "Marie Curie",
      year: 1903,
      category: "physics",
      country: "Poland / France",
      motivation: "In recognition of the extraordinary services they have rendered by their joint researches on the radiation phenomena discovered by Professor Henri Becquerel.",
      brief: "Marie Skłodowska-Curie was a pioneering physicist and chemist. She was the first woman to win a Nobel Prize, the first person to win twice, and the only person to win Nobel Prizes in two different scientific fields (Physics in 1903 and Chemistry in 1911). Her achievements include the development of the theory of radioactivity, techniques for isolating radioactive isotopes, and the discovery of two elements, polonium and radium.",
      accomplishments: [
        "Coined the term 'radioactivity' and discovered radium and polonium.",
        "Championed the use of portable X-ray machines (known as 'Little Curies') on the battlefields of WWI.",
        "First female professor at the University of Paris (Sorbonne)."
      ],
      gender: "female",
      image: "images/marie_curie.png"
    },
    {
      id: "curie-marie-chem",
      name: "Marie Curie",
      year: 1911,
      category: "chemistry",
      country: "Poland / France",
      motivation: "In recognition of her services to the advancement of chemistry by the discovery of the elements radium and polonium, by the isolation of radium and the study of the nature and compounds of this remarkable element.",
      brief: "Following her 1903 Physics prize, Marie Curie continued investigating radioactivity. Despite the tragic death of her husband and research partner Pierre Curie in 1906, she succeeded in isolating pure radium metal, establishing its atomic weight, and defining radium as an element, earning her a second Nobel Prize in Chemistry in 1911.",
      accomplishments: [
        "Isolated pure radium metal through electrolysis.",
        "Established international standards for radioactive emissions (the Curie unit).",
        "Founded the Radium Institute (now Curie Institute) in Paris and Warsaw."
      ],
      gender: "female",
      image: "images/marie_curie.png"
    },
    {
      id: "fleming-alexander",
      name: "Alexander Fleming",
      year: 1945,
      category: "medicine",
      country: "United Kingdom",
      motivation: "For the discovery of penicillin and its curative effect in various infectious diseases.",
      brief: "Sir Alexander Fleming was a Scottish physician and microbiologist. His best-known discoveries are the enzyme lysozyme in 1923 and the world's first broadly effective antibiotic substance, benzylpenicillin (Penicillin G), from the mould Penicillium notatum in 1928, for which he shared the Nobel Prize in 1945 with Howard Florey and Ernst Boris Chain.",
      accomplishments: [
        "Accidentally discovered penicillin when a staphylococcus culture plate was contaminated with mould.",
        "Demonstrated that the mould produced a substance that killed bacteria without harming human cells.",
        "Warned of the danger of antibiotic resistance in his Nobel lecture."
      ],
      gender: "male"
    },
    {
      id: "king-martin-luther",
      name: "Martin Luther King Jr.",
      year: 1964,
      category: "peace",
      country: "United States",
      motivation: "For his non-violent struggle for civil rights for the Afro-American population.",
      brief: "Martin Luther King Jr. was an American Christian minister and activist who became the most visible spokesperson and leader in the civil rights movement from 1955 until his assassination in 1968. King advanced civil rights through non-violence and civil disobedience, inspired by his Christian beliefs and the non-violent activism of Mahatma Gandhi.",
      accomplishments: [
        "Led the 1955 Montgomery bus boycott and became the first president of the SCLC.",
        "Organized the 1963 March on Washington, where he delivered his famous 'I Have a Dream' speech.",
        "Advocated for the Civil Rights Act of 1964 and Voting Rights Act of 1965."
      ],
      gender: "male",
      image: "images/mlk.png"
    },
    {
      id: "yousafzai-malala",
      name: "Malala Yousafzai",
      year: 2014,
      category: "peace",
      country: "Pakistan",
      motivation: "For their struggle against the suppression of children and young people and for the right of all children to education.",
      brief: "Malala Yousafzai is a Pakistani activist for female education and the youngest Nobel Prize laureate in history, winning the Peace Prize at age 17. She is known for human rights advocacy, especially the education of women and children in her native Swat Valley in northwest Pakistan, where the local Taliban had at times banned girls from attending school.",
      accomplishments: [
        "Wrote an anonymous blog for BBC Urdu detailing life under Taliban occupation at age 11.",
        "Survived an assassination attempt on a school bus in 2012.",
        "Co-founded the Malala Fund to champion girls' education globally."
      ],
      gender: "female",
      image: "images/malala.png"
    },
    {
      id: "watson-crick",
      name: "Francis Crick & James Watson",
      year: 1962,
      category: "medicine",
      country: "UK / USA",
      motivation: "For their discoveries concerning the molecular structure of nucleic acids and its significance for information transfer in living material.",
      brief: "Francis Crick, James Watson, and Maurice Wilkins were awarded the Nobel Prize for solving the structure of DNA (Deoxyribonucleic Acid). Using X-ray diffraction data collected by Rosalind Franklin, they constructed a three-dimensional double helix model that explained how genetic information is stored and copied in living organisms.",
      accomplishments: [
        "Proposed the double-helix structure of DNA in a landmark 1953 Nature paper.",
        "Demonstrated the complementary base pairing mechanism (Adenine-Thymine, Cytosine-Guanine).",
        "Laid the cornerstone of modern molecular biology and genetic engineering."
      ],
      gender: "male"
    },
    {
      id: "feynman-richard",
      name: "Richard Feynman",
      year: 1965,
      category: "physics",
      country: "United States",
      motivation: "For their fundamental work in quantum electrodynamics, with deep-ploughing consequences for the physics of elementary particles.",
      brief: "Richard Phillips Feynman was an American theoretical physicist known for his work in the path integral formulation of quantum mechanics, the theory of quantum electrodynamics (QED), and the physics of the superfluidity of supercooled liquid helium, as well as in particle physics for which he proposed the parton model. He shared the 1965 Nobel Prize with Julian Schwinger and Shin'ichiro Tomonaga.",
      accomplishments: [
        "Created Feynman diagrams, visual representations of mathematical expressions governing subatomic particles.",
        "Assisted in the development of the atomic bomb (Manhattan Project).",
        "Wrote 'The Feynman Lectures on Physics' and pioneered concepts of nanotechnology."
      ],
      gender: "male"
    },
    {
      id: "marquez-gabriel",
      name: "Gabriel García Márquez",
      year: 1982,
      category: "literature",
      country: "Colombia",
      motivation: "For his novels and short stories, in which the fantastic and the realistic are combined in a richly composed world of imagination, reflecting a continent's life and conflicts.",
      brief: "Gabriel García Márquez was a Colombian novelist, short-story writer, screenwriter, and journalist. Affectionately known as 'Gabo' throughout Latin America, he is considered one of the most significant authors of the 20th century. He popularized 'magical realism', a literary style that incorporates mythic elements into realistic settings.",
      accomplishments: [
        "Authored 'One Hundred Years of Solitude' (1967), which sold over 50 million copies.",
        "Wrote 'Love in the Time of Cholera' (1985).",
        "Spearheaded the boom of Latin American literature in the mid-20th century."
      ],
      gender: "male"
    },
    {
      id: "teresa-mother",
      name: "Mother Teresa",
      year: 1979,
      category: "peace",
      country: "India / Albania",
      motivation: "For her work for bringing help to suffering humanity.",
      brief: "Mother Teresa (canonized as Saint Teresa of Calcutta) was an Albanian-Indian Roman Catholic nun who founded the Missionaries of Charity in 1950. The congregation grew to manage homes for people dying of HIV/AIDS, leprosy, and tuberculosis, soup kitchens, dispensaries, mobile clinics, orphanages, and schools across the globe.",
      accomplishments: [
        "Founded the Missionaries of Charity, operating in over 120 countries.",
        "Opened 'Nirmal Hriday' (Home for the Dying) in Calcutta to provide free care to the destitute.",
        "Refused the traditional Nobel ceremonial banquet, requesting the $192,000 funds be given to the poor."
      ],
      gender: "female"
    },
    {
      id: "nash-john",
      name: "John Forbes Nash Jr.",
      year: 1994,
      category: "economics",
      country: "United States",
      motivation: "For their pioneering analysis of equilibria in the theory of non-cooperative games.",
      brief: "John Forbes Nash Jr. was an American mathematician who made fundamental contributions to game theory, differential geometry, and the study of partial differential equations. His work has provided insight into the factors that govern chance and decision-making inside complex systems in daily life. His life and struggle with schizophrenia became the subject of the biography and Oscar-winning film 'A Beautiful Mind'.",
      accomplishments: [
        "Formulated the Nash Equilibrium, a crucial concept in non-cooperative games.",
        "Proved the Nash embedding theorem in differential geometry.",
        "Applied game theory to international trade negotiations and economic strategy."
      ],
      gender: "male"
    },
    {
      id: "pauling-linus",
      name: "Linus Pauling",
      year: 1954,
      category: "chemistry",
      country: "United States",
      motivation: "For his research into the nature of the chemical bond and its application to the elucidation of the structure of complex substances.",
      brief: "Linus Pauling was an American chemist, biochemist, peace activist, author, and educator. He was one of the founders of the fields of quantum chemistry and molecular biology. Pauling is one of only four people to have won two Nobel Prizes, and is the only person to have won two undivided Nobel Prizes (Chemistry in 1954 and Peace in 1962 for his anti-nuclear activism).",
      accomplishments: [
        "Published 'The Nature of the Chemical Bond' (1939), revolutionizing chemical structures.",
        "Discovered the alpha-helix structure of proteins.",
        "Led petitions against nuclear testing, which helped lead to the Partial Test Ban Treaty in 1963."
      ],
      gender: "male"
    },
    {
      id: "bardeen-john",
      name: "John Bardeen",
      year: 1956,
      category: "physics",
      country: "United States",
      motivation: "For their researches on semiconductors and their discovery of the transistor effect.",
      brief: "John Bardeen was an American physicist and electrical engineer. He is the only person to have won the Nobel Prize in Physics twice: first in 1956 with William Shockley and Walter Brattain for the invention of the transistor; and second in 1972 with Leon Cooper and John Robert Schrieffer for a fundamental theory of conventional superconductivity (BCS theory).",
      accomplishments: [
        "Co-invented the transistor, replacing vacuum tubes and initiating the microelectronics revolution.",
        "Developed the BCS theory of superconductivity, explaining why materials lose electrical resistance.",
        "Paved the way for modern computers, microchips, and MRI machines."
      ],
      gender: "male"
    },
    {
      id: "sanger-frederick",
      name: "Frederick Sanger",
      year: 1958,
      category: "chemistry",
      country: "United Kingdom",
      motivation: "For his work on the structure of proteins, especially that of insulin.",
      brief: "Frederick Sanger was an English biochemist who twice received the Nobel Prize in Chemistry. In 1958, he won for determining the amino acid sequence of insulin, proving proteins have defined structures. In 1980, he shared the prize with Walter Gilbert for developing 'Sanger sequencing', a method to determine the base sequence of nucleic acids, which enabled the Human Genome Project.",
      accomplishments: [
        "Determined the complete amino acid sequence of bovine insulin.",
        "Invented the dideoxy chain termination method (Sanger Sequencing) for DNA.",
        "One of the founding fathers of genomics and molecular genetics."
      ],
      gender: "male"
    }
  ],

  // Public Nominations Database (Explaining the 50-year secrecy rule)
  nominations: [
    {
      nominee: "Albert Einstein",
      year: 1910,
      category: "physics",
      nominator: "Wilhelm Ostwald",
      result: "Not Awarded in 1910 (Won in 1921)",
      note: "Einstein was nominated 62 times before he finally won in 1921. Nominations before 1921 were mostly rejected because the Nobel Committee felt his theory of relativity was too theoretical and lacked experimental proof at the time."
    },
    {
      nominee: "Mahatma Gandhi",
      year: 1948,
      category: "peace",
      nominator: "Members of the Norwegian Parliament",
      result: "Not Awarded",
      note: "Gandhi was nominated 5 times (1937, 1938, 1939, 1947, and January 1948 shortly before his assassination). The Nobel Committee chose not to award the Peace Prize in 1948, declaring 'there was no suitable living candidate.' Decades later, Nobel committee members publicly regretted the omission."
    },
    {
      nominee: "Dmitri Mendeleev",
      year: 1906,
      category: "chemistry",
      nominator: "Adolf von Baeyer",
      result: "Not Awarded",
      note: "The inventor of the Periodic Table was nominated in 1905 and 1906. He lost the 1906 prize by a single vote in the Academy committee because Svante Arrhenius argued that the periodic table was too old and widely established to be considered a 'recent discovery'."
    },
    {
      nominee: "Nikola Tesla",
      year: 1915,
      category: "physics",
      nominator: "Rumored joint nomination with Thomas Edison",
      result: "Not Awarded",
      note: "Though rumors persisted that Tesla and Edison refused to share a prize, historical archives reveal Tesla was nominated in 1937 by Felix Ehrenhaft. Edison was nominated in 1915. They were never voted to win due to the committee's preference for experimental verification of physical theories."
    },
    {
      nominee: "Leo Tolstoy",
      year: 1901,
      category: "literature",
      nominator: "Ludvig Annerstedt",
      result: "Not Awarded",
      note: "The author of 'War and Peace' was nominated for the first Literature prize in 1901. He was rejected by the Academy secretary Carl David af Wirsén, who interpreted Alfred Nobel's clause of 'work in an ideal direction' to mean conservative idealism, which Tolstoy's anarchic religious views violated."
    },
    {
      nominee: "Rosalind Franklin",
      year: 1962,
      category: "medicine",
      nominator: "N/A (Posthumous Rule)",
      result: "Not Nominated / Posthumous",
      note: "Franklin's X-ray photographs of DNA were crucial for Watson and Crick's model. However, she passed away in 1958 at age 37 from ovarian cancer. Under the Nobel rules, prizes cannot be awarded posthumously and no more than three people can share a prize, which prevented her formal recognition in 1962."
    }
  ],

  // News section
  news: [
    {
      id: "news-1",
      date: "October 12, 2025",
      title: "Nobel Foundation Announces Prize Amount Increase for 2026",
      summary: "The Nobel Foundation has approved a capital distribution adjustment, raising the individual prize amount to 11.5 million Swedish kronor (SEK).",
      content: "Due to favorable long-term investment yields and stable market capitalization of the trust fund set up in Alfred Nobel's will, the board of the Nobel Foundation has confirmed an increase of 500,000 SEK per category. This ensures the real purchasing power of the prize matches historical milestones of the mid-20th century."
    },
    {
      id: "news-2",
      date: "September 28, 2025",
      title: "Stockholm preparing for Nobel Week 2025",
      summary: "Preparations are underway for the grand Nobel Week in Stockholm and Oslo, returning with full public events, symposia, and concerts.",
      content: "The Stockholm Concert Hall (Konserthuset) and the Oslo City Hall have completed sound checks and seating arrangements. Laureates from past years are scheduled to deliver joint panel discussions on global climate initiatives and advances in artificial intelligence ethics."
    },
    {
      id: "news-3",
      date: "August 15, 2025",
      title: "Nobel Museum Hosts New Exhibition: 'Tools of Discovery'",
      summary: "An interactive exhibition displaying original laboratory instruments, notebooks, and models belonging to Marie Curie and Alexander Fleming opens in Stockholm.",
      content: "Visitors will get to see Marie Curie's electroscope, original glass petri dishes contaminated with Penicillium notatum used by Fleming, and hand-drawn double helix sketches by Francis Crick. The exhibition includes virtual reality simulations of molecular bonding."
    }
  ],

  // Events schedule
  events: [
    {
      date: "December 5, 2026",
      time: "10:00 AM",
      location: "Nobel Museum, Stockholm",
      title: "Press Conference & Welcome Reception",
      description: "Welcome address to the arriving Laureates of the year, detailing their scheduled engagements."
    },
    {
      date: "December 7, 2026",
      time: "2:00 PM",
      location: "Karolinska Institutet, Stockholm",
      title: "Nobel Lectures in Physiology or Medicine",
      description: "The Laureates present their scientific lectures detailing the breakthroughs that earned them the prize."
    },
    {
      date: "December 8, 2026",
      time: "1:00 PM",
      location: "Stockholm University",
      title: "Nobel Lectures in Physics & Chemistry",
      description: "In-depth scientific lectures covering quantum breakthroughs and molecular synthesis techniques."
    },
    {
      date: "December 9, 2026",
      time: "7:00 PM",
      location: "Stockholm Concert Hall",
      title: "Nobel Prize Concert",
      description: "A classical concert in honor of the year's Laureates, featuring world-renowned conductors and soloists."
    },
    {
      date: "December 10, 2026",
      time: "4:30 PM",
      location: "Stockholm Concert Hall & Oslo City Hall",
      title: "Official Award Ceremonies",
      description: "Prizes in Physics, Chemistry, Medicine, Literature, and Economics are presented in Stockholm by His Majesty the King of Sweden. The Peace Prize is presented in Oslo by the Chair of the Norwegian Nobel Committee."
    },
    {
      date: "December 10, 2026",
      time: "7:00 PM",
      location: "Stockholm City Hall",
      title: "The Nobel Banquet",
      description: "The grand, televised formal banquet in the Blue Hall for Laureates, royalty, and international guests."
    }
  ],

  // Videos list
  videos: [
    {
      id: "vid-nobel-story",
      title: "The Life of Alfred Nobel & The Will",
      type: "informative",
      duration: "4:15",
      thumbnail: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=800&q=80",
      description: "Explore the dramatic life of Alfred Nobel, his inventions of dynamite and blasting gelatin, and how a mistaken obituary led him to create the most prestigious prizes in the world.",
      youtubeId: "vB87_8Xw0yE", // YouTube official ID example or placeholder
      inventionDetail: "N/A"
    },
    {
      id: "vid-xray",
      title: "Invention of X-Rays: Wilhelm Röntgen",
      type: "invention",
      duration: "3:40",
      thumbnail: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=800&q=80",
      description: "How Wilhelm Röntgen accidentally discovered a new type of radiation in 1895 that could penetrate solid matter and photograph bones, earning the first Nobel Prize in Physics in 1901.",
      youtubeId: "Rz0S_Eexn2w",
      inventionDetail: "Röntgen discharge tubes operated under vacuum. The glowing barium platinocyanide screens nearby proved invisible rays were emitted, changing medicine forever."
    },
    {
      id: "vid-penicillin",
      title: "Discovery of Penicillin: Alexander Fleming",
      type: "invention",
      duration: "5:12",
      thumbnail: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80",
      description: "The story of how a messy lab desk in London led to the discovery of the first wonder drug, penicillin, saving millions of lives from lethal bacterial infections.",
      youtubeId: "59yI2kZ21aA",
      inventionDetail: "A culture plate of Staphylococcus aureus had been contaminated by a green mould (Penicillium notatum), producing a halo of inhibited bacterial growth."
    },
    {
      id: "vid-dna",
      title: "DNA Double Helix Structure",
      type: "invention",
      duration: "4:45",
      thumbnail: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80",
      description: "An educational dive into Watson, Crick, and Wilkins decoding the DNA double-helix using Rosalind Franklin's Photo 51 X-ray crystallography, triggering the genomic era.",
      youtubeId: "JiME-W58KpU",
      inventionDetail: "The twisted ladder design where base pairs fit together precisely. This chemical layout explained both replication and information storage."
    },
    {
      id: "vid-transistor",
      title: "The Transistor: The Spark of Computers",
      type: "invention",
      duration: "6:20",
      thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      description: "How Bardeen, Brattain, and Shockley created the point-contact transistor at Bell Labs in 1947, replacing fragile vacuum tubes and paving the way for microchips.",
      youtubeId: "81kQZ2bX9J0",
      inventionDetail: "Germanium crystal contact points that could amplify electrical currents, enabling modern logic gates and digital silicon circuits."
    }
  ],

  // FAQs
  faqs: [
    {
      q: "Who was Alfred Nobel and why did he establish the prizes?",
      a: "Alfred Nobel (1833–1896) was a Swedish inventor and industrialist who invented dynamite and amassed a massive fortune. Troubled by how he would be remembered (after a French newspaper mistakenly called him the 'Merchant of Death' because of dynamite's military uses), he signed a will in 1895 allocating 94% of his fortune to establish prizes honoring achievements that provide the 'greatest benefit to mankind' in Physics, Chemistry, Medicine, Literature, and Peace."
    },
    {
      q: "Can a Nobel Prize be awarded posthumously?",
      a: "No. Since 1974, the statutes of the Nobel Foundation stipulate that a prize cannot be awarded posthumously unless the death occurs after the announcement of the Nobel Prize. Before 1974, only two people had received it posthumously: Dag Hammarskjöld (Peace, 1961) and Erik Axel Karlfeldt (Literature, 1931)."
    },
    {
      q: "What is the 50-year secrecy rule for nominations?",
      a: "The Nobel Foundation restricts public disclosure of nomination records, deliberations, and opinions of the committee members for a period of 50 years. This means the detailed list of nominators and nominees for the 2026 prizes will not be released until the year 2076."
    },
    {
      q: "How many people can share a single Nobel Prize?",
      a: "A Nobel Prize can be shared by a maximum of three individuals per category in any given year. If a prize is shared, the monetary award is split equally or in a 50-25-25 ratio."
    },
    {
      q: "Why is there no Nobel Prize in Mathematics?",
      a: "There is no official historical record of why Alfred Nobel excluded mathematics. Popular rumors suggest a personal rivalry with mathematician Mittag-Leffler, but historians believe Nobel simply did not value mathematics as a practical science that directly benefits humanity in the way physics, chemistry, medicine, and engineering do."
    },
    {
      q: "Who awards the Nobel Prizes and where are they presented?",
      a: "The Physics, Chemistry, and Economic Sciences prizes are awarded by the Royal Swedish Academy of Sciences. The Medicine prize is awarded by the Karolinska Institutet's Nobel Assembly. The Literature prize is awarded by the Swedish Academy. These five prizes are presented in Stockholm, Sweden. The Peace Prize is awarded by the Norwegian Nobel Committee and presented in Oslo, Norway."
    }
  ]
};
