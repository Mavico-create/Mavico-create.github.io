import { desc } from 'framer-motion/client';
import Link from 'next/link';

export default function ProjectsPage() {
    const projects = [
    {
        id: "01",
        title: "C# Calculator",
        desc: "Developed a calculator using C# to perform mathematical calculations. This project helped me practise programming logic and input handling.",
        tech: "C# | Logic | Console",
        link: "https://github.com/Mavico-create/Simple-Csharp-Calculator",
        status: "Complete"
    },
    {
        id: "02",
        title: "Bilingual Banking System",
        desc: "Built a banking system with English and isiZulu language support. Explores how software can support different language preferences.",
        tech: "C# | Localization | Console",
        link: "https://github.com/Mavico-create/Bilingual-Banking-System",
        status: "Complete"
    },
    {
        id: "03",
        title: "Wi-Fi Password Viewer",
        desc: "Created a C# application focused on viewing saved WiFi password information on a Windows device. Explored Windows networking.",
        tech: "C# | Networking | Windows",
        link: "https://github.com/Mavico-create/WIFI_password_Viewer",
        status: "Complete"
    },

    {
        id: "04",
        title: "C++ Snake game",
        desc: "A classic arcade game rebuilt from scratch. This project demonstrates low-level logic, game loops, collision detection, and memory management using C++.",
        tech: "C++ | Game Loop | Logic",
        link: "https://github.com/Mavico-create/cpp-snake-game",
        status: "Complete"
    }, 


    {
    id: "05",
    title: "Family Ancestry Archive",
    desc: "A personal, interactive digital archive dedicated to preserving my family's history, ancestors, and lineage. Designed with a focus on storytelling and clear, accessible presentation.",
    tech: "Frontend | UI/UX | Content Structure",
    status: "Private Build",
    link: null
    }
];

return (
    <main className="relative min-h-screen pt-32 pb-20 px-6 bg-[#FDFBF7] dark:bg-[#0D0D12] transition-colors duration-1000">
    <div className="max-w-6xl mx-auto z-10 relative">
        
        <div className="mb-16 border-b border-gray-300 dark:border-gray-800 pb-8">
        <p className="text-xl font-bold mb-2 text-[#E63946] dark:text-[#FF2A6D] font-mono tracking-widest uppercase">The Archives</p>
        <h1 className="text-5xl md:text-7xl font-serif text-black dark:text-white">Featured Projects<span className="text-[#E63946] dark:text-[#FF2A6D]">.</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj) => (
            <div key={proj.id} className="space-card p-8 flex flex-col h-full group relative overflow-hidden">

            {proj.status !== "Complete" && (
                <div className="absolute top-0 right-0 bg-[#B026FF] text-white text-xs font-bold font-mono px-4 py-1 rounded-bl-lg z-10">
                    {proj.status}
                </div>
            )}

            <div className="flex justify-between items-start mb-4 mt-2">
                <p className={`text-sm font-mono font-bold ${proj.status === 'Complete' ? 'text-[#E63946] dark:text-[#FF2A6D]' : 'text-[#B026FF]'}`}>PROJECT_{proj.id}</p>
            </div>

            <h3 className="text-2xl font-bold text-black dark:text-white mb-3">{proj.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 flex-grow text-sm leading-relaxed">
                {proj.desc}
            </p>
            
            <div className="mt-auto">
                <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mb-4">{proj.tech}</p>
                
                {proj.link ? (
                <a href={proj.link} target="_blank" rel="noreferrer" className="inline-block w-full text-center bg-transparent border border-[#E63946] dark:border-[#FF2A6D] text-[#E63946] dark:text-[#FF2A6D] px-4 py-2 rounded-md font-bold text-sm hover:bg-[#E63946] dark:hover:bg-[#FF2A6D] hover:text-white transition-colors">
                    View Code ↗
                </a>
                ) : (
                <div className="w-full text-center bg-gray-200/50 dark:bg-white/5 border border-gray-300 dark:border-gray-700 text-gray-500 dark:text-gray-400 px-4 py-2 rounded-md font-bold text-sm cursor-not-allowed">
                    🔒 Private / In Dev
                </div>
                )}
            </div>
            </div>
        ))}
        </div>

        <div className="mt-24 text-center font-mono">
        <Link href="/" className="text-[#E63946] dark:text-[#FF2A6D] hover:underline text-lg">
            ← Return to the Tree
    </Link>
        </div>

    </div>
    </main>
);
}