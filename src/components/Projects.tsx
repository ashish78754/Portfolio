import { ExternalLink, Calendar, Code2, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'Civic Connect – Connecting Citizens with Authorities',
      date: 'Feb 2026',
      description: 'A modern, fully responsive full-stack web application developed using React.js and Node.js, featuring a clean user interface, scalable architecture, and efficient RESTful API communication.',
      highlights: [
        'Scalable full-stack architecture',
        'Clean user interface and responsive design',
        'Efficient RESTful API communication',
      ],
      technologies: ['React.js', 'Node.js', 'TypeScript', 'REST API'],
      live_demo: 'https://civicconnect-mca.vercel.app',
      github_repo: 'https://github.com/ashish78754/project-mca',
      image: '/gifs/project-mca.gif',
    },
    {
      title: 'Country Explorer API App',
      date: 'Apr 2026',
      description: 'A React-based Country Explorer App that allows users to search, filter, and view detailed country information using the REST Countries API with an optimized performance and modern UI.',
      highlights: [
        'Search and filter capabilities',
        'Integration with REST Countries API',
        'Optimized performance and UI',
      ],
      technologies: ['React', 'JavaScript', 'REST API', 'Tailwind CSS'],
      live_demo: 'https://country-app-78754.netlify.app/',
      github_repo: 'https://github.com/ashish78754/country_API_App',
      image: '/gifs/country-app.gif',
    },
    {
      title: 'Emma - Virtual Assistant',
      date: 'Nov 2024',
      description: 'Created a responsive web based virtual assistant using HTML, CSS, and JavaScript featuring real-time interaction and dynamic updates.',
      highlights: [
        'Real-time interaction and dynamic voice updates',
        'Automated responses and intuitive design',
        'Enhanced user accessibility',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      live_demo: 'https://emmathevirtualassistant.netlify.app/',
      github_repo: 'https://github.com/ashish78754/Emma-The-Virtual-Assistant',
      image: '/gifs/emma-assistant.gif',
    },
    {
      title: 'Expense Tracker Dashboard',
      date: 'Apr 2026',
      description: 'A robust CRUD-based React application that tracks expenses, providing a clean dashboard architecture to seamlessly add, edit, and visualize financial data.',
      highlights: [
        'Comprehensive CRUD operations',
        'Interactive financial dashboard',
        'Dynamic data visualization',
      ],
      technologies: ['ReactJS', 'JavaScript', 'CSS'],
      github_repo: 'https://github.com/ashish78754/Expense-Tracker-Dashboard---CRUD-Based-React-Application',
      image: '/gifs/expense-tracker.gif',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 flex-col sm:max-w-none max-w-xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              variants={itemVariants}
              key={index}
              className="glass p-8 rounded-2xl group transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.2)] flex flex-col h-full relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />
              
              {/* Project GIF/Image Container */}
              <div className="w-full h-48 sm:h-56 mb-6 rounded-xl overflow-hidden border border-slate-700/50 relative bg-slate-800/50 group/image">
                {project.image ? (
                  <>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-110"
                      onError={(e) => {
                        // Fallback if the GIF is not found yet
                        (e.target as HTMLImageElement).src = `https://placehold.co/600x400/1e293b/38bdf8?text=Project+GIF\\n(Add+to+public/gifs/)`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80" />
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500">
                    <span className="text-sm font-medium">No Image</span>
                  </div>
                )}
              </div>

              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-cyan-500/10 p-3 rounded-xl group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300 z-10 -mt-12 ml-2 border border-slate-700/50 backdrop-blur-md">
                    <Code2 className="text-cyan-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white leading-tight">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-400 mt-2 bg-slate-800/50 w-fit px-3 py-1 rounded-full text-sm font-medium">
                      <Calendar size={14} className="text-cyan-400" />
                      <span>{project.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 mb-6 font-light leading-relaxed text-lg flex-grow">
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-slate-400 mb-3 tracking-wide uppercase">Key Features</h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-base text-slate-300 flex items-start gap-3">
                      <span className="text-cyan-400 mt-1.5 opacity-80 animate-pulse text-xs">●</span>
                      <span className="font-light">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-700/50 mb-6">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-cyan-500/10 text-cyan-300 px-4 py-1.5 rounded-full text-sm font-medium border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-auto pt-4">
                {project.live_demo && (
                  <a 
                    href={project.live_demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-4 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
                {project.github_repo && (
                  <a 
                    href={project.github_repo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 hover:border-slate-500 px-4 py-2.5 rounded-xl font-bold transition-all"
                  >
                    <Github size={18} />
                    Repository
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
