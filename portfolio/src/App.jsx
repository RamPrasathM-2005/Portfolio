import React, { useState, useEffect, useCallback, memo, useRef } from "react";
import {
  X,
  Minus,
  Square,
  Folder,
  FileText,
  User,
  Code,
  Mail,
  Power,
  ExternalLink,
  Download,
  Search,
  Monitor,
  Cpu,
  Globe,
  Database,
  Phone,
  Linkedin,
  Calculator,
  StickyNote,
  ListTodo,
  UserCheck,
  MapPin,
  Cloud
} from "lucide-react";

// --- WALLPAPER URL (High Quality Dark Abstract) ---
const WALLPAPER_URL = "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2070&auto=format&fit=crop";

// --- CONTENT COMPONENTS (Memoized) ---

const ResumeContent = memo(() => (
  <div className="bg-white h-full overflow-y-auto font-sans text-gray-800 custom-scrollbar select-text">
    <div className="max-w-[850px] mx-auto bg-white p-8 md:p-12 shadow-sm min-h-full">
      <div className="border-b-4 border-gray-900 pb-5 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight uppercase">RAM PRASATH M</h1>
            <p className="text-lg text-gray-600 font-medium mt-1">Software Engineering Aspirant</p>
          </div>
          <div className="text-left md:text-right mt-4 md:mt-0 text-sm md:text-base text-gray-700 leading-tight">
             <div className="flex items-center md:justify-end gap-1 font-semibold">
                Tirunelveli, Tamil Nadu
             </div>
             <div className="flex flex-col md:items-end text-sm mt-1 text-blue-800 font-semibold">
               <a href="mailto:mahesprasath2005@gmail.com" className="hover:underline">mahesprasath2005@gmail.com</a>
               <span>+91-9345690633</span>
             </div>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 mt-4 text-sm font-bold text-blue-700">
             <a href="https://www.linkedin.com/in/ram-prasath-m-88b939275/" target="_blank" rel="noreferrer" className="hover:underline bg-blue-50 px-2 py-1 rounded">LinkedIn</a>
             <span className="text-gray-300">|</span>
             <a href="https://github.com/RamPrasathM-2005" target="_blank" rel="noreferrer" className="hover:underline bg-gray-50 px-2 py-1 rounded text-gray-800">GitHub</a>
             <span className="text-gray-300">|</span>
             <a href="https://leetcode.com/u/Ram_Prasath_2005/" target="_blank" rel="noreferrer" className="hover:underline bg-orange-50 px-2 py-1 rounded text-orange-700">LeetCode</a>
             
             <a 
               href="/Ram_Prasath_Resume.pdf" 
               download="Ram_Prasath_Resume.pdf"
               className="ml-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition shadow-sm no-underline"
             >
               <Download size={16} /> Download PDF
             </a>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-lg font-bold text-blue-800 uppercase border-b-2 border-gray-200 mb-3 tracking-wider">Career Objective</h2>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed text-justify">
          Motivated software engineering aspirant seeking to build scalable and reliable applications by applying strong backend development, problem-solving, and system design skills in real-world environments.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold text-blue-800 uppercase border-b-2 border-gray-200 mb-3 tracking-wider">Interests</h2>
        <ul className="list-disc list-inside text-sm md:text-base text-gray-700 font-medium space-y-1">
          <li>Full Stack Development</li>
          <li>Problem Solving</li>
        </ul>
      </section>

      <section className="mb-8">
          <h2 className="text-lg font-bold text-blue-800 uppercase border-b-2 border-gray-200 mb-3 tracking-wider">Technical Skills</h2>
          <div className="grid grid-cols-[130px_1fr] gap-y-3 text-sm md:text-base">
              <span className="font-bold text-gray-800">Languages</span>
              <span className="text-gray-700">: Java, SQL, JavaScript, HTML, CSS</span>

              <span className="font-bold text-gray-800">Frameworks</span>
              <span className="text-gray-700">: Node.js, Express, ReactJS, Django, Flask</span>

              <span className="font-bold text-gray-800">Databases</span>
              <span className="text-gray-700">: MySQL, MongoDB</span>

              <span className="font-bold text-gray-800">Tools</span>
              <span className="text-gray-700">: Git, GitHub, VS Code, Jenkins, Docker</span>
          </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold text-blue-800 uppercase border-b-2 border-gray-200 mb-3 tracking-wider">Education</h2>
        <div className="space-y-4 text-sm md:text-base">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">National Engineering College</h3>
              <p className="text-gray-600 italic">B.E in Computer Science Engineering (Pre-Final Year)</p>
            </div>
            <div className="text-right">
              <span className="block font-bold">2023 – 2027</span>
              <span className="block font-semibold text-blue-700">CGPA: 8.70 (upto 4th Sem)</span>
            </div>
          </div>
          
          <div className="flex justify-between items-start border-t border-dashed pt-2">
            <div>
              <h3 className="font-bold text-gray-900">Meenakshi MHSS</h3>
              <p className="text-gray-600 italic">Higher Secondary Certificate</p>
            </div>
            <div className="text-right">
              <span className="block font-bold">2022 – 2023</span>
              <span className="block font-semibold">83.00%</span>
            </div>
          </div>

          <div className="flex justify-between items-start border-t border-dashed pt-2">
            <div>
              <h3 className="font-bold text-gray-900">Meenakshi MHSS</h3>
              <p className="text-gray-600 italic">SSLC</p>
            </div>
            <div className="text-right">
              <span className="block font-bold">2020 – 2021</span>
              <span className="block font-semibold">92.33%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold text-blue-800 uppercase border-b-2 border-gray-200 mb-3 tracking-wider">Projects</h2>
        <div className="space-y-6">
           <div>
              <div className="flex flex-col md:flex-row justify-between text-base mb-2">
                  <span className="font-bold text-gray-900 text-lg">Migrant Health Record Management System</span>
                  <span className="italic font-semibold text-gray-600 bg-gray-100 px-2 rounded">Flask, SQL, HTML, CSS, REST API</span>
              </div>
              <ul className="list-disc list-outside ml-5 text-sm md:text-base text-gray-700 space-y-1">
                  <li>Designed and developed a secure web-based health record management system to maintain longitudinal medical data of migrant workers using Flask and relational databases.</li>
                  <li>Implemented role-based access control, infectious disease classification, and automated PDF report generation, enabling improved health monitoring and supporting data-driven public health decisions.</li>
                  <li><span className="font-bold text-gray-800">Live Demo:</span> <a href="https://flask-mini-project.onrender.com" className="text-blue-600 hover:underline">https://flask-mini-project.onrender.com</a></li>
              </ul>
           </div>

           <div>
              <div className="flex flex-col md:flex-row justify-between text-base mb-2">
                  <span className="font-bold text-gray-900 text-lg">Academic Management System</span>
                  <span className="italic font-semibold text-gray-600 bg-gray-100 px-2 rounded">Node.js, Express, MySQL, REST API</span>
              </div>
              <ul className="list-disc list-outside ml-5 text-sm md:text-base text-gray-700 space-y-1">
                  <li>Architected and implemented RESTful backend services for managing CBCS-based academic data, including students, staff, courses, semesters, and vertical structures using Node.js and Express.</li>
                  <li>Developed modules for attendance tracking, staff-to-course allocation, internal and external mark management, and automated CGPA calculation, reducing manual academic processing by nearly 40%.</li>
              </ul>
           </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold text-blue-800 uppercase border-b-2 border-gray-200 mb-3 tracking-wider">Achievements</h2>
        <ul className="list-disc list-outside ml-5 text-sm md:text-base text-gray-700 space-y-2">
           <li>Solved <span className="font-bold text-gray-900">330+ problems on LeetCode</span>, demonstrating strong data structures and algorithmic problem-solving skills.</li>
           <li>Solved <span className="font-bold text-gray-900">1500+ problems on SkillRack</span>, improving logical thinking and programming efficiency.</li>
           <li>Cleared <span className="font-bold text-gray-900">Round-1 of TCS CodeVita 2024, 2025</span>, a global competitive programming contest.</li>
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="text-lg font-bold text-blue-800 uppercase border-b-2 border-gray-200 mb-3 tracking-wider">Certifications</h2>
        <ul className="list-disc list-outside ml-5 text-sm md:text-base text-gray-700 space-y-1">
           <li>Responsive Web Design – FreeCodeCamp</li>
           <li>MongoDB Basics – MongoDB University</li>
           <li>Network Addressing and Basic Troubleshooting – Cisco</li>
           <li>C++ – Digilabs</li>
           <li>Database Management System – Scalar</li>
        </ul>
      </section>
    </div>
  </div>
));

const ProjectCard = memo(({ proj }) => (
    <a
      href={proj.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-400 transition-all duration-300 flex flex-col gap-3 relative overflow-hidden h-full"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition"></div>
      <div className="flex justify-between items-start">
          <div className="text-4xl group-hover:scale-110 transition duration-300 bg-gray-50 p-2 rounded-lg text-blue-600">
             {typeof proj.icon === 'string' ? proj.icon : proj.icon}
          </div>
          <ExternalLink size={14} className="text-gray-400 group-hover:text-blue-500"/>
      </div>
      
      <div>
        <h3 className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition truncate">{proj.name}</h3>
        <div className="flex flex-wrap gap-1 mt-1">
            <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-medium border border-blue-100">{proj.tech}</span>
        </div>
        <p className="text-xs text-gray-600 mt-2 leading-relaxed line-clamp-2">{proj.desc}</p>
      </div>
      
      <div className="mt-auto pt-3 border-t border-gray-100 flex justify-between items-center">
          <span className="text-[10px] text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded">{proj.role}</span>
          <span className="text-[10px] font-semibold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              View <span className="">→</span>
          </span>
      </div>
    </a>
));

const ProjectsContent = memo(() => {
  const [searchQuery, setSearchQuery] = useState("");

  const mainProjects = [
    {
      name: "Migrant Health Record",
      desc: "Secure web-based system for longitudinal medical data. Implements RBAC and PDF generation.",
      icon: "🏥",
      tech: "Flask, SQL",
      link: "https://flask-mini-project.onrender.com/",
      role: "Full Stack"
    },
    {
      name: "Academic Mgmt System",
      desc: "RESTful backend services for CBCS-based academic data, attendance, and automated CGPA.",
      icon: "📚",
      tech: "Node.js, MySQL",
      link: "https://github.com/RamPrasathM-2005/Academic-Management-System",
      role: "Backend Architect"
    },
    {
      name: "Airline Mgmt System",
      desc: "Comprehensive system to handle passenger details and luggage logistics efficiently.",
      icon: "✈️",
      tech: "Java, SQL",
      link: "https://github.com/RamPrasathM-2005/Airline-passenger-and-luggage-management-system",
      role: "Developer"
    },
  ];

  const miniProjects = [
    {
      name: "Visitor Mgmt System",
      desc: "Console/Backend application to track incoming visitors.",
      icon: <UserCheck size={32}/>,
      tech: "Java/Python",
      link: "https://github.com/RamPrasathM-2005/Visitor-Management-System",
      role: "System Design"
    },
    {
        name: "Notes Application",
        desc: "Simple application to create and store personal notes.",
        icon: <StickyNote size={32}/>,
        tech: "Development",
        link: "https://github.com/RamPrasathM-2005/Notes-Application",
        role: "Frontend"
    },
    {
        name: "Todo Application",
        desc: "Task management tool to add, delete and mark tasks.",
        icon: <ListTodo size={32}/>,
        tech: "React/JS",
        link: "https://github.com/RamPrasathM-2005/Todo-app",
        role: "Frontend"
    },
    {
        name: "Simple Calculator",
        desc: "Basic calculator for arithmetic operations.",
        icon: <Calculator size={32}/>,
        tech: "HTML, CSS, JS",
        link: "https://github.com/RamPrasathM-2005/Simple-Calculator",
        role: "Web Basics"
    }
  ];

  const filteredMain = mainProjects.filter(project => 
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.tech.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredMini = miniProjects.filter(project => 
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.tech.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full bg-[#f0f2f5] flex flex-col">
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 text-xs shadow-sm shrink-0">
        <div className="flex items-center gap-2 text-gray-600 bg-gray-100 px-3 py-1 rounded">
            <Monitor size={14} /> This PC <span>{">"}</span> Projects
        </div>
        <div className="flex-1"></div>
        <div className="relative w-48 md:w-64">
            <Search size={12} className="absolute left-2 top-2 text-gray-400"/>
            <input 
              type="text" 
              placeholder="Search Projects..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-7 pr-3 py-1.5 border rounded text-xs focus:outline-blue-500 focus:border-blue-500 transition" 
              autoFocus
            />
        </div>
      </div>

      <div className="p-6 overflow-y-auto custom-scrollbar">
        {filteredMain.length > 0 && (
            <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b pb-2 flex items-center gap-2">
                    <Folder size={14} /> Major Projects
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredMain.map((proj, idx) => <ProjectCard key={idx} proj={proj} />)}
                </div>
            </div>
        )}

        {filteredMini.length > 0 && (
            <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b pb-2 flex items-center gap-2">
                    <Cpu size={14} /> Mini Projects
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredMini.map((proj, idx) => <ProjectCard key={idx} proj={proj} />)}
                </div>
            </div>
        )}

        {filteredMain.length === 0 && filteredMini.length === 0 && (
            <div className="text-center text-gray-400 py-10 flex flex-col items-center">
                <Search size={40} className="mb-2 opacity-50" />
                <p>No projects found matching "{searchQuery}"</p>
            </div>
        )}
      </div>
    </div>
  );
});

const SkillsContent = memo(() => (
  <div className="flex h-full bg-white">
      <div className="w-1/3 bg-gray-50 border-r border-gray-200 p-6 overflow-y-auto hidden md:block custom-scrollbar">
          <h3 className="font-bold text-gray-500 uppercase text-xs mb-4">Categories</h3>
          <div className="space-y-2">
              {["Languages", "Frameworks", "Databases", "Tools"].map(cat => (
                  <div key={cat} className="p-3 bg-white border border-gray-200 rounded text-sm font-medium text-gray-700 shadow-sm">
                      {cat}
                  </div>
              ))}
          </div>
      </div>

      <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Technical Proficiency</h2>
          <p className="text-gray-500 text-sm mb-8">A visual representation of my technical capabilities.</p>

          <div className="space-y-8">
              {[
              { 
                  cat: "Languages", 
                  icon: <Code size={20}/>,
                  skills: [
                      { n: "Java", l: 90 }, 
                      { n: "SQL", l: 85 }, 
                      { n: "JavaScript", l: 80 },
                      { n: "HTML/CSS", l: 85 }
                  ] 
              },
              { 
                  cat: "Frameworks", 
                  icon: <Globe size={20}/>,
                  skills: [
                      { n: "Node.js", l: 75 }, 
                      { n: "Express", l: 75 },
                      { n: "ReactJS", l: 70 },
                      { n: "Django / Flask", l: 65 }
                  ] 
              },
              { 
                  cat: "Databases & Tools", 
                  icon: <Database size={20}/>,
                  skills: [
                      { n: "MySQL", l: 80 }, 
                      { n: "MongoDB", l: 75 },
                      { n: "Git / GitHub", l: 85 },
                      { n: "Docker", l: 60 }
                  ] 
              },
              ].map((c, i) => (
              <div key={i} className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-2 border-b">
                      <span className="text-blue-600 bg-blue-50 p-2 rounded-lg">{c.icon}</span>
                      <h3 className="font-bold text-gray-800">{c.cat}</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                  {c.skills.map((s, si) => (
                      <div key={si} className="group">
                      <div className="flex justify-between mb-1 text-xs font-medium text-gray-600">
                          <span>{s.n}</span>
                          <span className="opacity-0 group-hover:opacity-100 transition">{s.l}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5">
                          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full transition-all duration-1000 ease-out group-hover:shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${s.l}%` }} />
                      </div>
                      </div>
                  ))}
                  </div>
              </div>
              ))}
          </div>
      </div>
  </div>
));

const AboutContent = memo(() => (
  <div className="p-8 md:p-12 overflow-y-auto h-full bg-white leading-relaxed text-gray-700 custom-scrollbar">
    <div className="max-w-2xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
          <div className="w-28 h-28 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-2xl border-4 border-white ring-4 ring-blue-50">RP</div>
          <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900">Ram Prasath M</h2>
              <p className="text-blue-600 font-medium text-lg mt-1">Aspiring Software Engineer</p>
              <div className="flex gap-2 justify-center md:justify-start mt-3">
                  <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-semibold border border-blue-100">Full Stack</span>
                  <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full font-semibold border border-purple-100">Backend</span>
                  <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-semibold border border-green-100">DSA</span>
              </div>
          </div>
      </div>
      
      <div className="space-y-6 text-sm md:text-base border-t pt-8">
          <p>
          Hi! I'm a passionate software engineering student from <span className="font-semibold text-gray-900">National Engineering College</span>, currently in my pre-final year.
          </p>
          <p>
          I have a deep interest in <strong>backend and full-stack development</strong>. I love building scalable, reliable applications that solve real-world problems. My journey in tech is driven by curiosity and a constant desire to learn and improve.
          </p>
          
          <div className="bg-gradient-to-r from-blue-50 to-white border-l-4 border-blue-600 p-5 my-6 italic text-gray-700 rounded shadow-sm">
              "Beyond development, I'm passionate about <strong>problem-solving and system design</strong>. I enjoy tackling algorithmic challenges and have solved over 330+ problems on LeetCode."
          </div>

          <p>
          <strong>My Goal:</strong> To work in a product-based company where I can contribute to building impactful software, collaborate with talented engineers, and continue growing as a developer.
          </p>
      </div>
    </div>
  </div>
));

const ContactContent = memo(() => (
  <div className="h-full flex items-center justify-center bg-gray-50 p-6 custom-scrollbar">
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 max-w-sm w-full text-center">
      <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center text-blue-600 shadow-sm animate-bounce-slow">
        <Mail size={32} />
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-1">Ram Prasath M</h3>
      <p className="text-sm text-gray-500 mb-8">Software Engineering Aspirant</p>
      
      <div className="space-y-3">
          <a href="mailto:mahesprasath2005@gmail.com" className="flex items-center gap-4 px-4 py-3 bg-white border border-gray-200 hover:border-blue-500 hover:shadow-md rounded-xl transition group">
              <div className="bg-red-50 p-2 rounded-full text-red-500"><Mail size={16} /></div>
              <div className="text-left overflow-hidden">
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Email</div>
                  <div className="text-xs font-semibold text-gray-700 group-hover:text-blue-600 truncate">mahesprasath2005@gmail.com</div>
              </div>
          </a>

          <div className="flex items-center gap-4 px-4 py-3 bg-white border border-gray-200 hover:border-blue-500 hover:shadow-md rounded-xl transition group cursor-default">
              <div className="bg-green-50 p-2 rounded-full text-green-600"><Phone size={16} /></div>
              <div className="text-left">
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Phone</div>
                  <div className="text-xs font-semibold text-gray-700 group-hover:text-blue-600">+91-9345690633</div>
              </div>
          </div>
          
          <a href="https://www.linkedin.com/in/ram-prasath-m-88b939275/" target="_blank" rel="noreferrer" className="flex items-center gap-4 px-4 py-3 bg-white border border-gray-200 hover:border-blue-500 hover:shadow-md rounded-xl transition group">
              <div className="bg-blue-50 p-2 rounded-full text-blue-600"><Linkedin size={16} /></div>
              <div className="text-left">
                  <div className="text-[10px] text-gray-400 font-bold uppercase">LinkedIn</div>
                  <div className="text-xs font-semibold text-gray-700 group-hover:text-blue-600">Ram Prasath M</div>
              </div>
          </a>

          <a href="https://github.com/RamPrasathM-2005" target="_blank" rel="noreferrer" className="flex items-center gap-4 px-4 py-3 bg-white border border-gray-200 hover:border-blue-500 hover:shadow-md rounded-xl transition group">
              <div className="bg-gray-100 p-2 rounded-full text-gray-700"><Code size={16} /></div>
              <div className="text-left">
                  <div className="text-[10px] text-gray-400 font-bold uppercase">GitHub</div>
                  <div className="text-xs font-semibold text-gray-700 group-hover:text-blue-600">RamPrasathM-2005</div>
              </div>
          </a>
      </div>
    </div>
  </div>
));

// --- WIDGET ---
const DesktopWidget = memo(({ currentTime }) => (
    <div className="absolute top-6 right-6 w-64 bg-black/20 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/10 select-none group hover:bg-black/30 transition-colors z-0">
        <div className="flex flex-col items-end text-white text-right">
             <span className="text-4xl font-light tracking-tighter drop-shadow-md">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
             </span>
             <span className="text-xs font-medium uppercase tracking-widest opacity-80 mt-1">
                {currentTime.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
             </span>
        </div>
        <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-white/90">
             <div className="flex flex-col">
                 <span className="text-xs font-bold flex items-center gap-1"><Cloud size={12} /> 28°C</span>
                 <span className="text-[10px] opacity-70">Mostly Sunny</span>
             </div>
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-medium opacity-80 flex items-center gap-1"><MapPin size={10} /> Tirunelveli</span>
             </div>
        </div>
    </div>
));

// --- WINDOW FRAME (Optimized) ---
const WindowFrame = memo(React.forwardRef(({ win, activeWindow, bringToFront, minimizeWindow, toggleMaximize, closeWindow, handleMouseDown }, ref) => {
    const isActive = activeWindow === win.id;
    return (
        <div
            ref={ref}
            id={`window-${win.id}`}
            hidden={win.minimized}
            onMouseDown={() => bringToFront(win.id)}
            className={`absolute bg-white flex flex-col shadow-2xl overflow-hidden
                ${win.maximized ? "rounded-none fixed inset-0 bottom-12 !top-0 !left-0 !w-full !h-[calc(100%-3rem)] transition-all duration-300" : "rounded-lg border border-gray-400/30"}
                ${!win.minimized ? 'animate-in fade-in zoom-in-95 duration-200' : ''}
            `}
            style={{
                left: win.maximized ? 0 : win.x,
                top: win.maximized ? 0 : win.y,
                width: win.maximized ? "100%" : win.width,
                height: win.maximized ? "100%" : win.height,
                zIndex: win.zIndex,
            }}
        >
            <div className={`h-9 flex items-center justify-between select-none cursor-default transition-colors ${isActive ? 'bg-white' : 'bg-gray-50'}`}>
                <div 
                    className="flex-1 h-full flex items-center pl-3 gap-2 overflow-hidden cursor-move"
                    onMouseDown={(e) => handleMouseDown(e, win.id)}
                    onDoubleClick={() => toggleMaximize(win.id)}
                >
                    <span className="text-xs font-medium text-gray-700 truncate">{win.title}</span>
                </div>
                <div className="flex h-full">
                    <button onClick={(e) => { e.stopPropagation(); minimizeWindow(win.id); }} className="w-10 h-full flex items-center justify-center hover:bg-gray-200 text-gray-500 transition-colors"><Minus size={14} /></button>
                    <button onClick={(e) => { e.stopPropagation(); toggleMaximize(win.id); }} className="w-10 h-full flex items-center justify-center hover:bg-gray-200 text-gray-500 transition-colors"><Square size={10} /></button>
                    <button onClick={(e) => { e.stopPropagation(); closeWindow(win.id); }} className="w-10 h-full flex items-center justify-center hover:bg-red-500 hover:text-white text-gray-500 transition-colors"><X size={14} /></button>
                </div>
            </div>
            <div className="flex-1 relative bg-white overflow-hidden">{win.content}</div>
        </div>
    );
}));

const App = () => {
  const [bootProgress, setBootProgress] = useState(0);
  const [isBooted, setIsBooted] = useState(false);
  const [bgLoaded, setBgLoaded] = useState(false); 
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [windows, setWindows] = useState([]);
  const [activeWindow, setActiveWindow] = useState(null);
  const [nextZIndex, setNextZIndex] = useState(100);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // --- Start Menu Search State ---
  const [startMenuSearch, setStartMenuSearch] = useState("");

  const windowRefs = useRef({});
  const dragInfo = useRef({ isDragging: false, id: null, startX: 0, startY: 0, initialLeft: 0, initialTop: 0 });

  // --- PRELOAD WALLPAPER ---
  useEffect(() => {
     const img = new Image();
     img.src = WALLPAPER_URL;
     img.onload = () => {
         setBgLoaded(true);
     };
  }, []);

  // --- BOOT SEQUENCE ---
  useEffect(() => {
    const interval = setInterval(() => {
      setBootProgress((prev) => {
        if (prev >= 95 && !bgLoaded) return 95;
        
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsBooted(true), 500); 
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [bgLoaded]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseDown = useCallback((e, id) => {
      const win = windows.find(w => w.id === id);
      if (!win || win.maximized) return;
      bringToFront(id);
      dragInfo.current = { isDragging: true, id: id, startX: e.clientX, startY: e.clientY, initialLeft: win.x, initialTop: win.y };
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
  }, [windows]);

  const handleMouseMove = useCallback((e) => {
      if (!dragInfo.current.isDragging) return;
      const { id, startX, startY, initialLeft, initialTop } = dragInfo.current;
      const element = windowRefs.current[id];
      if (element) {
          element.style.left = `${initialLeft + (e.clientX - startX)}px`;
          element.style.top = `${initialTop + (e.clientY - startY)}px`;
      }
  }, []);

  const handleMouseUp = useCallback((e) => {
      if (!dragInfo.current.isDragging) return;
      const { id, startX, startY, initialLeft, initialTop } = dragInfo.current;
      setWindows(prev => prev.map(w => w.id === id ? { ...w, x: initialLeft + (e.clientX - startX), y: initialTop + (e.clientY - startY) } : w));
      dragInfo.current.isDragging = false;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const bringToFront = (id) => {
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, zIndex: nextZIndex, minimized: false } : w));
    setNextZIndex((prev) => prev + 1);
    setActiveWindow(id);
  };

  const openWindow = (id, title, content, icon, width = 900, height = 700) => {
    setWindows((prev) => {
        if (prev.find((w) => w.id === id)) {
            return prev.map(w => w.id === id ? { ...w, minimized: false, zIndex: nextZIndex + 1 } : w);
        }
        const screenW = window.innerWidth;
        return [...prev, {
            id, title, content, icon,
            x: screenW < 768 ? 20 : 100 + (prev.length * 30),
            y: screenW < 768 ? 50 : 50 + (prev.length * 30),
            width: screenW < 768 ? screenW * 0.9 : width,
            height: screenW < 768 ? window.innerHeight * 0.8 : height,
            minimized: false, maximized: false, zIndex: nextZIndex + 1
        }];
    });
    setNextZIndex(z => z + 2);
    setActiveWindow(id);
    setStartMenuOpen(false);
    setStartMenuSearch(""); // Reset search on open
  };

  const closeWindow = (id) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindow === id) setActiveWindow(null);
  };

  const minimizeWindow = (id) => {
      setWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: true } : w));
      setActiveWindow(null);
  };

  const toggleMaximize = (id) => {
      setWindows(prev => prev.map(w => w.id === id ? { ...w, maximized: !w.maximized } : w));
      bringToFront(id);
  };

  const handleShutdown = () => {
    setIsShuttingDown(true);
    setTimeout(() => window.location.reload(), 4000);
  };

  // --- Pinned Apps Data for Start Menu ---
  const pinnedApps = [
      { label: "Resume", icon: FileText, id: "resume", bg: "bg-blue-600", content: <ResumeContent /> },
      { label: "Projects", icon: Folder, id: "projects", bg: "bg-yellow-500", content: <ProjectsContent /> },
      { label: "About", icon: User, id: "about", bg: "bg-indigo-500", content: <AboutContent /> },
      { label: "Skills", icon: Cpu, id: "skills", bg: "bg-teal-600", content: <SkillsContent /> },
      { label: "Contact", icon: Mail, id: "contact", bg: "bg-pink-600", content: <ContactContent /> },
      { label: "LinkedIn", icon: Linkedin, id: "linkedin", bg: "bg-[#0077b5]", external: "https://www.linkedin.com/in/ram-prasath-m-88b939275/" },
      { label: "GitHub", icon: Code, id: "github", bg: "bg-gray-800", external: "https://github.com/RamPrasathM-2005" },
  ];

  // --- Filtered Apps based on Search ---
  const filteredApps = pinnedApps.filter(app => 
      app.label.toLowerCase().includes(startMenuSearch.toLowerCase())
  );

  const DesktopIcon = ({ icon: Icon, label, action, color }) => (
    <button
      onDoubleClick={action}
      onTouchEnd={action}
      className="flex flex-col items-center gap-1 p-2 rounded hover:bg-white/10 transition-colors group w-24 focus:outline-none focus:bg-white/10"
    >
      <div className={`w-12 h-12 flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 ${color}`}>
         <Icon size={28} className="text-white drop-shadow-md" />
      </div>
      <span className="text-white text-[11px] font-medium text-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] line-clamp-2">
        {label}
      </span>
    </button>
  );

  if (!isBooted) {
    return (
      <div className="fixed inset-0 bg-[#0078D7] flex flex-col items-center justify-center font-sans text-white z-[9999] cursor-none select-none animate-in fade-in duration-500">
        <div className="w-12 h-12 mb-8 border-4 border-t-transparent border-white rounded-full animate-spin"></div>
        <div className="text-xl md:text-2xl font-light tracking-wide text-center px-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
           Getting ready your portfolio... <br/> 
           <span className="text-lg opacity-80 transition-all duration-300">{Math.floor(bootProgress)}% complete</span>
        </div>
        <div className="mt-4 text-base font-light opacity-80 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-500">
           Don't turn off your computer
        </div>
      </div>
    );
  }

  if (isShuttingDown) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-[9999] animate-in fade-in duration-700">
        <div className="text-center text-white">
            <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4" />
            <p className="text-lg font-light tracking-widest uppercase opacity-80">Shutting Down</p>
        </div>
      </div>
    );
  }

  return (
    <div 
        className="fixed inset-0 bg-cover bg-center select-none overflow-hidden font-sans" 
        style={{ backgroundImage: `url('${WALLPAPER_URL}')` }}
    >
      <DesktopWidget currentTime={currentTime} />

      <div className="absolute inset-0 p-2 z-10" onClick={() => { setStartMenuOpen(false); setStartMenuSearch(""); }}>
        <div className="flex flex-col flex-wrap gap-2 h-[calc(100%-3rem)] content-start pt-2 pl-2">
            <DesktopIcon icon={User} label="About Me" color="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full" action={() => openWindow("about", "About Me", <AboutContent />, User, 700, 600)} />
            <DesktopIcon icon={FileText} label="Resume" color="bg-gradient-to-br from-blue-500 to-blue-700 rounded-sm" action={() => openWindow("resume", "Resume", <ResumeContent />, FileText, 900, 750)} />
            <DesktopIcon icon={Folder} label="Projects" color="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-lg" action={() => openWindow("projects", "Projects Explorer", <ProjectsContent />, Folder, 950, 650)} />
            <DesktopIcon icon={Cpu} label="Skills" color="bg-gradient-to-br from-emerald-500 to-teal-700 rounded-lg" action={() => openWindow("skills", "Technical Skills", <SkillsContent />, Cpu, 850, 600)} />
            <DesktopIcon icon={Mail} label="Contact" color="bg-gradient-to-br from-pink-500 to-rose-600 rounded-full" action={() => openWindow("contact", "Contact Info", <ContactContent />, Mail, 600, 550)} />
        </div>

        {windows.map((win) => (
            <WindowFrame 
                key={win.id}
                ref={(el) => (windowRefs.current[win.id] = el)}
                win={win}
                activeWindow={activeWindow}
                bringToFront={bringToFront}
                minimizeWindow={minimizeWindow}
                toggleMaximize={toggleMaximize}
                closeWindow={closeWindow}
                handleMouseDown={handleMouseDown}
            />
        ))}
      </div>

      <div className={`fixed inset-0 bg-black/20 backdrop-blur-[1px] z-[9989] transition-opacity duration-200 ${startMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => { setStartMenuOpen(false); setStartMenuSearch(""); }} />

      <div className={`fixed bottom-14 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] h-[70%] md:h-[650px] bg-[#f3f3f3]/95 backdrop-blur-2xl rounded-lg shadow-2xl border border-white/20 z-[9990] transition-all duration-300 origin-bottom ${startMenuOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95 pointer-events-none'}`}>
        <div className="p-6 md:p-8 h-full flex flex-col">
            <div className="relative mb-6">
                <Search className="absolute left-3 top-2.5 text-gray-500" size={18}/>
                <input 
                    type="text" 
                    placeholder="Type here to search" 
                    className="w-full bg-white px-10 py-2 rounded-md shadow-sm border border-gray-200 focus:outline-blue-500 text-sm"
                    value={startMenuSearch}
                    onChange={(e) => setStartMenuSearch(e.target.value)} 
                    autoFocus
                />
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-center mb-4"><h4 className="text-xs font-bold text-gray-600 ml-2">Pinned</h4></div>
                <div className="grid grid-cols-4 gap-4">
                    {filteredApps.map((app, idx) => (
                        <button key={idx} onClick={() => app.external ? window.open(app.external, '_blank') : openWindow(app.id, app.label, app.content, app.icon)} className="flex flex-col items-center gap-2 p-2 hover:bg-white/50 rounded-lg transition active:scale-95">
                            <div className={`w-12 h-12 ${app.bg} rounded-md flex items-center justify-center text-white shadow-sm`}><app.icon size={24} /></div>
                            <span className="text-[11px] text-gray-700 font-medium">{app.label}</span>
                        </button>
                    ))}
                    {filteredApps.length === 0 && (
                        <div className="col-span-4 text-center text-gray-400 text-sm py-8">No results found for "{startMenuSearch}"</div>
                    )}
                </div>
            </div>
            <div className="h-14 border-t border-gray-300/50 mt-auto flex items-center justify-between px-2 pt-2">
                <div className="flex items-center gap-3 hover:bg-white/50 p-2 rounded-lg cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">RP</div>
                    <span className="text-sm font-semibold text-gray-800">Ram Prasath M</span>
                </div>
                <button onClick={handleShutdown} className="p-2.5 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-lg" title="Shut Down"><Power size={18} /></button>
            </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#f3f3f3]/90 backdrop-blur-xl border-t border-white/50 flex items-center justify-between px-2 z-[9995]">
         <div className="flex-1 flex justify-center items-center gap-1.5 h-full">
            <button
              onClick={() => { setStartMenuOpen(!startMenuOpen); setStartMenuSearch(""); }}
              className={`w-10 h-10 flex items-center justify-center rounded hover:bg-white/60 transition active:scale-90 ${startMenuOpen ? 'bg-white/60' : ''}`}
            >
               <div className="grid grid-cols-2 gap-[2px]">
                   <div className="w-3.5 h-3.5 bg-blue-400 rounded-[1px]"></div>
                   <div className="w-3.5 h-3.5 bg-blue-600 rounded-[1px]"></div>
                   <div className="w-3.5 h-3.5 bg-blue-500 rounded-[1px]"></div>
                   <div className="w-3.5 h-3.5 bg-blue-700 rounded-[1px]"></div>
               </div>
            </button>
            {windows.map((win) => (
                <button
                key={win.id}
                onClick={() => win.minimized ? openWindow(win.id) : activeWindow === win.id ? minimizeWindow(win.id) : bringToFront(win.id)}
                className={`w-10 h-10 flex items-center justify-center rounded hover:bg-white/40 relative group ${activeWindow === win.id ? "bg-white/70" : ""} active:scale-95 transition-all`}
                >
                    <win.icon size={20} className={activeWindow === win.id ? 'text-blue-600' : 'text-gray-600'} />
                    {activeWindow === win.id && <div className="absolute bottom-1 w-3 h-1 bg-blue-600 rounded-full" />}
                </button>
            ))}
         </div>
         <div className="flex items-center gap-3 px-3">
             <div className="flex flex-col items-end text-right px-2 py-1 hover:bg-white/40 rounded transition cursor-default">
                 <span className="text-xs font-medium text-gray-800">{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                 <span className="text-[10px] text-gray-600">{currentTime.toLocaleDateString()}</span>
             </div>
             <div className="w-1 h-full border-l border-gray-300 ml-1" />
         </div>
      </div>
    </div>
  );
};

export default App;