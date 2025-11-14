import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaGraduationCap, FaBriefcase, FaCode, FaTrophy, FaUserTie, FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#positions">Positions</a></li>
          <li><a href="#certifications">Certifications</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <img src="/WhatsApp%20Image%202025-11-13%20at%205.25.45%20PM.jpeg" alt="Shyam Gupta" className="profile-photo" />
          <h1>Shyam Gupta</h1>
          <p>Full-Stack Developer | Problem Solver</p>
          <div className="hero-links">
            <a href="https://github.com/Shyamgupta12" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/shyam-gupta-863b05275/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="mailto:12shyam02gupta@gmail.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="card">
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            I'm a passionate Full-Stack Developer currently pursuing B.Tech in Production and Industrial Engineering 
            at Motilal Nehru National Institute of Technology, Allahabad. With a strong foundation in Data Structures, Algorithms, and 
            modern web technologies, I love building innovative solutions and solving complex problems. I've solved 800+ problems on 
            LeetCode and GFG, and I'm always eager to learn and grow in the field of software development.
          </p>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <h2 className="section-title"><FaGraduationCap style={{ display: 'inline', marginRight: '10px' }} />Education</h2>
        
        <div className="education-item">
          <h3>B.Tech, Production and Industrial Engineering</h3>
          <h4>Motilal Nehru National Institute of Technology, Allahabad</h4>
          <p className="date">2022 - 2026</p>
          <p><strong>CPI:</strong> 7.71 (till 6th Sem)</p>
        </div>

        <div className="education-item">
          <h3>Higher Secondary Education</h3>
          <h4>Colonel's Brightland Public School, Agra</h4>
          <p className="date">2021</p>
          <p><strong>Board:</strong> Central Board of Secondary Education</p>
          <p><strong>Percentage:</strong> 94.2%</p>
        </div>

        <div className="education-item">
          <h3>Secondary Education</h3>
          <h4>Colonel's Brightland Public School, Agra</h4>
          <p className="date">2019</p>
          <p><strong>Board:</strong> Central Board of Secondary Education</p>
          <p><strong>Percentage:</strong> 93.2%</p>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="section">
        <h2 className="section-title"><FaBriefcase style={{ display: 'inline', marginRight: '10px' }} />Work Experience</h2>
        
        <div className="card">
          <h3>Software Engineer Intern</h3>
          <h4>CodSoft</h4>
          <p className="date">June 2024 - July 2024</p>
          <ul style={{ listStyle: 'disc', paddingLeft: '2rem', lineHeight: '1.8' }}>
            <li>Automated manual server inventory management by developing a system that fetched live hardware metadata and maintained it dynamically, eliminating dependency on static Excel sheets.</li>
            <li>Designed and implemented a web-based dashboard for real-time monitoring, filtering, and updating of server data, enabling two-way sync between UI and stored records.</li>
            <li>Streamlined data accuracy and efficiency by integrating REST APIs to collect server information automatically and display it on an interactive webpage for instant accessibility.</li>
          </ul>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2 className="section-title"><FaCode style={{ display: 'inline', marginRight: '10px' }} />Projects</h2>
        
        <div className="projects-grid">
          <div className="project-card">
            <h3>Surf-Space</h3>
            <p>Find the local host while travelling and get the exact location of the host on map.</p>
            <p style={{ marginTop: '1rem' }}>
              <strong>Description:</strong> Developed a full-stack application connecting travelers with local hosts. 
              Hosts can post property photos, descriptions, and reviews. Implemented user registration, authentication, 
              and profile management.
            </p>
            <div className="project-tools">
              <span className="project-tool">CSS</span>
              <span className="project-tool">React.js</span>
              <span className="project-tool">Express.js</span>
              <span className="project-tool">Node.js</span>
              <span className="project-tool">MongoDB</span>
              <span className="project-tool">Firebase</span>
            </div>
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}>
              <a href="https://github.com/Shyamgupta12/SurfSpace" target="_blank" rel="noopener noreferrer" className="project-github-link">
                <FaGithub /> View on GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>SocioRoom</h3>
            <p>3D Interface, Real-Time Chat, and Content Sharing Platform.</p>
            <p style={{ marginTop: '1rem' }}>
              <strong>Description:</strong> Developed immersive 3D login/signup interface for improved UX. 
              Enabled real-time chatting and content sharing between users. Added editable user profiles and responsive UI.
            </p>
            <div className="project-tools">
              <span className="project-tool">Tailwind CSS</span>
              <span className="project-tool">React.js</span>
              <span className="project-tool">Express.js</span>
              <span className="project-tool">Node.js</span>
              <span className="project-tool">MongoDB</span>
              <span className="project-tool">Three.js</span>
            </div>
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center' }}>
              <a href="https://github.com/Shyamgupta12/SocioRoom" target="_blank" rel="noopener noreferrer" className="project-github-link">
                <FaGithub /> View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="section">
        <h2 className="section-title"><FaCode style={{ display: 'inline', marginRight: '10px' }} />Technical Skills</h2>
        
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Languages</h3>
            <div className="skill-tags">
              <span className="skill-tag">C++</span>
              <span className="skill-tag">SQL</span>
              <span className="skill-tag">JavaScript</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Backend</h3>
            <div className="skill-tags">
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">Express.js</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">MySQL</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skill-tags">
              <span className="skill-tag">React</span>
              <span className="skill-tag">Tailwind CSS</span>
              <span className="skill-tag">HTML</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">Material UI</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Areas of Interest</h3>
            <div className="skill-tags">
              <span className="skill-tag">Data Structures</span>
              <span className="skill-tag">Algorithms</span>
              <span className="skill-tag">DBMS</span>
              <span className="skill-tag">OOPS</span>
              <span className="skill-tag">OS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="section">
        <h2 className="section-title"><FaTrophy style={{ display: 'inline', marginRight: '10px' }} />Achievements</h2>
        <ul className="achievement-list">
          <li>Winner of Industrial Monopoly, flagship event of Avishkar'24, MNNIT Allahabad.</li>
          <li>Finalist among 50+ teams in Falcon (Aeroclub event), MNNIT-A.</li>
          <li>Top 3 in Marketing Nexus, Avishkar'24, MNNIT Allahabad.</li>
          <li>Solved 800+ problems on LeetCode and GFG.</li>
        </ul>
      </section>

      {/* Positions of Responsibility Section */}
      <section id="positions" className="section">
        <h2 className="section-title"><FaUserTie style={{ display: 'inline', marginRight: '10px' }} />Positions of Responsibility</h2>
        <ul className="position-list">
          <li>
            <h4>Innovation Team Member, IIC MNNIT</h4>
            <p>Built partnerships with 15+ sponsors, securing ₹25,000 in funding for workshops.</p>
          </li>
          <li>
            <h4>Marketing Team Member, E-cell MNNIT</h4>
            <p>Led marketing for Renaissance and PitchStart, boosting event visibility.</p>
          </li>
          <li>
            <h4>Student Coordinator, Think India MNNIT</h4>
            <p>Founded club, hosted policy dialogues and leadership events.</p>
          </li>
        </ul>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section">
        <h2 className="section-title"><FaCertificate style={{ display: 'inline', marginRight: '10px' }} />Certifications</h2>
        
        <div className="certifications-container">
          <div className="certification-card">
            <div className="cert-icon">📜</div>
            <h3>Certification in C++ Programming</h3>
            <p className="cert-instructor">by Tim Buchalka (Udemy)</p>
          </div>
          
          <div className="certification-card">
            <div className="cert-icon">🌐</div>
            <h3>Certification in Web Development</h3>
            <p className="cert-instructor">by Angela Yu (Udemy)</p>
          </div>
        </div>

        <div className="certificates-link-container">
          <a href="https://drive.google.com/drive/folders/1Oioi6-AhLe431BGS2DpWDV4d18UeCz_T?usp=drive_link" target="_blank" rel="noopener noreferrer" className="certificates-link">
            <FaCertificate /> View All Certificates <FaExternalLinkAlt style={{ fontSize: '0.9rem', marginLeft: '0.3rem' }} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 Shyam Gupta. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://github.com/Shyamgupta12" target="_blank" rel="noopener noreferrer" className="footer-link">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/shyam-gupta-863b05275/" target="_blank" rel="noopener noreferrer" className="footer-link">
            <FaLinkedin />
          </a>
          <a href="mailto:12shyam02gupta@gmail.com" className="footer-link">
            <FaEnvelope />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;

