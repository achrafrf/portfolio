export default function Skills() {
  const skills = [
    {
      category: "Frontend",
      technologies: [
        { name: "React", icon: "⚛️", level: 90 },
        { name: "Next.js", icon: "▲", level: 85 },
        { name: "TypeScript", icon: "📘", level: 80 },
        { name: "Tailwind CSS", icon: "🎨", level: 95 },
        { name: "JavaScript", icon: "💛", level: 88 }
      ]
    },
    {
      category: "Backend",
      technologies: [
        { name: "Node.js", icon: "🟢", level: 85 },
        { name: "Laravel", icon: "🐘", level: 75 },
        { name: "Java", icon: "☕", level: 70 },
        { name: "Python", icon: "🐍", level: 65 },
        { name: "PHP", icon: "🐘", level: 80 }
      ]
    },
    {
      category: "Database",
      technologies: [
        { name: "MongoDB", icon: "🍃", level: 85 },
        { name: "MySQL", icon: "🐬", level: 80 },
        { name: "PostgreSQL", icon: "🐘", level: 75 },
        { name: "Redis", icon: "🔴", level: 70 },
        { name: "Firebase", icon: "🔥", level: 65 }
      ]
    },
    {
      category: "Tools & Others",
      technologies: [
        { name: "Git", icon: "📚", level: 90 },
        { name: "Docker", icon: "🐳", level: 70 },
        { name: "Figma", icon: "🎨", level: 85 },
        { name: "AWS", icon: "☁️", level: 60 },
        { name: "Linux", icon: "🐧", level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="relative min-h-screen py-20 bg-[oklch(14.7%_0.004_49.25)] overflow-hidden">
         {/* الخلفية مع الملمس الخشن */}
                      <div
                        className="absolute inset-0 opacity-25 mix-blend-overlay"
                        style={{
                          backgroundImage: "url('/textures/street-texture.png')",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      ></div>
      {/* الخلفية مع الملمس الخشن */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: "url('/textures/street-texture.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* العنوان الرئيسي */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4">
            <span className="text-pink-500">STREET</span>
            <span className="text-white"> SKILLS</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto border-l-2 border-pink-500 pl-4">
            Weapons of choice for crafting digital experiences with urban edge and technical precision
          </p>
        </div>

        {/* شبكة المهارات */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skills.map((skillGroup, groupIndex) => (
            <div 
              key={groupIndex}
              className="bg-gray-900/50 backdrop-blur-sm border-2 border-gray-800 rounded-xl p-6 hover:border-pink-500 transition-all duration-500 group"
            >
              {/* عنوان الفئة */}
              <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-pink-500 transition-colors duration-300 border-b-2 border-gray-700 pb-3">
                {skillGroup.category}
              </h3>

              {/* قائمة المهارات */}
              <div className="space-y-4">
                {skillGroup.technologies.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group/item">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{skill.icon}</span>
                        <span className="text-white font-semibold">{skill.name}</span>
                      </div>
                      <span className="text-pink-500 font-bold text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* شريط التقدم */}
                    <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden border border-gray-700">
                      <div 
                        className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full relative overflow-hidden group-hover/item:shadow-lg group-hover/item:shadow-pink-500/25 transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      >
                        {/* تأثير التوهج */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      
        {/* نص إعلاني في الأسفل */}
        <div className="text-center mt-16">
          <div className="inline-block border-2 border-pink-500 rounded-xl p-6 bg-gray-900/50 backdrop-blur-sm">
            <p className="text-xl text-white font-bold mb-2">
              READY TO BRING STREET ENERGY TO YOUR PROJECT?
            </p>
            <p className="text-gray-300">
              Let s collaborate and create something extraordinary together
            </p>
          </div>
        </div>
      </div>

      {/* تأثيرات الزوايا */}
      <div className="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-pink-500 opacity-50"></div>
      <div className="absolute top-8 right-8 w-4 h-4 border-t-2 border-r-2 border-pink-500 opacity-50"></div>
      <div className="absolute bottom-8 left-8 w-4 h-4 border-b-2 border-l-2 border-pink-500 opacity-50"></div>
      <div className="absolute bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-pink-500 opacity-50"></div>
    </section>
  );
}