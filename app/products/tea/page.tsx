'use client';

import Link from 'next/link';

export default function teapage() {
  const handleWhatsAppOrder = (product: string) => {
    const message = `Hi! I want to place an order for ${product}. Please provide more details about pricing and availability.`;
    const whatsappUrl = `https://wa.me/919635069752?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const teaProducts = [
    {
      name: 'Assam CTC Tea',
      variety: 'CTC (Crush, Tear, Curl)',
      description:
        'Strong, bold-flavored Assam CTC tea, perfect for chai blends and high-demand export markets. Rich color, malty taste, and excellent aroma.',
      features: [
        'Strong malty flavor',
        'Rich golden liquor',
        'Ideal for chai blends',
        'High caffeine content',
      ],
      season: 'June to September (Peak)',
      packaging: 'Bulk 25kg jute bags, 1kg vacuum packs',
      certificate: 'FSSAI, ISO 22000, Rainforest Alliance Certified',
      hscode: '09023090',
      image: '/tea/assam.jpg'
    },
    {
      name: 'Darjeeling First Flush Tea',
      variety: 'Orthodox, First Flush',
      description:
        'Premium Darjeeling first flush tea with delicate floral aroma, light liquor, and rare muscatel flavor, highly sought after in Europe, Japan, and the Middle East.',
      features: [
        'Floral aroma',
        'Muscatel flavor',
        'Light golden liquor',
        'Hand-picked leaves',
      ],
      season: 'March to April',
      packaging: '500g foil packs, 25kg bulk cartons',
      certificate: 'FSSAI, Organic India, GI Certified',
      hscode: '09021010',
      image:
        '/tea/der.jpg'},
    {
      name: 'Nilgiri Orthodox Tea',
      variety: 'Orthodox, Whole Leaf',
      description:
        'Aromatic Nilgiri orthodox tea with brisk flavor and bright liquor, ideal for blending and direct export to high-demand markets.',
      features: [
        'Brisk, lively flavor',
        'Bright amber liquor',
        'Aromatic and smooth',
        'Year-round supply',
      ],
      season: 'Year-round availability',
      packaging: 'Bulk 25kg cartons, 1kg foil packs',
      certificate: 'FSSAI, HACCP, Fairtrade Certified',
      hscode: '09021090',
      image:
        '/tea/ortt.jpg'},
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
              <span className="text-green-600 font-medium">High-Demand Tea</span>
              <Link href="/#contact" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-teal-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">High-Demand Tea for Export</h1>
          <p className="text-xl text-gray-600 mb-8">
            Finest Indian teas with global certifications and export-ready packaging
          </p>
          <button
            onClick={() => handleWhatsAppOrder('High-Demand Tea - General Inquiry')}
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
            {teaProducts.map((product, index) => (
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

                      {/* HS Code and Certificate */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="hscode">
                          <h3 className="font-semibold text-gray-900 mb-1">HS Code:</h3>
                          <p className="text-gray-600">{product.hscode}</p>
                        </div>
                        <div className="certificate">
                          <h3 className="font-semibold text-gray-900 mb-1">Certificate:</h3>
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
            onClick={() => handleWhatsAppOrder('Bulk Tea Order')}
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
