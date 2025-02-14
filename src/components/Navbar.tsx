'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'
import { useState, useEffect } from 'react'
import { Menu, X, Moon, Sun, ChevronDown, ChevronUp } from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  {
    name: 'Programs',
    children: [
      { name: 'Primary Education', href: '/programs/primary' },
      { name: 'Secondary Education', href: '/programs/secondary' },
      { name: 'Extra Curricular', href: '/programs/extra-curricular' },
    ],
  },
  {
    name: 'Admissions',
    children: [
      { name: 'Process', href: '/admissions/process' },
      { name: 'Requirements', href: '/admissions/requirements' },
      { name: 'Fee Structure', href: '/admissions/fee-structure' },
    ],
  },
  { name: 'Gallery', href: '/gallery' },
  { name: 'News', href: '/news' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const nav = document.getElementById('mobile-menu')
      if (nav && !nav.contains(event.target as Node)) {
        setIsMobileMenuOpen(false)
        setOpenDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setOpenDropdown(null)
  }, [])

  const handleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name)
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md' : 
                   'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section - Updated with TCF official logo */}
          <Link href="/" className="flex items-center space-x-3 group shrink-0">
            <div className="relative w-32 h-12">
              <Image
                src="https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg"
                alt="TCF Logo"
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-110"
                priority
              />
            </div>
            <div className="flex flex-col lg:hidden">
              <span className={`font-bold text-lg transition-colors duration-300 ${
                isScrolled ? 'text-green-600 dark:text-green-400' : 'text-white'
              }`}>
                Deutsche Campus
              </span>
              <span className={`text-xs transition-colors duration-300 ${
                isScrolled ? 'text-gray-600 dark:text-gray-300' : 'text-white/90'
              }`}>
                Razidero
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.children ? (
                  <button
                    onClick={() => handleDropdown(item.name)}
                    className={`flex items-center space-x-1 px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                      isScrolled ? 'text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400' 
                                : 'text-white hover:text-green-400'
                    }`}
                  >
                    {item.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                      isScrolled ? 'text-gray-600 hover:text-green-600 dark:text-gray-300 dark:hover:text-green-400' 
                                : 'text-white hover:text-green-400'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
                {item.children && openDropdown === item.name && (
                  <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5">
                    <div className="py-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isScrolled ? 'hover:bg-gray-200 dark:hover:bg-gray-700' : 'hover:bg-white/20'
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              )}
            </button>
            <Link
              href="/donate"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              Donate Now
            </Link>
            <Link
              href="/apply"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-300 ${
                isScrolled ? 'hover:bg-gray-200 dark:hover:bg-gray-700' : 'hover:bg-white/20'
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isScrolled ? 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700' 
                          : 'text-white hover:bg-white/20'
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`fixed top-0 right-0 w-[80%] max-w-sm h-full bg-white dark:bg-gray-900 
                   shadow-xl transform transition-transform duration-300 ease-in-out z-50 
                   lg:hidden overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-4">
          {/* Close button */}
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 
                     dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Mobile navigation items */}
          <div className="mt-8 space-y-3">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.children ? (
                  <div>
                    <button
                      onClick={() => handleDropdown(item.name)}
                      className="w-full flex items-center justify-between px-4 py-2 text-base 
                               font-medium text-gray-700 dark:text-gray-200 rounded-lg
                               hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <span>{item.name}</span>
                      {openDropdown === item.name ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                    {openDropdown === item.name && (
                      <div className="mt-2 ml-4 space-y-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-300 
                                     rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-base font-medium text-gray-700 
                             dark:text-gray-200 rounded-lg hover:bg-gray-100 
                             dark:hover:bg-gray-800"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile CTA buttons */}
          <div className="mt-6 space-y-3 p-4">
            <Link
              href="/donate"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-green-600 hover:bg-green-700 
                       text-white px-4 py-3 rounded-lg font-semibold 
                       transition-colors"
            >
              Donate Now
            </Link>
            <Link
              href="/apply"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 
                       text-white px-4 py-3 rounded-lg font-semibold 
                       transition-colors"
            >
              Apply Now
            </Link>
          </div>

          {/* Theme toggle in mobile menu */}
          <div className="mt-6 px-4">
            <button
              onClick={toggleTheme}
              className="w-full flex items-center justify-center px-4 py-2 
                       text-gray-700 dark:text-gray-200 rounded-lg 
                       hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 mr-2" />
              ) : (
                <Moon className="w-5 h-5 mr-2" />
              )}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
} 