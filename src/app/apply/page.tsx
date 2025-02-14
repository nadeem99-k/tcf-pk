import Image from "next/image";

export default function Admissions() {
  const admissionSteps = [
    {
      title: "Form Submission",
      description: "Fill the online admission form or collect it from campus",
      icon: "📝",
      details: "Complete all required fields with accurate information"
    },
    {
      title: "Document Submission",
      description: "Submit all necessary documents",
      icon: "📋",
      details: "B-Form, previous academic records, passport size photographs"
    },
    {
      title: "Entrance Test",
      description: "Appear in admission test",
      icon: "✍️",
      details: "Basic Mathematics, English, and Urdu assessment"
    },
    {
      title: "Interview",
      description: "Parent and student interview",
      icon: "👥",
      details: "Brief meeting with school administration"
    }
  ];

  const feeStructure = [
    {
      grade: "Nursery - KG",
      monthlyFee: "1,500",
      annualFee: "5,000",
      admissionFee: "3,000"
    },
    {
      grade: "Class 1 - 5",
      monthlyFee: "2,000",
      annualFee: "6,000",
      admissionFee: "4,000"
    },
    {
      grade: "Class 6 - 8",
      monthlyFee: "2,500",
      annualFee: "7,000",
      admissionFee: "5,000"
    }
  ];

  const eligibilityCriteria = [
    {
      grade: "Nursery",
      age: "3-4 years",
      requirements: "Basic communication skills, toilet trained"
    },
    {
      grade: "KG",
      age: "4-5 years",
      requirements: "Basic numeracy and literacy concepts"
    },
    {
      grade: "Class 1",
      age: "5-6 years",
      requirements: "KG completion or equivalent"
    }
  ];

  return (
    <div className="min-h-screen dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-[400px]">
        <Image
          src="/school-background.jpg"
          alt="TCF School Admissions"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Admissions Open 2025
          </h1>
          <p className="text-xl text-center max-w-2xl">
            Join TCF Deutsche Campus Razidero for quality education and bright future
          </p>
        </div>
      </div>

      {/* How to Apply Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            How to Apply?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg text-center">
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-600 dark:text-blue-400">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{step.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Eligibility Criteria
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {eligibilityCriteria.map((criteria, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-blue-600">{criteria.grade}</h3>
                <p className="text-gray-700 mb-2">Age: {criteria.age}</p>
                <p className="text-gray-600">{criteria.requirements}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Fee Structure
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4">Grade Level</th>
                  <th className="px-6 py-4">Monthly Fee</th>
                  <th className="px-6 py-4">Annual Fee</th>
                  <th className="px-6 py-4">Admission Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {feeStructure.map((fee, index) => (
                  <tr key={index} className="text-gray-700 dark:text-gray-300">
                    <td className="px-6 py-4">{fee.grade}</td>
                    <td className="px-6 py-4">Rs. {fee.monthlyFee}</td>
                    <td className="px-6 py-4">Rs. {fee.annualFee}</td>
                    <td className="px-6 py-4">Rs. {fee.admissionFee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">
            * Fee structure is subject to change. Scholarships available for deserving students.
          </p>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Online Application Form
          </h2>
          <form className="bg-white p-8 rounded-lg shadow-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">Child&apos;s Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Date of Birth</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Applying for Grade</label>
                <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500">
                  <option>Select Grade</option>
                  <option>Nursery</option>
                  <option>KG</option>
                  <option>Class 1</option>
                  {/* Add more options */}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Parent&apos;s Contact</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-gray-700 mb-2">Address</label>
              <textarea
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
                rows={3}
                placeholder="Enter complete address"
              ></textarea>
            </div>

            <div className="mt-6">
              <label className="block text-gray-700 mb-2">Upload Documents</label>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">B-Form</p>
                  <input type="file" className="w-full" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Photograph</p>
                  <input type="file" className="w-full" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Submit Application
            </button>
          </form>
        </div>
      </section>
    </div>
  );
} 