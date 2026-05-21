export default function TechStack() {
  const skills = [
    { name: "Next.js 15", cat: "Frontend" }, { name: "React.js", cat: "Frontend" },
    { name: "Node.js", cat: "Backend" }, { name: "Express.js", cat: "Backend" },
    { name: "MongoDB", cat: "Database" }, { name: "Tailwind CSS", cat: "Design" },
    { name: "JavaScript", cat: "Language" }, { name: "Git & GitHub", cat: "Tools" }
  ];

  return (
    <section id="skills" className="py-24 max-w-5xl mx-auto px-6 space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold">Tech Stack & Skills</h2>
        <p className="text-slate-400 mt-2">যেসব প্রযুক্তি নিয়ে আমি প্রতিদিন কাজ করি</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map((skill, i) => (
          <div key={i} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-sky-500/50 transition duration-300 group">
            <span className="font-semibold text-slate-200 group-hover:text-sky-400 transition">{skill.name}</span>
            <span className="text-xs text-slate-500 mt-2">{skill.cat}</span>
          </div>
        ))}
      </div>
    </section>
  );
}