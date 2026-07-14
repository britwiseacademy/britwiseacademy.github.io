import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Brit Wise Academy Logo"
            width={60}
            height={60}
          />

          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Brit Wise Academy
            </h1>
            <p className="text-sm text-gray-500">
              Learn Smart • Achieve More
            </p>
          </div>
        </div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">

          <a
            href="/"
            className="hover:text-red-600 transition"
          >
            Home
          </a>

          <a
            href="/about"
            className="hover:text-red-600 transition"
          >
            About
          </a>

          <a
            href="/subjects"
            className="hover:text-red-600 transition"
          >
            Subjects
          </a>
          <a href="/demo" className="hover:text-red-600 transition">
  Demo Booking
</a>

          <a
            href="/contact"
            className="hover:text-red-600 transition"
          >
            Contact
          </a>

          <a
            href="https://wa.me/918147590306?text=Hello%20Brit%20Wise%20Academy!%20I%20would%20like%20to%20book%20a%20FREE%20Demo%20Class."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Book Demo
          </a>

        </div>

      </div>
    </nav>
  );
}