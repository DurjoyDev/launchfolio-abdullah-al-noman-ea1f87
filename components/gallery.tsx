"use client";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase mb-4 block" style={{color:"#6b7280"}}>Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold" style={{color:"var(--color-heading)"}}>Gallery</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          
    <div key={0} className="group relative overflow-hidden rounded-2xl border" style={{borderColor:"var(--color-border)"}}>
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781397555/launchfolio/user-pic/eyh4ausgjh6rw880retn.jpg" alt="a bird" className="w-full h-auto aspect-square object-cover transition-transform duration-500 group-hover:scale-105" />
      
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center">
        <p className="text-white font-medium text-lg">a bird</p>
      </div>
    </div>
        </div>
      </div>
    </section>
  );
}