import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-800 via-blue-700 to-red-600 text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>

            <div className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🇬🇧 UK Curriculum | Year 1 – Year 13
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Brit Wise Academy
            </h1>

            <p className="mt-6 text-2xl font-semibold">
              Personalized 1-to-1 Online Tuition
            </p>

            <p className="mt-4 text-lg text-gray-100 leading-8">
              Expert tutors for Mathematics, English, Science,
              GCSE, A-Level and 11+ preparation.
            </p>

            <div className="mt-4 text-lg">
              ✔ Qualified Tutors
              <br />
              ✔ Live Interactive Classes
              <br />
              ✔ Flexible Timings
              <br />
              ✔ Affordable Fees
            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="https://wa.me/918147590306?text=Hello%20Brit%20Wise%20Academy!%20I%20would%20like%20to%20book%20a%20FREE%20Demo%20Class."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition"
              >
                📅 Book Free Demo
              </a>

              <a
                href="/contact"
                className="border-2 border-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-blue-700 transition"
              >
                📞 Contact Us
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center">

            <div className="bg-white rounded-3xl shadow-2xl p-8">

              <Image
                src="/logo.png"
                alt="Brit Wise Academy Logo"
                width={280}
                height={280}
                priority
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}