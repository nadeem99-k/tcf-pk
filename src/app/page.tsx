'use client';

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Role = 'student' | 'teacher' | 'principal';

export default function EntryPage() {
  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    router.prefetch('/main');
    try {
      const savedName = localStorage.getItem('userName');
      const savedRole = localStorage.getItem('userRole') as Role | null;
      if (savedName) setName(savedName);
      if (savedRole === 'student' || savedRole === 'teacher' || savedRole === 'principal') {
        setSelectedRole(savedRole);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    if (!selectedRole) {
      setErrorMessage("Please select your role first.");
      return;
    }
    if (!trimmedName) {
      setErrorMessage("Please enter your name to continue.");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const totalEntries = parseInt(localStorage.getItem('totalEntries') || '0', 10) + 1;
      const userEntriesKey = `entries_${trimmedName.toLowerCase().replace(/\s+/g, '_')}`;
      const userEntries = parseInt(localStorage.getItem(userEntriesKey) || '0', 10) + 1;

      localStorage.setItem('totalEntries', totalEntries.toString());
      localStorage.setItem(userEntriesKey, userEntries.toString());
      localStorage.setItem('userName', trimmedName);
      localStorage.setItem('userRole', selectedRole);
      localStorage.setItem('lastAccessTime', new Date().toISOString());
    } catch {
      // Proceed even if localStorage is unavailable
    }

    router.push("/main");
  };

  const roles: { id: Role; title: string; icon: string; description: string }[] = [
    { 
      id: 'student', 
      title: 'Student', 
      icon: '👨‍🎓',
      description: 'Access your class materials and assignments'
    },
    { 
      id: 'teacher', 
      title: 'Teacher', 
      icon: '👨‍🏫',
      description: 'Manage your classes and student progress'
    },
    { 
      id: 'principal', 
      title: 'Principal', 
      icon: '👨‍💼',
      description: 'Oversee school operations and performance'
    },
  ];

  return (
    <div className="min-h-screen relative">
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/school-background.jpg"
          alt="TCF School Building"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-white/90 dark:bg-gray-900/90" />
      </div>

      {/* Main Login Form */}
      <div className="relative min-h-screen flex items-center justify-center py-6">
        <div className="relative z-10 w-full max-w-xl mx-4 animate-fade-in-up">
          <div className="relative bg-white/95 dark:bg-gray-900/95 p-8 md:p-10 rounded-[2.5rem] shadow-2xl backdrop-blur-sm overflow-hidden border border-white/20 dark:border-gray-700/50">
            {/* Form Background Image */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="/enterpage.jpg"
                alt="TCF Students"
                fill
                className="object-cover opacity-5"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-white/20 dark:from-gray-900/50 dark:to-gray-900/20" />
            </div>

            <div className="relative z-10">
              <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-3 tracking-tight">
                Welcome to TCF
              </h1>
              <h2 className="text-xl font-medium text-center text-blue-600 dark:text-blue-400 mb-6">
                Deutsche Campus Razidero
              </h2>
              <p className="text-center text-gray-600 dark:text-gray-400 mb-10 max-w-md mx-auto">
                Please select your role and enter your name to continue
              </p>

              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                {/* Role Selection */}
                <div className="space-y-4">
                  <div className="flex flex-col gap-4">
                    {roles.map((role) => (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => {
                          setSelectedRole(role.id);
                          setErrorMessage(null);
                        }}
                        className={`p-5 rounded-2xl border-2 transition-all duration-300 flex items-center gap-6 group
                          ${selectedRole === role.id
                            ? 'border-blue-500 bg-blue-50/90 dark:bg-blue-900/50 scale-[1.02] transform shadow-lg'
                            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 bg-white/80 dark:bg-gray-900/80 hover:shadow-md hover:scale-[1.01]'
                          }`}
                      >
                        <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{role.icon}</span>
                        <div className="text-left flex-1">
                          <div className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-1">
                            {role.title}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {role.description}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Input */}
                <div className="space-y-2 pt-4">
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white/90 dark:bg-gray-800/90 dark:border-gray-700 dark:text-white text-center text-lg transition-all duration-300 hover:shadow-md"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {errorMessage && (
                  <p className="text-center text-sm font-medium text-red-600 dark:text-red-400">
                    {errorMessage}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!name.trim() || !selectedRole || isSubmitting}
                  className={`w-full py-5 rounded-2xl font-semibold text-lg transition-all duration-300 transform flex items-center justify-center gap-3
                    ${name.trim() && selectedRole && !isSubmitting
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                      : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                    }`}
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      <span>Entering Campus...</span>
                    </>
                  ) : (
                    <span>Enter Campus</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
