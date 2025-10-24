import React from 'react';

const Education = () => {
  const education = [
    {
      degree: "Associate Degree in Computer Science",
      institution: "Universum College",
      program: "Cacttus Education",
      period: "2022 - Present",
      description: "Currently in my third year, focusing on full-stack development, software engineering principles, and modern web technologies.",
      status: "In Progress"
    }
  ];

  const certifications = [
    {
      title: "Full Stack Development",
      issuer: "Cacttus Education",
      year: "2024",
      skills: ["React", "Node.js", "Spring Boot", "PostgreSQL"]
    },
    {
      title: "Automation & Integration",
      issuer: "Self-Learning",
      year: "2024",
      skills: ["n8n", "Make", "GoHighLevel", "Vapi"]
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Education & <span className="text-primary">Certifications</span>
        </h2>
        
        <div className="max-w-5xl mx-auto">
          {/* Education */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-8 text-primary flex items-center gap-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
              Academic Background
            </h3>
            
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="bg-slate-800 rounded-xl p-8 shadow-xl border border-slate-700 hover:border-primary transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-2">{edu.degree}</h4>
                    <div className="flex flex-col gap-1">
                      <p className="text-xl text-primary font-semibold">{edu.institution}</p>
                      <p className="text-gray-400 font-medium">{edu.program}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2 mt-4 md:mt-0">
                    <span className="px-4 py-2 bg-primary rounded-lg font-semibold text-white">
                      {edu.period}
                    </span>
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold">
                      {edu.status}
                    </span>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>

          {/* Certifications & Courses */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-primary flex items-center gap-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Certifications & Training
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700 hover:border-primary transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-bold text-white">{cert.title}</h4>
                    <span className="text-primary font-semibold text-sm">{cert.year}</span>
                  </div>
                  <p className="text-gray-400 mb-4">{cert.issuer}</p>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

