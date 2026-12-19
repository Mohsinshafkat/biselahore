// student.js
// Yahan apna student record manually add karein.
// Har record ke liye rollNo, course (SSC ya HSSC), examType (0, 1, ya 2), aur year match hona zaroori hai.
// examType values:
//   "0" = Supplementary
//   "1" = Part-I (ANNUAL)
//   "2" = Part-II (ANNUAL)

const STUDENT_RECORDS = [
    {
        rollNo: "860366",
        course: "HSSC",
        examType: "1",
        year: "2025",
        regNo: "50049-2213-2024",
        sessionLabel: "INTERMEDIATE (PART I) EXAMINATION, 2025",
        group: "HUMANITIES",
        name: "ZAINAB JABBAR",
        cnic: "35202-9775100-2",
        fatherName: "SHEIKH ABDUL JABBAR",
        fatherCnic: "35202-4420723-7",
        institution: "GOVT.ASSOCIATE COLLEGE FOR WOMEN, DATA NAGAR, LAHORE",
        photo: "Images/252514.jpg",
        resultDate: "15 Oct 2025",
        totalMarks: "550",
        obtainedMarks: "358",
        grade: "C",
        status: "E.I",
        subjects: [
            { name: "TRANSLATION OF THE HOLY QURAN", maxMarks: "50", obtained: "41", grade: "B+", percentile: "82.00", status: "PASS" },
            { name: "URDU", maxMarks: "100", obtained: "49", grade: "D+", percentile: "50.52", status: "PASS" },
            { name: "ENGLISH", maxMarks: "100", obtained: "27", grade: "-", percentile: "-", status: "LESS THAN 33%" },
            { name: "ISLAMIC EDUCATION", maxMarks: "50", obtained: "23", grade: "D", percentile: "46.00", status: "PASS" },
            { name: "ISLAMIC STUDIES", maxMarks: "100", obtained: "83", grade: "B+", percentile: "83.00", status: "PASS" },
            { name: "CIVICS", maxMarks: "100", obtained: "63", grade: "C", percentile: "63.64", status: "PASS" },
            { name: "URDU/ADVANCE", maxMarks: "100", obtained: "52", grade: "C+", percentile: "74.29", status: "PASS" }
        ]
    },
    {
        rollNo: "658658",
        course: "HSSC",
        examType: "0",
        year: "2026",
        regNo: "50049-8812-2024",
        sessionLabel: "INTERMEDIATE (SUPPLEMENTARY) EXAMINATION, 2026",
        group: "PRE-ENGINEERING",
        name: "ALI AHMED",
        cnic: "35202-1122334-1",
        fatherName: "MUHAMMAD AHMED",
        fatherCnic: "35202-5566778-9",
        institution: "GOVERNMENT COLLEGE, LAHORE",
        photo: "Images/boy.jpg",
        resultDate: "15 Oct 2026",
        totalMarks: "1100",
        obtainedMarks: "892",
        grade: "A+",
        status: "PASS",
        subjects: [
            { name: "PHYSICS", maxMarks: "200", obtained: "168", grade: "A", percentile: "84.00", status: "PASS" },
            { name: "CHEMISTRY", maxMarks: "200", obtained: "162", grade: "A", percentile: "81.00", status: "PASS" },
            { name: "MATHEMATICS", maxMarks: "200", obtained: "180", grade: "A+", percentile: "90.00", status: "PASS" }
        ]
    },
    {
        rollNo: "123456",
        course: "SSC",
        examType: "2",
        year: "2025",
        regNo: "40012-3344-2023",
        sessionLabel: "MATRIC (PART II) ANNUAL EXAMINATION, 2025",
        group: "SCIENCE",
        name: "SARA KHAN",
        cnic: "35201-9988776-2",
        fatherName: "IMRAN KHAN",
        fatherCnic: "35201-4433221-5",
        institution: "LAHORE GIRLS HIGH SCHOOL",
        photo: "Images/252514.jpg",
        resultDate: "31 Jul 2025",
        totalMarks: "1100",
        obtainedMarks: "945",
        grade: "A+",
        status: "PASS",
        subjects: [
            { name: "ENGLISH", maxMarks: "150", obtained: "128", grade: "A+", percentile: "85.33", status: "PASS" },
            { name: "URDU", maxMarks: "150", obtained: "126", grade: "A", percentile: "84.00", status: "PASS" },
            { name: "MATHEMATICS", maxMarks: "150", obtained: "136", grade: "A+", percentile: "90.67", status: "PASS" }
        ]
    }
];
