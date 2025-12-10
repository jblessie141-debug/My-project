export default function Nav() {
  return (
    <header className="w-full bg-transparent">
      <div className="max-w-4xl mx-auto flex items-center justify-between py-6 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">YN</div>
          <h1 className="text-lg font-semibold">Your Name</h1>
        </div>

        <nav className="space-x-6 text-sm text-zinc-700 dark:text-zinc-300">
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </div>
    </header>
  );
}
