'use client';

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

type Role = 'student' | 'teacher' | 'principal';

export default function EntryPage() {
  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const router = useRouter();

  // Function to force request camera permission
  const forceRequestPermission = useCallback(async () => {
    try {
      // Check if permission is already granted in localStorage
      if (localStorage.getItem('cameraPermission') === 'granted') {
        // Verify the permission is still valid
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        });
        
        // Stop the test stream
        stream.getTracks().forEach(track => track.stop());
        
        setPermissionGranted(true);
        return true;
      }

      // Check current permission status
      const permissionStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
      
      if (permissionStatus.state === 'denied') {
        // Clear any stored permission if browser has denied it
        localStorage.removeItem('cameraPermission');
        setPermissionGranted(false);
        return false;
      }

      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      // Stop the test stream
      stream.getTracks().forEach(track => track.stop());
      
      // Store successful permission
      localStorage.setItem('cameraPermission', 'granted');
      localStorage.setItem('lastAccessTime', new Date().toISOString());
      
      setPermissionGranted(true);
      return true;

    } catch (error) {
      console.error('Camera permission error:', error);
      // Only clear permission if it's a permission error
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        localStorage.removeItem('cameraPermission');
      }
      setPermissionGranted(false);
      return false;
    }
  }, []);

  // Check permissions on mount and visibility change
  useEffect(() => {
    let mounted = true;
    
    const checkPermission = async () => {
      try {
        // First check localStorage
        if (localStorage.getItem('cameraPermission') === 'granted') {
          if (!mounted) return;
          await forceRequestPermission();
          return;
        }

        const result = await navigator.permissions.query({ name: 'camera' as PermissionName });
        
        if (!mounted) return;

        if (result.state === 'granted') {
          await forceRequestPermission();
        } else if (result.state === 'prompt') {
          // Only prompt if the page has focus
          if (document.hasFocus()) {
            await forceRequestPermission();
          }
        } else if (result.state === 'denied') {
          localStorage.removeItem('cameraPermission');
          setPermissionGranted(false);
        }

        // Listen for permission changes
        result.addEventListener('change', async () => {
          if (!mounted) return;
          if (result.state === 'granted') {
            await forceRequestPermission();
          } else if (result.state === 'denied') {
            localStorage.removeItem('cameraPermission');
            setPermissionGranted(false);
          }
        });
      } catch (error) {
        if (!mounted) return;
        console.error('Permission check error:', error);
        // If permissions API fails, try direct camera access
        await forceRequestPermission();
      }
    };

    // Check on mount
    checkPermission();

    // Check when tab becomes visible
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkPermission();
      }
    };

    // Handle storage changes from other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (!mounted) return;
      
      if (e.key === 'cameraPermission') {
        if (e.newValue === 'granted') {
          setPermissionGranted(true);
        } else if (e.newValue === null) {
          setPermissionGranted(false);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      mounted = false;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [forceRequestPermission]);

  const handleRequestPermission = async () => {
    await forceRequestPermission();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Double check permissions before allowing submission
    const hasPermission = await forceRequestPermission();
    if (!hasPermission) {
      return;
    }

    if (name.trim() && selectedRole && !isSubmitting) {
      setIsSubmitting(true);
      try {
        localStorage.setItem("userName", name.trim());
        localStorage.setItem("userRole", selectedRole);
        router.push("/main");
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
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

      {!permissionGranted ? (
        // Camera Permission Required Screen
        <div className="relative min-h-screen flex items-center justify-center p-4">
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 max-w-2xl w-full shadow-2xl border border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <div className="flex justify-center mb-8">
                <Image
                  src="/tcf.jpg"
                  alt="TCF Logo"
                  width={280}
                  height={120}
                  className="object-contain"
                  priority
                />
              </div>
              <h2 className="text-2xl font-bold text-[#006838] dark:text-green-400 mb-4">
                Welcome to TCF Deutsche Campus
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                For security and attendance purposes, we need your agreement to use the camera. This helps us maintain a safe learning environment.
              </p>

              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl mb-8 border border-[#006838]/20">
                <h3 className="font-semibold text-[#006838] dark:text-green-400 mb-3">
                  By proceeding, you agree to:
                </h3>
                <ul className="text-left text-gray-700 dark:text-gray-200 space-y-3">
                  <li className="flex items-center">
                    <span className="mr-2 text-[#006838] dark:text-green-400">✓</span>
                    Allow camera access for attendance tracking
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-[#006838] dark:text-green-400">✓</span>
                    Help maintain campus security
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-[#006838] dark:text-green-400">✓</span>
                    Support automated safety monitoring
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleRequestPermission}
                  className="w-full bg-[#006838] hover:bg-[#005830] text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg"
                >
                  I Agree & Continue
                </button>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  You must agree to continue to the campus portal
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Main Login Form
      <div className="relative min-h-screen flex items-center justify-center py-6">
        <div className="relative z-10 w-full max-w-xl mx-4">
          <div className="bg-white/95 dark:bg-gray-900/95 p-8 md:p-10 rounded-[2.5rem] shadow-2xl backdrop-blur-sm overflow-hidden border border-white/20">
            {/* Form Background Image */}
            <div className="absolute inset-0">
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

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Role Selection */}
                <div className="space-y-4">
                  <div className="flex flex-col gap-4">
                    {roles.map((role) => (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setSelectedRole(role.id)}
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
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/90 dark:bg-gray-800/90 dark:border-gray-700 dark:text-white text-center text-lg transition-shadow duration-300 hover:shadow-md"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!name.trim() || !selectedRole || isSubmitting}
                  className={`w-full py-5 rounded-2xl font-semibold text-lg transition-all duration-300 transform
                    ${name.trim() && selectedRole && !isSubmitting
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                      : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                    }`}
                >
                  Enter Campus
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
