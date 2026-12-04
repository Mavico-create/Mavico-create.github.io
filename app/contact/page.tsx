import Link from 'next/link';

export default function ContactPage() {
  return (
    <main className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden bg-[#FDFBF7] dark:bg-[#0D0D12] transition-colors duration-1000">
      
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#FFB6C1] dark:bg-[#FF2A6D]/20 blur-[120px] opacity-60" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#90EE90] dark:bg-[#B026FF]/20 blur-[120px] opacity-40" />
        <div className="absolute bottom-0 w-full h-32 opacity-20 dark:opacity-10" style={{ backgroundImage: `repeating-conic-gradient(#E63946 0% 25%, transparent 0% 50%)`, backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-4xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <p className="text-xl font-bold mb-2 text-[#E63946] dark:text-[#FF2A6D] font-mono tracking-widest uppercase">Establish Connection</p>
          <h1 className="text-5xl md:text-7xl font-serif text-black dark:text-white drop-shadow-md">Let's Talk.</h1>
          <p className="mt-6 text-lg text-gray-700 dark:text-gray-300 font-mono max-w-xl mx-auto">
            Whether you have an internship opportunity, a project idea, or just want to say hi, my inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="mailto:celesivukile@gmail.com" className="space-card p-8 flex flex-col items-center justify-center text-center group hover:border-[#E63946] dark:hover:border-[#FF2A6D]">
            <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">✉️</span>
            <h3 className="font-bold text-black dark:text-white">Email Me</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">celesivukile@gmail.com</p>
          </a>

          <a href="https://www.linkedin.com/in/sivukile-cele-70315b356/" target="_blank" rel="noreferrer" className="space-card p-8 flex flex-col items-center justify-center text-center group hover:border-[#E63946] dark:hover:border-[#FF2A6D]">
            <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">💼</span>
            <h3 className="font-bold text-black dark:text-white">LinkedIn</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Let's connect professionally</p>
          </a>

          <a href="https://github.com/Mavico-create" target="_blank" rel="noreferrer" className="space-card p-8 flex flex-col items-center justify-center text-center group hover:border-[#E63946] dark:hover:border-[#FF2A6D]">
            <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">💻</span>
            <h3 className="font-bold text-black dark:text-white">GitHub</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Check out my code</p>
          </a>
        </div>

        <div className="mt-20 text-center font-mono">
          <Link href="/" className="text-[#E63946] dark:text-[#FF2A6D] hover:underline">
            ← Return to the Tree
          </Link>
        </div>
      </div>
    </main>
  );
}