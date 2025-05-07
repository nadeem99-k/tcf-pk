import Image from "next/image";

export default function About() {
  const teamMembers = [
    {
      name: "Ms. Sadaf Shaikh",
      role: "Principal",
      experience: "20+ years in education",
      image: "/team/principal.jpg", // Add these images to public/team folder
    },
    {
      name: "Mr. Tahmeer",
      role: "Vice Principal",
      experience: "15+ years in teaching",
      image: "/team/vice-principal.jpg",
    },
    // Add more team members as needed
  ];

  const successStories = [
    {
      name: "Sajjad Ali kalhoro",
      batch: "2018",
      achievement: "Software Engineer at Systems Ltd",
      quote: "TCF gave me the foundation I needed to pursue my dreams.",
      image: "/sajjad.jpg"
    },
    {
      name: "Aamir Ali kalhoro",
      batch: "2019",
      achievement: "Software Engineer at Systems Ltd",
      quote: "The quality education at TCF opened doors to endless possibilities.",
      image: "/aamir.jpg"
    },
    {
      name: "Nadeem Ali kalhoro",
      batch: "2019",
      achievement: "Software Engineer",
      quote: "The quality education at TCF opened doors to endless possibilities.",
      image: "/stupid.jpg"  // Updated image path
    },
    // Add more success stories as needed
  ];

  return (
    <div className="min-h-screen">
      {/* History Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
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
              <h2 className="text-2xl font-bold mb-4 text-blue-600">Our History</h2>
              <p className="text-gray-700 mb-4">
                Established in 1995, The Citizens Foundation (TCF) began with the mission 
                to provide quality education to underprivileged children. What started 
                with just five schools has now grown into a nationwide movement.
              </p>
              <p className="text-gray-700">
                Our school has been serving the community since 2005, transforming 
                lives through education and creating opportunities for thousands of students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800">Our Values</h2>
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
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-600">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg text-center">
                <div className="mb-4 relative mx-auto w-40 h-40">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="rounded-full object-cover"
                    sizes="(max-width: 768px) 160px, 160px"
                  />
                </div>
                <h3 className="text-xl font-bold text-blue-600">{member.name}</h3>
                <p className="text-gray-600 font-semibold">{member.role}</p>
                <p className="text-gray-500 text-sm">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Success Stories
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm flex gap-6">
                <div className="relative w-28 h-28 flex-shrink-0">
                  <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    className="rounded-full object-cover"
                    sizes="(max-width: 768px) 112px, 112px"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-600">{story.name}</h3>
                  <p className="text-gray-500">Batch of {story.batch}</p>
                  <p className="text-gray-700 font-semibold">{story.achievement}</p>
                  <p className="text-gray-600 mt-2 italic">&ldquo;{story.quote}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
} 