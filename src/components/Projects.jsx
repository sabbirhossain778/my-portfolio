export default function Projects() {
  const projects = [
    {
      title: "Tiles Gallery Web App",
      desc: "Next.js 15, Better-Auth এবং MongoDB Atlas দিয়ে তৈরি একটি প্রিমিয়াম ইমেজ ও টাইলস গ্যালারি প্ল্যাটফর্ম।",
      tags: ["Next.js", "MongoDB", "Better-Auth"]
    },
    {
      title: "Job Application Tracker",
      desc: "চাকরি খোঁজার পুরো জার্নি ট্র্যাক করার টুল। এতে ডাইনামিক জব কাউন্টিং এবং ইনস্ট্যান্ট ফিল্টারিং সিস্টেম রয়েছে।",
      tags: ["React", "Tailwind CSS", "DOM Logic"]
    }
  ];

  return (
    <section id="projects" className="py-24 max-w-5xl mx-auto px-6 space-y-8">
      <h2 className="text-3xl font-bold border-b border-slate-800 pb-4 text-sky-400">Featured Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 hover:scale-[1.01] hover:border-sky-500/30 transition-all duration-300 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-slate-100 mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{project.desc}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span key={i} className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}