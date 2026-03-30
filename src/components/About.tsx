import { Target, Award, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-12">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-lg">
                  <Target className="text-cyan-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Objective</h3>
                  <p className="text-slate-300 leading-relaxed">
                    Dedicated MCA fresher passionate about web technologies and front-end development.
                    Seeking a Junior Web Developer role to apply proficiency in HTML5, CSS3, JavaScript,
                    and ReactJS in building user-friendly and responsive web applications.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-lg">
                  <Award className="text-cyan-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Commitment</h3>
                  <p className="text-slate-300 leading-relaxed">
                    Committed to continuous learning and delivering high-quality code.
                    Strong passion for technology with a focus on creating exceptional user experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-lg border border-slate-700">
            <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
              <BookOpen className="text-cyan-400" size={28} />
              Quick Facts
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">Location</span>
                <span className="text-white font-medium">Kanpur, India</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">Education</span>
                <span className="text-white font-medium">MCA (Pursuing)</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">CGPA</span>
                <span className="text-white font-medium">8.35 / 10</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-700">
                <span className="text-slate-400">Email</span>
                <span className="text-cyan-400 font-medium">ashishkumar78754@gmail.com</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-400">Phone</span>
                <span className="text-white font-medium">7355239943</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
