import Macwindow from './Macwindow'
import TerminalLib from 'react-console-emulator'
import './cli.scss'

const Terminal = TerminalLib.default || TerminalLib

const commands = {
  whoami: {
    description: 'About Saurabh',
    usage: 'whoami',
    fn: () => `Saurabh Kumar Verma
Web Developer | 1+ Year Experience
Status: Open to Opportunities
Role: Frontend / Full-Stack Developer
Location: India / Remote
Core Stack: React + Shopify + WordPress`,
  },

  skills: {
    description: 'Tech stack and skills',
    usage: 'skills',
    fn: () => `FRONTEND
  React.js 
  JavaScript (ES6+) 
  HTML5 / CSS3 
  Tailwind CSS 

BACKEND
  REST APIs 
  Firebase 
  PHP (Basics) 

CMS / E-COMMERCE
  Shopify (Liquid) 
  WordPress 
  WooCommerce 

TOOLS
  Git / GitHub · Postman · VS Code · WP Engine · Shopify Partners`,
  },

  experience: {
    description: 'Work experience',
    usage: 'experience',
    fn: () => `[2024 – Present] Associate Software Engineer @ AIML Polestar
  • Built scalable UI components + REST API integrations
  • Developed Petal Care — a healthcare platform
  • Patient management & assessment systems
  • Collaborated with Backend & UI/UX teams

[2023 – 2024] Web Developer Intern @ Growthx Solution
  • Shopify theme development using Liquid + React
  • Improved performance, CRO & mobile responsiveness`,
  },

  projects: {
    description: 'View all projects',
    usage: 'projects',
    fn: () => `1. Petal Care
   Tech: React, Tailwind CSS, REST APIs
   - Healthcare platform with patient workflows
   - Secure authentication & dynamic forms
   - PDF generation & multimedia uploads

2. Employee Management System
   Tech: React, Vite, Tailwind CSS
   - Role-Based Access Control (RBAC)
   - Separate dashboards for admin & employees
   - Context API + localStorage state management

3. Toan (Shopify Store)
   Tech: Shopify, Liquid
   - High-performance storefront
   - Mobile optimization & payment configs

4. Noma Renovation
   Tech: WordPress
   - SEO-optimized service website
   - Lead generation forms & responsive UI`,
  },

  education: {
    description: 'Education background',
    usage: 'education',
    fn: () => `B.Tech Computer Science (SGPA: 8.69)
  GITA Autonomous College | 2021 – 2025

Intermediate (72.6%)
  Jean Paul's High School | 2021

Matriculation (73%)
  Jean Paul's High School | 2019`,
  },

  contact: {
    description: 'Get contact info',
    usage: 'contact',
    fn: () => `Email   : saurabhvermaara@gmail.com
GitHub  : github.com/saurabhv4
LinkedIn: linkedin.com/in/saurabhv8/`,
  },

  summary: {
    description: 'Professional summary',
    usage: 'summary',
    fn: () => `Web Developer with 1+ year of experience building scalable and
high-performance web applications. Skilled in React.js, JavaScript (ES6+),
Tailwind CSS, and REST API integrations. Experienced in Shopify & WordPress
development, UI/UX optimization, and end-to-end deployment workflows.`,
  },

  // help: {
  //   description: 'List all available commands',
  //   usage: 'help',
  //   fn: () => `Available commands:
  // whoami      → About me
  // skills      → Tech stack & proficiency
  // experience  → Work history
  // projects    → Projects I've built
  // education   → Academic background
  // summary     → Professional summary
  // contact     → Get in touch
  // clear       → Clear the terminal`,
  // },
}

const welcome = [
  '╔══════════════════════════════════════════════════╗',
  '║       Welcome to Saurabh\'s Portfolio Terminal    ║',
  '╚══════════════════════════════════════════════════╝',
  '',
  'Type  help  to see all available commands.',
  '',
]

const Cli = ({ onClose }) => {
  return (
    <Macwindow onClose={onClose}>
     <div className="cli">
       <Terminal
        commands={commands}
        welcomeMessage={welcome}
        promptLabel={'saurabhverma:~$'}
        autoFocus
        promptLabelStyle = {{color : 'lightgreen'}}
      />
     </div>
    </Macwindow>
  )
}

export default Cli
