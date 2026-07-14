export default function SubjectsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-blue-700 to-red-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">Our Subjects</h1>
          <p className="mt-4 text-xl">
            UK Curriculum | Year 1 – Year 13
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-bold text-blue-700">Mathematics</h2>
          <p className="mt-4 text-gray-600">
            KS1, KS2, KS3, GCSE & A-Level Mathematics.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-bold text-blue-700">English</h2>
          <p className="mt-4 text-gray-600">
            Reading, Writing, Grammar & Literature.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-bold text-blue-700">Science</h2>
          <p className="mt-4 text-gray-600">
            Biology, Chemistry & Physics.
          </p>
        </div>

      </section>
    </main>
  );
}