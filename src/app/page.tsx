import Image from "next/image";
import Navbar from "@/app/components/Navbar";

export default function Page() {
  return (
    <>
      <Navbar />

      {/* HOME */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 px-6"
      >
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl items-center">
          {/* LEFT IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/gm.jpg"
              alt="Profile"
              width={300}
              height={300}
              className="rounded-full border-4 border-white"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <h1 className="text-5xl font-bold mb-4">Ghulam Muhammad</h1>
            <h2 className="text-2xl mb-4">Next.js Developer</h2>
            <p className="text-lg">
              I build modern, fast and responsive web applications.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="min-h-screen flex items-center bg-gradient-to-r from-blue-600 via-cyan-500 to-green-500 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="text-lg mb-4">
            Passionate frontend developer focused on clean UI and UX.
          </p>
          <ul className="list-disc ml-6 text-lg space-y-2">
            <li>Next.js</li>
            <li>React</li>
            <li>Tailwind CSS</li>
            <li>JavaScript</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="min-h-screen bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 px-6 py-20"
      >
        <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-black/30 p-6 rounded-xl hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold mb-2">
                Project {item}
              </h3>
              <p>Next.js + Tailwind portfolio project.</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="min-h-screen flex items-center bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 px-6"
      >
        <div className="max-w-xl mx-auto w-full">
          <h2 className="text-4xl font-bold mb-6 text-center">
            Contact Me
          </h2>
          <form className="space-y-4">
            <input className="w-full p-3 rounded text-black" placeholder="Name" />
            <input className="w-full p-3 rounded text-black" placeholder="Email" />
            <textarea className="w-full p-3 rounded text-black" placeholder="Message" />
            <button className="w-full bg-pink-500 p-3 rounded font-semibold hover:bg-pink-600">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
