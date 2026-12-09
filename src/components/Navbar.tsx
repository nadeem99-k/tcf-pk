'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from './ThemeProvider'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, Moon, Sun, ChevronDown, ChevronUp } from 'lucide-react'

const HERO_ROUTES = new Set(['/main', '/apply', '/contact', '/donate', '/gallery', '/news', '/programs'])

const navigation = [
  { name: 'Home', href: '/main' },
  { name: 'About', href: '/about' },
  {
    name: 'Programs',
    children: [
      { name: 'Primary & Middle School', href: '/programs' },
      { name: 'Learning Methods', href: '/programs#learning-methods' },
      { name: 'Extra Activities', href: '/programs#activities' },
    ],
  },
  {
    name: 'Admissions',
    children: [
      { name: 'How to Apply', href: '/apply' },
      { name: 'Fee Structure', href: '/apply#fee-structure' },
      { name: 'Requirements', href: '/apply#eligibility' },
    ],
  },
  { name: 'Gallery', href: '/gallery' },
  { name: 'News', href: '/news' },
  { name: 'Contact', href: '/contact' },
  { name: 'Donate', href: '/donate' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)

  const hasDarkHero = HERO_ROUTES.has(pathname)
  const useSolidHeader = isScrolled || !hasDarkHero

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu and dropdown on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  // Handle click outside to close dropdown and mobile menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false)
        setOpenDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name))
  }

  return (
    <nav
      ref={navRef}
      className={`fixed w-full z-50 transition-all duration-300 ${
        useSolidHeader
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <Link href="/main" className="flex items-center space-x-3 group shrink-0">
            <div className="relative w-32 h-12 bg-white/90 rounded-lg px-2 py-1">
              <Image
                src="/The-Citizen-Foundation.png"
                alt="TCF Logo"
                fill
                className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                sizes="128px"
                priority
              />
            </div>
          </Link>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md transition-colors ${
                useSolidHeader
                  ? 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                {item.children ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => handleDropdown(item.name)}
                      className={`flex items-center space-x-1 px-3 py-2 text-sm font-medium transition-colors ${
                        useSolidHeader
                          ? 'text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400'
                          : 'text-white hover:text-blue-300'
                      }`}
                    >
                      <span>{item.name}</span>
                      {openDropdown === item.name ? (
                        <ChevronUp className="ml-1 h-4 w-4" />
                      ) : (
                        <ChevronDown className="ml-1 h-4 w-4" />
                      )}
                    </button>
                    {openDropdown === item.name && (
                      <div className="absolute left-0 mt-2 w-52 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black/5">
                        <div className="py-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                              onClick={() => setOpenDropdown(null)}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? useSolidHeader
                          ? 'text-blue-600 dark:text-blue-400 font-semibold'
                          : 'text-blue-200 font-semibold'
                        : useSolidHeader
                        ? 'text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400'
                        : 'text-white hover:text-blue-300'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${
                useSolidHeader ? 'hover:bg-gray-200 dark:hover:bg-gray-700' : 'hover:bg-white/20'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className={`w-5 h-5 ${useSolidHeader ? 'text-gray-600' : 'text-white'}`} />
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
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden mobile-menu overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 shadow-lg">
          {navigation.map((item) => (
            <div key={item.name}>
              {item.children ? (
                <div>
                  <button
                    type="button"
                    onClick={() => handleDropdown(item.name)}
                    className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                  >
                    <span>{item.name}</span>
                    {openDropdown === item.name ? (
                      <ChevronUp className="ml-2 h-5 w-5" />
                    ) : (
                      <ChevronDown className="ml-2 h-5 w-5" />
                    )}
                  </button>
                  {openDropdown === item.name && (
                    <div className="pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => {
                            setOpenDropdown(null)
                            setIsMobileMenuOpen(false)
                          }}
                          className="block px-3 py-2 text-base font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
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
                  className="block px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}

          {/* Mobile buttons */}
          <div className="px-3 pt-4 space-y-3">
            <Link
              href="/donate"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-semibold transition-colors"
            >
              Donate Now
            </Link>
            <Link
              href="/apply"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-semibold transition-colors"
            >
              Apply Now
            </Link>
          </div>

          {/* Theme toggle in mobile menu */}
          <div className="px-3 pt-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-full flex items-center justify-center px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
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