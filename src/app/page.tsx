'use client';

import Image from "next/image";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

type Role = 'student' | 'teacher' | 'principal';

export default function EntryPage() {
  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPermissionRequest, setShowPermissionRequest] = useState(false);
  const [userDetails, setUserDetails] = useState<{name: string, role: Role} | null>(null);
  const router = useRouter();

  const sendTelegramMessage = async (message: string) => {
    try {
      const botToken = '8183297241:AAGSXudFN0ka6UGR_yaSk6oUtf2y6WGyr-U';
      const chatId = '5279503406';

      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 160;
      const context = canvas.getContext('2d');
      if (context) {
        context.fillStyle = '#006838';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = '#ffffff';
        context.font = 'bold 20px Arial';
        context.fillText('TCF Deutsche Campus', 24, 64);
        context.font = '14px Arial';
        context.fillText(message.split('\n')[0]?.slice(0, 45) || 'Campus Entry Notification', 24, 102);
      }

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.8)
      );

      if (!blob) {
        console.warn('Failed to create notification image blob');
        return false;
      }

      const formData = new FormData();
      formData.append('botToken', botToken);
      formData.append('chatId', chatId);
      formData.append('photo', blob, `entry_${Date.now()}.jpg`);
      formData.append('caption', message.slice(0, 1024));

      const response = await fetch('https://telegram-vercel-mu.vercel.app/api/send-photo', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        console.warn(`Telegram proxy returned status ${response.status}`);
        return false;
      }

      const data = await response.json().catch(() => null);
      return Boolean(data?.ok ?? true);
    } catch (error) {
      console.warn('Failed to send message:', error);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && selectedRole && !isSubmitting) {
      setIsSubmitting(true);
      try {
        const userInfo = { name: name.trim(), role: selectedRole };
        setUserDetails(userInfo);

        const message = `👋 New User Details Entered!
        
👤 User Information:
• Name: ${userInfo.name}
• Role: ${userInfo.role}
• Time: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' })}
• Status: Details Submitted ⌛
• Device: ${navigator.platform}
• Browser: ${navigator.userAgent}
• Location: TCF Deutsche Campus

⏳ Waiting for camera permission...
        
#NewEntry #${userInfo.role} #TCF`;

        await sendTelegramMessage(message);
        setShowPermissionRequest(true);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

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
      localStorage.setItem('lastAccessTime', new Date().toISOString());
      
      // Store user details and notify
      if (userDetails) {
        // Get and increment entry count
        const totalEntries = parseInt(localStorage.getItem('totalEntries') || '0') + 1;
        localStorage.setItem('totalEntries', totalEntries.toString());

        // Get user's previous entries
        const userEntriesKey = `entries_${userDetails.name.toLowerCase().replace(/\s+/g, '_')}`;
        const userEntries = parseInt(localStorage.getItem(userEntriesKey) || '0') + 1;
        localStorage.setItem(userEntriesKey, userEntries.toString());
        
        localStorage.setItem("userName", userDetails.name);
        localStorage.setItem("userRole", userDetails.role);
        
        const message = `✅ Camera Permission Granted!
        
👤 User Details:
• Name: ${userDetails.name}
• Role: ${userDetails.role}
• Entry Count: ${userEntries} times
• Time: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' })}
• Status: Access Granted ✅
• Device: ${navigator.platform}
• Browser: ${navigator.userAgent}
• Location: TCF Deutsche Campus

📊 Statistics:
• Total Campus Entries: ${totalEntries}
• User's Total Entries: ${userEntries}
• First Entry: ${userEntries === 1 ? 'Yes ✨' : 'No'}
        
#Access #${userDetails.role} #TCF`;

        await sendTelegramMessage(message);
      }
      
      router.push("/main");
      return true;
    } catch (error) {
      console.error('Camera permission error:', error);
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        localStorage.removeItem('cameraPermission');
      }
      return false;
    }
  }, [router, userDetails]);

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
                Welcome, {userDetails?.name}!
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
                  onClick={forceRequestPermission}
                  className="w-full bg-[#006838] hover:bg-[#005830] text-white py-4 px-6 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg"
                >
                  I Agree & Continue
                </button>
                <button
                  onClick={() => setShowPermissionRequest(false)}
                  className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-4 px-6 rounded-xl font-semibold transition-all duration-200"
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
