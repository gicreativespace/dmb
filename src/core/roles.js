export const roles = [
  { id:"head-master", key:"headMaster", group:"operations", icon:"🏫", image:"./assets/school/roles/role-head-master.webp" },
  { id:"teacher", key:"teacher", group:"operations", icon:"📚", image:"./assets/school/roles/role-teachers.webp" },
  { id:"parent", key:"parent", group:"community", icon:"👨‍👩‍👧", image:"./assets/school/roles/role-parent.webp" },
  { id:"alumni-sponsor", key:"alumniSponsor", group:"community", icon:"🤝", image:"./assets/school/roles/role-alumni-sponsors.webp" }
];
export const roleFunctions = {
  "head-master": [
    ["dashboard","డాష్‌బోర్డ్","Dashboard"],["class-management","తరగతుల నిర్వహణ","Class Management"],
    ["teacher-management","ఉపాధ్యాయుల నిర్వహణ","Teacher Management"],["student-management","విద్యార్థుల నిర్వహణ","Student Management"],
    ["attendance","హాజరు & నివేదికలు","Attendance & Reports"],["diary","పాఠశాల డైరీ","School Diary"],
    ["homework","హోంవర్క్","Homework"],["notices","ప్రకటనలు","Notices"],
    ["leave-management","సెలవుల నిర్వహణ","Leave Management"],["calendar","కార్యక్రమాలు & క్యాలెండర్","Events & Calendar"],
    ["mid-day-meal","మధ్యాహ్న భోజనం","Mid-Day Meal"],["today-special","ఈ రోజు ప్రత్యేకం","Today Special"],
    ["great-people","గొప్ప వ్యక్తులు & సూక్తులు","Great People & Quotes"],["reports","పాఠశాల నివేదికలు","School Reports"],
    ["school-settings","పాఠశాల సెట్టింగులు","School Settings"],["alumni","పూర్వ విద్యార్థులు","Alumni"],
    ["sponsors","దాతలు & స్పాన్సర్లు","Sponsors"],["school-requirements","పాఠశాల అవసరాలు","School Requirements"],
    ["student-support","విద్యార్థుల సహాయం","Student Support"],["volunteers","సేవా కార్యక్రమాలు","Volunteers"],
    ["merit-awards","ప్రతిభా పురస్కారాలు","Merit Awards"],["contact-inbox","సంప్రదింపులు","Contact Inbox"]
  ],
  "teacher": [
    ["dashboard","డాష్‌బోర్డ్","Dashboard"],["my-class","నా తరగతి","My Class"],
    ["attendance","హాజరు","Attendance"],["diary","డైరీ","Diary"],["homework","హోంవర్క్","Homework"],
    ["notices","ప్రకటనలు","Notices"],["leave-management","సెలవు అభ్యర్థన","Leave Request"],
    ["calendar","కార్యక్రమాలు & క్యాలెండర్","Events & Calendar"],["mid-day-meal","మధ్యాహ్న భోజనం","Mid-Day Meal"],
    ["today-special","ఈ రోజు ప్రత్యేకం","Today Special"],["great-people","గొప్ప వ్యక్తులు & సూక్తులు","Great People & Quotes"]
  ],
  "parent": [
    ["dashboard","డాష్‌బోర్డ్","Dashboard"],["my-children","నా పిల్లలు","My Children"],
    ["child-attendance","పిల్లల హాజరు","Child Attendance"],["diary","డైరీ","Diary"],
    ["homework","హోంవర్క్","Homework"],["notices","ప్రకటనలు","Notices"],
    ["calendar","కార్యక్రమాలు & క్యాలెండర్","Events & Calendar"],["mid-day-meal","మధ్యాహ్న భోజనం","Mid-Day Meal"],
    ["today-special","ఈ రోజు ప్రత్యేకం","Today Special"],["profile","నా వివరాలు","My Profile"],
    ["add-child","పిల్లలను జోడించండి","Add Child"]
  ],
  "alumni-sponsor": [
    ["dashboard","డాష్‌బోర్డ్","Dashboard"],["profile","సమాజ ప్రొఫైల్","Community Profile"],
    ["alumni-updates","పూర్వ విద్యార్థుల సమాచారం","Alumni Updates"],["school-requirements","పాఠశాల అవసరాలు","School Requirements"],
    ["sponsorship","సహాయం & స్పాన్సర్‌షిప్","Sponsorship & Support"],
    ["volunteers","సేవా అవకాశాలు","Volunteer Opportunities"],["calendar","కార్యక్రమాలు","Events"],
    ["contact-school","పాఠశాలను సంప్రదించండి","Contact School"]
  ]
};
