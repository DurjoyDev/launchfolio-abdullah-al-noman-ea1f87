"use client";

export default function Footer() {
  return (
    <footer className="py-16 px-6" style={{background:"var(--color-card-bg)",borderTop:"1px solid var(--color-border)"}}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          <div className="max-w-xs">
            <p className="text-2xl font-bold mb-3" style={{color:"var(--color-heading)"}}>Abdullah AL Noman</p>
            <p className="text-sm text-gray-500 leading-relaxed">fUll stack developer</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#hero" className="text-sm text-gray-500 hover:text-white transition-colors">Hero</a>
            <a href="#about" className="text-sm text-gray-500 hover:text-white transition-colors">About</a>
            <a href="#gallery" className="text-sm text-gray-500 hover:text-white transition-colors">Gallery</a>
            <a href="#education" className="text-sm text-gray-500 hover:text-white transition-colors">Education</a>
            <a href="#contact" className="text-sm text-gray-500 hover:text-white transition-colors">Contact</a>
          </div>
          <div className="flex flex-col gap-3">
            <a href="https://facebook.com/nomanstine" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg><span>Facebook</span></a>
          </div>
        </div>
        <div className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4" style={{borderColor:"var(--color-border)"}}>
          <p className="text-xs text-gray-700">© 2026 Abdullah AL Noman. All rights reserved.</p>
          <span className="text-xs px-3 py-1 rounded-full" style={{background:"var(--color-primary)20",color:"#6b7280"}}>Made with LaunchFolio</span>
        </div>
      </div>
    </footer>
  );
}