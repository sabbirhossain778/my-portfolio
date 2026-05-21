export default function Contact() {
  return (
    <section id="contact" className="py-24 max-w-4xl mx-auto px-6 text-center space-y-6">
      <h2 className="text-4xl font-bold">Get In Touch</h2>
      <p className="text-slate-400 max-w-md mx-auto">
        তোমার কোনো প্রজেক্ট আইডিয়া থাকলে বা ফ্রিল্যান্স কাজের জন্য সরাসরি আমার ইমেইলে নক দিতে পারো।
      </p>
      <div className="pt-4">
        <a href="mailto:your-email@example.com" className="inline-block bg-gradient-to-r from-sky-400 to-indigo-500 hover:opacity-90 text-slate-950 font-bold px-8 py-4 rounded-2xl transition">
          Say Hello 👋
        </a>
      </div>
    </section>
  );
}