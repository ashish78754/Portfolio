import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto text-center relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-6 inline-block glass px-6 py-2 rounded-full border-cyan-500/30 text-cyan-400 font-medium text-sm sm:text-base tracking-wide">
            🚀 Welcome to my portfolio
          </motion.div>

          <motion.h1 
            variants={itemVariants} 
            className="text-6xl sm:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight"
          >
            Hi, I'm <br className="sm:hidden" />
            <span className="text-gradient">Ashish Kumar</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants} 
            className="text-2xl sm:text-3xl font-light text-slate-300 mb-6 tracking-wide"
          >
            Ambitious IT Graduate <span className="text-cyan-400">•</span> Full Stack Developer
          </motion.p>

          <motion.p 
            variants={itemVariants} 
            className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Passionate about web technologies and front-end development. MCA fresher seeking a Junior Web Developer role to build user-friendly and responsive web applications.
          </motion.p>

          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12 w-full sm:w-auto"
          >
            <a
              href="tel:7355239943"
              className="w-full sm:w-auto relative group overflow-hidden bg-cyan-500 text-white px-8 py-4 rounded-xl font-medium transition-all"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center justify-center gap-2 group-hover:scale-105 transition-transform duration-300">
                <Phone size={20} />
                <span>Call Me</span>
              </div>
            </a>
            
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto glass glass-hover px-8 py-4 rounded-xl font-medium text-white flex items-center justify-center gap-2 transition-all"
            >
              <Mail size={20} className="text-cyan-400" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex justify-center gap-8"
          >
            {[
              { icon: Github, href: "https://github.com/ashishkumar78754" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/ashish-kumar-b5576827a" },
              { icon: Mail, href: "mailto:ashishkumar78754@gmail.com" }
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-4 glass rounded-full hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300"
              >
                <social.icon size={26} className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-300" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
