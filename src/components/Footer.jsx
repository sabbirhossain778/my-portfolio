export default function Footer() {
  return (
    <footer className="border-t border-slate-900 bg-slate-950/40 backdrop-blur-md py-12 mt-24">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* ব্র্যান্ড নেম */}
        <div>
          <h3 className="text-lg font-bold tracking-wider text-sky-400">SABBIR.DEV</h3>
          <p className="text-xs text-slate-500 mt-1">Building digital experiences that matter.</p>
        </div>

        {/* মডার্ন সোশ্যাল লিংক গ্রিড */}
        <div className="flex gap-4 text-sm font-medium">
          <a 
            href="https://github.com/sabbirhossain778" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-400 hover:border-sky-400/30 transition-all"
          >
            💻 GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/md-sabbir-hossain-dev" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-400 hover:border-sky-400/30 transition-all"
          >
            💼 LinkedIn
          </a>
          <a 
            href="https://www.facebook.com/share/14ZXerZM1bz/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-400 hover:border-sky-400/30 transition-all"
          >
            🌐 Facebook
          </a>
        </div>

        {/* কপিরাইট */}
        <div className="text-xs text-slate-500 md:text-right">
          © {new Date().getFullYear()} Sabbir Hossain. <br className="hidden md:block" /> All rights reserved.
        </div>

      </div>
    </footer>
  );
}