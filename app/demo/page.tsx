"use client";

import { useState } from "react";

export default function DemoPage() {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [year, setYear] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendWhatsApp = () => {
    const text = `Hello Brit Wise Academy,

I would like to book a FREE Demo Class.

Student Name: ${studentName}
Parent Name: ${parentName}
Year: ${year}
Subject: ${subject}
Phone Number: ${phone}
Email: ${email}

Message:
${message}

Thank you.`;

    const url = `https://wa.me/918147590306?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <main className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-center text-blue-700">
          Book Your FREE Demo Class
        </h1>

        <p className="text-center text-gray-600 mt-3">
          Fill in the form below and send your request via WhatsApp.
        </p>

        <div className="grid md:grid-cols-2 gap-5 mt-10">

          <input
            type="text"
            placeholder="Student Name"
            className="border rounded-lg p-3"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Parent Name"
            className="border rounded-lg p-3"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Year (Example: Year 8)"
            className="border rounded-lg p-3"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />

          <input
            type="text"
            placeholder="Subject"
            className="border rounded-lg p-3"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="border rounded-lg p-3"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border rounded-lg p-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

        </div>

        <textarea
          placeholder="Message"
          className="border rounded-lg p-3 w-full mt-5 h-32"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={sendWhatsApp}
          className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg transition"
        >
          📱 Send Demo Request via WhatsApp
        </button>

      </div>
    </main>
  );
}