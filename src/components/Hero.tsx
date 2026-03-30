import { Github, Linkedin, Mail, Phone, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="animate-fadeIn">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
            Hi, I'm <span className="text-cyan-400">Ashish Kumar</span>
          </h1>
          <p className="text-xl sm:text-2xl text-slate-300 mb-4">
            Ambitious IT Graduate with Strong Development Skills
          </p>
          <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-3xl mx-auto">
            Passionate about web technologies and front-end development. MCA fresher seeking a Junior Web Developer role to build user-friendly and responsive web applications.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="tel:7355239943"
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              <Phone size={20} />
              Call Me
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              <Mail size={20} />
              Contact Me
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/ashishkumar78754"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110"
            >
              <Github size={32} />
            </a>
            <a
              href="https://www.linkedin.com/in/ashish-kumar-b5576827a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110"
            >
              <Linkedin size={32} />
            </a>
            <a
              href="mailto:ashishkumar78754@gmail.com"
              className="text-slate-400 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110"
            >
              <Mail size={32} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
