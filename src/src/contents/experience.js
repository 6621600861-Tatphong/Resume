import { faGithub, faMedium, faYoutube } from "@fortawesome/free-brands-svg-icons";
import picExp1 from '../assets/ex1.jpg'
import picExp2 from '../assets/ex2.jpg'
import picExp3 from '../assets/ex3.jpg'
import picExp4 from '../assets/ex4.jpg'

export const data = [
  {
    date: "พ.ศ.2568 -",
    title: "Backend Developer · Assets Management System",
    link: "https://github.com/6621600861-Tatphong/Project_assets_web",
    materials: [
      { type: faGithub, link: "https://github.com/6621600861-Tatphong/Project_assets_web" },
    ],
    descriptions: [
      "ระบบที่พัฒนา RESTful API สำหรับจัดการข้อมูลอุปกรณ์สำนักงาน รองรับการยืม-คืน เพิ่ม ลบ และค้นหาข้อมูลผ่านฐานข้อมูล.",
      "ระบบมีการจัดการผู้ใช้และสิทธิ์การเข้าถึงข้อมูลอย่างมีประสิทธิภาพ.",
    ],
    skills: [
      ["HTML", "CSS", "JavaScript"],
      ["Node.js", "Express", "MySQL", "Docker"],
    ],
    image: picExp1,
  },

  {
    date: "2569",
    title: "Backend Developer · Booking System",
    link: "https://github.com/6621600861-Tatphong/SA_project",
    materials: [
      { type: faGithub, link: "https://github.com/6621600861-Tatphong/SA_project" },
    ],
    descriptions: [
      "Enhanced backend performance and improved system scalability.",
      "Developed monitoring tools and automated recovery processes.",
    ],
    skills: [
      ["HTML", "JavaScript"],
      ["Node.js", "Express", "MySQL", "Docker"],
    ],
    image: picExp2,
  },

  {
    date: "2568",
    title: "Mobile Developer · Movie Ticket System",
    link: "https://github.com/6621600861-Tatphong/Movi_app",
    materials: [
      { type: faGithub, link: "https://github.com/6621600861-Tatphong/Movi_app" },
    ],
    descriptions: [
      "ระบบจองตั๋วหนังออนไลน์ที่รองรับการ Login/Register เลือกหนังและที่นั่ง พร้อม.",
      "บันทึกข้อมูลการจองลง Firebase แบบ Real-tim.",
    ],
    skills: [
      ["Dart", "Firebase", "Firebase Authentication"],
    ],
    image: picExp3,
  },

  {
    date: "2569",
    title: "Backend Developer · IOT Speed monitoring ",
    link: "https://github.com/6621600861-Tatphong/IOT",
    materials: [
      { type: faGithub, link: "https://github.com/6621600861-Tatphong/IOT" },
    ],
    descriptions: [
      "โปรเจกต์ IoT วัดความเร็วรถ แบบ Real-time เมื่อเกินกำหนดจะแจ้งเตือนด้วยเสียง บันทึข้อมูลลง Firebase และควบคุมลำโพงผ่านแอปพลิเคชันได้.",
    ],
    skills: [
      ["Node.js", "Express", "Firebase", "Arduino"],
    ],
    image: picExp4,
  }
]