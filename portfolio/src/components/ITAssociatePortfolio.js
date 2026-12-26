import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faBars, faComments, faMoon, faPaperPlane, faSun, faTimes } from '@fortawesome/free-solid-svg-icons';
import './ITAssociatePortfolio.css';
import profileImage from './images/profile.png';
// Import resume file
import resumeFile from './Resume/Resume.pdf';
// Import certification files (add your certification PDFs in the Certifications folder)
import cssCert from '../Certifications/HTML_Essentials_certificate_johnlestermacabulos-gmail-com_1cc87cfe-6e13-4727-b6bb-d5c15ed06994.pdf';
import htmlCert from '../Certifications/HTML_Essentials_certificate_johnlestermacabulos-gmail-com_1cc87cfe-6e13-4727-b6bb-d5c15ed06994.pdf';
import ojtCert from '../Certifications/ojt.pdf';
import epasCert from '../Certifications/NCII.pdf';
import genaiCert from '../Certifications/GenAI_Certificate.pdf';
import powerpointCert from '../Certifications/PowerPoint_Certificate.pdf';

const navItems = ['home', 'about', 'skills', 'projects', 'certifications', 'contact'];

const ITAssociatePortfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [openDocument, setOpenDocument] = useState(null);
  const [showChatbot, setShowChatbot] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! 👋 I\'m your AI assistant. How can I help you today?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages]);

  // Highlight the section being read in the nav
  useEffect(() => {
    const handleScroll = () => {
      const current = navItems.find(id => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // AI Chatbot response function
  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return "Hello! 👋 Nice to meet you! How can I assist you today?";
    }
    else if (msg.includes('name') || msg.includes('who are you')) {
      return "I'm your AI assistant here to help you learn more about John Lester Macabulos!";
    }
    else if (msg.includes('skills') || msg.includes('technologies')) {
      return "John specializes in System Administration, Cloud Computing (AWS/Azure), Network Security, Database Management, Technical Support, and Scripting (Python/Bash). He's proficient with 90%+ in these areas! 💪";
    }
    else if (msg.includes('experience') || msg.includes('experience')) {
      return "John has over 1 year of experience as an IT Associate, working on various projects including cloud migration, network security, help desk automation, and IT asset management! 🚀";
    }
    else if (msg.includes('project')) {
      return "John has completed 10+ projects including Cloud Migration, Network Security Overhaul, Help Desk Automation, and IT Asset Management. He has 15+ happy clients! Check out the Projects section for more details! 📁";
    }
    else if (msg.includes('certification') || msg.includes('certificate')) {
      return "John holds several certifications including HTML Essentials, CSS NC II, EPAS NC II, Microsoft GenAI, and PowerPoint Pro. You can view all certificates in the Certifications section! 🎓";
    }
    else if (msg.includes('contact') || msg.includes('email') || msg.includes('reach')) {
      return "You can contact John via email at johnlestermacabulos@gmail.com or through the contact form in the Contact section. He typically responds within 24 hours! 📧";
    }
    else if (msg.includes('resume')) {
      return "You can view John's complete resume by clicking the 'View Resume' button on the home page! 📄";
    }
    else if (msg.includes('github')) {
      return "John's GitHub profile is at https://github.com/Macabulos - check out his repositories! 💻";
    }
    else if (msg.includes('linkedin')) {
      return "Connect with John on LinkedIn: https://www.linkedin.com/in/john-lester-macabulos-4a6441334/ 🤝";
    }
    else if (msg.includes('location') || msg.includes('where')) {
      return "John is based in Tacloban City, Leyte, Philippines! 🇵🇭";
    }
    else if (msg.includes('education')) {
      return "John holds a BSIT degree in Information Technology! 🎓";
    }
    else if (msg.includes('thanks') || msg.includes('thank you')) {
      return "You're welcome! 😊 Feel free to ask me anything else about John or his work!";
    }
    else if (msg.includes('help')) {
      return "I can help you with information about John's skills, projects, certifications, experience, contact details, and more! Just ask me anything! 🤖";
    }
    else {
      return "I'm here to help! You can ask me about John's skills, projects, certifications, experience, or how to contact him. What would you like to know? 🤔";
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { type: 'user', text: inputMessage }]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(e.target));
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:johnlestermacabulos@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <nav className="navbar" aria-label="Main">
        <a href="#home" className="nav-brand">John Lester Macabulos</a>
        <ul id="nav-links" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={() => setMenuOpen(false)}
                className="nav-link"
                aria-current={activeSection === item ? 'true' : undefined}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="icon-btn"
          onClick={() => setIsDarkMode(!isDarkMode)}
          aria-label={isDarkMode ? 'Use light mode' : 'Use dark mode'}
        >
          <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} />
        </button>
        <button
          className="icon-btn nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
        >
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="hero-inner">
            <div className="hero-text">
              <h1>John Lester M. Macabulos</h1>
              <p className="hero-role">
                IT Associate, system administrator, tech support specialist and programmer
              </p>
              <p className="hero-description">
                Passionate IT professional specializing in system administration,
                cloud solutions, and technical support, with 1 year of experience.
              </p>
              <div className="hero-buttons">
                <button className="btn" onClick={() => setOpenDocument({ title: 'Resume', file: resumeFile })}>
                  View resume
                </button>
                <a className="btn btn-outline" href="#contact">Contact me</a>
              </div>
              <div className="social-links">
                <a href="https://github.com/Macabulos" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faGithub} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/john-lester-macabulos-4a6441334/" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
                </a>
                <a href="https://www.facebook.com/jl.macabulos.M" target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon icon={faFacebook} /> Facebook
                </a>
              </div>
            </div>
            <img src={profileImage} alt="John Lester Macabulos" className="hero-photo" />
          </div>
        </section>

        <section id="about" className="section">
          <h2>About me</h2>
          <div className="about-content">
            <p className="about-text">
              Seeking an IT Associate position where I can apply my knowledge of technical support, hardware and software troubleshooting, networking, and system administration. Equipped with strong problem-solving, analytical, and communication skills to provide efficient IT solutions, support business operations, and contribute to organizational success while continuously developing technical expertise.
            </p>
            <dl className="facts">
              <div><dt>Location</dt><dd>Tacloban City, Leyte, Philippines</dd></div>
              <div><dt>Education</dt><dd>BSIT in Information Technology</dd></div>
              <div><dt>Projects completed</dt><dd>10+</dd></div>
              <div><dt>Happy clients</dt><dd>15+</dd></div>
              <div><dt>Support available</dt><dd>24/7</dd></div>
            </dl>
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Technical skills</h2>
          <ul className="skills">
            {skillsData.map(skill => (
              <li key={skill.name}>
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
                <div className="skill-bar"><div style={{ width: `${skill.level}%` }} /></div>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="section">
          <h2>Featured projects</h2>
          <div className="projects">
            {projectsData.map(project => (
              <article className="project" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-tech">Built with {project.tech.join(', ')}</p>
                <div className="project-links">
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`}>GitHub</a>
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>Live demo</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section">
          <h2>Certifications and achievements</h2>
          <ul className="certs">
            {certificationsData.map(cert => (
              <li key={cert.title}>
                <span className="cert-date">{cert.date}</span>
                <div>
                  <h3>{cert.title}</h3>
                  <p>{cert.description}</p>
                </div>
                <button className="btn btn-outline" onClick={() => setOpenDocument(cert)} aria-label={`View certificate: ${cert.title}`}>
                  View certificate
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact">
          <div className="contact-inner">
            <div>
              <h2>Let's work together</h2>
              <p>Have a project in mind or just want to say hi? I'd love to hear from you.</p>
              <ul className="contact-details">
                <li><a href="mailto:johnlestermacabulos@gmail.com">johnlestermacabulos@gmail.com</a></li>
                <li>+63 (555) 123-4567</li>
                <li>www.johnmacabulos.dev</li>
              </ul>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>Your name<input type="text" name="name" autoComplete="name" required /></label>
              <label>Your email<input type="email" name="email" autoComplete="email" required /></label>
              <label>Your message<textarea name="message" rows="5" required /></label>
              <button type="submit" className="btn">Open in email app</button>
            </form>
          </div>
          <footer>&copy; 2024 John Lester M. Macabulos - IT Associate. All rights reserved.</footer>
        </section>
      </main>

      <button
        className="chatbot-toggle"
        onClick={() => setShowChatbot(!showChatbot)}
        aria-label={showChatbot ? 'Close chat' : 'Open chat'}
        aria-expanded={showChatbot}
      >
        <FontAwesomeIcon icon={showChatbot ? faTimes : faComments} />
      </button>

      {showChatbot && (
        <div className="chatbot-window" role="region" aria-label="AI Assistant">
          <h2>AI Assistant</h2>
          <div className="chatbot-messages" aria-live="polite">
            {messages.map((message, index) => (
              <p key={index} className={`chat-message ${message.type}`}>{message.text}</p>
            ))}
            {isTyping && <p className="chat-message bot">...</p>}
            <div ref={chatEndRef} />
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              aria-label="Your question"
              placeholder="Ask me anything about John"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button className="icon-btn" onClick={handleSendMessage} aria-label="Send">
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </div>
        </div>
      )}

      {openDocument && (
        <dialog
          className="document"
          aria-label={openDocument.title}
          ref={el => { if (el && !el.open) el.showModal(); }}
          onClose={() => setOpenDocument(null)}
          onClick={(e) => { if (e.target === e.currentTarget) setOpenDocument(null); }}
        >
          <div className="document-body">
            <div className="document-header">
              <h2>{openDocument.title}</h2>
              <a href={openDocument.file} target="_blank" rel="noopener noreferrer">Open in new tab</a>
              <button className="icon-btn" onClick={() => setOpenDocument(null)} aria-label="Close">
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <iframe src={openDocument.file} title={openDocument.title} />
          </div>
        </dialog>
      )}
    </>
  );
};

// Data arrays
const skillsData = [
  { name: 'System Administration', level: 90 },
  { name: 'Cloud Computing (AWS/Azure)', level: 85 },
  { name: 'Network Security', level: 80 },
  { name: 'Database Management', level: 75 },
  { name: 'Technical Support', level: 95 },
  { name: 'Scripting (Python/Bash)', level: 70 }
];

const projectsData = [
  {
    title: 'Cloud Migration Project',
    description: 'Successfully migrated on-premise infrastructure to AWS cloud, reducing costs by 30% and improving scalability.',
    githubLink: 'https://github.com/Macabulos/cloud-migration',
    liveLink: 'https://demo1.example.com',
    tech: ['AWS', 'Docker', 'Terraform']
  },
  {
    title: 'Network Security Overhaul',
    description: 'Implemented comprehensive security measures including firewalls, IDS/IPS, and VPN solutions for enterprise network.',
    githubLink: 'https://github.com/Macabulos/network-security',
    liveLink: 'https://demo2.example.com',
    tech: ['Cisco', 'Fortinet', 'Wireshark']
  },
  {
    title: 'Help Desk Automation',
    description: 'Developed automated ticketing system with AI-powered solutions, reducing response time by 60%.',
    githubLink: 'https://github.com/Macabulos/helpdesk-auto',
    liveLink: 'https://demo3.example.com',
    tech: ['Python', 'Django', 'React']
  },
  {
    title: 'IT Asset Management',
    description: 'Created comprehensive asset tracking system with real-time monitoring and reporting capabilities.',
    githubLink: 'https://github.com/Macabulos/it-asset-mgmt',
    liveLink: 'https://demo4.example.com',
    tech: ['PHP', 'MySQL', 'JavaScript']
  }
];

// Certifications Data with PDF files
const certificationsData = [
  {
    title: 'HTML Essentials Certificate',
    description: 'Comprehensive certification in HTML fundamentals, covering semantic markup, forms, tables, and modern HTML5 features for building structured web pages.',
    date: '2024',
    file: htmlCert
  },
  {
    title: 'Computer Systems Servicing (CSS) NC II',
    description: 'National certification for computer systems servicing, demonstrating expertise in hardware installation, configuration, and maintenance.',
    date: '2023',
    file: cssCert
  },
  {
    title: 'On-the-Job Training Completion',
    description: 'Completed comprehensive on-the-job training program, gaining practical experience in IT operations and support.',
    date: '2024',
    file: ojtCert
  },
  {
    title: 'Electronic Products Assembly and Servicing (EPAS) NC II',
    description: 'Certification in electronic products assembly, troubleshooting, and servicing.',
    date: '2023',
    file: epasCert
  },
  {
    title: 'Microsoft GenAI - Internet Search and Beyond',
    description: 'Advanced certification in Generative AI applications and internet search optimization techniques.',
    date: '2024',
    file: genaiCert
  },
  {
    title: 'PowerPoint Pro Certificate - Microsoft Essentials',
    description: 'Professional certification in Microsoft PowerPoint, demonstrating expertise in creating professional presentations.',
    date: '2024',
    file: powerpointCert
  }
];

export default ITAssociatePortfolio;
