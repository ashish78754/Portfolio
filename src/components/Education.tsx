import { GraduationCap, Calendar, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Application (MCA)',
      institution: 'Pranveer Singh Institute of Technology, Kanpur',
      duration: 'Sep 2024 - July 2026',
      cgpa: '8.35',
      current: true,
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'Maharana Pratap College of Professional Studies, Kanpur',
      duration: 'Sep 2021 - June 2024',
      cgpa: '8.03',
      current: false,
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            Education & <span className="text-gradient">Activities</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8 mb-16 relative before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-cyan-500/20 before:to-transparent">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-slate-900 bg-cyan-500 text-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-8 md:space-x-0 md:left-1/2 md:-ml-4 z-10 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass glass-hover p-6 rounded-2xl ml-16 md:ml-0">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-cyan-500/10 p-3 rounded-xl">
                        <GraduationCap className="text-cyan-400" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                        <p className="text-slate-300 font-light">{edu.institution}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 ml-16">
                      <div className="flex items-center gap-2 text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full text-sm">
                        <Calendar size={14} className="text-cyan-400" />
                        <span>{edu.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full text-sm">
                        <Award size={14} className="text-purple-400" />
                        <span>CGPA: <span className="text-white font-medium">{edu.cgpa}</span></span>
                      </div>
                    </div>
                  </div>
                  {edu.current && (
                    <span className="inline-flex shrink-0 items-center justify-center bg-cyan-500/10 text-cyan-400 px-4 py-1.5 rounded-full text-sm font-medium border border-cyan-500/20">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2 animate-pulse"></span>
                      Pursuing
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={itemVariants} className="glass p-8 rounded-2xl border-cyan-500/30 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
            <div className="bg-blue-500/10 p-3 rounded-xl">
              <Award className="text-blue-400" size={28} />
            </div>
            Extracurricular Activities
          </h3>
          <div className="space-y-4 relative z-10 ml-16">
            <div className="p-5 rounded-xl border border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50 hover:border-cyan-500/30 transition-colors">
              <h4 className="text-lg font-semibold text-white mb-3">
                Coordinator of Farewell 2023 & Volunteer of BCA Premier Cricket League
              </h4>
              <p className="text-slate-300 font-light leading-relaxed">
                Organized Farewell 2023 and volunteered for BCA Cricket League, enhancing
                teamwork, leadership, and coordination skills. Successfully managed event logistics,
                coordinated team activities, and contributed to creating memorable experiences for participants.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Education;
