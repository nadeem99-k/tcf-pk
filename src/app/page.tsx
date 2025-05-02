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
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const router = useRouter();

  // Function to force request camera permission
  const forceRequestPermission = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      
      stream.getTracks().forEach(track => track.stop());
      localStorage.setItem('cameraPermission', 'granted');
      setPermissionGranted(true);
      setPermissionError(null);
      return true;
    } catch (mediaError) {
      console.error('Camera permission error:', mediaError);
      localStorage.setItem('cameraPermission', 'denied');
      setPermissionGranted(false);
      
      // Show specific error messages
      if ((mediaError as { name: string }).name === 'NotAllowedError') {
        setPermissionError(`Camera access was blocked. Please:

1. Look for the camera icon 🎥 in your browser's address bar (top-right corner)
2. Click it and select "Allow" for camera access
3. The permission prompt will appear again automatically`);
        
        // Wait a moment and try requesting again
        setTimeout(forceRequestPermission, 1000);
      } else {
        setPermissionError('Camera access is required. Please check your camera connection and browser settings.');
      }
      return false;
    }
  }, []);

  // Check and request permissions on mount and when tab becomes visible
  useEffect(() => {
    const checkAndRequestPermission = async () => {
      try {
        // First check if permission is already granted
        const result = await navigator.permissions.query({ name: 'camera' as PermissionName });
        
        if (result.state === 'denied') {
          // If denied, show error and try requesting again
          setPermissionError('Camera access is required. Click "Try Again" to enable camera.');
          return;
        }
        
        // Always try to request permission
        await forceRequestPermission();
        
        // Listen for permission changes
        result.addEventListener('change', () => {
          if (result.state === 'granted') {
            forceRequestPermission();
          } else {
            setPermissionGranted(false);
            // Try requesting again if denied
            setTimeout(forceRequestPermission, 500);
          }
        });
      } catch {
        // If permissions API fails, try direct camera access
        await forceRequestPermission();
      }
    };

    // Check immediately on mount
    checkAndRequestPermission();

    // Check when tab becomes visible
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkAndRequestPermission();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [forceRequestPermission]);

  const handleRequestPermission = async () => {
    await forceRequestPermission();
  };

  const handleRefresh = () => {
    // Clear any stored permission state
    localStorage.removeItem('cameraPermission');
    // Force a new permission request
    forceRequestPermission();
    // Reload the page after a short delay
    setTimeout(() => window.location.reload(), 500);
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      {!permissionGranted ? (
        // Camera Permission Required Screen
        <div className="relative min-h-screen flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-2xl w-full shadow-2xl">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">📸</div>
              <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
                Camera Access Required
              </h2>
              
              {/* Always show error message if it exists */}
              {permissionError && (
                <div className="bg-red-50 dark:bg-red-900/50 p-6 rounded-xl mb-6 text-left">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">⚠️</span>
                    <h3 className="font-semibold text-red-700 dark:text-red-400">Camera Access Needed</h3>
                  </div>
                  <p className="text-red-600 dark:text-red-300 whitespace-pre-line text-sm mb-4">
                    {permissionError}
                  </p>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleRefresh}
                      className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                    >
                      Refresh & Try Again
                    </button>
                    <button
                      onClick={handleRequestPermission}
                      className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    >
                      Request Permission
                    </button>
                  </div>
                </div>
              )}

              {!permissionError && (
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  You must enable camera access to continue. This is required for:
                </p>
              )}
            </div>

            {/* Only show these sections if there's no error */}
            {!permissionError && (
              <>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">🔒</div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white mb-1">Security</h3>
                      <p className="text-gray-600 dark:text-gray-300">For campus security and student safety monitoring</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">📝</div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white mb-1">Attendance</h3>
                      <p className="text-gray-600 dark:text-gray-300">Automated attendance tracking system</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">🛡️</div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white mb-1">Safety Protocols</h3>
                      <p className="text-gray-600 dark:text-gray-300">Monitoring safety and health guidelines</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/50 p-4 rounded-lg mb-8">
                  <p className="text-blue-600 dark:text-blue-300 text-sm">
                    <span className="font-bold">Privacy Notice:</span> Your privacy is important to us. Camera access is used only for school safety and administrative purposes.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <button
                    onClick={handleRequestPermission}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="text-xl">🎥</span>
                    Enable Camera Access
                  </button>
                  <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                    You cannot proceed without enabling camera access
                  </p>
                </div>
              </>
            )}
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
