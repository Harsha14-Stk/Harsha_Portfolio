"use client";

import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const phoneNumber = "917892074124"; // Your WhatsApp number (country code + number)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `*New Portfolio Contact*%0A%0A
👤 Name: ${form.name}%0A
📧 Email: ${form.email}%0A%0A
💬 Message:%0A${form.message}`;

    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">

      {/* Contact Card */}
      <div className="bg-panel border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6">Contact Details</h2>

        <div className="space-y-5">

          <div>
            <p className="text-textDim text-sm">Email</p>
            <a
              href="mailto:harsharp532@gmail.com"
              className="text-accent hover:underline"
            >
              harsharp532@gmail.com
            </a>
          </div>

          <div>
            <p className="text-textDim text-sm">Phone</p>
            <a
              href="tel:+917892074124"
              className="text-accent hover:underline"
            >
              +91 78920 74124
            </a>
          </div>

          <div>
            <p className="text-textDim text-sm">Location</p>
               <p>Mysuru, Karnataka, India</p>
          </div>

          <div>
            <p className="text-textDim text-sm">LinkedIn</p>
            <a
              href="https://linkedin.com/in/harsharp-stk14"
              target="_blank"
              className="text-accent hover:underline"
            >
              linkedin.com/in/harsharp-stk14
            </a>
          </div>

          <div>
            <p className="text-textDim text-sm">GitHub</p>
            <a
              href="https://github.com/Harsha14-Stk"
              target="_blank"
              className="text-accent hover:underline"
            >
              github.com/Harsha14-Stk
            </a>
          </div>

        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-panel border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6">Send a Message</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full bg-bg border border-border rounded-md p-3"
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full bg-bg border border-border rounded-md p-3"
          />

          <textarea
            placeholder="Your Message"
            required
            rows={6}
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            className="w-full bg-bg border border-border rounded-md p-3 resize-none"
          />

          <button
            type="submit"
            className="bg-accent text-black px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
          >
            Send
          </button>

        </form>
      </div>
    </div>
  );
}