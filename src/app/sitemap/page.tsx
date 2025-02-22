import Link from 'next/link'

export default function Sitemap() {
  const siteStructure = [
    {
      title: 'Main Pages',
      links: [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'News', href: '/news' },
      ]
    },
    {
      title: 'Admissions',
      links: [
        { name: 'How to Apply', href: '/apply' },
        { name: 'Fee Structure', href: '/apply#fee-structure' },
        { name: 'Requirements', href: '/apply#eligibility' },
      ]
    },
    {
      title: 'Programs',
      links: [
        { name: 'Primary School', href: '/apply#primary' },
        { name: 'Secondary School', href: '/apply#secondary' },
        { name: 'Extra Activities', href: '/gallery' },
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Donate', href: '/donate' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Use', href: '/terms' },
      ]
    }
  ]

  return (
    <div className="min-h-screen pt-20 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12 text-gray-800 dark:text-white">Sitemap</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          {siteStructure.map((section, index) => (
            <div key={index}>
              <h2 className="text-2xl font-semibold mb-6 text-gray-700 dark:text-gray-200">
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      href={link.href}
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
} 