import { motion, useScroll } from "framer-motion";
import { useState } from "react";

function App() {

  const { scrollYProgress } = useScroll();

  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    {
      title: "Prescription Medicines",
      icon: "💊"
    },
    {
      title: "Home Delivery",
      icon: "🚚"
    },
    {
      title: "Health Products",
      icon: "🩺"
    },
    {
      title: "Baby Care",
      icon: "🍼"
    },
    {
      title: "Diabetes Care",
      icon: "❤️"
    },
    {
      title: "Medical Equipment",
      icon: "🏥"
    },
  ];

  return (

    <div className="bg-white text-black scroll-smooth">

      {/* SCROLL PROGRESS BAR */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-green-500 origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-lg shadow-md z-50 px-10 py-5 flex justify-between items-center">

        <h1 className="text-3xl font-extrabold text-green-600">
          Perambur Pharmacy
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 font-semibold text-lg">

          <a
            href="#home"
            className="hover:text-green-600 hover:scale-110 transition duration-300"
          >
            Home
          </a>

          <a
            href="#services"
            className="hover:text-green-600 hover:scale-110 transition duration-300"
          >
            Services
          </a>

          <a
            href="#contact"
            className="hover:text-green-600 hover:scale-110 transition duration-300"
          >
            Contact
          </a>

        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white shadow-lg flex flex-col items-center gap-6 py-8 md:hidden">

            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="hover:text-green-600"
            >
              Home
            </a>

            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
              className="hover:text-green-600"
            >
              Services
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-green-600"
            >
              Contact
            </a>

          </div>
        )}

      </nav>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center text-white px-6 relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop')"
        }}
      >

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* FLOATING EFFECTS */}
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, 20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
          }}
          className="absolute w-96 h-96 bg-white/20 rounded-full blur-3xl top-10 left-10"
        />

        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
          }}
          className="absolute w-96 h-96 bg-blue-300/20 rounded-full blur-3xl bottom-10 right-10"
        />

        {/* HERO CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center z-10 max-w-5xl bg-black/40 backdrop-blur-md p-10 rounded-[40px] border border-white/20 shadow-2xl"
        >

          <h1 className="text-4xl md:text-8xl font-black leading-tight mb-8">

            Trusted Care <br />

            <span className="text-yellow-300">
              Perambur Pharmacy
            </span>

          </h1>

          <p className="text-xl md:text-2xl mb-10 text-white/90">
            Genuine Medicines • Fast Delivery • Expert Pharmacists
          </p>

          <div className="flex justify-center gap-5 flex-wrap">

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="bg-white text-green-600 px-10 py-4 rounded-full font-bold text-lg hover:scale-110 hover:bg-yellow-300 transition-all duration-300 shadow-2xl inline-block"
            >
              Order Medicines
            </a>

            <a
              href="#contact"
              className="bg-black text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-110 hover:bg-gray-800 transition-all duration-300 shadow-2xl inline-block"
            >
              Contact Us
            </a>

          </div>

        </motion.div>

      </section>

      {/* ABOUT */}
      <section className="py-28 px-6 bg-white">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center"
        >

          <div>

            <h2 className="text-5xl font-black mb-8 leading-tight">
              Your Health,
              <span className="text-green-600"> Our Priority</span>
            </h2>

            <p className="text-gray-600 text-lg leading-9">
              Perambur Pharmacy provides trusted healthcare solutions,
              genuine medicines, expert guidance, and fast delivery services
              for families across Chennai.
            </p>

          </div>

          <img
            src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop"
            alt="Pharmacy"
            className="rounded-3xl h-96 w-full object-cover shadow-2xl hover:scale-105 transition duration-500"
          />

        </motion.div>

      </section>

      {/* SERVICES */}
      <section id="services" className="bg-gray-100 py-28 px-6">

        <div className="text-center mb-20">

          <h2 className="text-6xl font-black mb-5">
            Our Services
          </h2>

          <p className="text-gray-600 text-xl">
            Premium healthcare support for everyone
          </p>

        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 md:p-10">

          {services.map((service, index) => (

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              key={index}
              className="group bg-white/80 backdrop-blur-lg border border-white/20 rounded-3xl p-12 shadow-xl hover:-translate-y-6 hover:rotate-1 hover:shadow-[0_20px_80px_rgba(34,197,94,0.5)] hover:bg-gradient-to-r hover:from-green-500 hover:to-blue-500 hover:text-white transition-all duration-700"
            >

              <div className="text-7xl mb-6 group-hover:scale-150 group-hover:rotate-12 transition duration-500">
                {service.icon}
              </div>

              <h3 className="text-3xl font-bold">
                {service.title}
              </h3>

            </motion.div>

          ))}

        </div>

      </section>

      {/* STATS */}
      <section className="py-28 bg-gradient-to-r from-green-700 via-emerald-600 to-blue-700 text-white relative overflow-hidden">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-center"
        >

          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-4xl md:text-6xl font-black mb-3 text-yellow-300">
              10K+
            </h1>

            <p className="text-xl">
              Happy Customers
            </p>
          </motion.div>

          <div>
            <h1 className="text-6xl font-black mb-3">
              5K+
            </h1>

            <p className="text-xl">
              Medicines
            </p>
          </div>

          <div>
            <h1 className="text-6xl font-black mb-3">
              15+
            </h1>

            <p className="text-xl">
              Years Experience
            </p>
          </div>

          <div>
            <h1 className="text-6xl font-black mb-3">
              24/7
            </h1>

            <p className="text-xl">
              Support
            </p>
          </div>

        </motion.div>

      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-28 px-6 bg-cover bg-center relative overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1580281657527-47f249e8f4df?q=80&w=1600&auto=format&fit=crop')"
        }}
      >

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* CONTACT BOX */}
        <div className="relative z-10 max-w-5xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-[40px] p-8 md:p-16 shadow-[0_20px_80px_rgba(59,130,246,0.5)] text-center overflow-hidden">

          <h2 className="text-5xl font-black mb-8">
            Contact Us
          </h2>

          <p className="text-xl mb-4">
            📍 Perambur, Chennai, Tamil Nadu
          </p>

          <p className="text-xl mb-4">
            📞 +91 8610241426
          </p>

          <p className="text-xl mb-10">
            ✉️ peramburpharmacy@gmail.com
          </p>

          <button className="bg-white text-green-600 px-10 py-4 rounded-full text-lg font-bold hover:scale-110 hover:bg-yellow-300 transition-all duration-300 shadow-xl">
            Call Now
          </button>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10 text-center">

        <h1 className="text-3xl font-bold mb-4">
          Perambur Pharmacy
        </h1>

        <p className="text-gray-400">
          © 2026 All Rights Reserved
        </p>

      </footer>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 transition z-50"
      >

        💬

      </a>

    </div>
  );
}

export default App;