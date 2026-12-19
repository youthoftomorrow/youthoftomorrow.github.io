// Leadership and board shown on the About page. Addresses are intentionally not included.
//   photo       → file in assets/img/team (a tall 3:4 portrait works best). Leave out to show initials.
//   photoAlt    → optional description of the picture when it isn't a portrait (e.g. the logo).
//   bio         → shown when someone presses "Read bio". Leave out if there's no bio yet.
//   contactFor  → "girls" or "boys" adds a "Contact for …" tag and shows phone and email.
//   phone       → without contactFor, adds a plain "Contact" tag and shows the phone (email optional).
window.YOT = window.YOT || {};

YOT.board = {
  leaders: [
    {
      name: "Nasr Mohammed",
      role: "Executive Director",
      photo: "nasr-mohammed-tie.jpg",
      contactFor: "boys",
      phone: "515-512-5795",
      email: "oshar2008@gmail.com",
      bio: [
        "Nasr came to the United States in 2012 through the Diversity Visa lottery and made Iowa City his home. He has worked in tech for 10 years and is a Software Development Engineer in Test (SDET) at Leepfrog Technologies.",
        "Long before Youth of Tomorrow, Nasr was serving his neighbors. From 2020 to 2023 he was a commissioner on Iowa City's Housing and Community Development Commission (HCDC), and he served the Sudanese community in Iowa City as its general secretary. He is the point of contact for boys and their families.",
      ],
    },
    {
      name: "Hanan Ali Yousif",
      role: "President",
      photo: "hanan-yousif-portrait.jpg",
      contactFor: "girls",
      phone: "319-471-7171",
      email: "ali.hanan@yahoo.com",
      bio: [
        "Hanan holds a Diploma in Hospital Administration and has a strong background in community involvement and education.",
        "While living in the United Arab Emirates, she served on the Parent Councils of three international schools: Al Ansar International School, Cambridge International School and Arab Unity School.",
        "Today she teaches at a weekend school at Mama House in Iowa City, where she continues to support education and community life. Hanan leads the board and is the point of contact for girls and their families.",
      ],
    },
    {
      name: "Ismail Mohamed Bakheit Habba, BS",
      role: "Secretary",
      photo: "ismail-habba-portrait.jpg",
      bio: [
        "Ismail holds a Bachelor of Science in Chemistry and is a retired teacher who brings years of classroom experience to working with young people.",
        "Today he works as a Direct Care Professional at SUI, supporting people in their daily lives. As Secretary, he keeps the board's records and meeting notes and helps with communication with families.",
      ],
    },
    {
      name: "Mohamed A. Ahmed, MSc",
      role: "Treasurer",
      photo: "mohamed-ahmed-portrait.jpg",
      bio: [
        "Mohamed holds an MSc in Accounting & Finance and brings more than 36 years of experience in accounting and business management.",
        "He has built deep knowledge of financial management, business operations and organizational leadership, and uses it to guide the board and look after Youth of Tomorrow's finances.",
      ],
    },
  ],

  members: [
    {
      name: "Dr. Haitham Osman, MBBS, MPH",
      role: "Board member",
      phone: "319-471-0143",
      photo: "haitham-osman-portrait.jpg",
      bio: [
        "Dr. Haitham Osman is a physician and public health specialist with more than 15 years of experience in healthcare management, epidemiology and community health.",
        "He works with RIVA in Iowa to promote health equity, substance use prevention and culturally responsive health education for immigrant and refugee communities.",
      ],
    },
    {
      name: "Dr. Amin Ibrahim Elfaki, MBBS",
      role: "Board member",
      photo: "amin-elfaki-suit.jpg",
      bio: [
        "Dr. Amin Ibrahim Elfaki earned his medical degree (MBBS) from the University of Juba in Sudan. He built his career in emergency and trauma medicine, treating patients in Sudan and in Saudi Arabia.",
        "He went on to lead hospital administration in Sudan's Northern State and worked with Sudan's Ministry of Health. He brings years of experience in caring for people under pressure and in running health services to the board of Youth of Tomorrow.",
      ],
    },
    {
      name: "Entisar Jafar",
      role: "Board member",
      photo: "yot-logo-portrait.jpg",
      photoAlt: "Youth of Tomorrow logo",
      bio: [
        "Entisar is a leader in volunteer work with many of the Sudanese community's groups and organizations in Iowa City. Entisar is passionate about community unity, supporting families and empowering youth.",
      ],
    },
    // { name: "Imithaal Ali", role: "Board member", photo: "yot-logo-portrait.jpg", photoAlt: "Youth of Tomorrow logo" },
    // { name: "Rena Elmobark", role: "Board member", photo: "yot-logo-portrait.jpg", photoAlt: "Youth of Tomorrow logo" },
    // { name: "Rasha Mohammed", role: "Board member", photo: "yot-logo-portrait.jpg", photoAlt: "Youth of Tomorrow logo" },
    // { name: "Taysir Ahmed", role: "Board member", photo: "yot-logo-portrait.jpg", photoAlt: "Youth of Tomorrow logo" },
    {
      name: "Yasir Abbashar",
      role: "Board member",
      photo: "yasir-abbashar-suit.jpg",
      bio: [
        "Yasir came to Iowa City with his family at the end of 2012. He studied computer science at community college for a year while driving a taxi, then spent four years working at Papa John's.",
        "He then moved into residential care, working with Reach for Your Potential, Systems Unlimited and Optimae, where he provides support and assistance to people who need it. The work has given him valuable caregiving skills and experience working with people from many different backgrounds.",
      ],
    },
  ],
};
