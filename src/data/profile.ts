export const showGrades = false;
const kpr = "KPR Institute of Engineering and Technology",
  psg = "PSG Polytechnic College";
export const profile = {
  name: "Naren M K",
  email: "mailtonarenmk@gmail.com",
  location: "Coimbatore, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/naren-m-k",
  github: "https://github.com/NarenMK-25",
  resume: "/assets/resume.pdf",
  photo: "",
  intro:
    "Computer Science undergraduate with a background in Computer Networking, exploring cloud architecture, DevOps, and AI-powered solutions. Founding AWS Student Builder Group Leader at KPRIET.",
  roles: [
    "Aspiring Cloud Solutions Architect",
    "Cloud & DevOps Enthusiast",
    "Networking Enthusiast",
    "Student Community Leader",
  ],
  about: [
    "I started with a Diploma in Computer Networking at PSG Polytechnic College. I wanted to understand what happens between sending a request and getting a response. That curiosity followed me to KPRIET, where I’m pursuing a B.E. in Computer Science and Engineering.",
    "I learn by building. Deploying a Docker application through a CI/CD pipeline and reviewing what an AWS API wrote to its logs got me thinking about cloud architecture, from how a service gets deployed to what data it leaves behind.",
    "I also help other students explore these questions through our AWS Student Builder Group and Cisco Networking Academy.",
  ],
};
export const impact = [
  ["2nd", "AWS Student Builder Group college in the Coimbatore region"],
  ["≈350", "Students supported"],
  ["50–200+", "Participants per technical event"],
];
export const events: { src: string; alt: string }[] = [];
export const stats = [
  [350, "Students supported as association secretary", "≈"],
  [41, "NCC cadets trained and guided", ""],
  [
    2,
    "College in the Coimbatore region to host an AWS Student Builder Group",
    "",
  ],
] as const;
export const education = [
  {
    place: kpr,
    course: "B.E. Computer Science and Engineering · Lateral Entry",
    date: "July 2025 – Present",
    grade: "CGPA 8.06/10",
  },
  {
    place: psg,
    course: "Diploma in Computer Networking",
    date: "July 2022 – May 2025",
    grade: "",
  },
];
export const roles = [
  [
    "Founding AWS Student Builder Group Leader",
    kpr,
    "2026 – Present",
    "I established the AWS student community at KPRIET, coordinated its inauguration and organize hands-on cloud learning with fellow students.",
  ],
  [
    "Cisco Networking Academy Student Coordinator",
    kpr,
    "Present",
    "I encourage students to join networking courses and develop their technical skills.",
  ],
  [
    "Secretary, Computer Networking Association",
    psg,
    "2024 – 2025",
    "I coordinated activities for approximately 350 students and worked with faculty and student volunteers on technical events. Attendance ranged from 50 to over 200 students.",
  ],
];
export const awards = [
  ["Best Outgoing Student of the Batch", psg, "2025"],
  ["Best NCC Cadet", psg, "2025"],
  ["Star of the Club, Entrepreneurs Club", psg, "2024"],
  ["Trained and guided 41 NCC cadets", "National Cadet Corps", ""],
];
export const experience = [
  [
    "Infosys Springboard",
    "Artificial Intelligence Intern",
    "2026",
    "I developed FastAPI endpoints for a multi-agent construction resource negotiation app and integrated the Gemini API with its deployed frontend.",
    "FastAPI, Gemini API, AI agents",
  ],
  [
    "App Innovation Technologies Pvt. Ltd.",
    "AWS and DevOps Intern",
    "December 2025 – January 2026",
    "I implemented a CI/CD workflow for a Dockerized application and worked on deployment to AWS.",
    "AWS, CI/CD, Docker",
  ],
  [
    "Jet Aerospace Aviation Research Center",
    "Drone and UAV Intern",
    "July 2024",
    "I studied UAV components and assembled a drone during practical training.",
    "UAV, Drone assembly",
  ],
  [
    "App Innovation Technologies Pvt. Ltd.",
    "React.js Intern",
    "May – June 2024",
    "I used reusable React components to develop a clone of the KFC website.",
    "React.js, Component-based development",
  ],
];
export const skills = [
  [
    "Cloud computing",
    "AWS, Amazon EC2, Amazon S3, AWS Lambda, IAM, VPC, DynamoDB, SNS, API Gateway, CloudWatch",
  ],
  [
    "DevOps and infrastructure",
    "Docker, Kubernetes, Jenkins, CI/CD, Git, GitHub, Linux",
  ],
  [
    "Computer networking",
    "TCP/IP, DNS, DHCP, Routing, Switching, VLANs, Subnetting, Wireshark, Cisco Packet Tracer",
  ],
  ["Programming languages", "Java, C, SQL"],
  [
    "Development and AI",
    "FastAPI, REST APIs, React.js, HTML, CSS, Gemini API, AI Agents",
  ],
  ["Databases", "MySQL, MongoDB, Oracle Database, DynamoDB"],
];
