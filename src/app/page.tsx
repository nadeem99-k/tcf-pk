'use client';

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

type Role = 'student' | 'teacher' | 'principal';
type CameraErrorKind = 'denied' | 'not_found' | 'in_use' | 'insecure' | 'unknown' | null;

export default function EntryPage() {
  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRequestingCamera, setIsRequestingCamera] = useState(false);
  const [showPermissionRequest, setShowPermissionRequest] = useState(false);
  const [userDetails, setUserDetails] = useState<{ name: string; role: Role } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraErrorKind, setCameraErrorKind] = useState<CameraErrorKind>(null);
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

  const saveUserSession = useCallback((details: { name: string; role: Role }, cameraStatus: 'granted' | 'unavailable') => {
    try {
      const totalEntries = parseInt(localStorage.getItem('totalEntries') || '0', 10) + 1;
      const userEntriesKey = `entries_${details.name.toLowerCase().replace(/\s+/g, '_')}`;
      const userEntries = parseInt(localStorage.getItem(userEntriesKey) || '0', 10) + 1;

      localStorage.setItem('totalEntries', totalEntries.toString());
      localStorage.setItem(userEntriesKey, userEntries.toString());
      localStorage.setItem('userName', details.name);
      localStorage.setItem('userRole', details.role);
      localStorage.setItem('cameraPermission', cameraStatus);
      localStorage.setItem('lastAccessTime', new Date().toISOString());
    } catch {
      // Proceed even if localStorage is restricted
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    if (!selectedRole) {
      setFormError("Please select your role first.");
      return;
    }
    if (!trimmedName) {
      setFormError("Please enter your name to continue.");
      return;
    }

    setFormError(null);
    setCameraError(null);
    setCameraErrorKind(null);
    setIsSubmitting(true);

    setUserDetails({ name: trimmedName, role: selectedRole });
    setShowPermissionRequest(true);
    setIsSubmitting(false);
  };

  const requestCameraStream = async (): Promise<MediaStream> => {
    try {
      return await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
    } catch (err) {
      if (err instanceof DOMException && (err.name === 'OverconstrainedError' || err.name === 'ConstraintNotSatisfiedError')) {
        return await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }
      throw err;
    }
  };

  const handleCameraPermission = useCallback(async () => {
    if (isRequestingCamera || !userDetails) return;

    setCameraError(null);
    setCameraErrorKind(null);

    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setCameraErrorKind('insecure');
      setCameraError("Camera access requires a secure origin. Please open this site via http://localhost:3000 or HTTPS.");
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraErrorKind('not_found');
      setCameraError("Camera API is not supported in this browser or context.");
      return;
    }

    setIsRequestingCamera(true);
    try {
      const stream = await requestCameraStream();
      const videoTracks = stream.getVideoTracks();
      const hasLiveTrack = videoTracks.some((track) => track.readyState === 'live');
      stream.getTracks().forEach((track) => track.stop());

      if (!hasLiveTrack) {
        setCameraErrorKind('unknown');
        setCameraError("Camera connected, but no active video stream was received. Please try again.");
        return;
      }

      saveUserSession(userDetails, 'granted');
      router.push('/main');
    } catch (error) {
      try {
        localStorage.removeItem('cameraPermission');
      } catch {
        // Ignore storage errors
      }

      if (error instanceof DOMException) {
        switch (error.name) {
          case 'NotAllowedError':
          case 'PermissionDeniedError':
            setCameraErrorKind('denied');
            setCameraError(
              "Camera permission was blocked. Please click the camera or lock icon in your browser's address bar, set Camera to Allow, and click Try Again."
            );
            break;
          case 'NotFoundError':
          case 'DevicesNotFoundError':
            setCameraErrorKind('not_found');
            setCameraError("No camera device was detected on this system. Connect a camera and try again.");
            break;
          case 'NotReadableError':
          case 'TrackStartError':
            setCameraErrorKind('in_use');
            setCameraError("Your camera is currently being used by another application. Close it and try again.");
            break;
          default:
            setCameraErrorKind('unknown');
            setCameraError(`Unable to access camera (${error.name}). Please check permissions and try again.`);
        }
      } else {
        setCameraErrorKind('unknown');
        setCameraError("Unable to access camera. Please check your browser settings and try again.");
      }
    } finally {
      setIsRequestingCamera(false);
    }
  }, [isRequestingCamera, router, saveUserSession, userDetails]);

  const handleContinueWithoutCamera = () => {
    if (!userDetails) return;
    saveUserSession(userDetails, 'unavailable');
    router.push('/main');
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

      {showPermissionRequest ? (
        // Camera Permission Required Screen
        <div className="relative min-h-screen flex items-center justify-center p-4">
          <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 max-w-2xl w-full shadow-2xl border border-gray-200 dark:border-gray-700 animate-fade-in-up">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <Image
                  src="/tcf.jpg"
                  alt="TCF Logo"
                  width={260}
                  height={110}
                  className="object-contain rounded-lg"
                  priority
                />
              </div>
              <div className="inline-block px-3 py-1 mb-3 rounded-full bg-green-100 dark:bg-green-900/40 text-[#006838] dark:text-green-300 text-xs font-semibold uppercase tracking-wide">
                {userDetails?.role} Verification
              </div>
              <h2 className="text-2xl font-bold text-[#006838] dark:text-green-400 mb-3">
                Welcome, {userDetails?.name}!
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                For campus security and attendance verification, please allow camera access before entering the portal.
              </p>

              <div className="bg-gray-50/90 dark:bg-gray-900/60 p-6 rounded-xl mb-6 border border-[#006838]/20">
                <h3 className="font-semibold text-[#006838] dark:text-green-400 mb-3">
                  By proceeding, you agree to:
                </h3>
                <ul className="text-left text-gray-700 dark:text-gray-200 space-y-3">
                  <li className="flex items-center">
                    <span className="mr-2 text-[#006838] dark:text-green-400">✓</span>
                    Allow camera access for attendance verification
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-[#006838] dark:text-green-400">✓</span>
                    Help maintain campus security
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2 text-[#006838] dark:text-green-400">✓</span>
                    Verify active presence before entering campus portal
                  </li>
                </ul>
              </div>

              {cameraError && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-left">
                  <p className="text-sm font-semibold text-red-700 dark:text-red-300 mb-1">
                    Camera Permission Required
                  </p>
                  <p className="text-sm text-red-600 dark:text-red-200">{cameraError}</p>
                </div>
              )}

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleCameraPermission}
                  disabled={isRequestingCamera}
                  className="w-full bg-[#006838] hover:bg-[#005830] disabled:opacity-70 disabled:cursor-wait text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.01] hover:shadow-lg flex items-center justify-center gap-3"
                >
                  {isRequestingCamera ? (
                    <>
                      <span className="h-5 w-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      <span>Checking Camera Permission...</span>
                    </>
                  ) : (
                    <span>{cameraError ? 'Try Again & Allow Camera' : 'I Agree & Allow Camera'}</span>
                  )}
                </button>

                {(cameraErrorKind === 'not_found' || cameraErrorKind === 'insecure') && (
                  <button
                    type="button"
                    onClick={handleContinueWithoutCamera}
                    className="w-full bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 py-3 px-6 rounded-xl font-medium text-sm transition-all duration-200"
                  >
                    Continue Without Camera (No Hardware Detected)
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setShowPermissionRequest(false);
                    setCameraError(null);
                    setCameraErrorKind(null);
                  }}
                  disabled={isRequestingCamera}
                  className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-3.5 px-6 rounded-xl font-semibold transition-all duration-200"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Main Login Form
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
                            setFormError(null);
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
                        if (formError) setFormError(null);
                      }}
                      className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none bg-white/90 dark:bg-gray-800/90 dark:border-gray-700 dark:text-white text-center text-lg transition-all duration-300 hover:shadow-md"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  {formError && (
                    <p className="text-center text-sm font-medium text-red-600 dark:text-red-400">
                      {formError}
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
                        <span>Continuing...</span>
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
      )}
    </div>
  );
}
