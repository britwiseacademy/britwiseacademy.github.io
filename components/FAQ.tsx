export default function FAQ() {
  const faqs = [
    {
      question: "Do you offer a free demo class?",
      answer:
        "Yes. We offer a FREE one-to-one demo class before enrollment.",
    },
    {
      question: "Which curriculum do you teach?",
      answer:
        "We teach the UK Curriculum including AQA, Edexcel, OCR and Eduqas.",
    },
    {
      question: "Which year groups do you teach?",
      answer:
        "We provide tuition from Year 1 to Year 13.",
    },
    {
      question: "How are classes conducted?",
      answer:
        "All classes are conducted online as live one-to-one sessions with experienced tutors.",
    },
    {
      question: "How can I contact Brit Wise Academy?",
      answer:
        "You can contact us by WhatsApp, phone (+91 81475 90306) or email (britwiseacademy@gmail.com).",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Everything you need to know about Brit Wise Academy.
        </p>

        <div className="mt-12 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-white shadow-lg rounded-xl p-6"
            >
              <h3 className="text-xl font-bold text-blue-700">
                {faq.question}
              </h3>

              <p className="mt-3 text-gray-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}