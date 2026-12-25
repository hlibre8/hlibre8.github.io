/*
Shared news items for the homepage and news.html.

To add a new item, copy one object, paste it near the top, and edit the fields.
Keep date in YYYY-MM-DD format so the site can sort entries newest-first.

Use summary for a shorter homepage preview. Optional: link, linkLabel,
extraLinks (label/href pairs), image, imageAlt and caption. For multiple
photos, use a photos array instead of the single image fields.
*/

window.NEWS_ITEMS = [
  {
    date: "2026-12-19",
    title: "More than a scholarship",
    summary: "I shared what the Kummer Vanguard Scholars community means to me in the Kummer Institute’s 2025–26 annual report.",
    description: "I met some of my closest friends at Missouri S&T through Kummer Vanguard Scholars. In the Kummer Institute’s 2025–26 annual report, I talked about those friendships and how we bring students’ ideas for speakers and events to life on the steering committee.",
    link: "https://kummerannual.mst.edu/2025-26/more-than-a-scholarship/",
    linkLabel: "Read the Kummer Institute feature"
  },
  {
    date: "2026-12-09",
    title: "USRA Distinguished Undergraduate Award",
    summary: "I received the Frederick A. Tarantino Memorial Scholarship as one of six 2026 awardees.",
    description: "I’m one of six students the Universities Space Research Association recognized this year. I received the Frederick A. Tarantino Memorial Scholarship.",
    image: "assets/images/news/usra-awardees-2026.png",
    imageAlt: "2026 USRA awardees: Yu-Ting Chang, Sabeane Escobedo Palacios and Grace Gratton above Hossein Libre, Austin Markwick and Arian Moghni.",
    link: "https://newsroom.usra.edu/usra-names-2026-distinguished-undergraduate-award-winnersthe-next-generation-of-space-innovators/",
    linkLabel: "Meet the 2026 awardees"
  },
  {
    date: "2026-10-07",
    title: "PCSA and MS&T26 in Pittsburgh",
    summary: "I returned for a second term on the ACerS President’s Council of Student Advisors.",
    description: "I began my second term on the American Ceramic Society’s President’s Council of Student Advisors (PCSA). We met in Pittsburgh for our Annual Business Meeting before the Materials Science & Technology conference (MS&T26).",
    image: "assets/images/news/pcsa-2026.jpg",
    imageAlt: "PCSA delegates gathered on the stairs at the 2026 Annual Business Meeting.",
    caption: "The 2026 PCSA delegation.",
    link: "https://www.matscitech.org/MST26",
    linkLabel: "MS&T26"
  },
  {
    date: "2026-10-05",
    title: "Lewis C. Hoffman Scholarship",
    summary: "The ACerS Electronics Division presented me with its undergraduate scholarship in Pittsburgh.",
    description: "I received the Lewis C. Hoffman Scholarship from the Electronics Division of the American Ceramic Society. The award recognizes undergraduate work in ceramics and materials science and engineering.",
    image: "assets/images/news/hoffman-scholarship.jpg",
    imageAlt: "Hossein Libre and Eric Patterson holding the Lewis C. Hoffman Scholarship plaque.",
    caption: "Eric Patterson presented me with the plaque at the Electronics Division meeting."
  },
  {
    date: "2026-09-23",
    title: "Shaping10 in Padova, Italy",
    summary: "With support from a CGIF travel grant, I attended the summer school and presented my research in a talk and a poster.",
    description: "I spent two days at the Shaping10 Summer School exploring how polymers and gels become ceramics and glass. At the conference, I gave a talk and presented a poster on how we coat carbon fibers at Missouri S&T to help ceramic composites withstand the heat of hypersonic flight. A $1,500 ECerS Summer School Travel Grant from the Ceramic and Glass Industry Foundation (CGIF) supported my trip.",
    link: "https://shaping10.org/en/shaping8/conference-program",
    linkLabel: "Conference program",
    extraLinks: [
      { label: "Summer school topics", href: "https://shaping10.org/en/about-the-summer-school" }
    ]
  },
  {
    date: "2026-07-17",
    title: "Electron microscopy at UCLA",
    description: "At the BioPACIFIC MIP Summer School, UCLA researchers taught me two ways to study materials at very small scales: microcrystal electron diffraction (MicroED) and 4D scanning transmission electron microscopy (4D-STEM).",
    image: "assets/images/news/biopacific-2026.jpg",
    imageAlt: "Participants in the 2026 BioPACIFIC MIP Summer School at UCLA.",
    caption: "Our 2026 summer school cohort at UCLA."
  },
  {
    date: "2026-07-13",
    title: "Writing about science policy for the ACerS Bulletin",
    description: "I wrote about how materials scientists can help shape public policy. My article, “Shaping material science through policy engagement,” appeared in volume 105 of the American Ceramic Society Bulletin."
  },
  {
    date: "2026-05-17",
    title: "Data analytics at Carnegie Mellon",
    description: "I joined Carnegie Mellon University’s Data Analytics for Science Immersion Experience (DAISE) to explore how researchers use data to answer scientific questions."
  },
  {
    date: "2026-03-26",
    title: "Making the case for materials research on Capitol Hill",
    description: "On Congressional Visits Day, I met with staff from the offices of Representatives Jason Smith, Mark Alford and Bob Onder. We discussed how federal support for materials research affects U.S. manufacturing, energy and national security.",
    image: "assets/images/1774810255429.jpeg",
    imageAlt: "Participants at the 2026 Materials Advantage Congressional Visits Day mixer.",
    caption: "The 2026 Congressional Visits Day mixer.",
    linkLabel: "Congressional Visits Day recap",
    link: "https://foundation.ceramics.org/news/materials-science-students-advocate-for-federal-rd-at-2026-congressional-visits-day/"
  },
  {
    date: "2026-03-18",
    title: "First place in the TMS 2026 undergraduate poster competition",
    description: "My poster won first place in the Structural Materials Division. I studied the thin layer of pyrolytic carbon between fibers and the surrounding ceramic in composites for hypersonic flight.",
    image: "assets/images/1773854712591.jpeg",
    imageAlt: "Hossein Libre standing beside his undergraduate research poster at TMS 2026.",
    linkLabel: "Competition results in JOM",
    link: "https://www.nxtbook.com/tms/JOM/jom-the-magazine-june-2026/index.php?startid=26#/p/26"
  },
  {
    date: "2026-03-13",
    title: "Hypersonic materials at the Missouri State Capitol",
    description: "I presented my research at the University of Missouri’s Undergraduate Research Day. Both the Missouri Senate and House of Representatives recognized my work with resolutions.",
    image: "assets/images/1773792107140.jpeg",
    imageAlt: "Missouri State Representative Tara Peters presenting Hossein Libre with a resolution.",
    caption: "Representative Tara Peters presented me with the House resolution."
  },
  {
    date: "2025-10-31",
    title: "My first PCSA Annual Business Meeting",
    description: "I joined fellow student delegates in Columbus, Ohio, for the ACerS President’s Council of Student Advisors meeting and the Materials Science & Technology conference (MS&T25).",
    image: "assets/images/Complete-delegation-1200x800.jpg",
    imageAlt: "Members of the 2025 ACerS President’s Council of Student Advisors delegation.",
    caption: "2025 ACerS PCSA delegation.",
    linkLabel: "Meeting recap",
    link: "https://foundation.ceramics.org/news/pcsaabm2025/"
  },
  {
    date: "2025-10-18",
    title: "From UC Irvine’s polymer lab to Rice University",
    description: "How does the environment inside a tiny droplet affect how fast polymers grow? I presented my summer research from UC Irvine at Rice University’s Gulf Coast Undergraduate Research Symposium.",
    image: "assets/images/news/rice-2025.jpg",
    imageAlt: "Hossein Libre presenting at Rice University’s Gulf Coast Undergraduate Research Symposium.",
    caption: "Materials and Nanoscience Division, GCURS 2025."
  },
  {
    date: "2025-10-13",
    title: "Student leadership in the Kummer Vanguard Scholars program",
    description: "Missouri S&T profiled my fellow steering committee members and me in a story about how students help guide the Kummer Vanguard Scholars program.",
    image: "assets/images/20251001-KVS-Steering-Committee-MP-25-2.jpg",
    imageAlt: "Members of the Kummer Vanguard Scholars Steering Committee.",
    linkLabel: "Read the Missouri S&T feature",
    link: "https://news.mst.edu/featured/steering-success-meet-the-student-leaders-of-kummer-vanguard-scholars/"
  },
  {
    date: "2025-10-12",
    title: "Three days of quantum science at Purdue",
    description: "At the Q-STEP workshop, I explored the connections between quantum computing, optics, sensing, chemistry and materials. Purdue University and Google Quantum AI sponsored the workshop.",
    image: "assets/images/1760646131928.jpeg",
    imageAlt: "Participants in the 2025 Q-STEP workshop at Purdue University.",
    caption: "Our Q-STEP cohort outside Purdue’s Chemistry Building."
  },
  {
    date: "2025-09-02",
    title: "Dean’s Undergraduate Research Scholarship",
    description: "Missouri S&T’s College of Engineering and Computing named me one of 11 Dean’s Undergraduate Research Scholars for 2025–26.",
    linkLabel: "Meet the scholars",
    link: "https://econnection.mst.edu/2025/09/11-students-named-cec-deans-undergraduate-research-scholars/"
  },
  {
    date: "2025-08-01",
    title: "Joining the ACerS President’s Council of Student Advisors",
    description: "The American Ceramic Society selected me as the youngest delegate on its 2025 student advisory council.",
    linkLabel: "Missouri S&T announcement",
    link: "https://news.mst.edu/discover/student-experience/st-student-selected-for-american-ceramic-society-advisory-council/"
  }
];
