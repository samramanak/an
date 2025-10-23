"use client";
import Image from "next/image";

export default function AnimalWorld() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-100 to-emerald-200 font-sans text-gray-800">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 bg-white/80 backdrop-blur-md shadow-md sticky top-0">
        <h1 className="text-2xl md:text-3xl font-extrabold text-emerald-700">
          🐾 Animal World
        </h1>
        <ul className="hidden md:flex gap-6 font-medium">
          <li><a href="#home" className="hover:text-emerald-600">Home</a></li>
          <li><a href="#about" className="hover:text-emerald-600">About</a></li>
          <li><a href="#gallery" className="hover:text-emerald-600">Gallery</a></li>
          <li><a href="#contact" className="hover:text-emerald-600">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-green-300 to-blue-300"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Welcome to Animal World
        </h2>
        <p className="mt-4 text-white/90 max-w-2xl">
          Explore the beauty of wildlife — where every creature tells a story.
        </p>
        <div className="mt-6">
          <Image
            src="/l.jpg"
            alt="Lion"
            width={250}
            height={200}
            className="rounded-xl shadow-lg hover:scale-105 transition"
          />
        </div>
        <p className="mt-4 text-white font-semibold">Created by <span className="text-yellow-200">Samra Manak</span></p>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 md:px-20 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-3xl font-bold text-emerald-700">About Us</h3>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Animal World is a student project made to celebrate wildlife.
              It brings together beautiful images, interesting facts, and a
              gentle design to make learning about animals fun.
            </p>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>• Colorful one-page design</li>
              <li>• Smooth animations and hover effects</li>
              <li>• Tailwind CSS + TypeScript + Next.js</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Image
              src="/p.jpg"
              alt="Animal 1"
              width={300}
              height={200}
              className="rounded-lg shadow-md hover:scale-105 transition"
            />
            <Image
              src="/c.jpg"
              alt="Animal 2"
              width={300}
              height={200}
              className="rounded-lg shadow-md hover:scale-105 transition"
            />
            <Image
              src="/h.jpg"
              alt="Animal 3"
              width={300}
              height={200}
              className="rounded-lg shadow-md hover:scale-105 transition"
            />
            <Image
              src="/s.jpg"
              alt="Animal 4"
              width={300}
              height={200}
              className="rounded-lg shadow-md hover:scale-105 transition"
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-6 bg-gradient-to-r from-sky-300 to-green-300 text-white">
        <h3 className="text-3xl font-bold text-center">Gallery</h3>
        <p className="text-center mt-2 text-white/90">Hover to zoom in on your favorite animals!</p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {["k", "df", "m", "b", "pl", "f"].map((name, i) => (
            <Image
              key={i}
              src={`/${name}.jpg`}
              alt={name}
              width={400}
              height={300}
              className="rounded-xl shadow-lg hover:scale-105 transition"
            />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white text-center">
        <h3 className="text-3xl font-bold text-emerald-700">Contact Us</h3>
        <p className="mt-2 text-gray-700">We’d love to hear your thoughts!</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message Sent! (Demo form)");
          }}
          className="mt-6 max-w-md mx-auto grid gap-3"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            className="p-3 rounded-md border border-gray-300"
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            className="p-3 rounded-md border border-gray-300"
          />
          <textarea
            rows={4}
            placeholder="Message"
            className="p-3 rounded-md border border-gray-300"
          />
          <button
            type="submit"
            className="mt-2 bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition"
          >
            Send
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-white bg-emerald-700">
        © {new Date().getFullYear()} Animal World | Created by Samra Manak
      </footer>
    </main>
  );
}
