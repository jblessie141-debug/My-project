import Image from "next/image";
import Nav from "./components/Nav";
import ProjectCard from "./components/ProjectCard";
import Footer from "./components/Footer";
import { projects } from "../lib/projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans">
      <Nav />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-bold">Hi, I'm Your Name.</h2>
            <p className="mt-4 text-zinc-700 dark:text-zinc-300">
              I'm a developer who builds beautiful, accessible web applications. I focus on
              performance, components and delightful UX.
            </p>

            <div className="mt-6 flex gap-4">
              <a href="#projects" className="px-4 py-2 bg-indigo-600 text-white rounded-md">See projects</a>
              <a href="#contact" className="px-4 py-2 border rounded-md">Contact me</a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-40 h-40 rounded-full overflow-hidden ring-2 ring-zinc-200 dark:ring-zinc-800">
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80"
                alt="Avatar"
                width={160}
                height={160}
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h3 className="text-2xl font-semibold">Selected projects</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>

        <section id="about" className="mt-12">
          <h3 className="text-2xl font-semibold">About</h3>
          <p className="mt-4 text-zinc-700 dark:text-zinc-300">
            I'm a software engineer with experience building web apps. I enjoy working on the
            intersection of design and engineering — crafting interfaces that feel polished and
            perform well for users.
          </p>
        </section>

        <section id="contact" className="mt-12">
          <h3 className="text-2xl font-semibold">Contact</h3>
          <p className="mt-4 text-zinc-700 dark:text-zinc-300">Email: <a href="mailto:you@example.com" className="underline">you@example.com</a></p>
        </section>

        <Footer />
      </main>
    </div>
  );
}
