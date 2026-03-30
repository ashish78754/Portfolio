import { GraduationCap, Calendar, Award } from 'lucide-react';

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

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-12">
          Education & <span className="text-cyan-400">Activities</span>
        </h2>

        <div className="space-y-8 mb-12">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-cyan-500/10 p-2 rounded-lg mt-1">
                      <GraduationCap className="text-cyan-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">{edu.degree}</h3>
                      <p className="text-slate-300">{edu.institution}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 ml-14">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar size={16} />
                      <span className="text-sm">{edu.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Award size={16} />
                      <span className="text-sm">CGPA: <span className="text-cyan-400 font-semibold">{edu.cgpa}</span></span>
                    </div>
                  </div>
                </div>
                {edu.current && (
                  <span className="inline-block bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm border border-cyan-400/50">
                    Pursuing
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm p-8 rounded-lg border border-cyan-500/30">
          <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
            <Award className="text-cyan-400" size={28} />
            Extracurricular Activities
          </h3>
          <div className="space-y-4">
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <h4 className="text-lg font-medium text-white mb-2">
                Coordinator of Farewell 2023 & Volunteer of BCA Premier Cricket League
              </h4>
              <p className="text-slate-300 leading-relaxed">
                Organized Farewell 2023 and volunteered for BCA Cricket League, enhancing
                teamwork, leadership, and coordination skills. Successfully managed event logistics,
                coordinated team activities, and contributed to creating memorable experiences for participants.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
