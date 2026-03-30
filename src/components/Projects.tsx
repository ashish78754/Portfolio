import { ExternalLink, Calendar, Code2 } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Emma - Web Based Virtual Assistant',
      date: 'Sep 2024',
      description: 'Created a responsive virtual assistant using HTML, CSS, and JavaScript with real-time interaction and dynamic updates.',
      highlights: [
        'Real-time interaction and dynamic updates',
        'Automated responses and intuitive design',
        'Enhanced user experience',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      link_web: 'https://emmathevirtualassistant.netlify.app/',
    },
    {
      title: 'Fully Responsive Website with Animation',
      date: 'Jul 2024',
      description: 'Implemented an animated hamburger menu to improve user experience and interactivity.',
      highlights: [
        'Animated hamburger menu',
        'Smooth transitions using GSAP',
        'Fully responsive design',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    },
    {
      title: 'Animated Landing Home Page',
      date: 'Apr 2024',
      description: 'Developed an interactive and visually appealing animated landing home page focusing on seamless user experience.',
      highlights: [
        'Smooth, high-performance animations',
        'Enhanced visual engagement',
        'Interactive elements',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    },
    {
      title: 'Rock Paper Scissor Game',
      date: 'Dec 2023',
      description: 'Implemented game logic with dynamic score tracking for an interactive gaming experience.',
      highlights: [
        'Game logic implementation',
        'Dynamic score tracking',
        'Interactive UI',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      link_web: 'https://rockpaperscissorgame78754.netlify.app/',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-12">
          My <span className="text-cyan-400">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-cyan-500/10 p-2 rounded-lg">
                    <Code2 className="text-cyan-400" size={20} />
                  </div>
                  <a href={project.link_web} target="_blank" rel="noopener noreferrer">
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-400 mb-4">
                <Calendar size={16} />
                <span className="text-sm">{project.date}</span>
              </div>

              <p className="text-slate-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-slate-400 mb-2">Key Features:</h4>
                <ul className="space-y-1">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-xs border border-cyan-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
