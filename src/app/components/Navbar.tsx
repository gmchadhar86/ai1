export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-md">
      <div className="flex justify-center gap-8 py-4 font-semibold">
        <a href="#home" className="hover:text-pink-400">Home</a>
        <a href="#about" className="hover:text-pink-400">About</a>
        <a href="#projects" className="hover:text-pink-400">Projects</a>
        <a href="#contact" className="hover:text-pink-400">Contact</a>
      </div>
    </nav>
  );
}
