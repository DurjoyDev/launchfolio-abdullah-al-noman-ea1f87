"use client";

"use client";
export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-opacity-5" style={{backgroundColor:"#6b728010"}}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-6" style={{color:"var(--color-heading)"}}>Get In Touch</h2>
        <p className="text-xl mb-16 max-w-2xl mx-auto" style={{color:"var(--color-body)"}}>Have a question or want to work together? Send me a message.</p>
        
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-8 rounded-2xl border bg-white/5" style={{borderColor:"var(--color-border)"}}><p className="font-bold mb-2" style={{color:"var(--color-heading)"}}>Email</p><p className="text-sm truncate" style={{color:"var(--color-text-muted)"}}>nomanstine@gmail.com</p></div>
          <div className="p-8 rounded-2xl border bg-white/5" style={{borderColor:"var(--color-border)"}}><p className="font-bold mb-2" style={{color:"var(--color-heading)"}}>Phone</p><p className="text-sm truncate" style={{color:"var(--color-text-muted)"}}>+8801839743638</p></div>
          <div className="p-8 rounded-2xl border bg-white/5" style={{borderColor:"var(--color-border)"}}><p className="font-bold mb-2" style={{color:"var(--color-heading)"}}>Location</p><p className="text-sm truncate" style={{color:"var(--color-text-muted)"}}>Dhaka, Bangladesh</p></div>
        </div>

        <div className="max-w-2xl mx-auto text-left">
          
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Form submission is a mockup on generated sites.'); }}>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Name</label>
          <input type="text" required className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Email</label>
          <input type="email" required className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="john@example.com" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Message</label>
        <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all resize-y" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="Your message..."></textarea>
      </div>
      <button type="submit" className="w-full py-4 rounded-xl font-bold btn-primary transition-transform hover:scale-[1.02]">
        Send Message
      </button>
    </form>
  
        </div>
      </div>
    </section>
  );
}