'use client';

import Link from 'next/link';

export default function RicePage() {
  const handleWhatsAppOrder = (product: string) => {
    const message = `Hi! I want to place an order for ${product}. Please provide more details about pricing and availability.`;
    const whatsappUrl = `https://wa.me/919635069752?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const riceProducts = [
    {
      name: '1121 Basmati Rice',
      variety: '1121, Pusa, Traditional Basmati',
      description: 'Premium long-grain basmati rice with distinctive aroma and fluffy texture. Our basmati rice is aged to perfection for superior cooking quality.',
      features: ['Long grain length', 'Distinctive aroma', 'Fluffy texture', 'Aged rice'],
      season: 'Year-round availability',
      packaging: 'PP bags, Jute bags, Retail packs',
      hscode: '10063020',
      certificate: 'FSSAI, ISO 22000, HACCP',
      image: '/rice/basmatii.jpg'
    },
    {
      name: 'Jasmine Rice',
      variety: 'Thai Jasmine, Fragrant Long Grain',
      description: 'Aromatic jasmine rice with soft, slightly sticky texture when cooked. Known for its subtle floral fragrance and excellent cooking properties.',
      features: ['Aromatic fragrance', 'Soft texture', 'Premium quality', 'Long grain'],
      season: 'Year-round availability',
      packaging: 'Vacuum packs, PP bags',
      hscode: '10063090',
      certificate: 'FSSAI, ISO 22000, HACCP',
      image: '/rice/jasmin.jpg'
    },
    {
      name: 'Parboiled Rice',
      variety: 'IR64, Sona Masoori',
      description: 'Nutrient-rich parboiled rice with enhanced grain strength, processed through steaming to retain vitamins, FSSAI and HACCP-compliant, perfect for curries, food processing, and cost-sensitive markets.',
      features: ['Nutritional retention (B vitamins)', 'Non-sticky texture', 'Enhanced grain strength', 'Year-round availability'],
      season: 'Year-round availability',
      packaging: 'PP bags, Jute bags, 5 kg to 50 kg options',
      hscode: '10063010',
      certificate: 'FSSAI, ISO 22000, HACCP',
      image: '/rice/potb.jpeg' },
    {
      name: 'Organic Basmati Rice',
      variety: '1121 Organic, Fragrant Long Grain',
      description: 'Premium oeganic basmati rice with extra-long grains, grown without synthetic pesticides,l certified USDA organic, EU organic,and ideal for  dish and health-conscious markets',
      features: ['Extra-long grain (8.3–8.5 mm)', 'Distinctive aroma', 'Non-sticky texture', 'Year-round availability', 'Pesticide-free'],
      season: 'Year-round availability',
      packaging: 'Vacuum packs, PP bags, Jute bags, 1 kg to 25 kg options,',
      hscode: '10063020',
      certificate: 'FSSAI, USDA Organic, EU Organic, HACCP',
      image: 'https://readdy.ai/api/search-image?query=jasmine%20rice%20fragrant%20long%20grain%20white%20rice%20arranged%20beautifully%20in%20wooden%20bowls%20aromatic%20premium%20quality%20on%20clean%20white%20background%20professional%20food%20photography%20export%20grade%20studio%20lighting&width=600&height=400&seq=jasmine1&orientation=landscape'
    },
    {
      name: 'Non-Basmati Rice',
      variety: 'IR64, Sona Masuri, PR11',
      description: 'High-quality non-basmati rice varieties suitable for various culinary applications. Our rice is carefully processed and sorted for consistent quality.',
      features: ['Consistent quality', 'Good cooking properties', 'Various grain sizes', 'Affordable pricing'],
      season: 'Year-round availability',
      packaging: 'PP bags, Bulk containers',
      hscode: '10063090',
      certificate: 'FSSAI, ISO 22000, HACCP',
      image: 'https://readdy.ai/api/search-image?query=non%20basmati%20rice%20IR64%20sona%20masuri%20varieties%20white%20rice%20grains%20arranged%20in%20wooden%20bowls%20different%20grain%20sizes%20on%20clean%20white%20background%20professional%20food%20photography%20export%20quality%20studio%20lighting&width=600&height=400&seq=nonbasmati1&orientation=landscape'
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
              <span className="text-green-600 font-medium">Premium Rice</span>
              <Link href="/#contact" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-amber-50 to-yellow-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Premium Quality Rice</h1>
          <p className="text-xl text-gray-600 mb-8">
            Export quality rice varieties with superior taste and aroma
          </p>
          <button
            onClick={() => handleWhatsAppOrder('Premium Rice - General Inquiry')}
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
            {riceProducts.map((product, index) => (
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
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">HS Code:</h3>
                          <p className="text-gray-600">{product.hscode}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Certificates:</h3>
                          <p className="text-gray-600">{product.certificate}</p>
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
            onClick={() => handleWhatsAppOrder('Bulk Rice Order')}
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
