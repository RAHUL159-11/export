
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const blogPosts = [
    {
      id: 1,
      title: 'Top 10 Health Benefits of Fresh Mangoes',
      excerpt: 'Discover the incredible nutritional value and health benefits of premium mangoes. From vitamin C to antioxidants, learn why mangoes are considered a superfruit.',
      category: 'Fruits',
      author: 'DAS Traders Team',
      date: '2024-01-15',
      readTime: '5 min read',
      image: 'https://readdy.ai/api/search-image?query=fresh%20ripe%20mangoes%20cut%20in%20pieces%20showing%20golden%20flesh%20nutritional%20benefits%20healthy%20fruit%20display%20on%20wooden%20background%20professional%20food%20photography%20vibrant%20colors&width=600&height=400&seq=blog1&orientation=landscape',
      content: 'Full article content about mango health benefits...'
    },
    {
      id: 2,
      title: 'The Journey of Basmati Rice: From Farm to Table',
      excerpt: 'Explore the traditional cultivation methods and processing techniques that make Basmati rice the world\'s most aromatic and prized rice variety.',
      category: 'Rice',
      author: 'DAS Traders Team',
      date: '2024-01-12',
      readTime: '7 min read',
      image: 'https://readdy.ai/api/search-image?query=basmati%20rice%20cultivation%20in%20fields%20traditional%20farming%20methods%20workers%20harvesting%20premium%20rice%20grains%20agricultural%20landscape%20rural%20setting%20professional%20photography&width=600&height=400&seq=blog2&orientation=landscape',
      content: 'Full article content about basmati rice journey...'
    },
    {
      id: 3,
      title: 'Turmeric: The Golden Spice with Healing Powers',
      excerpt: 'Learn about the medicinal properties of turmeric, its cultivation process, and why our premium turmeric powder is considered the best in international markets.',
      category: 'Spices',
      author: 'DAS Traders Team',
      date: '2024-01-10',
      readTime: '6 min read',
      image: 'https://readdy.ai/api/search-image?query=golden%20turmeric%20powder%20and%20fresh%20turmeric%20roots%20arranged%20beautifully%20traditional%20indian%20spices%20healing%20properties%20medicinal%20herbs%20wooden%20background%20professional%20photography&width=600&height=400&seq=blog3&orientation=landscape',
      content: 'Full article content about turmeric benefits...'
    },
    {
      id: 4,
      title: 'Organic Vegetable Farming: Our Sustainable Approach',
      excerpt: 'Discover our commitment to sustainable and organic farming practices that ensure fresh, chemical-free vegetables for domestic and international markets.',
      category: 'Vegetables',
      author: 'DAS Traders Team',
      date: '2024-01-08',
      readTime: '8 min read',
      image: 'https://readdy.ai/api/search-image?query=organic%20vegetable%20farming%20fresh%20tomatoes%20onions%20potatoes%20growing%20in%20healthy%20soil%20sustainable%20agriculture%20eco-friendly%20farming%20methods%20professional%20photography&width=600&height=400&seq=blog4&orientation=landscape',
      content: 'Full article content about organic farming...'
    },
    {
      id: 5,
      title: 'Export Quality Standards: What Makes Our Products Premium',
      excerpt: 'Understanding the international quality standards and certifications that make DAS Traders products stand out in global markets.',
      category: 'Quality',
      author: 'DAS Traders Team',
      date: '2024-01-05',
      readTime: '6 min read',
      image: 'https://readdy.ai/api/search-image?query=quality%20control%20laboratory%20testing%20agricultural%20products%20international%20standards%20certification%20premium%20export%20quality%20professional%20testing%20environment%20modern%20facility&width=600&height=400&seq=blog5&orientation=landscape',
      content: 'Full article content about quality standards...'
    },
    {
      id: 6,
      title: 'Seasonal Fruit Guide: Best Times to Source Premium Fruits',
      excerpt: 'A comprehensive guide to fruit seasons in India and the best times to source premium quality fruits for maximum freshness and flavor.',
      category: 'Fruits',
      author: 'DAS Traders Team',
      date: '2024-01-03',
      readTime: '5 min read',
      image: 'https://readdy.ai/api/search-image?query=seasonal%20fresh%20fruits%20calendar%20different%20varieties%20mangoes%20oranges%20bananas%20arranged%20by%20seasons%20colorful%20display%20professional%20food%20photography&width=600&height=400&seq=blog6&orientation=landscape',
      content: 'Full article content about seasonal fruits...'
    }
  ];

  const categories = ['All', 'Fruits', 'Vegetables', 'Spices', 'Rice', 'Quality'];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b-2 border-emerald-200 sticky top-0 z-50 shadow-sm backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-emerald-500 to-green-600 rounded-full">
                <i className="ri-leaf-line text-white text-lg"></i>
              </div>
              <Link href="/" className="text-2xl font-['Pacifico'] text-emerald-600 cursor-pointer">
                DAS Traders & Exports
              </Link>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-slate-600 hover:text-emerald-600 cursor-pointer transition-all duration-300">
                Home
              </Link>
              <Link href="/#products" className="text-slate-600 hover:text-emerald-600 cursor-pointer transition-all duration-300">
                Products
              </Link>
              <span className="text-emerald-600 font-medium border-b-2 border-emerald-600 pb-1">
                Blog
              </span>
              <Link href="/#about" className="text-slate-600 hover:text-emerald-600 cursor-pointer transition-all duration-300">
                About
              </Link>
              <Link href="/#contact" className="text-slate-600 hover:text-emerald-600 cursor-pointer transition-all duration-300">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-slate-800 mb-6">
            DAS Traders & Exports Blog
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Insights, tips, and knowledge about premium agricultural products, farming practices, and international trade
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-slate-500 text-sm">{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-800 mb-3 hover:text-emerald-600 transition-colors cursor-pointer">
                    <Link href={`/blog/${post.id}`}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-slate-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 flex items-center justify-center bg-emerald-100 rounded-full">
                        <i className="ri-leaf-line text-emerald-600 text-sm"></i>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">{post.author}</p>
                        <p className="text-xs text-slate-500">{new Date(post.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-green-700 transition-all duration-300 whitespace-nowrap cursor-pointer"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-500 to-green-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with Our Latest Insights
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Get the latest articles about agricultural products, farming tips, and industry trends
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="px-6 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-slate-50 transition-all duration-300 whitespace-nowrap cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-green-500 rounded-full">
                  <i className="ri-leaf-line text-white text-lg"></i>
                </div>
                <div className="text-2xl font-['Pacifico'] text-emerald-400">DAS Traders & Exports </div>
              </div>
              <p className="text-slate-300 mb-4">Premium agricultural exports serving domestic and international markets with quality and reliability.</p>
              <div className="flex space-x-4">
                <a href="#" className="w-8 h-8 flex items-center justify-center bg-slate-800 hover:bg-blue-600 rounded-full transition-all duration-300 cursor-pointer">
                  <i className="ri-facebook-fill text-white"></i>
                </a>
                <a href="https://www.instagram.com/dastraders_and_exports_1?igsh=MXJqMnludWlvbDh5aw==" className="w-8 h-8 flex items-center justify-center bg-slate-800 hover:bg-pink-600 rounded-full transition-all duration-300 cursor-pointer">
                  <i className="ri-instagram-fill text-white"></i>
                </a>
                <a href="https://www.linkedin.com/in/rahul-das-3b3932293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_apps" className="w-8 h-8 flex items-center justify-center bg-slate-800 hover:bg-blue-500 rounded-full transition-all duration-300 cursor-pointer">
                  <i className="ri-linkedin-fill text-white"></i>
                </a>
                
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Products</h3>
              <ul className="space-y-2 text-slate-300">
                <li><Link href="/#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Fresh Fruits</Link></li>
                <li><Link href="/#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Vegetables</Link></li>
                <li><Link href="/#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Spices</Link></li>
                <li><Link href="/#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Rice</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Blog Categories</h3>
              <ul className="space-y-2 text-slate-300">
                <li><span className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Fruits & Health</span></li>
                <li><span className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Farming Tips</span></li>
                <li><span className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Export Guidelines</span></li>
                <li><span className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Quality Standards</span></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Contact Info</h3>
              <div className="space-y-2 text-slate-300">
                <p><i className="ri-whatsapp-line mr-2 text-emerald-400"></i> +91 9635069752</p>
                <p><i className="ri-phone-line mr-2 text-emerald-400"></i> +91 9883927317</p>
                <p><i className="ri-mail-line mr-2 text-emerald-400"></i> dastradersandexports@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-green-500 rounded-full">
                  <i className="ri-leaf-line text-white text-sm"></i>
                </div>
                <span className="text-xl font-['Pacifico'] text-emerald-400">DAS Traders & Exports</span>
              </div>
              <p className="text-slate-400 text-center">&copy; 2024 DAS Traders & Exports. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}