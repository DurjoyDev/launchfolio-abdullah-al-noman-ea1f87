"use client";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="anim-fadeUp">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm mb-6 border" style={{borderColor:"var(--color-primary)50", color:"var(--color-primary)"}}>
            <span>fUll stack developer</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight" style={{color:"var(--color-heading)"}}>
            Hi, I'm<br />
            <span style={{color:"var(--color-primary)"}}>Abdullah AL Noman</span>
          </h1>
          <p className="text-lg mb-8 leading-relaxed max-w-lg" style={{color:"var(--color-text-muted)"}}>Crafting Digital Experiences with Creativity & Code</p>
          <div className="flex gap-4 flex-wrap">
            <a href="#gallery" className="px-6 py-3 rounded-xl font-semibold btn-primary transition-all hover:-translate-y-0.5">
              Let's Collaborate
            </a>
            <a href="#contact" className="px-6 py-3 rounded-xl font-semibold border transition-colors hover:bg-white/5" style={{borderColor:"var(--color-border)", color:"var(--color-heading)"}}>
              Explore My Work
            </a>
          </div>
          <div className="flex gap-4 mt-8">
            <a href="https://facebook.com/nomanstine" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:opacity-80"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg><span>Facebook</span></a>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-80 h-80 rounded-3xl overflow-hidden border-4 flex-shrink-0" style={{borderColor:"var(--color-primary)"}}>
          <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781397402/launchfolio/user-pic/reuk7v37eehunjljjrle.jpg" alt="Abdullah AL Noman" className="w-full h-full object-cover" />
        </div>
        </div>
      </div>
    </section>
  );
}