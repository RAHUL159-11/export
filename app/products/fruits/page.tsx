'use client';

import Link from 'next/link';

export default function FruitsPage() {
  const handleWhatsAppOrder = (product: string) => {
    const message = `Hi! I want to place an order for ${product}. Please provide more details about pricing and availability.`;
    const whatsappUrl = `https://wa.me/919635069752?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const fruitProducts = [
    {
      name: 'Alphonso Mango',
      variety: 'Alphonso, GI-Tagged',
      description: '...',
      features: ['Sweet and juicy flavor', 'Vibrant yellow pulp', 'High export quality', 'Seasonal availability (March–June)'],
      season: 'March to June',
      packaging: 'Cartons (2.5 kg, 5 kg), Crates, Vacuum packs, bulk (10–20 MT)',
      image: '/fruits/mango.jpg',
      hsCode: '08045010',
      certifications: ['GlobalGAP', 'FSSAI']
    },
    {
      name: 'Fresh Pineapple',
      variety: 'Mauritius, Kew',
      description: 'Juicy, tangy-sweet pineapples harvested at peak ripeness for maximum flavor. Packed for export to maintain freshness.',
      features: ['Rich tropical flavor', 'Golden flesh', 'High in vitamin C', 'Firm texture'],
      season: 'Year-round availability',
      packaging: 'Ventilated cartons, Crown-trimmed, Loose bulk',
      image: '/fruits/pinaapple.jpg',
      hsCode: '08043000',
      certifications: ['FSSAI']
    },
    {
      name: 'Fresh Pomegranate',
      variety: 'Bhagwa, Ganesh',
      description: 'Premium-grade pomegranates with deep red arils, rich in antioxidants and perfect for export markets.',
      features: ['Sweet-tart flavor', 'Deep red arils', 'High juice content', 'Long shelf life'],
      season: 'September to February',
      packaging: 'Carton boxes, Ventilated crates',
      priceing: 'Dynamic pricing based on daily market rate',
      image: '/fruits/pomo.jpg',
      hsCode: '08109010',
      certifications: ['APEDA', 'FSSAI']
    },
    {
      name: 'Cavendish Banana',
      variety: 'Cavendish, Export Grade',
      description: 'High-quality Cavendish bananas from Tamil Nadu and Maharashtra, India, known for their sweet taste and long shelf life, FSSAI-compliant, perfect for Middle Eastern and Southeast Asian markets.',
      features: ['Sweet and creamy taste', 'Long shelf life', 'Consistent size', 'Year-round availability'],
      season: 'Year-round availability',
      packaging: 'Cartons (13 kg, 18 kg), Crates, bulk (20–50 MT)',
      image: '/fruits/banana.jpg',
      hsCode: '08039010',
      certifications: ['FSSAI']
    },
    {
      name: 'Citrus Fruits',
      variety: 'Oranges, Lemons',
      description: 'Juicy and vitamin-rich citrus fruits with excellent shelf life. Our citrus fruits are known for their consistent quality and vibrant flavors.',
      features: ['High vitamin C', 'Juicy and fresh', 'Consistent quality', 'Long shelf life'],
      season: 'October to March',
      packaging: 'Mesh bags, Carton boxes',
     image: 'https://readdy.ai/api/search-image?query=fresh%20citrus%20fruits%20oranges%20lemons%20limes%20arranged%20colorfully%20on%20clean%20white%20background%20professional%20food%20photography%20vibrant%20colors%20export%20quality%20studio%20lighting&width=600&height=400&seq=citrus1&orientation=landscape',
      hsCode: '08051000',
      certifications: ['FSSAI']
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
              <span className="text-green-600 font-medium">Fresh Fruits</span>
              <Link href="/#contact" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-orange-50 to-red-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Premium Fresh Fruits</h1>
          <p className="text-xl text-gray-600 mb-8">
            Export quality fruits sourced from the finest orchards across India
          </p>
          <button
            onClick={() => handleWhatsAppOrder('Fresh Fruits - General Inquiry')}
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
            {fruitProducts.map((product, index) => (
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

                      {product.hsCode && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">HS Code:</h3>
                          <p className="text-gray-600">{product.hsCode}</p>
                        </div>
                      )}

                      {product.certifications && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Certifications:</h3>
                          <ul className="list-disc list-inside text-gray-600">
                            {product.certifications.map((cert, idx) => (
                              <li key={idx}>{cert}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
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
            onClick={() => handleWhatsAppOrder('Bulk Fruits Order')}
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
