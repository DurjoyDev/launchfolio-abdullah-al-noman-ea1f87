"use client";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "#6b7280" }}>About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{color:"var(--color-heading)"}}>A little about who I am.</h2>
          <div className="w-16 h-1 mb-8" style={{ background: "#6b7280" }} />
        </div>
        <div>
          <p className="text-lg leading-relaxed mb-6" style={{color:"var(--color-body)"}}>nothing</p>
          <div className="flex flex-col sm:flex-row gap-6 mt-8 p-6 rounded-2xl border" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
            <div><p className="text-sm font-bold" style={{color:"var(--color-heading)"}}>Location</p><p className="text-sm" style={{color:"var(--color-text-muted)"}}>Dhaka, Bangladesh</p></div>
            <div><p className="text-sm font-bold" style={{color:"var(--color-heading)"}}>Email</p><a href="mailto:nomanstine@gmail.com" className="text-sm" style={{color:"var(--color-text-muted)"}}>nomanstine@gmail.com</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}