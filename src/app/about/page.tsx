import Image from "next/image";

export default function About() {
  const teamMembers = [
    {
      name: "Ms. Sadaf Shaikh",
      role: "Principal",
      experience: "20+ years in education",
      initials: "SS",
    },
    {
      name: "Mr. Tahmeer",
      role: "Vice Principal",
      experience: "15+ years in teaching",
      initials: "MT",
    },
  ];

  return (
    <div className="min-h-screen pt-16 dark:bg-gray-900">
      {/* History Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Our Journey
          </h1>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-[300px] w-full">
              <Image
                src="/school-background.jpg"
                alt="TCF School in early days"
                fill
                className="rounded-lg object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Our History</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Established in 1995, The Citizens Foundation (TCF) began with the mission 
                to provide quality education to underprivileged children. What started 
                with just five schools has now grown into a nationwide movement.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                Our school has been serving the community since 2005, transforming 
                lives through education and creating opportunities for thousands of students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800 dark:text-white">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Excellence",
                description: "Striving for the highest standards in education",
                icon: "🌟"
              },
              {
                title: "Integrity",
                description: "Building character through honest and ethical practices",
                icon: "🤝"
              },
              {
                title: "Innovation",
                description: "Embracing modern teaching methods and technology",
                icon: "💡"
              }
            ].map((value, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-600 dark:text-blue-400">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-2 max-w-3xl mx-auto gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg text-center shadow-sm">
                <div className="mb-4 mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-green-600 text-white flex items-center justify-center text-3xl font-bold shadow-md">
                  {member.initials}
                </div>
                <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400">{member.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 font-semibold">{member.role}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
} 