/* =========================================================
   data.js  -  YOUR CONTENT LIVES HERE
   Edit only the text between the quotation marks "like this".
   Keep the commas, brackets and curly braces exactly as they are.
   ========================================================= */

const site = {

  /* ---------- A. PROFILE ---------- */
  profile: {
    // Each fact is ["label", "value"]
    facts: [
      ["Programme", "Bachelor of Computer Science (Data Engineering) with Honours"],
      ["University", "Universiti Teknologi Malaysia (UTM)"],
      ["Course", "SCST1133 Data Engineering Ecosystem"],
      ["Current semester", "Semester 1, 2026/2027"]
    ],

    // Technical interests (these are interests, not proficiency levels)
    skills: ["Python", "Java", "MATLAB", "SQL", "C++", "HTML", "CSS", "JavaScript"],
    interests: ["Data Engineering", "Data Science", "AI/ML", "Big data", "Programming"],

    // "More About Me" link: paste the full address of your personal portfolio between the quotation marks,
    // starting with https://. While this is empty, the box shows on the page but does not open anything.
    moreAboutMe: "",

    // Short background list (kept brief so coursework stays the focus)
    background: [
      "Kolej Matrikulasi Selangor, Physical Science Module: CGPA 4.00, Gen 4.00 Appreciation Award",
      "SPM 2024: 9As",
      "Matlab Hackathon UTM 2026, MATEX Olympiad Bronze Medal 2023",
      "Secretary, Information and Publication Bureau Student Representative Council, Selangor Matriculation College"
    ]
  },

  /* ---------- B. LEARNING JOURNEY ----------
     Topics and CLOs follow the official SCST1133 Topics page (Topic 8 is the mid-semester break).
     For each topic you can fill in:
       status:    "Completed", "In progress" ... (leave "" to hide)
       note:      1 to 3 sentences in YOUR words about what you understood
       artifacts: names of related work, added in Stage 2
  */
  journey: [
    { topic: 1,  clo: 1, title: "Introduction to Computer and System",
      about: "Hardware, software, operating systems, networks and system thinking.",
      status: "Completed", note: "", artifacts: [] },
    { topic: 2,  clo: 1, title: "Digital Tools",
      about: "GitHub, video creation, Google Stitch and Figma.",
      status: "Completed", note: "", artifacts: [] },
    { topic: 3,  clo: 1, title: "Introduction to Data Engineering",
      about: "The discipline, its history, lifecycle and future.",
      status: "Completed", note: "", artifacts: [] },
    { topic: 4,  clo: 1, title: "Data Collection, Design Thinking and the Data Landscape",
      about: "Gathering methods, design thinking and types of data.",
      status: "Completed", note: "", artifacts: [] },
    { topic: 5,  clo: 1, title: "Data Engineering Ecosystem",
      about: "People, processes, responsibilities, data and technology.",
      status: "", note: "", artifacts: [] },
    { topic: 6,  clo: 1, title: "Industry Visit",
      about: "", status: "", note: "", artifacts: [] },
    { topic: 7,  clo: 2, title: "Career Opportunities and Industry Talk",
      about: "", status: "", note: "", artifacts: [] },
    { topic: 9,  clo: 2, title: "Data Engineering Lifecycle",
      about: "", status: "In progress", note: "", artifacts: [] },
    { topic: 10, clo: 3, title: "Data Acquisition",
      about: "", status: "", note: "", artifacts: [] },
    { topic: 11, clo: 3, title: "Industry Talk",
      about: "", status: "", note: "", artifacts: [] },
    { topic: 12, clo: 3, title: "Data Management",
      about: "", status: "", note: "", artifacts: [] },
    { topic: 13, clo: 3, title: "Data Governance and Ethics",
      about: "", status: "", note: "", artifacts: [] },
    { topic: 14, clo: 3, title: "Quantum Computing in Data Engineering",
      about: "", status: "", note: "", artifacts: [] },
    { topic: 15, clo: 3, title: "Design Thinking Project Presentation",
      about: "", status: "", note: "", artifacts: [] }
  ],

  /* ---------- C and D. SELECTED WORK AND REFLECTIONS ----------
     One entry per artifact. Each entry creates a card in "Selected work"
     AND a reflection in "Reflection on artifacts". Fill in only what is true.

       title:       replace with the real title of your work
       description: 2 to 3 sentences about what the artifact is
       topics:      official topic numbers it relates to, e.g. [2, 4]
       clo:         CLOs it supports, e.g. [1, 3]  (pre-filled from the official topic list;
                    check them against your task brief)
       role:        what YOU did, and whether it was individual or group work
       date:        optional, e.g. "October 2026"
       evidence:    pictures, videos, documents or links. Each item is one of:
                    { type: "image", label: "Prototype home screen", url: "assets/images/figma-home.png", alt: "Describe the picture" }
                    { type: "video", label: "Demo clip", url: "assets/videos/demo.mp4" }      (small files only)
                    { type: "pdf",   label: "Report", url: "assets/documents/report.pdf" }
                    { type: "link",  label: "Figma prototype", url: "https://..." }
                    Pictures and videos appear in a fixed 16:9 frame; everything else appears as a link.
       reflection:  your answers, in your own words (leave "" until you write them)
       sessions:    optional, for work made of several events (see "Industry Talk"). The artifact
                    keeps one card, and every session in the list gets its own page
                    (#work/talk/1, #work/talk/2 ...). To add a session, copy one { ... } block.
                    Empty fields are hidden. Each session has:
                      title:        replace "Session 1" with the real title
                      speaker, organisation, date
                      speakerInfo:  1 to 2 sentences about the speaker
                      summary:      one sentence, shown in the list of sessions
                      description:  the full description, shown on the session's own page
                      points:       key points, e.g. ["First point", "Second point"]
                      evidence:     same format as evidence above
                      reflection:   same six answers as above, for this session only
  */
  artifacts: [
    {
      id: "figma", category: "Design Thinking and Figma", title: "Design Thinking and Figma",
      hint: "Describe the problem, your idea, the prototype and your contribution. Add the prototype link and screenshots.",
      description: "", topics: [2, 4, 15], clo: [1, 3], role: "",
      semester: "Semester 1, 2026/2027", date: "", evidence: [],
      reflection: { created: "", learned: "", challenge: "", solved: "", clo: "", improve: "" }
    },
    {
      id: "talk", category: "Industry Talk", title: "Industry Talk",
      hint: "Add a poster, notes or report, the key lessons, and how they connect to data engineering practice.",
      description: "", topics: [7, 11], clo: [2, 3], role: "",
      semester: "Semester 1, 2026/2027", date: "", evidence: [
       {
          type: "image",
          label: "Data Engineering Lifecycle Video Cover",
          url: "assets/images/industry-talks-combined-v2.png",
          alt: "Industry Talk Posters"
       },
      ],
      reflection: { created: "", learned: "", challenge: "", solved: "", clo: "", improve: "" },
      sessions: [
        
          {
            title: "Session 1: Creative Thinking",
            speaker: "Dr Zahari Othman",
            organisation: "Centre for Teaching Thinking & Innovation (CenT-TI)",
            date: "3/11/2026",

            speakerInfo: "Director of the Centre for Teaching Thinking & Innovation (CenT-TI). He was also previously a Fellow at the Institute of Mathematical Sciences, University of Malaya (UM).",

            summary: "An insightful session on creative thinking and its role in developing innovative ideas, approaching challenges and improving problem-solving skills.",

            description: "The session explored the importance of creative thinking in identifying problems, looking at situations from different perspectives and developing possible solutions. It highlighted how creativity and critical thinking can be applied in academic learning and professional environments.",

            points: [
                      "Understanding the importance of creative thinking in everyday situations.",
                      "Exploring problems from different perspectives.",
                      "Developing new ideas and alternative approaches to problem-solving.",
                      "Applying creativity and critical thinking when facing challenges."
                    ],

           evidence: [],

           reflection: {
                   created: "",
                   learned: "I learned that creative thinking involves looking beyond the usual approach and considering different ways to solve a problem. It also reminded me that developing new ideas requires curiosity and an open mind.",
                   challenge: "",
                   solved: "",
                   clo: "",
                   improve: ""
            }

        },
        {
                   title: "Session 2: Case Study – ORTECH",
                   speaker: "Muhammad Haziq Norazmi",
                   organisation: "OR Technologies Sdn. Bhd. (ORTECH)",
                   date: "24/11/2026",

                   speakerInfo: "Manager of Analytics Engineering at OR Technologies Sdn. Bhd. (ORTECH).",

                   summary: "An industry talk exploring how a data engineering project is managed from the initial client discussion to the final delivery through a real-world case study.",

                   description: "The session introduced the process of managing an analytics engineering project using eight main stages. Through the Project Retail360 case study, the speaker explained how a team understands client requirements, plans project activities, develops solutions, validates the results and completes the project. The talk also highlighted the importance of project management, communication, teamwork and meeting client expectations.",

                   points: [
                         "Engage – Understand the client's needs and initial business problems.",
                         "Award – Secure the project and establish the agreement.",
                         "Kickoff – Begin the project by aligning the team and client.",
                         "Discover – Gather information and understand the requirements.",
                         "Plan – Organise project activities, timelines and deliverables.",
                         "Build – Develop the proposed data or analytics solution.",
                         "Validate – Test the solution and ensure it meets the requirements.",
                         "Close – Complete the project, obtain client acceptance and hand over the deliverables.",
                         "Understand the importance of project management, communication and progress monitoring.",
                         "Learn how Agile practices can support project coordination and development."
                   ],

                   evidence: [],

                   reflection: {
                         created: "",
                         learned: "I learned that a successful data engineering project requires more than technical skills. Understanding client requirements, planning tasks, communicating with team members and managing project progress are equally important.",
                         challenge: "",
                         solved: "",
                         clo: "CLO2 – Understanding how industry practices and project processes contribute to the development and delivery of data engineering solutions.",
                         improve: ""
                   }
        },
        {
          title: "Session 3", speaker: "", organisation: "", date: "", speakerInfo: "",
          summary: "", description: "", points: [], evidence: [],
          reflection: { created: "", learned: "", challenge: "", solved: "", clo: "", improve: "" }
        }
      ]
    },
    {
      id: "visit", category: "Industry Visit", title: "Industry Visit",
      hint: "Add approved photographs or evidence, your observations, your report and the professional lessons.",
      description: "", topics: [6], clo: [1], role: "",
      semester: "Semester 1, 2026/2027", date: "", evidence: [],
      reflection: { created: "", learned: "", challenge: "", solved: "", clo: "", improve: "" }
    },
   {
     id: "video",
     category: "Data Engineering Lifecycle Video",
     title: "Data Engineering Lifecycle Video",
     hint: "Add the video link, storyboard or slides, and explain your lifecycle decisions.",
     description: "",
     topics: [9],
     clo: [2],
     role: "",
     semester: "Semester 1, 2026/2027",
     date: "",
     evidence: [
       {
          type: "image",
          label: "Data Engineering Lifecycle Video Cover",
          url: "assets/images/CoverVideo.jpg",
          alt: "Cover image for my Data Engineering Lifecycle Video"
       },
       {
         type: "link",
         label: "Data Engineering Lifecycle Video",
         url: "https://youtu.be/3MiZSAVTChw?si=SY5e_NqEOhXCxO7Q"
       }
     ],
     reflection: {
       created: "",
       learned: "",
       challenge: "",
       solved: "",
       clo: "",
       improve: ""
     }
    },
    {
      id: "acquisition", category: "Data Acquisition", title: "Data Acquisition",
      hint: "Describe the dataset, how it was collected, the tools used, data quality considerations and the output.",
      description: "", topics: [10], clo: [3], role: "",
      semester: "Semester 1, 2026/2027", date: "", evidence: [],
      reflection: { created: "", learned: "", challenge: "", solved: "", clo: "", improve: "" }
    },
    {
      id: "presentation", category: "Presentation and Coursework", title: "Presentation and Coursework",
      hint: "Add slides, a demonstration, results, or a link to externally hosted work.",
      description: "", topics: [15], clo: [3], role: "",
      semester: "Semester 1, 2026/2027", date: "", evidence: [],
      reflection: { created: "", learned: "", challenge: "", solved: "", clo: "", improve: "" }
    }
  ],

  /* ---------- E. COURSE LEARNING SUMMARY ----------
     Write your own answers in "text" at the end of the semester.
     "hint" is the prompt shown while "text" is empty. "wide: true" makes a block full width.
     The three CLO cards fill their topics and artifacts in automatically. */
  summary: {
    blocks: [
      { title: "Knowledge gained in SCST1133",
        hint: "Write 3 to 4 sentences about what you now know. You can refer to topics from the Learning Journey.", text: "" },
      { title: "Technical skills developed",
        hint: "Name the tools or technical skills you have used in the course. Only include what you have actually used.", text: "" },
      { title: "Non-technical skills developed",
        hint: "For example teamwork, communication or time management. Give one example for each.", text: "" },
      { title: "How my understanding of data engineering has changed",
        hint: "What did you think data engineering was before the course, and what do you think now?", text: "", wide: true },
      { title: "Important topics and concepts",
        hint: "Choose the topics that mattered most to you and say why.", text: "" },
      { title: "Connection to real-world practice",
        hint: "Link what you learned to how data engineers work in industry. Your industry talk and visit can be examples.", text: "" },
      { title: "How the learning journey supports my development",
        hint: "How does this course prepare you for the rest of your degree and your goals as a Data Engineering student?", text: "", wide: true },
      { title: "What I found challenging",
        hint: "Describe one or two parts of the course that were difficult and how you dealt with them.", text: "" },
      { title: "Areas I want to improve and explore",
        hint: "Name specific topics, tools or skills you want to develop next.", text: "" }
    ],
    clo: [
      { n: 1, label: "Explain",
        statement: "Explain IT concepts and their role in data-driven systems, using systems thinking.", text: "" },
      { n: 2, label: "Construct",
        statement: "Construct a basic data engineering lifecycle with suitable technologies, practices and industry standards.", text: "" },
      { n: 3, label: "Develop",
        statement: "Develop a prototype for the data engineering ecosystem and lifecycle that shows ethical principles and professional responsibility.", text: "" }
    ]
  },

  /* ---------- F. SOURCES AND ACKNOWLEDGEMENTS ----------
     Add each source as { text: "full reference", url: "https://..." } (url is optional).
     Only list what you really used. Do not list anything you did not read or use. */
  sources: {
    format: "Author or organisation. (Year). Title. Website or publisher. URL (accessed date). Use the referencing style your course requires and keep it the same for every entry.",
    groups: [
      { title: "Academic references",
        hint: "Books, journal articles and papers you read or cited.", items: [] },
      { title: "Websites and online resources",
        hint: "Tutorials, documentation and articles you used.", items: [] },
      { title: "Course materials and lecture notes",
        hint: "Lecture slides, notes and course pages you used.",
        items: [
          { text: "SCST1133 Data Engineering Ecosystem. (2026). Course website and e-portfolio assessment guide. Faculty of Computing, Universiti Teknologi Malaysia.",
            url: "https://drshahizan.github.io/scst1133/" }
        ] },
      { title: "External images, diagrams and media",
        hint: "Credit anything you did not make yourself: the creator, the source and the licence.", items: [] },
      { title: "Code, fonts and templates",
        hint: "Credit code, templates or libraries made by others.",
        items: [
          { text: "Space Grotesk and Inter typefaces, loaded from Google Fonts.", url: "https://fonts.google.com/" }
        ] },
      { title: "AI tools used",
        hint: "Say which AI tools you used, when, and for what (for example planning the website structure, writing website code or improving wording), following the course instructions.", items: [] },
      { title: "Acknowledgements",
        hint: "Thank lecturers, teammates and others who helped, and say how. Only name people who agree to be named.", items: [] }
    ]
  }

};

