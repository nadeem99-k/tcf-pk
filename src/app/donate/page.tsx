'use client';

import Image from "next/image";
import { useState } from "react";

export default function Donate() {
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [amount, setAmount] = useState("5000");
  const [paymentMethod, setPaymentMethod] = useState("EasyPaisa");
  const [donated, setDonated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim() || !amount) return;
    setDonated(true);
  };
  const impactStats = [
    {
      number: "500+",
      label: "Students Educated",
      icon: "👨‍🎓"
    },
    {
      number: "30+",
      label: "Teachers Employed",
      icon: "👩‍🏫"
    },
    {
      number: "100%",
      label: "Transparency",
      icon: "✨"
    }
  ];

  const donationUsage = [
    {
      title: "Education Materials",
      description: "Books, stationery, and learning resources",
      icon: "📚",
      percentage: "40%"
    },
    {
      title: "Infrastructure",
      description: "Maintenance and facility improvements",
      icon: "🏫",
      percentage: "30%"
    },
    {
      title: "Teacher Training",
      description: "Professional development programs",
      icon: "👩‍🏫",
      percentage: "30%"
    }
  ];

  const paymentMethods = [
    {
      name: "EasyPaisa",
      icon: "💳",
      accountNo: "03454674656"
    },
    {
      name: "JazzCash",
      icon: "📱",
      accountNo: "03454674656"
    },
    {
      name: "Bank Transfer",
      icon: "🏦",
      accountDetails: {
        accountTitle: "TCF Deutsche Campus Razidero",
        iban: "PK36MEZN0001234567891011",
        bank: "Meezan Bank"
      }
    },
    {
      name: "Credit Card",
      icon: "💳",
      providers: ["Visa", "Mastercard"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <Image
          src="/school-background.jpg"
          alt="TCF School Donations"
          fill
          className="object-cover brightness-50 scale-105 hover:scale-100 transition-all duration-1000"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 bg-black/30">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in">
            Support Our Cause
          </h1>
          <p className="text-xl text-center max-w-2xl animate-fade-in-up animate-delay-100">
            Your donation helps us provide quality education to underprivileged children
          </p>
        </div>
      </div>

      {/* Impact Stats */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} 
                   className="bg-gray-50 p-8 rounded-lg text-center transform hover:-translate-y-1 
                            transition-all duration-300 animate-fade-in-up hover:shadow-lg">
                <div className="text-5xl mb-4 animate-pulse-slow">{stat.icon}</div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Usage Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 animate-fade-in-up">
            How Your Donation Helps
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {donationUsage.map((item, index) => (
              <div key={index} 
                   className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md 
                            transition-all animate-fade-in-up animate-delay-100">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-600">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: item.percentage }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">{item.percentage} of donations</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white animate-fade-in-up">
            Make a Donation
          </h2>
          {donated ? (
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center space-y-4">
              <div className="text-5xl">💝</div>
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                Thank You for Your Pledge!
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Dear <strong>{donorName}</strong>, thank you for pledging <strong>Rs. {parseInt(amount, 10).toLocaleString()}</strong> via <strong>{paymentMethod}</strong>. Please follow the payment instructions below to complete your transfer.
              </p>
              <button
                type="button"
                onClick={() => setDonated(false)}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Make Another Donation
              </button>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg animate-fade-in-up animate-delay-100">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2" htmlFor="name">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full px-4 py-2 border dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 
                           focus:ring-2 focus:ring-blue-200 transition-all duration-300"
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
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full px-4 py-2 border dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 
                           transition-colors"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>
            <div className="mb-8">
              <label className="block text-gray-700 dark:text-gray-300 mb-4 text-lg font-semibold">
                Select Amount
              </label>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {["1000", "5000", "10000", "25000", "50000", "100000"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className={`py-3 px-4 border-2 border-blue-600 rounded-lg 
                             transition-all duration-300 font-semibold transform hover:scale-105 hover:shadow-md
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                               amount === preset
                                 ? 'bg-blue-600 text-white'
                                 : 'text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white'
                             }`}
                  >
                    Rs. {parseInt(preset).toLocaleString()}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min="100"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 dark:border-gray-700 dark:bg-gray-900 dark:text-white rounded-lg focus:outline-none focus:border-blue-500 
                         transition-all duration-300 hover:border-blue-400 text-lg"
                placeholder="Enter custom amount"
              />
            </div>
            <div className="mb-8">
              <label className="block text-gray-700 dark:text-gray-300 mb-4 text-lg font-semibold">
                Payment Method
              </label>
              <div className="grid md:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="relative group"
                  >
                    <input
                      type="radio"
                      name="payment"
                      id={method.name}
                      checked={paymentMethod === method.name}
                      onChange={() => setPaymentMethod(method.name)}
                      className="peer hidden"
                    />
                    <label
                      htmlFor={method.name}
                      className="flex items-center p-4 border-2 dark:border-gray-700 rounded-lg cursor-pointer
                               hover:border-blue-500 transition-all duration-300
                               peer-checked:border-blue-600 peer-checked:bg-blue-50 dark:peer-checked:bg-blue-900/30
                               hover:shadow-md"
                    >
                      <span className="text-2xl mr-3 group-hover:scale-110 transition-transform">
                        {method.icon}
                      </span>
                      <div>
                        <p className="font-semibold dark:text-white">{method.name}</p>
                        {method.accountNo && (
                          <p className="text-sm text-gray-600 dark:text-gray-300">Account: {method.accountNo}</p>
                        )}
                        {method.accountDetails && (
                          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                            <p>IBAN: {method.accountDetails.iban}</p>
                            <p>Bank: {method.accountDetails.bank}</p>
                          </div>
                        )}
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg 
                       font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transform 
                       hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl
                       relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center">
                Donate Now
                <span className="ml-2 group-hover:rotate-12 transition-transform">💝</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 
                          transform scale-x-0 group-hover:scale-x-100 
                          transition-transform origin-left duration-500"></div>
            </button>
          </form>
          )}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 animate-fade-in-up">
            Your Donation is Secure
          </h2>
          <p className="text-gray-600 mb-8 animate-fade-in-up animate-delay-100">
            We ensure 100% of your donation goes directly to supporting education at TCF Deutsche Campus Razidero
          </p>
          <div className="flex justify-center gap-8">
            <div className="text-4xl animate-pulse-slow">🔒</div>
            <div className="text-4xl animate-pulse-slow">✨</div>
            <div className="text-4xl animate-pulse-slow">💝</div>
          </div>
        </div>
      </section>

      {/* Add a new section for payment instructions */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 animate-fade-in-up">
            Payment Instructions
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300
                          transform hover:-translate-y-1 animate-fade-in-up animate-delay-100">
              <h3 className="text-xl font-bold mb-4 text-blue-600">Mobile Payment</h3>
              <ol className="list-decimal list-inside space-y-3 text-gray-600">
                <li>Open your EasyPaisa/JazzCash app</li>
                <li>Select &quot;Send Money&quot;</li>
                <li>Enter our account number</li>
                <li>Enter donation amount</li>
                <li>Confirm payment</li>
              </ol>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300
                          transform hover:-translate-y-1 animate-fade-in-up animate-delay-200">
              <h3 className="text-xl font-bold mb-4 text-blue-600">Bank Transfer</h3>
              <ol className="list-decimal list-inside text-gray-600">
                <li>Log in to your bank&apos;s online banking</li>
                <li>Select &quot;International Transfer&quot;</li>
                <li>Enter our IBAN number</li>
                <li>Enter donation amount</li>
                <li>Add reference: &quot;TCF Donation&quot;</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 