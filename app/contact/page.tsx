export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-red-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            Contact Brit Wise Academy
          </h1>

          <p className="mt-4 text-xl">
            We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-3xl mb-4">📞</h2>
            <h3 className="text-2xl font-bold text-blue-700">
              WhatsApp
            </h3>

            <p className="mt-4">
              +91 81475 90306
            </p>

            <a
              href="https://wa.me/918147590306"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              Chat Now
            </a>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-3xl mb-4">📧</h2>

            <h3 className="text-2xl font-bold text-red-600">
              Email
            </h3>

            <p className="mt-4 break-all">
              britwiseacademy@gmail.com
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-3xl mb-4">🎓</h2>

            <h3 className="text-2xl font-bold text-blue-700">
              Courses
            </h3>

            <p className="mt-4">
              Year 1 – Year 13
            </p>

            <p>
              UK Curriculum
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}