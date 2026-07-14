export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah",
      comment:
        "Excellent tutors! My son's Maths grades improved significantly.",
    },
    {
      name: "James",
      comment:
        "Very professional online classes with individual attention.",
    },
    {
      name: "Emily",
      comment:
        "Highly recommend Brit Wise Academy for UK curriculum students.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          What Parents Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-gray-50 rounded-xl shadow-lg p-6"
            >
              <p className="text-gray-600 italic">
                "{review.comment}"
              </p>

              <h3 className="mt-6 font-bold text-red-600">
                ⭐ {review.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}