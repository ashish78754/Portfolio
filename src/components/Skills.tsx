import { Code2, Globe, Database, Wrench, Trophy } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Programming Languages',
      skills: ['C', 'Python'],
    },
    {
      icon: Globe,
      title: 'Web Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'GSAP'],
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MySQL', 'Oracle'],
    },
    {
      icon: Wrench,
      title: 'Tools',
      skills: ['Git & GitHub', 'WordPress'],
    },
    {
      icon: Trophy,
      title: 'Others',
      skills: ['Basic DSA', 'Object-Oriented Programming', 'MS Excel', 'MS Office'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-12">
          My <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-cyan-500/10 p-3 rounded-lg">
                    <Icon className="text-cyan-400" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-slate-700/50 text-slate-300 px-3 py-1 rounded-full text-sm border border-slate-600 hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-slate-800/50 backdrop-blur-sm p-8 rounded-lg border border-slate-700">
          <h3 className="text-2xl font-semibold text-white mb-6 text-center">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 bg-slate-700/30 rounded-lg border border-slate-600 hover:border-cyan-400 transition-all duration-300">
              <div className="bg-cyan-500/10 p-2 rounded-lg mt-1">
                <Trophy className="text-cyan-400" size={20} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Google Course on Python</h4>
                <p className="text-slate-400 text-sm">Coursera</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-slate-700/30 rounded-lg border border-slate-600 hover:border-cyan-400 transition-all duration-300">
              <div className="bg-cyan-500/10 p-2 rounded-lg mt-1">
                <Trophy className="text-cyan-400" size={20} />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Career Essentials in Generative AI</h4>
                <p className="text-slate-400 text-sm">Microsoft</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
