import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Sivukile Cele | Software Developer',
  description: 'Software Engineering student specialising in C# and web development',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body> 
        
              {/*--- The Navigation Bar ---*/}
        <nav className="fixed top-0 w-full z-50 bg-white/30 dark:bg-[#0D0D12]/60 backdrop-blur-md border-b border-white/40 dark:border-[#FF2A6D]/30 transition-colors duration-300 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex gap-8 items-center">
            
            <Link href="/" className="text-xl font-bold text-[#E63946] dark:text-[#FF2A6D]">
              Sivu<span className="text-black dark:text-white">.</span>
            </Link>
            
            <div className="flex gap-6 font-mono text-sm font-bold">
              {/* These use /# to go back to the homepage and scroll down */}
              <Link href="/" className="text-black dark:text-gray-300 hover:text-[#E63946] dark:hover:text-[#FF2A6D] transition-colors">
                Home
              </Link>
              <Link href="/#about" className="text-black dark:text-gray-300 hover:text-[#E63946] dark:hover:text-[#FF2A6D] transition-colors">
                About
              </Link>
              <Link href="/#skills" className="text-black dark:text-gray-300 hover:text-[#E63946] dark:hover:text-[#FF2A6D] transition-colors">
                Skills
              </Link>
              <Link href="/projects" className="text-black dark:text-gray-300 hover:text-[#E63946] dark:hover:text-[#FF2A6D] transition-colors">
                Projects
              </Link>
              <Link href="/contact" className="text-black dark:text-gray-300 hover:text-[#E63946] dark:hover:text-[#FF2A6D] transition-colors">
                Contact
              </Link>
            </div>

          </div>
        </nav>
        {/*This will render my page content*/}
        {children}

        {/* My Footer */}
        <footer className="p-4 text-center text-gray-500 font-mono text-sm">
          <p>2026 | Sivukile Cele </p>
        </footer>
      </body>
    </html>
  );
}