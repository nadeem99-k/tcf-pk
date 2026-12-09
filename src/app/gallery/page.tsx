import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  const galleryCategories = [
    {
      title: "School Life",
      description: "Daily activities and student life at TCF Deutsche Campus",
      images: [
        {
          src: "/2boyswithtcfdress.jpg",
          alt: "TCF Students in School Uniform",
          caption: "Our Students in TCF Uniform"
        },
        {
          src: "/tcfchildern.jpg",
          alt: "TCF Children",
          caption: "Happy Students at TCF"
        },
        {
          src: "/childernintcfven.jpg",
          alt: "Children in TCF Environment",
          caption: "Students Enjoying School Activities"
        }
      ]
    },
    {
      title: "Academic Facilities",
      description: "Modern learning spaces and technology integration",
      images: [
        {
          src: "/computerlab.jpg",
          alt: "Computer Laboratory",
          caption: "State-of-the-art Computer Lab"
        },
        {
          src: "/computerlab2.jpg",
          alt: "Students in Computer Lab",
          caption: "Digital Learning Environment"
        },
        {
          src: "/classroom.jpg",
          alt: "TCF Classroom",
          caption: "Modern Classroom Setup"
        }
      ]
    },
    {
      title: "Student Activities",
      description: "Learning and growing together",
      images: [
        {
          src: "/2girlsusingcomputer.jpg",
          alt: "Girls Using Computer",
          caption: "Technology Education"
        },
        {
          src: "/girlsusingcomputer.jpg",
          alt: "Digital Learning",
          caption: "Computer Skills Development"
        },
        {
          src: "/tcfsomeknowlanadge.jpg",
          alt: "Knowledge Sharing",
          caption: "Interactive Learning Sessions"
        }
      ]
    },
    {
      title: "Campus Views",
      description: "Our beautiful campus facilities",
      images: [
        {
          src: "/butifulviwei.jpg",
          alt: "Beautiful Campus View",
          caption: "TCF Campus Overview"
        },
        {
          src: "/tcfmention.jpg",
          alt: "TCF Facilities",
          caption: "School Infrastructure"
        },
        {
          src: "/childern.jpg",
          alt: "Children at Campus",
          caption: "Students in Campus Environment"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Enhanced with zoom effect */}
      <div className="relative h-[400px] overflow-hidden">
        <Image
          src="/butifulviwei.jpg"
          alt="TCF School Campus"
          fill
          className="object-cover brightness-50 scale-105 hover:scale-100 transition-transform duration-700"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 bg-black bg-opacity-30">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in">
            Our School Gallery
          </h1>
          <p className="text-xl text-center max-w-2xl animate-fade-in-up animate-delay-200">
            Glimpses of life at TCF Deutsche Campus Razidero
          </p>
        </div>
      </div>

      {/* Gallery Sections - Enhanced hover effects and animations */}
      {galleryCategories.map((category, index) => (
        <section
          key={index}
          className={`py-16 px-4 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800 hover:text-blue-600 transition-colors animate-fade-in-up">
              {category.title}
            </h2>
            <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto animate-fade-in-up animate-delay-100">
              {category.description}
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {category.images.map((image, idx) => (
                <div 
                  key={idx} 
                  className={`group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 animate-scale-in animate-delay-${idx * 100}`}
                >
                  <div className="relative h-72 w-full overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-90"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-white text-sm font-medium">
                          {image.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section - Enhanced with gradient and hover effects */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 hover:text-blue-100 transition-colors animate-fade-in-up">
            Visit Our Campus
          </h2>
          <p className="text-xl mb-8 text-blue-100 animate-fade-in-up animate-delay-100">
            Experience the vibrant learning environment at TCF Deutsche Campus Razidero
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold 
                     hover:bg-blue-50 hover:scale-105 transform transition-all duration-300 
                     shadow-lg hover:shadow-xl animate-scale-in animate-delay-200"
          >
            Schedule a Visit
          </Link>
        </div>
      </section>
    </div>
  );
} 