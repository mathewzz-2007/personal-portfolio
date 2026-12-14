
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    
fetch('https://personal-portfolio-grd4.onrender.com/api/projects')

      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch projects')
        }
        return response.json()
      })
      .then((data) => {
        setProjects(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])
useEffect(() => {
  const elements = document.querySelectorAll(
    ".about-section, .skills-section, .education-section, .experience-section, .projects-section, .contact-section"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show-section");
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);
  return (
    <div className="portfolio">
      <header>
        <h2>SIBIN MATHEW<span>.</span></h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="#about">About</a>
        </nav>
      </header>

      
<section id="home" className="hero-section">
  <div className="hero-content">
    <p className="intro">HELLO, I'M</p>
    <h1>Sibin Mathew</h1>
    <h2>Full Stack Developer</h2>
    <p>
      I build modern web applications and explore new technologies.
    </p>
    <a href="#projects" className="hero-btn">
      Explore My Work
    </a>
  </div>

  <div className="hero-image">
    <img src="/profile.webp.png" alt="Sibin Mathew" />
  </div>
</section>

<section id="about" className="about-section">
  <p className="intro">GET TO KNOW ME</p>
  <h2>About Me</h2>

  <div className="about-content">
    <div className="about-text">
      <h3>I'm Sibin Mathew</h3>
      <p>
        I'm a Computer Science Engineering student
        passionate about technology and web development.
        I enjoy building creative projects, exploring
        new technologies and solving problems through code.
      </p>
      <p>
        My goal is to become a Full Stack Developer
        and build meaningful digital experiences.
      </p>
    </div>
  </div>
</section>

<section id="skills" className="skills-section">
  <p className="intro">WHAT I KNOW</p>
  <h2>My Skills</h2>

  <div className="skills-container">
    <div className="skill-card">HTML</div>
    <div className="skill-card">CSS</div>
    <div className="skill-card">JavaScript</div>
    <div className="skill-card">React</div>
    <div className="skill-card">Node.js</div>
    <div className="skill-card">MongoDB</div>
    <div className="skill-card">Python</div>
    <div className="skill-card">Java</div>
  </div>
</section>

<section id="education" className="education-section">
  <p className="intro">MY ACADEMIC JOURNEY</p>
  <h2>Education</h2>

  <div className="education-card">
    <h3>B.E. Computer Science and Engineering</h3>
    <p>Karpaga Vinayaga College of Engineering and Technology</p>
    <span>Currently Pursuing</span>
  </div>

  <div className="education-card">
    <h3>Higher Secondary Education</h3>
    <p>Sri Ramakrishna Mission Boys School(cs)</p>
    <span>Completed</span>
  </div>
</section>

<section id="experience" className="experience-section">
  <p className="intro">MY PROFESSIONAL JOURNEY</p>
  <h2>Experience & Certifications</h2>

 
<div className="experience-card">
  <h3>Full Stack Development Intern</h3>
  <p>Thiranex EduTech LLP</p>
  <p>
    Selected for a Full Stack Development
    Internship to gain practical experience
    in web development.
  </p>
  <span>Internship Offer Received | Dec 2026 – Jan 2027</span>
</div>


  
<div className="experience-card">
  <h3>Technical Activities & Achievements</h3>
  <p>
    Participated in technical workshops, symposiums
    and collaborative group projects.
  </p>
  <span>Workshops | Symposiums | Group Projects</span>
</div>

<div className="experience-card">
  <h3>Java & Programming</h3>
  <p>
    Developing programming knowledge and
    strengthening Java development skills.
  </p>
  <span>Java Master</span>
</div>

<div className="experience-card">
  <h3>Creative Design & Drawing</h3>
  <p>
    Interested in drawing, sketching,
    creative designing and visual arts.
  </p>
  <span>Creative & Design Interests</span>
</div>

</section>



      <section id="projects" className="projects-section">
        <p className="intro">MY WORK</p>
        <h2>Featured Projects</h2>

        {loading && <p>Loading projects...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && projects.length === 0 && (
          <p>No projects available yet.</p>
        )}

        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project._id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}

                {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      

<div className="contact-card">
  <h3>Let's Connect</h3>
  <p>I'm always open to learning, collaborating and exploring new opportunities.</p>

  <p>
    Email: <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=mathewsibin625@gmail.com"
  target="_blank"
  rel="noreferrer"
  className="contact-btn"
>
  Say Hello ↗
</a>
  </p>

  <p>
    Phone: <a href="tel:+918122313027">
      +91 8122313027
    </a>
  </p>
</div>

      
<footer className="footer">
  <div className="footer-content">
    <h3>SIBIN MATHEW<span>.</span></h3>

    <p>Building ideas into digital experiences.</p>

    
<div className="social-links">
  <a
    href="https://github.com/mathewzz-2007"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/sibin-mathew-8464153b1/"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn ↗
  </a>
</div>

    <p className="copyright">
      © 2026 Sibin Mathew. All rights reserved.
    </p>
  </div>
</footer>

    </div>
  )
}

export default App
