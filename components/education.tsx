"use client";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">
        <div className="md:col-span-1">
          <h2 className="text-5xl font-black sticky top-32" style={{color:"var(--color-heading)"}}>Education.</h2>
        </div>
        <div className="md:col-span-2">
          
        <div key={0} className="mb-10 last:mb-0">
          <h3 className="text-2xl font-bold mb-1" style={{color:"var(--color-heading)"}}>BSC in CSE</h3>
          <p className="font-semibold text-lg mb-2" style={{ color: "#6b7280" }}>Jessore University of Science and Technology</p>
          <p className="text-sm font-bold uppercase tracking-wider mb-4" style={{color:"var(--color-text-muted)"}}>2022 — 2026</p>
          
        </div>
        </div>
      </div>
    </section>
  );
}