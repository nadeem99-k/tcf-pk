'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [userName, setUserName] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [cameraStatus, setCameraStatus] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const verifyAccess = async () => {
      try {
        const storedName = localStorage.getItem('userName');
        const storedRole = localStorage.getItem('userRole');
        const permission = localStorage.getItem('cameraPermission');

        if (!storedName || (permission !== 'granted' && permission !== 'unavailable')) {
          router.replace('/');
          return;
        }

        if (permission === 'granted' && navigator.permissions?.query) {
          try {
            const status = await navigator.permissions.query({ name: 'camera' as PermissionName });
            if (status.state === 'denied') {
              localStorage.removeItem('cameraPermission');
              router.replace('/');
              return;
            }
          } catch {
            // Some browsers do not support permissions.query for 'camera'
          }
        }

        if (!active) return;
        setUserName(storedName);
        setUserRole(storedRole);
        setCameraStatus(permission);
        setIsVerified(true);
      } catch {
        router.replace('/');
      }
    };

    verifyAccess();
    return () => {
      active = false;
    };
  }, [router]);

  if (!isVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="flex flex-col items-center gap-3 text-gray-600 dark:text-gray-300">
          <div className="h-8 w-8 rounded-full border-4 border-blue-600/30 border-t-blue-600 animate-spin" />
          <p className="text-sm font-medium">Verifying campus access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-[600px]">
        {/* Background Image */}
        <Image
          src="/school-background.jpg"
          alt="TCF School Building"
          fill
          className="object-cover brightness-50"
          priority
        />
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
          {userName && (
            <div className="mb-4 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-sm font-medium animate-fade-in flex items-center gap-2">
              <span>
                Welcome, {userName}{userRole ? ` • ${userRole.charAt(0).toUpperCase() + userRole.slice(1)}` : ''}
              </span>
              {cameraStatus === 'granted' && (
                <span className="px-2 py-0.5 rounded-full bg-green-500/80 text-white text-xs font-semibold">
                  📷 Camera Verified
                </span>
              )}
            </div>
          )}
          <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
            Welcome to TCF Deutsche Campus Razidero
          </h1>
          <p className="text-xl md:text-2xl text-center mb-8 max-w-2xl">
            Empowering rural communities through quality education and character building
          </p>
          <div className="flex gap-4">
            <Link
              href="/apply"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
            >
              Apply Now
            </Link>
            <Link
              href="/about"
              className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800 dark:text-white">
            Our Mission & Vision
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Our Mission</h3>
              <p className="text-gray-700 dark:text-gray-300">
                To provide quality education to the children of Razidero and surrounding areas, fostering academic excellence and character development in a nurturing environment.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4 text-blue-600 dark:text-blue-400">Our Vision</h3>
              <p className="text-gray-700 dark:text-gray-300">
                To become a leading educational institution in rural Sindh that transforms the local community through education, creating future leaders who drive positive change.
              </p>
            </div>
          </div>
          <p className="text-xl text-gray-600 mt-8 font-semibold">
            &ldquo;Education is not just learning of facts, but training of the mind to think&rdquo;
          </p>
        </div>
      </section>

      {/* Why Choose TCF Section */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
            Why Choose TCF?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Education",
                description: "Modern curriculum with focus on conceptual learning and practical skills",
                icon: "🎓"
              },
              {
                title: "Affordable Fees",
                description: "Quality education accessible to all through reasonable fee structure",
                icon: "💰"
              },
              {
                title: "Experienced Teachers",
                description: "Dedicated faculty with years of teaching excellence",
                icon: "👩‍🏫"
              },
              {
                title: "Smart Classes",
                description: "Digital learning environment with modern teaching tools",
                icon: "💻"
              },
              {
                title: "Sports Facilities",
                description: "Comprehensive sports and extracurricular activities",
                icon: "⚽"
              },
              {
                title: "Character Building",
                description: "Focus on moral values and personality development",
                icon: "🌟"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-blue-600 dark:text-blue-400">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="py-12 px-4 bg-blue-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-blue-800 dark:text-blue-400">Latest Announcements</h2>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-sm">
            <div className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">🎉 Admissions Open for 2025!</div>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Early admissions starting for TCF Deutsche Campus Razidero. Limited seats available.</p>
            <div className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">🏆 Annual Science Fair</div>
            <p className="text-gray-600 dark:text-gray-400">Join us at TCF Deutsche Campus Razidero for an exciting showcase of student projects.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800 dark:text-white">What Parents Say</h2>
          <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              &ldquo;TCF has transformed my child&apos;s approach to learning. The teachers are dedicated and the environment is nurturing.&rdquo;
            </p>
            <div className="font-semibold text-blue-600 dark:text-blue-400">- Parent of Class 5 Student</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join TCF?</h2>
          <p className="text-xl mb-8">Take the first step towards quality education for your child</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/apply"
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all hover:scale-105"
            >
              Apply for Admission
            </Link>
            <Link
              href="/donate"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all hover:scale-105"
            >
              Support Our Cause
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 