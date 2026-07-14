export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold text-blue-700 text-center">
          About Brit Wise Academy
        </h1>

        <p className="mt-8 text-lg text-gray-700 leading-8 text-center">
          Brit Wise Academy is dedicated to providing high-quality
          one-to-one online tuition for students following the UK curriculum.
          Our experienced tutors help students build confidence, improve
          academic performance, and achieve their full potential.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-blue-50 p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-blue-700">
              🎓 Qualified Tutors
            </h2>

            <p className="mt-4 text-gray-600">
              Experienced teachers with UK curriculum expertise.
            </p>
          </div>

          <div className="bg-red-50 p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              💻 Online Learning
            </h2>

            <p className="mt-4 text-gray-600">
              Interactive one-to-one live online classes.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-blue-700">
              ⭐ Student Success
            </h2>

            <p className="mt-4 text-gray-600">
              Helping students achieve excellent academic results.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}