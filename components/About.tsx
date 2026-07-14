export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-blue-700">
          Welcome to Brit Wise Academy
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          Brit Wise Academy provides high-quality one-to-one online tuition for
          students following the UK curriculum from Year 1 to Year 13.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-blue-50 p-6 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-blue-700">
              🎓 Expert Tutors
            </h3>
            <p className="mt-3 text-gray-600">
              Qualified and experienced UK curriculum tutors.
            </p>
          </div>

          <div className="bg-red-50 p-6 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-red-600">
              💻 Live Online Classes
            </h3>
            <p className="mt-3 text-gray-600">
              Interactive one-to-one online learning.
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-blue-700">
              ⭐ Student Success
            </h3>
            <p className="mt-3 text-gray-600">
              Helping students achieve excellent academic results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}