export default function Qualification() {
  const data = [
    { title: "MERN Stack Development", institution: "Self-Driven & Projects", year: "2025 - Present", type: "exp" },
    { title: "Higher Secondary Certificate (HSC)", institution: "Business Studies Group", year: "Completed", type: "edu" }
  ];

  return (
    <section id="qualification" className="py-24 max-w-4xl mx-auto px-6 space-y-12">
      <h2 className="text-3xl font-bold text-center">Education & Experience</h2>
      <div className="space-y-6">
        {data.map((item, i) => (
          <div key={i} className="flex gap-4 border-l-2 border-slate-800 pl-6 ml-2 relative">
            <div className="w-3 h-3 bg-sky-400 rounded-full absolute -left-[7px] top-2 shadow-lg shadow-sky-400/50" />
            <div>
              <span className="text-xs text-sky-400 font-medium">{item.year}</span>
              <h3 className="text-xl font-semibold text-slate-200 mt-1">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.institution}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}