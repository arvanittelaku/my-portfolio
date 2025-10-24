import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-slate-900">
          About <span className="text-primary">Me</span>
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              I'm a passionate <span className="font-semibold text-primary">Junior Full Stack Developer</span> based in Prishtina, Kosovo, 
              with a strong foundation in both frontend and backend technologies. I specialize in building modern, 
              scalable web applications that integrate cutting-edge AI solutions.
            </p>
            
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Currently pursuing my Associate Degree at <span className="font-semibold">Universum College</span> 
              with <span className="font-semibold">Cacttus Education</span>, I've developed expertise in Java, Spring Boot, 
              Node.js, React, Vue.js, and PostgreSQL. I'm constantly exploring new technologies and tools 
              to enhance my development workflow.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              My recent interests include automation tools like <span className="font-semibold text-primary">n8n</span>, 
              <span className="font-semibold text-primary">Make</span>, and integrations with platforms like 
              <span className="font-semibold text-primary"> GoHighLevel</span>, <span className="font-semibold text-primary">HubSpot</span>, 
              and <span className="font-semibold text-primary">Vapi</span>. I'm always eager to learn and take on 
              new challenges that push my boundaries as a developer.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-3xl font-bold text-primary mb-2">3+</div>
                <div className="text-gray-600">Years of Study</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-gray-600">Technologies</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow">
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <div className="text-gray-600">Learning Mindset</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

