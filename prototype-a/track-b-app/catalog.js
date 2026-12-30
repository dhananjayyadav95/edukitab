// Verified live Nepal textbook & class-notes portals (checked 2026-12-31)
// All 64 unique PDFs below were downloaded from official CEHRD Sikai Chautari and %PDF-verified.
window.SIKAI_GRADE_URLS = {
  "1": "https://learning.cehrd.gov.np/course/view.php?id=21",
  "2": "https://learning.cehrd.gov.np/course/view.php?id=7",
  "3": "https://learning.cehrd.gov.np/course/view.php?id=22",
  "4": "https://learning.cehrd.gov.np/course/view.php?id=23",
  "5": "https://learning.cehrd.gov.np/course/view.php?id=24",
  "6": "https://learning.cehrd.gov.np/course/view.php?id=25",
  "7": "https://learning.cehrd.gov.np/course/view.php?id=27",
  "8": "https://learning.cehrd.gov.np/course/view.php?id=26",
  "9": "https://learning.cehrd.gov.np/course/view.php?id=28",
  "10": "https://learning.cehrd.gov.np/course/view.php?id=29",
  "11": "https://learning.cehrd.gov.np/course/view.php?id=30",
  "12": "https://learning.cehrd.gov.np/course/view.php?id=31"
};

window.NOTES_PORTALS = [
  { name: "Khullakitab", sub: "Class 8–12 notes & solutions", url: "https://www.khullakitab.com/" },
  { name: "Nepal Enotes", sub: "Class 8–12 & quizzes", url: "https://nepalenotes.com/" },
  { name: "Notesharu", sub: "NEB 11–12 past Q&A", url: "https://notesharu.com/" },
  { name: "NEB E Notes", sub: "SEE / +2 model sets", url: "https://nebenotes.net/" },
  { name: "Sajha Notes", sub: "School & Science notes", url: "https://sajhanotes.com/" },
  { name: "Study Notes Nepal", sub: "+2 & Bachelor's resources", url: "https://studynotesnepal.com/" },
  { name: "NEB Exam", sub: "Question banks (Sci/Mgmt)", url: "https://nebexam.com/" }
];

window.getGradePortals = function getGradePortals(cls) {
  return [
    {
      name: `Sikai Chautari (Class ${cls})`,
      sub: "Official CEHRD PDFs (live)",
      url: window.SIKAI_GRADE_URLS[cls] || "https://learning.cehrd.gov.np/"
    },
    {
      name: `E-Pustakalaya (Class ${cls})`,
      sub: "OLE Nepal free library (live)",
      url: `https://gradewise.pustakalaya.org/grade/${cls}`
    },
    {
      name: "Khullakitab Notes",
      sub: "Solutions & past papers",
      url: "https://www.khullakitab.com/"
    },
    {
      name: "Nepal Enotes",
      sub: "Free notes & quizzes",
      url: "https://nepalenotes.com/"
    }
  ];
};

window.ACADEMIC_YEARS = ["2082 BS", "2081 BS", "2080 BS"];

function makeUnits(count, prefix) {
  const list = [];
  for (let i = 1; i <= count; i++) list.push(`${prefix} ${i}`);
  return list;
}

window.BOOK_CATALOG = {
  "1": [
    { id: "math", name: "My Mathematics", ne: "मेरो गणित", medium: "Nepali / English", localPdf: "books/class-1/math-g1.pdf", units: makeUnits(12, "Unit") },
    { id: "english", name: "My English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-1/english-g1.pdf", units: makeUnits(10, "Unit") },
    { id: "nepali", name: "My Nepali", ne: "मेरो नेपाली", medium: "Nepali", localPdf: "books/class-1/nepali-g1.pdf", units: makeUnits(12, "पाठ") },
    { id: "serofero", name: "Hamro Serofero", ne: "हाम्रो सेरोफेरो", medium: "Nepali", localPdf: "books/class-1/hamro-serofero-g1.pdf", units: makeUnits(10, "एकाइ") }
  ],
  "2": [
    { id: "nepali", name: "Mero Nepali", ne: "मेरो नेपाली", medium: "Nepali", localPdf: "books/class-2/rs9653-mero-nepali-grade-2.pdf", units: makeUnits(12, "पाठ") },
    { id: "english", name: "My English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-2/my-english-2.pdf", units: makeUnits(10, "Unit") },
    { id: "math", name: "My Mathematics", ne: "मेरो गणित", medium: "Nepali / English", localPdf: "books/class-2/my-math-2.pdf", units: makeUnits(12, "Unit") },
    { id: "serofero", name: "Hamro Serofero", ne: "हाम्रो सेरोफेरो", medium: "Nepali", localPdf: "books/class-2/hamro-serofero-2.pdf", units: makeUnits(10, "एकाइ") }
  ],
  "3": [
    { id: "math", name: "My Mathematics", ne: "मेरो गणित", medium: "Nepali / English", localPdf: "books/class-3/my-math-3.pdf", units: makeUnits(12, "Unit") },
    { id: "english", name: "My English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-3/my-english-3.pdf", units: makeUnits(10, "Unit") },
    { id: "nepali", name: "My Nepali", ne: "मेरो नेपाली", medium: "Nepali", localPdf: "books/class-3/my-nepali-3.pdf", units: makeUnits(12, "पाठ") },
    { id: "serofero", name: "Mero Serofero", ne: "मेरो सेरोफेरो", medium: "Nepali", localPdf: "books/class-3/mero-serofero-3.pdf", units: makeUnits(10, "एकाइ") }
  ],
  "4": [
    { id: "math", name: "My Mathematics", ne: "गणित", medium: "Nepali / English", localPdf: "books/class-4/my-math-4.pdf", units: makeUnits(14, "Unit") },
    { id: "english", name: "My English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-4/my-english-4.pdf", units: makeUnits(12, "Unit") },
    { id: "nepali", name: "My Nepali", ne: "नेपाली", medium: "Nepali", localPdf: "books/class-4/my-nepali-4.pdf", units: makeUnits(14, "पाठ") },
    { id: "science", name: "Science & Technology", ne: "विज्ञान तथा प्रविधि", medium: "Nepali / English", localPdf: "books/class-4/science-4.pdf", units: makeUnits(12, "Unit") }
  ],
  "5": [
    { id: "math", name: "Mathematics", ne: "गणित", medium: "Nepali / English", localPdf: "books/class-5/math-5.pdf", units: makeUnits(14, "Unit") },
    { id: "english", name: "English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-5/english-5.pdf", units: makeUnits(12, "Unit") },
    { id: "nepali", name: "Nepali", ne: "नेपाली", medium: "Nepali", localPdf: "books/class-5/nepali-5.pdf", units: makeUnits(14, "पाठ") },
    { id: "science", name: "Science & Technology", ne: "विज्ञान तथा प्रविधि", medium: "Nepali / English", localPdf: "books/class-5/science-5.pdf", units: makeUnits(12, "Unit") },
    { id: "social", name: "Social Studies", ne: "सामाजिक अध्ययन", medium: "Nepali", localPdf: "books/class-5/social-5.pdf", units: makeUnits(10, "एकाइ") }
  ],
  "6": [
    { id: "math", name: "Mathematics", ne: "गणित", medium: "Nepali / English", localPdf: "books/class-6/math-6.pdf", units: makeUnits(16, "Unit") },
    { id: "science", name: "Science & Technology", ne: "विज्ञान तथा प्रविधि", medium: "Nepali / English", localPdf: "books/class-6/science-6.pdf", units: makeUnits(15, "Unit") },
    { id: "english", name: "English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-6/english-6.pdf", units: makeUnits(15, "Unit") },
    { id: "social", name: "Social Studies", ne: "सामाजिक अध्ययन", medium: "Nepali", localPdf: "books/class-6/social-6.pdf", units: makeUnits(12, "एकाइ") },
    { id: "health", name: "Health & Physical Education", ne: "स्वास्थ्य तथा शारीरिक शिक्षा", medium: "Nepali", localPdf: "books/class-6/health-6.pdf", units: makeUnits(10, "Unit") },
    { id: "nepali", name: "Nepali", ne: "नेपाली", medium: "Nepali", localPdf: "books/class-6/nepali-6.pdf", units: makeUnits(16, "पाठ") }
  ],
  "7": [
    { id: "nepali", name: "Nepali", ne: "नेपाली", medium: "Nepali", localPdf: "books/class-7/grade-7-neplai.pdf", units: makeUnits(16, "पाठ") },
    { id: "social", name: "Social Studies", ne: "सामाजिक अध्ययन", medium: "Nepali", localPdf: "books/class-7/social-grade-7.pdf", units: makeUnits(12, "एकाइ") },
    { id: "math", name: "Mathematics", ne: "गणित", medium: "Nepali / English", localPdf: "books/class-7/grade-7-math.pdf", units: makeUnits(16, "Unit") },
    { id: "english", name: "English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-7/grade-7-english.pdf", units: makeUnits(15, "Unit") },
    { id: "science", name: "Science & Technology", ne: "विज्ञान तथा प्रविधि", medium: "Nepali / English", localPdf: "books/class-7/grade-7-science.pdf", units: makeUnits(15, "Unit") }
  ],
  "8": [
    { id: "english", name: "English", ne: "अंग्रेजी", medium: "English", localPdf: "books/class-8/english-grade-8.pdf", units: makeUnits(16, "Unit") },
    { id: "social", name: "Social Studies", ne: "सामाजिक अध्ययन", medium: "Nepali", localPdf: "books/class-8/social-grade-8.pdf", units: makeUnits(12, "एकाइ") },
    { id: "nepali", name: "Nepali", ne: "नेपाली", medium: "Nepali", localPdf: "books/class-8/nepali-grade-8.pdf", units: makeUnits(16, "पाठ") },
    { id: "math", name: "Mathematics", ne: "गणित", medium: "Nepali / English", localPdf: "books/class-8/math-grade-8.pdf", units: makeUnits(16, "Unit") },
    { id: "science-en", name: "Science & Environment", ne: "विज्ञान", medium: "English", localPdf: "books/class-8/science8.pdf", units: makeUnits(15, "Unit") },
    { id: "science-ne", name: "Science & Technology", ne: "विज्ञान तथा प्रविधि", medium: "Nepali", localPdf: "books/class-8/sci-and-tec-8nep.pdf", units: makeUnits(15, "एकाइ") },
    { id: "health-en", name: "Health, Physical & Creative Arts", ne: "स्वास्थ्य र कला", medium: "English", localPdf: "books/class-8/health-physical-and-art.pdf", units: makeUnits(10, "Unit") },
    { id: "health-ne", name: "Health & Physical Education", ne: "स्वास्थ्य तथा शारीरिक शिक्षा", medium: "Nepali", localPdf: "books/class-8/health-np.pdf", units: makeUnits(10, "एकाइ") },
    { id: "moral", name: "Moral Education", ne: "नैतिक शिक्षा", medium: "English / Nepali", localPdf: "books/class-8/moral-education.pdf", units: makeUnits(8, "Unit") }
  ],
  "9": [
    { id: "english", name: "Compulsory English", ne: "अनिवार्य अंग्रेजी", medium: "English", localPdf: "books/class-9/english-grade-9.pdf", units: makeUnits(18, "Unit") },
    { id: "math", name: "Compulsory Mathematics", ne: "अनिवार्य गणित", medium: "English / Nepali", localPdf: "books/class-9/math-grade-9.pdf", units: makeUnits(18, "Unit") },
    { id: "science", name: "Science & Technology", ne: "विज्ञान तथा प्रविधि", medium: "English / Nepali", localPdf: "books/class-9/science-grade-9.pdf", units: makeUnits(18, "Unit") },
    { id: "nepali", name: "Compulsory Nepali", ne: "अनिवार्य नेपाली", medium: "Nepali", localPdf: "books/class-9/nepali-grade-9.pdf", units: makeUnits(16, "पाठ") },
    { id: "opt-math-en", name: "Optional Mathematics", ne: "ऐच्छिक गणित", medium: "English", localPdf: "books/class-9/optional-math-english-version-grade-9.pdf", units: makeUnits(10, "Unit") },
    { id: "opt-math-ne", name: "Optional Mathematics", ne: "ऐच्छिक गणित", medium: "Nepali", localPdf: "books/class-9/optional-math-nepali-verson-grade-9.pdf", units: makeUnits(10, "एकाइ") },
    { id: "social", name: "Social Studies (Add PDF)", ne: "सामाजिक अध्ययन", medium: "Nepali", units: makeUnits(12, "एकाइ") }
  ],
  "10": [
    { id: "science", name: "Science & Technology", ne: "विज्ञान तथा प्रविधि", medium: "English", localPdf: "books/class-10/science.pdf", units: makeUnits(18, "Unit") },
    { id: "math", name: "Compulsory Mathematics", ne: "अनिवार्य गणित", medium: "English", localPdf: "books/class-10/math.pdf", units: makeUnits(18, "Unit") },
    { id: "english", name: "Compulsory English", ne: "अनिवार्य अंग्रेजी", medium: "English", localPdf: "books/class-10/english.pdf", units: makeUnits(18, "Unit") },
    { id: "nepali", name: "Compulsory Nepali", ne: "अनिवार्य नेपाली", medium: "Nepali", localPdf: "books/class-10/nepali.pdf", units: makeUnits(16, "पाठ") },
    { id: "social", name: "Social Studies & Human Values", ne: "सामाजिक अध्ययन तथा मानवमूल्य शिक्षा", medium: "Nepali", localPdf: "books/class-10/social.pdf", units: makeUnits(12, "एकाइ") },
    { id: "opt-math", name: "Optional Mathematics", ne: "ऐच्छिक गणित", medium: "English", localPdf: "books/class-10/opt-math.pdf", units: makeUnits(10, "Unit") },
    { id: "opt-math-ne", name: "Optional Mathematics", ne: "ऐच्छिक गणित", medium: "Nepali", localPdf: "books/class-10/optmathnep10.pdf", units: makeUnits(10, "एकाइ") },
    { id: "computer", name: "Computer Science (Opt.)", ne: "कम्प्युटर विज्ञान", medium: "English", localPdf: "books/class-10/computer.pdf", units: makeUnits(10, "Unit") },
    { id: "computer-ne", name: "Computer Science (Opt.)", ne: "कम्प्यूटर विज्ञान", medium: "Nepali", localPdf: "books/class-10/compsciencenep10.pdf", units: makeUnits(10, "एकाइ") },
    { id: "health", name: "Health & Physical Education", ne: "स्वास्थ्य तथा शारीरिक शिक्षा", medium: "Nepali", localPdf: "books/class-10/health.pdf", units: makeUnits(10, "एकाइ") },
    { id: "hpe", name: "Health, Pop. & Environment", ne: "स्वास्थ्य, जनसंख्या तथा वातावरण शिक्षा", medium: "Nepali", localPdf: "books/class-10/healthpopedu10.pdf", units: makeUnits(10, "एकाइ") },
    { id: "env-sci", name: "Environment Science", ne: "वातावरण विज्ञान", medium: "English / Nepali", localPdf: "books/class-10/envsci10.pdf", units: makeUnits(10, "Unit") },
    { id: "education", name: "Education (Opt.)", ne: "शिक्षा", medium: "Nepali", localPdf: "books/class-10/education10.pdf", units: makeUnits(10, "एकाइ") }
  ],
  "11": [
    { id: "nepali", name: "Compulsory Nepali", ne: "अनिवार्य नेपाली", medium: "Nepali", localPdf: "books/class-11/nepali-grade-11.pdf", units: makeUnits(12, "पाठ") },
    { id: "english", name: "Compulsory English", ne: "अनिवार्य अंग्रेजी", medium: "English", localPdf: "books/class-11/english-grade-11.pdf", units: makeUnits(20, "Unit") },
    { id: "social-life", name: "Social Studies & Life Skills", ne: "सामाजिक अध्ययन तथा जीवनोपयोगी शिक्षा", medium: "Nepali", localPdf: "books/class-11/social-grade-11.pdf", units: makeUnits(11, "एकाइ") },
    { id: "physics", name: "Physics (Science)", ne: "भौतिकशास्त्र", medium: "English", units: makeUnits(20, "Chapter") },
    { id: "chemistry", name: "Chemistry (Science)", ne: "रसायनशास्त्र", medium: "English", units: makeUnits(18, "Chapter") },
    { id: "biology", name: "Biology (Science)", ne: "जीवविज्ञान", medium: "English", units: makeUnits(16, "Chapter") },
    { id: "math", name: "Mathematics", ne: "गणित", medium: "English", units: makeUnits(16, "Chapter") },
    { id: "computer", name: "Computer Science", ne: "कम्प्युटर विज्ञान", medium: "English", units: makeUnits(10, "Chapter") },
    { id: "accountancy", name: "Accountancy (Management)", ne: "लेखाशास्त्र", medium: "English", units: makeUnits(16, "Chapter") },
    { id: "economics", name: "Economics (Management)", ne: "अर्थशास्त्र", medium: "English / Nepali", units: makeUnits(14, "Chapter") }
  ],
  "12": [
    { id: "english", name: "Compulsory English", ne: "अनिवार्य अंग्रेजी", medium: "English", localPdf: "books/class-12/english12.pdf", units: makeUnits(20, "Unit") },
    { id: "nepali", name: "Compulsory Nepali", ne: "अनिवार्य नेपाली", medium: "Nepali", units: makeUnits(12, "पाठ") },
    { id: "social-life", name: "Social Studies & Life Skills", ne: "सामाजिक अध्ययन तथा जीवनोपयोगी शिक्षा", medium: "Nepali", units: makeUnits(11, "एकाइ") },
    { id: "physics", name: "Physics (Science)", ne: "भौतिकशास्त्र", medium: "English", units: makeUnits(20, "Chapter") },
    { id: "chemistry", name: "Chemistry (Science)", ne: "रसायनशास्त्र", medium: "English", units: makeUnits(18, "Chapter") },
    { id: "biology", name: "Biology (Science)", ne: "जीवविज्ञान", medium: "English", units: makeUnits(16, "Chapter") },
    { id: "math", name: "Mathematics", ne: "गणित", medium: "English", units: makeUnits(16, "Chapter") },
    { id: "computer", name: "Computer Science", ne: "कम्प्युटर विज्ञान", medium: "English", units: makeUnits(10, "Chapter") },
    { id: "accountancy", name: "Accountancy (Management)", ne: "लेखाशास्त्र", medium: "English", units: makeUnits(16, "Chapter") },
    { id: "economics", name: "Economics (Management)", ne: "अर्थशास्त्र", medium: "English / Nepali", units: makeUnits(14, "Chapter") }
  ]
};
