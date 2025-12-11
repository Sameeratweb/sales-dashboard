'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-black">
      <main className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Sales Analytics Dashboard
          </h1>
          
          <p className="text-xl text-gray-700 dark:text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            Visualize and analyze your sales data with interactive charts and real-time metrics. 
            Gain valuable insights into your business performance across different time periods.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link 
              href="/dashboard"
              className="bg-blue-700 hover:bg-blue-800 text-white font-medium py-3 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              View Dashboard
            </Link>
            <a
              href="#features"
              className="bg-white hover:bg-gray-50 text-gray-800 font-medium py-3 px-8 rounded-lg text-lg border-2 border-blue-500 transition-colors duration-200 dark:bg-blue-900 dark:border-blue-700 dark:text-white dark:hover:bg-blue-800 shadow-md"
            >
              Learn More
            </a>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-16">
            <div className="p-1 bg-gradient-to-r from-blue-500 to-purple-600">
              <div className="bg-white dark:bg-gray-900 p-2">
                <div className="aspect-video bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-900 rounded-lg flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-4xl mb-4">📊</div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Interactive Sales Dashboard</h3>
                    <p className="text-gray-700 dark:text-gray-200 font-medium">Click "View Dashboard" to explore</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section id="features" className="pt-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">Features</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: '📈',
                  title: 'Interactive Charts',
                  description: 'Visualize your sales data with beautiful, interactive charts including bar, line, and pie charts.'
                },
                {
                  icon: '🔍',
                  title: 'Data Filtering',
                  description: 'Filter data by year and set custom sales thresholds to focus on what matters most.'
                },
                {
                  icon: '📱',
                  title: 'Responsive Design',
                  description: 'Fully responsive layout that works on desktop, tablet, and mobile devices.'
                }
              ].map((feature, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-700 dark:text-gray-200">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Ready to get started?</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Start exploring your sales data and gain valuable insights today.
            </p>
            <Link 
              href="/dashboard"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg text-lg transition-colors duration-200"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
