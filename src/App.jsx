import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness,
  Check, Code2, ExternalLink, Github, GraduationCap, Layers3, Linkedin,
  Mail, Menu, Monitor, Sparkles, X, Youtube, Database, Globe2, Cpu, BookOpen,
  Lightbulb, Terminal, Users, WandSparkles
} from 'lucide-react'

const projects = [
  { name: 'SmartAttend AI', type: 'AI · Attendance', description: 'An AI-assisted attendance solution built around computer vision and a streamlined dashboard.', stack: ['Python', 'OpenCV', 'Streamlit', 'SQLite'], url: 'https://github.com/aaa234-design/SmartAttend-AI', number: '01' },
  { name: 'Facial Expression Recognition', type: 'Computer Vision', description: 'A facial expression recognition project combining a Flask interface with computer vision tools.', stack: ['Python', 'Flask', 'DeepFace', 'OpenCV'], url: 'https://github.com/aaa234-design/Facial-Expression-Project', number: '02' },
  { name: 'VisionSpeak', type: 'AI · Accessibility', description: 'An exploratory vision project using object detection to help interpret the world around us.', stack: ['Python', 'YOLO-World', 'OpenCV', 'Streamlit'], url: 'https://github.com/aaa234-design/Vision-speak', number: '03' },
  { name: 'CareBridge', type: 'Web · Healthcare', description: 'A web-based health assistant concept developed with a PHP and MySQL foundation.', stack: ['PHP', 'MySQL'], url: 'https://github.com/aaa234-design/AI-Online-Doctor-Health-Assistant', number: '04' },
  { name: 'BODY ATLAS', type: 'Web · Learning', description: 'An interactive learning-focused project built with Python, Flask, and SQLite.', stack: ['Python', 'Flask', 'SQLite'], url: 'https://github.com/aaa234-design/BODY-ATLAS', number: '05' },
  { name: 'WordWise', type: 'Web · Language', description: 'A browser-based language project using front-end fundamentals and APIs.', stack: ['HTML', 'CSS', 'JavaScript', 'APIs'], url: 'https://github.com/aaa234-design/WordWise', number: '06' },
  { name: 'AI Smart IQ Analyzer', type: 'AI · Education', description: 'A Streamlit-based student project exploring interactive AI-powered analysis.', stack: ['Python', 'Streamlit'], url: 'https://github.com/aaa234-design/AI-Smart-IQ-Analyzer', number: '07' },
  { name: 'Student Result Calculator', type: 'Web · Education', description: 'A simple and practical web tool for calculating student results.', stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://github.com/aaa234-design/Student-Result-Calculator', number: '08' },
]

const skillGroups = [
  { icon: Code2, title: 'Programming', items: ['Python', 'C / C++', 'Java', 'JavaScript'] },
  { icon: Globe2, title: 'Web development', items: ['HTML & CSS', 'Flask', 'React basics'] },
  { icon: BrainCircuit, title: 'AI & data', items: ['Pandas', 'NumPy', 'Scikit-learn', 'NLP'] },
  { icon: Database, title: 'Databases', items: ['MySQL', 'SQLite'] },
  { icon: WandSparkles, title: 'AI productivity', items: ['ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot', 'DeepSeek', 'Mistral', 'Grok'] },
  { icon: Layers3, title: 'Creative tools', items: ['CapCut', 'Google Flow', 'ActionDirector'] },
]

const interests = ['Computer Science Education', 'Artificial Intelligence', 'Project-Based Learning', 'Student Mentorship', 'Practical Problem-Solving', 'Creative Technology']

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">H<span>.</span></span><span>HUSSAIN ABBAS<small>EDUCATOR · TECHNOLOGY MENTOR</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {[['About', '#about'], ['Expertise', '#expertise'], ['Projects', '#projects'], ['Journey', '#journey']].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> BASED IN PAKISTAN <span className="availability-line" /> OPEN TO MEANINGFUL COLLABORATIONS</div>
            <p className="hero-kicker">HELLO, I’M HUSSAIN ABBAS</p>
            <h1>Making technology<br /> <span className="gradient-text">make sense.</span></h1>
            <p className="hero-description">I’m a Computer Science educator and technology enthusiast who turns complex ideas into practical learning experiences — and helps students turn curiosity into working projects.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="button button-quiet" href="#about">Get to know me <ArrowDownRight size={17} /></a></div>
            <div className="hero-socials"><a href="https://github.com/aaa234-design" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><span /><a href="#contact"><Mail size={17} /> Contact</a></div>
          </div>
          <div className="hero-art" aria-label="Hussain Abbas monogram illustration">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-card">
              <div className="card-top"><span>PERSONAL PROFILE</span><span className="live-dot" /></div>
              <div className="monogram">H<span>A</span><i>.</i></div>
              <div className="hero-card-name">HUSSAIN ABBAS</div>
              <div className="hero-card-role">EDUCATOR & TECHNOLOGY MENTOR</div>
              <div className="card-divider" />
              <div className="card-bottom"><span>LEARN</span><span>BUILD</span><span>INSPIRE</span></div>
            </div>
            <div className="float-chip chip-ai"><BrainCircuit size={16} /> AI & TECHNOLOGY</div>
            <div className="float-chip chip-teach"><BookOpen size={16} /> TEACH · MENTOR</div>
            <div className="hero-index">01 / 05</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip"><div className="section-wrap strip-inner"><span>MY APPROACH</span><p>Curiosity first. Practical learning always. <b>Technology with purpose.</b></p><Sparkles size={20} /></div></section>

        <section className="section-wrap section-block about-section" id="about">
          <div className="about-side"><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Educator by role.<br /><span className="muted-heading">Builder by curiosity.</span></>} /></div>
          <div className="about-content"><p className="lead-copy">I’m a Computer Science graduate from <strong>Government College University Faisalabad (GCUF)</strong>, Pakistan. I currently work as a <strong>Class Teacher and Computer Science Lab Instructor at Betaht Boys School</strong>.</p><p className="body-copy">I enjoy making technology practical and accessible through teaching, project-based learning, and exploring AI-powered tools. My focus is helping students understand real-world problems, think critically, and turn ideas into working projects.</p>
            <div className="fact-grid"><div className="fact"><GraduationCap /><span>EDUCATION</span><b>BS Computer Science</b><small>GCUF · 2021—2025</small></div><div className="fact"><BriefcaseBusiness /><span>CURRENT ROLE</span><b>Class Teacher & CS Lab Instructor</b><small>Betaht Boys School · Sep 2025—Present</small></div><div className="fact"><Users /><span>CLASSROOM</span><b>Classes 3–12</b><small>Computer Science education</small></div></div>
          </div>
        </section>

        <section className="section-wrap section-block expertise-section" id="expertise">
          <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Skills & <span className="gradient-text">toolkit.</span></>} text="A practical mix of programming foundations, AI exploration, data tools, and creative technology." />
          <div className="skills-grid">{skillGroups.map(({ icon: Icon, title, items }) => <article className="skill-card" key={title}><div className="skill-icon"><Icon size={20} /></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="projects-section" id="projects"><div className="section-wrap section-block"><div className="projects-heading"><SectionHeading eyebrow="SELECTED WORK & MENTORSHIP" title={<>Ideas turned into <span className="gradient-text">projects.</span></>} text="A selection of student projects I guide and mentor as learners explore practical applications of technology." /><a className="text-link" href="https://github.com/aaa234-design?tab=repositories" target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={16} /></a></div>
          <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.name}><div className="project-top"><span className="project-number">{project.number} / 08</span><a href={project.url} target="_blank" rel="noreferrer" aria-label={'Open ' + project.name + ' on GitHub'}><ArrowUpRight size={19} /></a></div><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore repository <ExternalLink size={14} /></a></article>)}</div>
        </div></section>

        <section className="section-wrap section-block journey-section" id="journey"><div className="journey-heading"><SectionHeading eyebrow="THE DIRECTION" title={<>Teach. Explore. <span className="gradient-text">Empower.</span></>} text="The areas that keep me learning, experimenting, and helping others grow." /></div><div className="interest-list">{interests.map((item, index) => <div className="interest-item" key={item}><span>0{index + 1}</span><b>{item}</b><ArrowUpRight size={17} /></div>)}</div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><span className="eyebrow">HAVE AN IDEA OR OPPORTUNITY?</span><h2>Let’s make<br /><span className="gradient-text">something meaningful.</span></h2><p>Interested in education, technology, or a collaborative project? I’d be glad to connect.</p></div><div className="contact-links"><a href="https://github.com/aaa234-design" target="_blank" rel="noreferrer"><Github /> <span><small>FIND ME ON</small>GitHub</span><ArrowUpRight /></a><a href="https://github.com/aaa234-design" target="_blank" rel="noreferrer"><Mail /><span><small>GET IN TOUCH</small>Connect on GitHub</span><ArrowUpRight /></a><a href="https://alishah1029384756.github.io/AliShah1029384756/mentorship.html" target="_blank" rel="noreferrer"><GraduationCap /><span><small>STUDENT MENTORSHIP</small>View projects</span><ArrowUpRight /></a></div></div></section>
      </main>
      <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">H<span>.</span></span><span>HUSSAIN ABBAS<small>TEACHING WITH PURPOSE.</small></span></a><p>© {new Date().getFullYear()} Hussain Abbas. Built with curiosity.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App