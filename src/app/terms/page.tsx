export default function Terms() {
  return (
    <div className="min-h-screen pt-20 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-800 dark:text-white">Terms of Use</h1>
        
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
              Acceptance of Terms
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              By accessing and using this website, you accept and agree to be bound by the terms
              and provision of this agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
              Use License
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Permission is granted to temporarily download one copy of the materials on TCF Deutsche
              Campus Razidero&apos;s website for personal, non-commercial transitory viewing only.
            </p>
          </section>

          {/* Add more sections as needed */}
        </div>
      </div>
    </div>
  )
} 