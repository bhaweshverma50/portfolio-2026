import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Archive 2026 | Portfolio",
  description: "A technical archive of projects and experiments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground font-mono antialiased overflow-x-hidden">
        <header className="fixed top-0 left-0 w-full h-16 border-b border-white/10 flex items-center justify-between px-8 z-50 bg-black/80 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <span className="text-white font-bold tracking-tighter">ARCHIVE-2026</span>
            <span className="text-white/40 text-xs px-2 py-0.5 border border-white/20">v0.1.0</span>
          </div>
          <nav className="flex items-center gap-8 text-sm text-white/60">
            <a href="#projects" className="hover:text-white transition-colors">PROJECTS</a>
            <a href="#about" className="hover:text-white transition-colors">ABOUT</a>
            <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
          </nav>
        </header>
        <main className="pt-16 min-h-screen">
          {children}
        </main>
        <footer className="fixed bottom-0 left-0 w-full h-12 border-t border-white/10 flex items-center justify-between px-8 z-50 bg-black/80 backdrop-blur-md text-[10px] text-white/40">
          <div className="flex gap-4 uppercase">
            <span>Lat: 19.0760° N</span>
            <span>Lon: 72.8777° E</span>
          </div>
          <div className="flex gap-4 uppercase">
            <span>Status: Operational</span>
            <span>© 2026 bhaweshverma50</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
