'use client'
export default function Projects() {
  const projects = [
    {
      title: "DATA FC",
      category: "FORMATION", 
      year: "2024",
      image: "datafc.png",
      placeholder: "project-placeholder.jpg",
      description: "Street-inspired brand identity for urban clothing line with gritty typography and bold graphics",
      demoLink: "https://www.datafc.ma/",
      codeLink: "#"
    },
    {
      title: "CONVERTER MORA",
      category: "CONVERTER",
      year: "2024",
      image: "convertermora.png", 
      placeholder: "project-placeholder.jpg",
      description: "CONVERT ANY FILE EASILY & QUICKLY INTEGRATED PLATFORM FOR CONVERTING IMAGES & DOCUMENTS WITH HIGH QUALITY. FAST, SECURE, COMPLETELY FREE.",
      demoLink: "https://convertermora.vercel.app/",
      codeLink: "#"
    },
    {
      title: "PROGASUR", 
      category: "ART",
      year: "2023",
      image: "progasur.png",
      placeholder: "project-placeholder.jpg",
      description: "Bienvenue chez PROGASUR, votre partenaire de confiance pour des services de gardiennage, nettoyage et jardinage. Nous nous engageons à offrir des solutions complètes et personnalisées pour répondre aux besoins uniques de chacun de nos clients.",
      demoLink: "#", 
      codeLink: "#"
    },
    // ... باقي المشاريع بنفس الطريقة
  ]

  return (
    <section id="projects" className="relative py-20 bg-[oklch(14.7%_0.004_49.25)] overflow-hidden">
      {/* الخلفية مع الملمس الخشن */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage: "url('/textures/street-texture.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-5xl font-black mb-16 text-center">
          <span className="text-primary-red">STREET</span>
          <span className="text-white"> PROJECTS</span>
        </h2>

        {/* 3 كروت في الصف */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="border-2 border-gray-800 hover:border-primary-red transition-all duration-500 group relative bg-gray-900/80 backdrop-blur-sm overflow-hidden street-glow"
            >
              {/* العداد */}
              <div className="absolute top-4 left-4 z-10">
                <div className="text-primary-red font-bold text-xl bg-black px-3 py-1 border-2 border-primary-red street-glow">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>

              {/* حاوية الصور مع تأثير Hover */}
              <div className="relative h-48 overflow-hidden">
                {/* الصورة الأصلية - تختفي عند Hover */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
                
                {/* الصورة البديلة - تظهر عند Hover */}
                <img 
                  src={project.placeholder}
                  alt={`${project.title} placeholder`}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                />
                
                {/* Overlay أحمر عند Hover */}
                <div className="absolute inset-0 bg-primary-red opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              </div>

              {/* محتوى الكارت */}
              <div className="p-4">
                <div className="mb-3">
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-primary-red transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <div className="flex justify-between items-center text-gray-400 text-xs mb-2">
                    <span className="bg-gray-800 px-2 py-1 border border-gray-700">{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <p className="text-gray-300 text-xs leading-relaxed border-l-2 border-primary-red pl-2">
                    {project.description}
                  </p>
                </div>

                <div className="flex space-x-2 pt-3 border-t border-gray-800">
                  <a 
                    href={project.demoLink}
                    className="flex-1 bg-primary-red text-black font-bold py-2 px-3 text-center text-xs border-2 border-primary-red hover:bg-transparent hover:text-primary-red transition-all duration-300 flex items-center justify-center gap-1"
                  >
                    <span>🌐</span>
                    DEMO
                  </a>
                  <a 
                    href={project.codeLink}
                    className="flex-1 bg-transparent border-2 border-gray-600 text-gray-300 font-bold py-2 px-3 text-center text-xs hover:bg-gray-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-1"
                  >
                    <span>💻</span>
                    CODE
                  </a>
                </div>
              </div>

              {/* الزوايا المتحركة */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary-red opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary-red opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary-red opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary-red opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="border-2 border-primary-red text-primary-red font-bold py-3 px-8 text-lg hover:bg-primary-red hover:text-black transition-all duration-300 relative group pulse-glow">
            VIEW ALL PROJECTS
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-primary-red opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary-red opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  )
}