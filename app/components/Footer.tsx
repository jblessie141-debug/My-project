export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 mt-12">
      <div className="max-w-4xl mx-auto py-6 px-4 text-sm text-zinc-600 dark:text-zinc-400 flex justify-between">
        <div>© {new Date().getFullYear()} Your Name</div>
        <div className="space-x-4">
          <a href="#" className="hover:underline">GitHub</a>
          <a href="#" className="hover:underline">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
