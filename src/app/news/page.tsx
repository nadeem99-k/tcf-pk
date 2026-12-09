'use client';

import Image from "next/image";
import { useState } from "react";

// Add these interfaces at the top after imports
interface Update {
  title: string;
  date: string;
  category: string;
  image: string;
  summary: string;
  tag: string;
  deadline?: string;
}

interface BlogPost {
  title: string;
  author: string;
  date: string;
  category: string;
  image: string;
  excerpt: string;
  readTime: string;
}

export default function News() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  const latestUpdates = [
    {
      title: "Admissions Open for 2024-25",
      date: "March 15, 2024",
      category: "Admissions",
      image: "/school-background.jpg",
      summary: "Applications are now being accepted for the upcoming academic year. Early applicants will be given priority.",
      tag: "Important",
      deadline: "April 30, 2024"
    },
    {
      title: "New Computer Lab Inauguration",
      date: "March 10, 2024",
      category: "Facilities",
      image: "/computerlab.jpg",
      summary: "State-of-the-art computer lab with 30 new systems inaugurated to enhance digital learning.",
      tag: "New Facility"
    },
    {
      title: "Annual Sports Day 2024",
      date: "March 5, 2024",
      category: "Events",
      image: "/childernintcfven.jpg",
      summary: "Students showcased their athletic talents in various sports competitions.",
      tag: "Event"
    }
  ];

  const blogPosts = [
    {
      title: "Why Quality Education Matters",
      author: "Principal TCF Deutsche Campus",
      date: "March 12, 2024",
      category: "Education",
      image: "/classroom.jpg",
      excerpt: "Exploring the impact of quality education on rural community development...",
      readTime: "5 min read"
    },
    {
      title: "Student Success Story: From TCF to University",
      author: "Academic Coordinator",
      date: "March 8, 2024",
      category: "Success Stories",
      image: "/2boyswithtcfdress.jpg",
      excerpt: "Meet our alumni who secured scholarship for higher education...",
      readTime: "4 min read"
    }
  ];

  const NewsCard = ({ update, index }: { update: Update; index: number }) => (
    <div 
      key={index}
      className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 
                 animate-fade-in-up group relative overflow-hidden"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-blue-400/10 
                      opacity-0 group-hover:opacity-100 transition-all duration-500" />
      <div className="relative h-48 rounded-t-xl overflow-hidden">
        <Image
          src={update.image}
          alt={update.title}
          fill
          className="object-cover transform group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-blue-500 
                        text-white px-3 py-1 rounded-full text-sm animate-pulse-slow">
          {update.tag}
        </div>
      </div>
      <div className="p-6 relative">
        <div className="flex items-center mb-3">
          <span className="text-sm text-gray-500">{update.date}</span>
          <span className="mx-2">•</span>
          <span className="text-sm text-blue-600 font-medium">{update.category}</span>
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 
                       transition-colors duration-300">{update.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{update.summary}</p>
        {update.deadline && (
          <div className="flex items-center text-red-600 text-sm font-semibold">
            <span className="animate-pulse mr-2">⏰</span>
            Deadline: {update.deadline}
          </div>
        )}
      </div>
    </div>
  );

  const BlogPostCard = ({ post, index }: { post: BlogPost; index: number }) => (
    <div 
      key={index}
      className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 
                 animate-fade-in-up flex flex-col md:flex-row group relative overflow-hidden"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-blue-400/5 
                      opacity-0 group-hover:opacity-100 transition-all duration-500" />
      <div className="relative h-64 md:h-auto md:w-2/5 rounded-t-xl md:rounded-l-xl md:rounded-tr-none 
                      overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transform group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent 
                        opacity-0 group-hover:opacity-100 transition-all duration-500" />
      </div>
      <div className="p-6 md:w-3/5 relative">
        <div className="flex items-center mb-3">
          <span className="text-sm text-blue-600 font-medium">{post.category}</span>
          <span className="mx-2">•</span>
          <span className="text-sm text-gray-500">{post.readTime}</span>
        </div>
        <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 
                       transition-colors duration-300">{post.title}</h3>
        <p className="text-gray-600 mb-4">{post.excerpt}</p>
        <div className="flex items-center mt-auto">
          <div className="text-sm">
            <p className="font-semibold text-gray-800">{post.author}</p>
            <p className="text-gray-500">{post.date}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const NewsletterSection = () => (
    <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative">
        <h2 className="text-3xl font-bold mb-6 animate-fade-in-up hover:text-blue-100 transition-colors">
          Stay Updated
        </h2>
        <p className="text-xl mb-8 text-blue-100 animate-fade-in-up animate-delay-100">
          Subscribe to our newsletter for the latest updates and news
        </p>
        <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-4 animate-fade-in-up animate-delay-200">
          <input
            type="email"
            value={newsletterEmail}
            onChange={(e) => {
              setNewsletterEmail(e.target.value);
              if (subscribed) setSubscribed(false);
            }}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 
                     focus:ring-blue-400 hover:ring-2 hover:ring-blue-300 transition-all duration-300"
            required
          />
          <button
            type="submit"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold
                     hover:bg-blue-50 transform hover:scale-105 transition-all duration-300
                     shadow-lg hover:shadow-xl relative overflow-hidden group"
          >
            <span className="relative z-10">Subscribe</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-white 
                          opacity-0 group-hover:opacity-100 transition-all duration-500" />
          </button>
        </form>
        {subscribed && (
          <p className="mt-4 text-sm font-medium text-green-200">
            Thank you for subscribing to TCF campus updates!
          </p>
        )}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[300px] overflow-hidden">
        <Image
          src="/school-background.jpg"
          alt="TCF School News"
          fill
          className="object-cover brightness-50 scale-105 hover:scale-100 transition-all duration-1000"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 bg-black/30">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in">
            News & Updates
          </h1>
          <p className="text-xl text-center max-w-2xl animate-fade-in-up animate-delay-100">
            Stay informed about the latest happenings at TCF Deutsche Campus
          </p>
        </div>
      </div>

      {/* Latest Updates Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-gray-800 animate-fade-in-up">
            Latest Updates
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {latestUpdates.map((update, index) => (
              <NewsCard key={index} update={update} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-gray-800 animate-fade-in-up">
            Featured Articles
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <BlogPostCard key={index} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterSection />
    </div>
  );
} 