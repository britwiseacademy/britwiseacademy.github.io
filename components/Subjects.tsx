export default function Subjects() {
  const subjects = [
    "Mathematics",
    "English",
    "Biology",
    "Chemistry",
    "Physics",
    "11+ Preparation",
    "GCSE",
    "A-Level",
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Our Subjects
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Expert one-to-one online tuition following the UK curriculum.
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-12">
          {subjects.map((subject) => (
            <div
              key={subject}
              className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition"
            >
              <h3 className="text-xl font-bold text-red-600">
                {subject}
              </h3>

              <p className="mt-3 text-gray-600">
                Professional online tuition for all levels.
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}