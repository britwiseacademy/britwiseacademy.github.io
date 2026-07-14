export default function Stats() {
  const stats = [
    {
      number: "500+",
      title: "Students Taught",
    },
    {
      number: "20+",
      title: "Expert Tutors",
    },
    {
      number: "98%",
      title: "Success Rate",
    },
    {
      number: "5+",
      title: "Years Experience",
    },
  ];

  return (
    <section className="bg-blue-700 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item) => (
            <div key={item.title}>
              <h2 className="text-5xl font-extrabold">
                {item.number}
              </h2>

              <p className="mt-3 text-lg">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}