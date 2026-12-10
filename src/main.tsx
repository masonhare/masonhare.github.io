import { createRoot } from 'react-dom/client';
import './style.css';

type Project = {
  id: string;
  name: string;
  category: string;
  period: string;
  description: string;
  image: string;
  alt: string;
  stack: string[];
  highlights: string[];
  code?: string;
  videoId?: string;
  evidence?: string;
};

const projects: Project[] = [
  {
    id: 'stopguardian', name: 'StopGuardian', category: 'Machine learning • Simulation',
    period: 'Jan 2026 – May 2026',
    description: 'An end-to-end deep reinforcement learning system for an adaptive traffic signal at a simulated urban intersection. It learns to hold or advance signal phases from vehicle and pedestrian queues, then benchmarks the resulting controller against fixed-time signals and Standard DQN.',
    image: '/images/stopguardian.png', alt: 'SUMO evaluation charts comparing Rainbow DQN with fixed-time signal control',
    stack: ['Python', 'PyTorch', 'SUMO / TraCI', 'Optuna', 'Ray Tune', 'Docker'],
    highlights: [
      'Implemented a 414,514-parameter Rainbow DQN agent combining C51 distributional RL, Double DQN, prioritized experience replay, 5-step returns, NoisyNets, and a dueling network. Built the SUMO/TraCI environment, preprocessing, replay, checkpointing, and training pipelines.',
      'Ran 150 Bayesian/ASHA hyperparameter tuning trials with Optuna and Ray Tune. Analyzed 200,000+ RL interactions using eight or more traffic metrics, compared Standard and Rainbow DQN across three random seeds, and reported 95% confidence intervals.',
      'In evaluated simulations, typical vehicle queues ranged from 25 to the low 30s with Rainbow DQN versus 40–45 for fixed-time control, and pedestrian queues ranged from 2–3 versus 7–8. Created exploratory plots, TensorBoard logging, side-by-side visual comparisons, and Docker packaging.'
    ],
    code: 'https://github.com/masonhare/StopGuardian',
    videoId: 'RIv_H6Rq6Rk',
    evidence: 'https://github.com/masonhare/StopGuardian#results'
  },
  {
    id: 'sentinel', name: 'Project Sentinel', category: 'Network monitoring • Systems engineering',
    period: 'Aug 2026 – Present',
    description: 'A metadata-based Windows network monitoring application that helps users discover devices, learn their usual traffic patterns, and investigate changes in destinations, connection frequency, and traffic volumes. A local collector supports guest mode; a shared server enables account-based collaboration with IT.',
    image: '/images/sentinel.png', alt: 'Sentinel device discovery interface displayed with simulated network data',
    stack: ['Go', 'React', 'TypeScript', 'SQLite', 'Electron', 'Gemini API'],
    highlights: [
      'Engineered Go REST APIs, SQLite persistence, live baseline learning and approval, device discovery and address grouping using ARP/mDNS and corroborating endpoint MAC evidence, and statistical profiles based on median and 95th-percentile traffic measurements.',
      'Built React/TypeScript interfaces for reviewing baselines and findings, historical audit reports in Markdown/JSON, retention of learned profiles and investigation histories, and evidence-based explanations via Google Gemini API with local fallbacks.',
      'Converted the launcher-and-browser workflow into an installable Electron desktop application integrating local guest monitoring with permission-based shared workspaces. Automated Windows/Linux build checks, Docker verification, and documented reproducible test workflows.'
    ],
    videoId: 'sXkkG8rERyQ'
  },
  {
    id: 'worstbuy', name: 'WorstBuy', category: 'Full-stack web engineering',
    period: 'Sep 2024 – Dec 2024',
    description: 'A full-stack e-commerce application spanning storefront, backend services, relational storage, and deployment. Customers can browse and search products, manage carts, place demo orders, and track deliveries. Administrators can manage inventory and users.',
    image: '/images/worstbuy.png', alt: 'WorstBuy storefront featuring a demo product catalog',
    stack: ['Node.js', 'Express', 'MySQL', 'Sequelize', 'EJS', 'AWS'],
    highlights: [
      'Designed a Model-View-Controller architecture with REST APIs, relational storage, session authentication, and server-rendered views.',
      'Implemented session-based carts, stock validation, administrative product and user controls, purchase and password-reset emails through Nodemailer, image uploads with Multer, and scheduled delivery updates with node-cron.',
      'Configured NGINX and HTTPS certificates for deployment to an AWS virtual private server. Added a local demo launcher, sample product catalog, and SQLite support.'
    ],
    code: 'https://github.com/masonhare/WorstBuy',
    evidence: 'https://github.com/masonhare/WorstBuy#screenshots'
  },
  {
    id: 'social', name: 'Social Networking Site', category: 'Web security • Relational analytics',
    period: 'Oct 2025 – Dec 2025',
    description: 'A database-driven social blogging and analytics application with a custom Model-View-Controller architecture and Post/Redirect/Get workflows. Users publish tagged posts, follow members, comment with sentiment, and explore engagement reports derived from relational data.',
    image: '/images/social.png', alt: 'Social networking demo showing the post composer and populated feed',
    stack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    highlights: [
      'Implemented stateful cookie-based sessions with bcrypt password hashing, prepared SQL statements, HTML output encoding, and login throttling.',
      'Implemented follow/unfollow, many-to-many tagging, sentiment-tagged comments, ACID transactions with commit/rollback, database triggers, and time-aware daily limits.',
      'Built SQL analytics with self-joins, anti-joins, GROUP_CONCAT, and conditional HAVING aggregations for shared follows, top posting activity, and comment sentiment, with interactive JavaScript views.'
    ],
    code: 'https://github.com/masonhare/Social-Networking-Site',
    evidence: 'https://github.com/masonhare/Social-Networking-Site#analytics'
  },
  {
    id: 'fnaf', name: 'FNAF 2 Autonomous Gameplay Bot', category: 'Computer vision • Real-time automation',
    period: 'Dec 2023 – Jan 2024',
    description: 'A multithreaded Windows automation prototype that uses computer vision to identify gameplay state and coordinate time-sensitive actions. Developed in C++ with OpenCV and native Win32 APIs, it completed maximum-difficulty 10/20 mode in multiple independent runs.',
    image: '/images/fnaf.png', alt: 'Original gameplay bot demonstration from the project repository',
    stack: ['C++', 'OpenCV', 'Win32', 'Multithreading'],
    highlights: [
      'Implemented Win32 GDI screen capture, OpenCV grayscale conversion and normalized cross-correlation template matching, plus RGB pixel-level heuristics for time-sensitive visual state recognition.',
      'Coordinated a dedicated std::thread with high-resolution timing and mutex synchronization, rule-based decision logic, recovery from interrupted sequences, and native keyboard/mouse input through Win32 APIs.',
      'Built interactive RGB sampling and coordinate calibration utilities with difficulty-specific configurations. The prototype is calibrated for a 1280×800 display and requires manual recalibration on different setups.'
    ],
    code: 'https://github.com/masonhare/fnaf2bot',
    videoId: 'pYoEbKu1agk'
  }
];

const github = 'https://github.com/masonhare';
const linkedin = 'https://www.linkedin.com/in/masonhare/';

function ProjectCard({ project }: { project: Project }) {
  const demoUrl = project.videoId ? `https://www.youtube.com/watch?v=${project.videoId}` : undefined;
  return (
    <article className="project-card" id={project.id}>
      {project.videoId ? (
        <div className="project-visual video-visual">
          <iframe
            title={`${project.name} video demonstration`}
            src={`https://www.youtube-nocookie.com/embed/${project.videoId}`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <a className="project-visual" href={project.evidence ?? project.code ?? '#'} aria-label={`Explore ${project.name}`}>
          <img src={project.image} alt={project.alt} loading="lazy" />
        </a>
      )}
      <div className="project-body">
        <div className="project-meta"><span>{project.category}</span><span>{project.period}</span></div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="stack" aria-label="Technologies">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
        <details open>
          <summary>Technical highlights <span aria-hidden="true">+</span></summary>
          <ul>{project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
        </details>
        <div className="project-links">
          {demoUrl && <a className="text-link" href={demoUrl}>Watch on YouTube <span aria-hidden="true">↗</span></a>}
          {project.code && <a className="text-link" href={project.code}>Source code <span aria-hidden="true">↗</span></a>}
          {project.evidence && <a className="text-link secondary" href={project.evidence}>Screenshots &amp; results <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <header className="site-header">
        <nav className="wrap nav" aria-label="Main navigation">
          <a className="brand" href="#about"><span className="monogram">MH</span><span>Mason Hare</span></a>
          <div className="nav-items"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a><a className="nav-resume" href="/resume.png">Résumé ↗</a></div>
        </nav>
      </header>
      <main className="wrap">
        <section className="hero" id="about">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot"></span> COMPUTER SCIENCE · CSUN · 2027</p>
            <h1>Mason <span>Hare</span></h1>
            <p className="hero-role">AI engineering &amp; full-stack<br className="desktop-break"/> software development</p>
            <p className="intro">I build software across machine learning, backend systems, and user-facing applications. My work spans reinforcement learning, network monitoring, and data-driven web applications.</p>
            <p className="availability">Available for paid, remote AI and software engineering opportunities.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">Explore projects <span aria-hidden="true">↓</span></a><a className="button outline" href="/resume.png">View résumé <span aria-hidden="true">↗</span></a></div>
            <div className="social-links"><a href={github}>GitHub ↗</a><a href={linkedin}>LinkedIn ↗</a></div>
          </div>
          <aside className="hero-panel" aria-label="Education and technical focus">
            <div className="panel-top"><span>EDUCATION</span><span className="panel-label">CSUN</span></div>
            <h2>B.S. Computer Science</h2><p>California State University, Northridge<br />Expected May 2027</p>
            <div className="panel-line"></div>
            <span className="panel-top">TECHNICAL FOCUS</span>
            <div className="focus"><span>Artificial intelligence</span><span>Full-stack applications</span><span>Systems & automation</span></div>
          </aside>
        </section>
        <section className="projects" id="projects">
          <div className="section-heading"><div><p className="eyebrow">PORTFOLIO</p><h2>Featured projects</h2></div><a className="text-link" href={github}>All repositories ↗</a></div>
          <div className="project-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
        </section>
        <section className="contact" id="contact">
          <div><p className="eyebrow">CONTACT</p><h2>Let’s work together.</h2><p>Interested in collaborating on AI or software engineering? Get in touch.</p></div>
          <div className="contact-actions"><a className="button primary" href={linkedin}>Connect on LinkedIn ↗</a></div>
        </section>
      </main>
      <footer className="wrap footer"><span>© {new Date().getFullYear()} Mason Hare</span><div><a href={github}>GitHub</a><a href={linkedin}>LinkedIn</a><a href="/resume.png">Résumé</a></div></footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
