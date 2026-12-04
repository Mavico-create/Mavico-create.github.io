import HeroTree from '../components/HeroTree';
import ThemeToggle from '../components/ThemeToggle';

export default function Home() {
  return (
    <main className="relative bg-[#FDFBF7] dark:bg-[#0D0D12] transition-colors duration-1000 overflow-hidden">
      <ThemeToggle />
      
      {/* 1. THE HERO TREE */}
      <HeroTree />

            {/* 2. ABOUT SECTION */}
      <section id="about" className="py-32 px-6 max-w-6xl mx-auto z-10 relative">
        <div className="mb-12">
          <p className="text-xl font-bold mb-2 text-[#E63946] dark:text-[#FF2A6D] font-mono tracking-widest uppercase">Get To Know Me</p>
          <h2 className="text-5xl md:text-6xl font-serif text-black dark:text-white">About Me<span className="text-[#E63946] dark:text-[#FF2A6D]">☆</span></h2>
        </div>
        
        {/* This Grid splits the screen into 2 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          
          {/* LEFT SIDE: Your Interactive Photo (Takes up 2 columns) */}
          <div className="md:col-span-2 flex justify-center md:justify-end">
            <div className="relative group w-64 h-64 md:w-80 md:h-80">
              {/* Glowing background effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#E63946] to-[#B026FF] rounded-full blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
              
              {/* The Image */}
              <img 
                src="/my-photo.jpeg" 
                alt="Sivukile Cele" 
                className="relative z-10 w-full h-full object-cover rounded-full border-4 border-[#93FCCD] dark:border-[#FF2A6D] shadow-xl grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
              />
              
              {/* Optional: A little status badge */}
              <div className="absolute bottom-4 right-4 z-20 bg-white dark:bg-[#0D0D12] border-2 border-[#93FCCD] dark:border-[#FF2A6D] text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                Hi! 👋
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: The Text (Takes up 3 columns) */}
          <div className="md:col-span-3 space-card p-8 md:p-12 hover:-translate-y-1 transition-transform duration-300">
            <p className="text-lg text-gray-800 dark:text-gray-300 leading-loose mb-6">
              I'm a second-year BSc IT student specialising in Software Engineering at Eduvos, passionate about building useful software and solving real-world problems.
            </p>
            <p className="text-lg text-gray-800 dark:text-gray-300 leading-loose mb-6">
              I've developed projects including a C# calculator, a bilingual banking system supporting English and isiZulu, a Wi-Fi Password Viewer, and I'm currently building an e-commerce frontend. I'm also exploring cybersecurity, AI security, and secure coding best practices.
            </p>
            <p className="text-lg text-gray-800 dark:text-gray-300 leading-loose">
              I'm seeking internship opportunities where I can gain practical experience, contribute to meaningful projects, and grow as a software developer.
            </p>
          </div>

        </div>
      </section>

      {/* 3. SKILLS SECTION */}
      {/* Added py-32 and a border-top to separate it visually */}
      <section id="skills" className="py-32 px-6 max-w-4xl mx-auto z-10 relative border-t border-gray-200 dark:border-gray-800/50">
        <div className="mb-12">
          <p className="text-xl font-bold mb-2 text-[#E63946] dark:text-[#FF2A6D] font-mono tracking-widest uppercase">My Toolkit</p>
          <h2 className="text-5xl md:text-6xl font-serif text-black dark:text-white">Skills<span className="text-[#E63946] dark:text-[#FF2A6D]">🛠️</span></h2>
        </div>

        {/* Changed from flex-wrap to a structured Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { name: 'C#', icon: '⚙️' },
            { name: 'HTML', icon: '🌐' },
            { name: 'CSS', icon: '🎨' },
            { name: 'JavaScript', icon: '⚡' },
            { name: 'GitHub', icon: '🐙' },
            { name: 'Visual Studio', icon: '💻' },
            { name: 'Next.js', icon: '🚀' },
            { name: 'React', icon: '⚛️' },
            {name: 'Linux', icon: '🐧'}
          ].map((skill) => (
            <div 
              key={skill.name} 
              className="space-card p-6 flex flex-col items-center justify-center gap-3 hover:-translate-y-1 transition-transform cursor-default"
            >
              <span className="text-3xl">{skill.icon}</span>
              <span className="font-mono font-bold text-black dark:text-white">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. QUICK CONTACT CTA */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden border-t border-gray-200 dark:border-gray-800/50">
        <div className="max-w-4xl mx-auto text-center z-10 relative">
          <h2 className="text-4xl md:text-5xl font-serif text-black dark:text-white mb-8">Want to build something together?</h2>
          <a href="/contact" className="btn-primary inline-block text-lg px-8 py-4">
            Go to Contact Page
          </a>
        </div>
      </section>

    </main>
  );
}