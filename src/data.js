// Website ka saara text yahin se badlo.
import { FaJava, FaReact, FaGitAlt, FaGithub, FaDatabase, FaServer, FaLaptopCode, FaRobot, FaShieldHalved, FaKey, FaCubes, FaCode, FaHtml5, FaCss3Alt } from 'react-icons/fa6'
import { SiSpringboot, SiSpring, SiHibernate, SiJavascript, SiTailwindcss, SiMysql, SiPostgresql, SiPostman } from 'react-icons/si'

export const profile = {
  name: 'Shubham Hurde',
  first: 'Shubham',
  roles: ['Java Full Stack Developer', 'Spring Boot Developer', 'Backend Developer'],
  intro: 'I build reliable backend applications with Java and Spring Boot, and clean, responsive interfaces with React.',
  about: "I'm a Computer Science graduate from Pune (B.Tech, CGPA 8.37/10). I work with Java, Spring Boot, Hibernate and REST APIs, pair them with React and Tailwind CSS on the frontend, and I'm exploring Generative AI with Spring AI.",
  email: 'hurdeshubham@gmail.com',
  phone: '+91-7666502153',
  location: 'Pune, Maharashtra',
  github: 'https://github.com/shubhamhurde',
  linkedin: 'https://www.linkedin.com/in/shubham-hurde/',
  leetcode: 'https://leetcode.com/u/CH9zBmBWae/',
}

export const skills = {
  Frontend: [['HTML', FaHtml5, '#e34f26'], ['CSS', FaCss3Alt, '#2965f1'], ['JavaScript', SiJavascript, '#f7df1e'], ['React', FaReact, '#61dafb'], ['Tailwind CSS', SiTailwindcss, '#38bdf8']],
  Backend: [['Java', FaJava, '#f89820'], ['Spring Core', SiSpring, '#6db33f'], ['Spring Boot', SiSpringboot, '#6db33f'], ['Spring Data JPA', SiSpring, '#6db33f'], ['Hibernate', SiHibernate, '#bcae79'], ['JSP', FaCode, '#f89820'], ['REST API', FaServer, '#fcc800'], ['Microservices', FaCubes, '#a78bfa'], ['Spring Security', FaShieldHalved, '#6db33f'], ['JWT', FaKey, '#f472b6'], ['Spring AI', FaRobot, '#22d3ee']],
  'Database & Tools': [['MySQL', SiMysql, '#5d9fc6'], ['PostgreSQL', SiPostgresql, '#699eca'], ['Git', FaGitAlt, '#f05032'], ['GitHub', FaGithub, '#ffffff'], ['Postman', SiPostman, '#ff6c37']],
}

// Naya project: is list mein ek object add karo. link = repo URL, demo = live URL (optional).
export const projects = [
  { title: 'Employee Management System', text: 'Application to manage employee records with add, view, update and delete (CRUD) operations.', tags: ['Java', 'Hibernate', 'MySQL'], icon: FaDatabase, link: profile.github },
  { title: 'More Projects on GitHub', text: 'Browse my repositories to see what I am building and practising.', tags: ['GitHub'], icon: FaGithub, link: profile.github },
]

export const services = [
  { title: 'Backend Development', icon: FaServer, color: '#fcc800', text: 'Building backend applications and REST APIs with Java, Spring Boot, Spring Data JPA and Hibernate.' },
  { title: 'Full Stack Web Apps', icon: FaLaptopCode, color: '#ff6b6b', text: 'Connecting Spring Boot APIs to responsive React and Tailwind CSS frontends.' },
  { title: 'AI Integration', icon: FaRobot, color: '#4fd1d9', text: 'Adding Generative AI features using Spring AI, LLM APIs and prompt engineering.' },
]

export const experience = [
  { title: 'Full Stack Web Developer Intern', place: 'Clustor Computing', date: 'Jul 2025 – Sep 2025', text: 'Developed the frontend of a jewellery e-commerce website using HTML, CSS and JavaScript.' },
  { title: 'Web Developer Intern', place: 'Primine Software Pvt. Ltd., Nagpur', date: 'Dec 2024', text: 'Completed a 15-day internship training programme in web development.' },
  { title: 'B.Tech, Computer Science and Engineering', place: 'Tulsiramji Gaikwad-Patil College of Engineering & Technology, Nagpur', date: '2022 – 2026', text: 'CGPA 8.37/10, First Class with Distinction.' },
]

export const achievements = [
  'Consolation Prize at GEN Z IDEA GENESIS 2K24, a state-level project exhibition.',
  'Participated in the National-Level Project Exhibition at IEI Conclave 2024 (Cyber Security and Digital Forensics).',
]
