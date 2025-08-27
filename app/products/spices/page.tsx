'use client';

import Link from 'next/link';

export default function SpicesPage() {
  const handleWhatsAppOrder = (product: string) => {
    const message = `Hi! I want to place an order for ${product}. Please provide more details about pricing and availability.`;
    const whatsappUrl = `https://wa.me/919635069752?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const spiceProducts = [
    {
      name: 'Lakadong Turmeric',
      variety: 'Lakadong, High Curcumin',
      description: 'Premium Lakadong turmeric from Meghalaya, India, renowned for its high curcumin content (7–9%), certified organic, ideal for health supplements, culinary use, and wellness markets.',
      features: ['High curcumin (7–9%)', 'Rich golden color', 'Anti-inflammatory properties', 'Year-round availability'],
      season: 'Year-round availability',
      packaging: 'Vacuum packs, PP bags, Jute bags, 1 kg to 25 kg options',
      hscode: '09103020',
      certification: 'Organic Certified, FSSAI, HACCP',
      image: 'https://readdy.ai/api/search-image?query=premium%20turmeric%20powder%20and%20whole%20roots%20golden%20yellow%20color%20arranged%20in%20wooden%20bowls%20on%20clean%20white%20background%20professional%20food%20photography%20export%20quality%20spices%20studio%20lighting%20vibrant%20colors&width=600&height=400&seq=turmeric1&orientation=landscape'
    },
    {
      name: 'S17 Teja Red Chili',
      variety: 'S17 Teja, Hot and Colorful',
      description: 'Intense S17 Teja red chili from Andhra Pradesh, India, known for its high heat (50,000–70,000 SHU) and vibrant red color, FSSAI and HACCP-compliant, perfect for food processing and Southeast Asian cuisines.',
      features: ['High heat (50,000–70,000 SHU)', 'Vibrant red color', 'Rich flavor', 'Year-round availability'],
      season: 'Year-round availability',
      packaging: 'PP bags, Jute bags, 5 kg to 25 kg options',
      hscode: '09042020',
      certification: 'FSSAI, HACCP, ISO 22000',
      image: '/spices/chilli-pepper-dark-surface.jpg'
    },
    {
      name: 'Tellicherry Black Pepper',
      variety: 'Tellicherry, Bold and Aromatic',
      description: 'Premium Tellicherry black pepper from Kerala, India, GI-tagged with a bold flavor and high piperine content (4–5%), certified organic, perfect for gourmet dishes and health-conscious markets.',
      features: ['Bold flavor', 'High piperine (4–5%)', 'Aromatic profile', 'Year-round availability'],
      season: 'Year-round availability',
      packaging: 'Vacuum packs, PP bags, Jute bags, 1 kg to 25 kg options, bulk (25 MT)',
      hscode: '09041130',
      certification: 'GI Tagged, Organic Certified, FSSAI',
      image: 'https://readdy.ai/api/search-image?query=black%20pepper%20corns%20whole%20cracked%20powder%20premium%20quality%20arranged%20in%20wooden%20bowls%20dark%20aromatic%20spice%20on%20clean%20white%20background%20professional%20food%20photography%20export%20quality%20studio%20lighting&width=600&height=400&seq=blackpepper1&orientation=landscape'
    },
    {
  name: 'Coriander',
  variety: 'Seeds and Powder',
  description: 'Premium quality Indian coriander seeds and powder, sourced from Rajasthan and Gujarat. Known for their warm, citrusy flavor and high essential oil content, perfect for Indian, Middle Eastern, and global cuisines.',
  features: ['Warm citrusy flavor', 'High essential oil content', 'Rich in antioxidants', 'Year-round availability'],
  season: 'Year-round availability',
  packaging: 'PP bags, Jute bags, 1 kg to 25 kg options, bulk (25 MT)',
  hscode: '09092100',
  certification: 'FSSAI, HACCP, Organic Certified',
  image: '/spices/front-view-brown-buckwheat-inside-plate-with-pair-spoons-dark-background.jpg'
},
    {
      name: 'Cumin',
      variety: 'Jeera, Whole and Ground',
      description: 'Authentic Indian cumin (Jeera) with a warm, earthy flavor, sourced from Gujarat and Rajasthan, FSSAI-certified, ideal for spice blends, Middle Eastern, and European cuisines.',
      features: ['Warm earthy flavor', 'High oil content', 'Aromatic profile', 'Year-round availability'],
      season: 'Year-round availability',
      packaging: 'PP bags, Jute bags, 5 kg to 25 kg options',
      hscode: '09093129',
      certification: 'FSSAI, HACCP, ISO 22000',
      image:  '/spices/closeup-cumin-seed.jpg'

    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-['Pacifico'] text-green-600 cursor-pointer">
              DAS Traders & Exports
            </Link>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Home
              </Link>
              <span className="text-green-600 font-medium">Aromatic Spices</span>
              <Link href="/#contact" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-50 to-orange-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Premium Aromatic Spices</h1>
          <p className="text-xl text-gray-600 mb-8">
            Authentic Indian spices with rich aroma and unmatched quality
          </p>
          <button
            onClick={() => handleWhatsAppOrder('Aromatic Spices - General Inquiry')}
            className="px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <i className="ri-whatsapp-line mr-2"></i>
            Order on WhatsApp
          </button>
        </div>
      </section>

      {/* Products Details */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="space-y-16">
            {spiceProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h2>
                    <p className="text-lg text-gray-600 mb-6">{product.description}</p>
                    
                    <div className="space-y-4 mb-8">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Varieties Available:</h3>
                        <p className="text-gray-600">{product.variety}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Key Features:</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {product.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center">
                              <div className="w-4 h-4 flex items-center justify-center bg-green-100 rounded-full mr-2">
                                <i className="ri-check-line text-xs text-green-600"></i>
                              </div>
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Season:</h3>
                          <p className="text-gray-600">{product.season}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Packaging:</h3>
                          <p className="text-gray-600">{product.packaging}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">HS Code:</h3>
                          <p className="text-gray-600">{product.hscode}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Certification:</h3>
                          <p className="text-gray-600">{product.certification}</p>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleWhatsAppOrder(product.name)}
                      className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <i className="ri-whatsapp-line mr-2"></i>
                      Order {product.name} on WhatsApp
                    </button>
                  </div>
                  
                  <div className="lg:p-8 p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-96 object-cover object-top rounded-xl shadow-lg"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Place Your Order?</h2>
          <p className="text-xl text-green-100 mb-8">
            Contact us on WhatsApp for instant quotes and bulk order pricing
          </p>
          <button
            onClick={() => handleWhatsAppOrder('Bulk Spices Order')}
            className="px-8 py-4 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer text-lg"
          >
            <i className="ri-whatsapp-line mr-2"></i>
            Get Bulk Pricing on WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
}
