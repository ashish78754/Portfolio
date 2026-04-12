import { Code2, Globe, Database, Wrench, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Programming Languages',
      skills: ['C', 'Python'],
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'hover:border-blue-500/50'
    },
    {
      icon: Globe,
      title: 'Web Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'GSAP'],
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'hover:border-cyan-500/50'
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MySQL', 'Oracle'],
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'hover:border-emerald-500/50'
    },
    {
      icon: Wrench,
      title: 'Tools',
      skills: ['Git & GitHub', 'WordPress'],
      color: 'text-orange-400',
      bg: 'bg-orange-500/10',
      border: 'hover:border-orange-500/50'
    },
    {
      icon: Trophy,
      title: 'Others',
      skills: ['Basic DSA', 'Object-Oriented Programming', 'MS Excel', 'MS Office'],
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'hover:border-purple-500/50'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                variants={itemVariants}
                key={index}
                className={`glass p-6 rounded-2xl group transition-all duration-300 ${category.border} hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`${category.bg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={category.color} size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-slate-800/80 text-slate-300 px-4 py-1.5 rounded-full text-sm border font-medium border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-slate-800 transition-colors duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div variants={itemVariants} className="mt-12 glass p-8 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-2xl font-bold text-white mb-8 text-center relative z-10 flex items-center justify-center gap-3">
            <Trophy className="text-yellow-400" size={28} />
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            <div className="flex items-start gap-5 p-5 bg-slate-800/40 rounded-xl border border-slate-700/50 hover:border-yellow-400/50 transition-all duration-300 hover:bg-slate-800/60">
              <div className="bg-yellow-400/10 p-3 rounded-xl shrink-0">
                <Trophy className="text-yellow-400" size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1 tracking-wide">Google Course on Python</h4>
                <p className="text-slate-400 font-light">Coursera</p>
              </div>
            </div>
            <div className="flex items-start gap-5 p-5 bg-slate-800/40 rounded-xl border border-slate-700/50 hover:border-yellow-400/50 transition-all duration-300 hover:bg-slate-800/60">
              <div className="bg-yellow-400/10 p-3 rounded-xl shrink-0">
                <Trophy className="text-yellow-400" size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1 tracking-wide">Career Essentials in Generative AI</h4>
                <p className="text-slate-400 font-light">Microsoft</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
