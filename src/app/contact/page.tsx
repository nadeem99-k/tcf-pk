'use client';

import Image from "next/image";
import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[300px] overflow-hidden">
        <Image
          src="/school-background.jpg"
          alt="TCF School Contact"
          fill
          className="object-cover brightness-50 scale-105 hover:scale-100 transition-all duration-1000"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 bg-black/30">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in hover:text-blue-100 transition-colors">
            Contact Us
          </h1>
          <p className="text-xl text-center max-w-2xl animate-fade-in-up animate-delay-100">
            We&apos;d love to hear from you
          </p>
        </div>
      </div>

      {/* Contact Information Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Address Card */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-all animate-fade-in-up 
                          transform hover:-translate-y-1 hover:bg-white duration-300">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-bold mb-2 text-blue-600">Our Location</h3>
              <p className="text-gray-600">
                TCF Deutsche Campus Razidero
                <br />
                Village Razidero, agra
                <br />
                District  khairpur
                <br />
                Sindh, Pakistan
              </p>
            </div>

            {/* Contact Details Card */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-all animate-fade-in-up animate-delay-100">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-xl font-bold mb-2 text-blue-600">Contact Details</h3>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold">Phone:</span> +92 3139183850
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Email:</span> razidero.campus@tcf.org.pk
              </p>
            </div>

            {/* Office Hours Card */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-all animate-fade-in-up animate-delay-200">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-bold mb-2 text-blue-600">Office Hours</h3>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold">Monday - Friday:</span>
                <br />
                8:00 AM - 2:30 PM
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Saturday:</span>
                <br />
                8:00 AM - 12:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white animate-fade-in-up">
            Send us a Message
          </h2>
          {sent ? (
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm text-center space-y-4">
              <div className="text-5xl">📩</div>
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                Message Sent!
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Thank you, <strong>{name}</strong>. We received your message and will reply to {email} soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName("");
                  setEmail("");
                  setSubject("");
                  setMessage("");
                }}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-sm animate-fade-in-up animate-delay-100">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 mb-2" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 border dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 
                               focus:ring-blue-200 transition-all duration-300 hover:border-blue-300"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 dark:text-gray-300 mb-2" htmlFor="subject">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2 border dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Enter subject"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 dark:text-gray-300 mb-2" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2 border dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Enter your message"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold 
                           hover:bg-blue-700 transform hover:scale-[1.02] transition-all
                           shadow-sm hover:shadow-md relative overflow-hidden
                           group"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 
                                transition-transform origin-left duration-500"></div>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 animate-fade-in-up">
            Find Us on Map
          </h2>
          <div className="rounded-lg overflow-hidden shadow-lg animate-fade-in-up animate-delay-100
                          transform hover:shadow-xl transition-all duration-500 hover:scale-[1.01]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.533766777352!2d68.32661827537772!3d25.25999977717271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c71ba4aa9c98f%3A0x3b8b2b7941e28bff!2sRazidero%2C%20Nawabshah%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1709494163043!5m2!1sen!2s"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
} 