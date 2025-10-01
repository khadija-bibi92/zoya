"use client";
import Image from "next/image";
import Link from "next/link";

export default function SkillBoost() {
  return (
    <main className="bg-gradient-to-b from-purple-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-purple-700 italic">🎓 SkillBoost</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-purple-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-purple-600">About</Link></li>
            <li><Link href="#courses" className="hover:text-purple-600">Courses</Link></li>
            <li><Link href="#contact" className="hover:text-purple-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Banner */}
      <section id="home" className="relative h-[70vh] flex items-center justify-center text-center text-white">
        <Image src="/banner.jpg" alt="SkillBoost Banner" layout="fill" objectFit="cover" className="z-[-1] brightness-75" />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">Upgrade Your Skills</h2>
          <p className="text-xl italic">Learn online courses, tutorials & get certified 📚</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-purple-700 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          SkillBoost is your online learning platform. We provide top courses in technology, business, and creativity.  
          Learn from experts, enhance your skills, and boost your career with flexible online classes.
        </p>
      </section>

      {/* 2 Pictures Section */}
      <section className="container mx-auto py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Image src="/a .jpg" alt="Courses" width={600} height={400} className="rounded-2xl shadow-lg" />
          <Image src="/b.jpg" alt="Students" width={600} height={400} className="rounded-2xl shadow-lg" />
        </div>
      </section>

      {/* Courses / Services Section */}
      <section id="courses" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-purple-700 mb-12">Our Popular Courses</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">💻 Web Development</h3>
            <p className="italic text-gray-700">Learn HTML, CSS, JavaScript, and modern frameworks like React & Next.js.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">📊 Data Science</h3>
            <p className="italic text-gray-700">Master Python, Machine Learning, and Data Visualization skills.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">🎨 Graphic Design</h3>
            <p className="italic text-gray-700">Enhance your creativity with Photoshop, Illustrator & Figma tools.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-purple-700 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Want to join SkillBoost? Contact us today and start your learning journey 🚀
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-purple-600 text-white w-full py-3 rounded-full hover:bg-purple-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-700 py-6 text-center text-white">
        <p className="italic">© 2025 SkillBoost. Learn & Grow 📘</p>
      </footer>
    </main>
  );
}
