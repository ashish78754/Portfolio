import { Target, Award, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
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
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <motion.div variants={itemVariants} className="glass glass-hover p-8 rounded-2xl group">
              <div className="flex items-start gap-5">
                <div className="bg-cyan-500/10 p-4 rounded-xl group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                  <Target className="text-cyan-400" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Objective</h3>
                  <p className="text-slate-300 leading-relaxed text-lg font-light">
                    Dedicated MCA fresher passionate about web technologies and front-end development.
                    Seeking a Junior Web Developer role to apply proficiency in HTML5, CSS3, JavaScript,
                    and ReactJS in building user-friendly and responsive web applications.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass glass-hover p-8 rounded-2xl group">
              <div className="flex items-start gap-5">
                <div className="bg-purple-500/10 p-4 rounded-xl group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
                  <Award className="text-purple-400" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Commitment</h3>
                  <p className="text-slate-300 leading-relaxed text-lg font-light">
                    Committed to continuous learning and delivering high-quality code.
                    Strong passion for technology with a focus on creating exceptional user experiences.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="glass p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-2xl rounded-full" />
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
              <BookOpen className="text-cyan-400" size={28} />
              Quick Facts
            </h3>
            <div className="space-y-5 relative z-10">
              <div className="group flex justify-between items-center py-3 border-b border-slate-700/50 hover:border-cyan-500/30 transition-colors">
                <span className="text-slate-400 group-hover:text-cyan-400 transition-colors">Location</span>
                <span className="text-slate-100 font-medium">Kanpur, India</span>
              </div>
              <div className="group flex justify-between items-center py-3 border-b border-slate-700/50 hover:border-cyan-500/30 transition-colors">
                <span className="text-slate-400 group-hover:text-cyan-400 transition-colors">Education</span>
                <span className="text-slate-100 font-medium">MCA (Pursuing)</span>
              </div>
              <div className="group flex justify-between items-center py-3 border-b border-slate-700/50 hover:border-cyan-500/30 transition-colors">
                <span className="text-slate-400 group-hover:text-cyan-400 transition-colors">CGPA</span>
                <span className="text-slate-100 font-medium">8.35 / 10</span>
              </div>
              <div className="group flex justify-between items-center py-3 border-b border-slate-700/50 hover:border-cyan-500/30 transition-colors">
                <span className="text-slate-400 group-hover:text-cyan-400 transition-colors">Email</span>
                <span className="text-cyan-400 font-medium tracking-wide">ashishkumar78754@gmail.com</span>
              </div>
              <div className="group flex justify-between items-center py-3">
                <span className="text-slate-400 group-hover:text-cyan-400 transition-colors">Phone</span>
                <span className="text-slate-100 font-medium">+91 7355239943</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
