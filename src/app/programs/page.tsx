import Image from "next/image";

export default function Programs() {
  const subjects = [
    {
      level: "Primary (Grade 1-5)",
      description: "Building strong foundations through core subjects",
      subjects: [
        { name: "English", icon: "📚" },
        { name: "Mathematics", icon: "🔢" },
        { name: "Urdu", icon: "📖" },
        { name: "Science", icon: "🔬" },
        { name: "Islamiat", icon: "☪️" },
        { name: "Social Studies", icon: "🌍" },
      ]
    },
    {
      level: "Middle (Grade 6-8)",
      description: "Advanced concepts and analytical thinking",
      subjects: [
        { name: "English Literature & Language", icon: "📚" },
        { name: "Advanced Mathematics", icon: "➗" },
        { name: "Physics", icon: "⚡" },
        { name: "Chemistry", icon: "🧪" },
        { name: "Biology", icon: "🔬" },
        { name: "Computer Science", icon: "💻" },
        { name: "Pakistan Studies", icon: "🇵🇰" },
      ]
    }
  ];

  const activities = [
    {
      category: "Sports",
      activities: [
        { name: "Cricket", icon: "🏏" },
        { name: "Football", icon: "⚽" },
        { name: "Badminton", icon: "🏸" },
        { name: "Athletics", icon: "🏃‍♂️" }
      ]
    },
    {
      category: "Clubs",
      activities: [
        { name: "Science Club", icon: "🔬" },
        { name: "Debate Club", icon: "🎭" },
        { name: "Art Club", icon: "🎨" },
        { name: "Eco Club", icon: "🌱" }
      ]
    },
    {
      category: "Events",
      activities: [
        { name: "Annual Science Fair", icon: "🔬" },
        { name: "Sports Day", icon: "🏆" },
        { name: "Literary Week", icon: "📚" },
        { name: "Cultural Day", icon: "🎭" }
      ]
    }
  ];

  const learningMethods = [
    {
      title: "Smart Classrooms",
      description: "Interactive digital boards and multimedia learning",
      icon: "💻",
      features: ["Digital Content", "Interactive Learning", "Visual Learning"]
    },
    {
      title: "Practical Labs",
      description: "Hands-on experience in science and computer labs",
      icon: "🧪",
      features: ["Science Experiments", "Computer Practice", "Research Projects"]
    },
    {
      title: "Project-Based Learning",
      description: "Learning through real-world projects and applications",
      icon: "📝",
      features: ["Group Projects", "Research Work", "Presentations"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[400px]">
        <Image
          src="/school-background.jpg"
          alt="TCF School Programs"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Academic Programs & Curriculum
          </h1>
          <p className="text-xl text-center max-w-2xl">
            Comprehensive education focusing on academic excellence and personal growth
          </p>
        </div>
      </div>

      {/* Subjects Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Our Curriculum
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {subjects.map((level, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-2xl font-bold mb-4 text-blue-600">{level.level}</h3>
                <p className="text-gray-600 mb-6">{level.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  {level.subjects.map((subject, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700">
                      <span>{subject.icon}</span>
                      <span>{subject.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Methods */}
      <section id="learning-methods" className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Learning Methods
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {learningMethods.map((method, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">{method.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-600">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <ul className="space-y-2">
                  {method.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-600 flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Extracurricular Activities
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {activities.map((category, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-2xl font-bold mb-6 text-blue-600">{category.category}</h3>
                <div className="space-y-4">
                  {category.activities.map((activity, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-gray-700">
                      <span className="text-2xl">{activity.icon}</span>
                      <span>{activity.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
} 