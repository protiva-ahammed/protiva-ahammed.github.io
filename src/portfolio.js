// All site content lives here. Edit this file to update the website.
// Images go in src/assets/images/ and are referenced by file name.
// Wrap words in **double stars** to make them bold.

const profile = {
    name: "Protiva Ahammed",
    initials: "A.P.",
    eyebrow: "Software Engineer · Tokyo, Japan",
    role: "Software Engineer at Mass Holdings Inc — backend systems for logistics, IoT controllers and applied AI.",
    tagline: "Software engineer based in Tokyo, Japan, with 3+ years of production experience in backend systems. Undergraduate researcher with peer-reviewed publications in deep learning for medical imaging.",
    location: "Tokyo, Japan",
    email: "protivaahammed7137@gmail.com",
    resume: "/Ahammed_Protiva_CV.pdf",
    contactForm: "https://docs.google.com/forms/d/e/1FAIpQLScBFcYqbqbO7PSsmJqP8zVcpLpQSNtmdXPffjde7liDmD7S8Q/viewform",
    portrait: "potrait11.jpg",
    badge: { title: "Mass Holdings Inc", subtitle: "Tokyo, Japan" },
    social: {
        github: "https://github.com/protiva-ahammed",
        linkedin: "https://www.linkedin.com/in/protiva-ahammed-169015214",
        scholar: "https://scholar.google.com/citations?user=VlMqVhAAAAAJ&hl=en",
    },
}

// Numbers shown under the hero
const stats = [
    { value: "3+", label: "Years in Industry" },
    { value: "2", label: "Company Awards" },
    { value: "2", label: "IEEE Publications" },
    { value: "43", label: "Citations" },
]

const about = {
    paragraphs: [
        "I am a software engineer building core logistics systems in Java/Spring Boot and embedded controller applications in C#/.NET.",
        "Before joining industry, I worked as an undergraduate researcher at RUET, publishing two papers on transfer learning for leukemia prognosis from microscopic images and brain tumor classification from MRI images. Both works are available on Google Scholar. I participated in competitive programming through RUET's RAPL Lab and worked as a tutor for school and college students alongside my studies.",
        "I prefer solving problems by understanding the root cause before writing code.",
    ],
    highlight: {
        label: "Currently",
        title: "Software Engineer",
        org: "Mass Holdings Inc, Tokyo",
        text: "Core logistics backend, IoT device controllers for the Digital Sorting System, and AI-powered inventory tracking.",
        link: { label: "Visit company site", url: "https://www.mass-hd.com/" },
    },
}

const skills = {
    focus: [
        "Backend Systems",
        "Logistics Software",
        "IoT & Embedded Control",
        "Deep Learning",
        // "Medical Image Analysis",
        "Computer Vision",
    ],
    groups: [
        { title: "Languages", items: ["Java", "Python", "C", "C++", "C#", "TypeScript", "JavaScript"] },
        { title: "Frameworks & Tools", items: ["Spring Boot", ".NET / ASP.NET", "React", "TailwindCSS", "TensorFlow", "PyTorch", "FastAPI", "Docker"] },
        { title: "Databases", items: ["PostgreSQL", "OracleDB"] },
        { title: "Currently Learning", items: ["LLMs", "AWS", "Japanese (N3)"] },
    ],
}

// Journey: shown as two timelines
const education = [
    {
        period: "2017 – 2022",
        title: "B.Sc. in Computer Science & Engineering",
        org: "Rajshahi University of Engineering & Technology (RUET)",
        link: "https://www.ruet.ac.bd/",
        details: [
            "**Thesis:** Inception V3 Based Transfer Learning Model for the Prognosis of Acute Lymphoblastic Leukemia from Microscopic Images.",
            "**Supervisor:** Md. Farukuzzaman, Assistant Professor, Dept. of CSE, RUET",
            "Merit scholarship, Government of Bangladesh (2017–2022), based on the Higher Secondary Certificate (HSC) examination.",
        ],
    },
    {
        period: "Oct 2022 – Mar 2023",
        title: "B-JET Trainee",
        org: "University of Miyazaki, JICA, BJIT",
        link: "https://www.jica.go.jp/bangladesh/bangland/b-jet.html",
        details: [
            "IT engineers training by BJIT.",
            "Japanese language & business manners training by the University of Miyazaki.",
        ],
    },
]

const experience = [
    {
        period: "May 2023 – Present",
        current: true,
        title: "Software Engineer",
        org: "Mass Holdings Inc",
        link: "https://www.mass-hd.com/",
        summary: "Backend engineer on the core logistics platform and sole architect of an IoT device controller for the Digital Sorting System (DAS).",
        details: [
            "Designed and built an IoT device controller backend from scratch as sole architect and developer (C#, .NET, ASP.NET). Owned the full lifecycle: system architecture, REST API design, MCU (microcontroller) command integration layer, testing strategy, and production deployment. The system manages real-time bidirectional communication between physical microcontroller hardware and the core logistics platform.",
            "Contributed to and maintained the core logistics backend platform using Java and Spring Boot with PostgreSQL and OracleDB: requirements analysis, database schema design, legacy data migration, code review, and production support.",
            "Built the frontend for the Digital Sorting System (DAS) and Sorting Screen interfaces using React, TypeScript, and TailwindCSS, translating hardware workflows into operator-facing UI.",
            "Developed an AI-powered inventory management module using Python, PyTorch, TensorFlow, and FastAPI: object detection, product counting, and image processing pipelines for pallet-level inventory tracking.",
        ],
        tags: ["Java", "Spring Boot", "C#", ".NET", "PostgreSQL", "OracleDB", "React", "TypeScript", "Python"],
    },
    {
        period: "June 2026 – Present",
        current: true,
        title: "Full-Stack Developer",
        org: "E-Karigor",
        link: "https://e-karigor.vercel.app",
        summary: "A service marketplace for home and renovation professionals in Bangladesh.",
        details: [
            "The platform brings skilled workers like electricians, carpenters, and construction workers with no digital presence online. An admin team vets workers physically, creates verified profiles, and manually matches them to client service requests — bridging the digital gap for workers without smartphone literacy.",
        ],
        tags: ["Java", "Spring Boot", "React", "TypeScript", "Node.js", "TailwindCSS"],
    },
    {
        period: "Jul 2021 – Oct 2022",
        title: "Undergraduate Research Assistant",
        org: "RUET",
        link: "https://scholar.google.com/citations?user=VlMqVhAAAAAJ&hl=en",
        summary: "Primary contributor on IEEE-published deep learning research in medical imaging.",
        details: [
            "Led the core research pipeline for a study on Acute Lymphoblastic Leukemia detection: chose the topic and the C-NMC dataset, ran the literature review, preprocessed data (cropping, contrast enhancement, resizing, augmentation), benchmarked AlexNet, VGG-16, ResNet50 and EfficientNet-B3, and validated InceptionV3-based transfer learning with a significantly improved F1-score.",
            "Benchmarked deep learning architectures for multi-class brain tumor classification from MRI scans and identified VGG-19 as the optimal base model for distinguishing glioma, meningioma, pituitary tumors, and healthy tissue, with improved accuracy at low computational cost.",
        ],
        tags: ["Python", "TensorFlow", "OpenCV", "Scikit-learn", "LaTeX"],
    },
    {
        period: "Jan 2018 – Oct 2022",
        title: "Team Lead, Competitive Programming",
        org: "RAPL, RUET",
        link: "https://www.cse.ruet.ac.bd/",
        summary: "Led teams in national and ICPC-level programming contests.",
        details: [
            "2022 — Ada Lovelace Programming Contest as RUET_Fouziahs.",
            "2021 — Ada Lovelace Datathon as RUET_NoobPredictors.",
            "2019 — National Girls Programming Contest (NGPC) as RUET_Layukhar.",
            "2018–2022 — 7 ICPC and national-level preliminary contests with team.",
            "60+ individual online coding contests.",
        ],
        tags: ["C", "C++", "Java"],
    },
    {
        period: "Apr 2017 – Oct 2022",
        title: "Tutor — Mathematics, Physics & Programming",
        org: "RUET",
        link: "https://www.cse.ruet.ac.bd/",
        summary: "Taught programming fundamentals to undergraduates and mathematics and physics to school and college students.",
        details: [
            "Taught C/C++ programming fundamentals, labs, assignments and exam preparation to non-CS undergraduates (ECE, ME, MTE).",
            "Coached HSC students for engineering and public university admission exams in Mathematics, Physics and ICT.",
            "Taught Mathematics, Physics and Science from secondary school through college level, from algebra to differential calculus.",
        ],
        tags: ["C", "Calculus", "Physics"],
    },
]

const publications = [
    {
        title: "Inception V3 Based Transfer Learning Model for the Prognosis of Acute Lymphoblastic Leukemia from Microscopic Images",
        authors: ["P. Ahammed", "M. F. Faruk", "N. Raihan", "M. Mondal"],
        venue: "IEEE ICECTE Conference",
        year: "2022",
        citations: 9,
        link: "https://scholar.google.com/citations?user=VlMqVhAAAAAJ&hl=en",
        tags: ["Transfer Learning", "InceptionV3", "Leukemia Detection", "Medical Imaging"],
    },
    {
        title: "Deep Transfer Learning Based Multi-Class Brain Tumors Classification Using MRI Images",
        authors: ["M. Mondal", "M. F. Faruk", "N. Raihan", "P. Ahammed"],
        venue: "IEEE ICEEE Conference",
        year: "2021",
        citations: 34,
        link: "https://scholar.google.com/citations?user=VlMqVhAAAAAJ&hl=en",
        tags: ["Brain Tumor", "MRI", "Multi-class Classification", "CNN"],
    },
]
const selfAuthor = "P. Ahammed"

const awards = [
    {
        title: "Breakthrough Idea Award 2026",
        org: "Mass Holdings Inc",
        year: "2026",
        text: "For designing an algorithm that enabled simultaneous processing of 18 orders at once, improving picking, sorting, and packing throughput by 20%.",
        image: "bta25.jpg",
    },
    {
        title: "High Performer Award 2025",
        org: "Mass Holdings Inc · FMH team",
        year: "2025",
        text: "As part of the FMH team, for delivering logistics system features that enabled B2B order processing for Aichi warehouse operations.",
        image: "hpr.jpeg",
    },
    {
        title: "Merit Scholarship",
        org: "Government of Bangladesh",
        year: "2017 – 2022",
        text: "Awarded for results in the Higher Secondary Certificate (HSC) examination, held throughout undergraduate studies.",
        badge: { logo: "bd-gov-seal.png", logoAlt: "Government of Bangladesh seal", label: "HSC Merit · 2017" },
    },
]

const projects = [
    {
        title: "Okihai Hokan — Package Allocation Service",
        year: "2026",
        kind: "Personal project",
        text: "A backend service for smart locker infrastructure and automated package slot allocation. Its REST API registers lockers and slot layouts, allocates the best-fit slot for each package by dimensions and temperature zone, generates unique pickup codes, and handles pickup and release. Includes Docker Compose, Swagger UI, a GitLab CI/CD pipeline and a React + TypeScript client.",
        tags: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Docker"],
        image: "okihaihokan.png",
        links: [
            { type: "github", url: "https://github.com/protiva-ahammed/package-allocation" },
            { type: "live", url: "https://okihai-hokan.vercel.app" },
        ],
    },
    {
        title: "Medical Image AI & Object Detection Pipeline",
        year: "2022",
        kind: "Research",
        text: "A data preparation pipeline for object detection: converts XML image annotations to YOLO format and uses GAN-based data augmentation to address class imbalance in a 1,300-image colour palette dataset.",
        tags: ["Python", "TensorFlow", "PyTorch", "YOLO", "OpenCV", "Scikit-learn"],
        image: "dl_all_model.png",
        links: [
            { type: "github", url: "https://github.com/protiva-ahammed/object-detection-deployed-py-helper-codes" },
            { type: "scholar", url: "https://scholar.google.com/citations?user=VlMqVhAAAAAJ&hl=en" },
        ],
    },
]
const moreProjects = "https://github.com/protiva-ahammed?tab=repositories"

const gallery = [
    { image: "fuji.jpeg", caption: "Mount Fuji" },
    { image: "bta25.jpg", caption: "Breakthrough Idea Award ceremony, Mass Holdings" },
    { image: "expocar.jpeg", caption: "Robotics demo at an expo" },
    { image: "lunar.jpeg", caption: "HAKUTO lunar lander exhibit" },
    { image: "expo.jpeg", caption: "Agricultural materials expo, Japan" },
]

export default {
    profile,
    stats,
    about,
    skills,
    education,
    experience,
    publications,
    selfAuthor,
    awards,
    projects,
    moreProjects,
    gallery,
}
