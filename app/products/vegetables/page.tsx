'use client';

import Link from 'next/link';

export default function VegetablesPage() {
  const handleWhatsAppOrder = (product: string) => {
    const message = `Hi! I want to place an order for ${product}. Please provide more details about pricing and availability.`;
    const whatsappUrl = `https://wa.me/919635069752?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const vegetableProducts = [
    {
      name: 'Onions',
      variety: 'Nasik Red, Export Grade',
      description:
        'Premium red onions from Nasik, Maharashtra, India, known for their pungent flavor and long storage life, FSSAI-compliant, ideal for Middle Eastern, Southeast Asian, and European markets.',
      features: [
        'Pungent and robust flavor',
        'Long shelf life',
        'Rich red color',
        'Seasonal availability (November–April)',
      ],
      season: 'November to April',
      packaging: 'Mesh bags (10 kg, 25 kg), Crates, bulk (20–50 MT)',
      hscode: '07031010',
      certificate: 'FSSAI, APEDA',
      image:
        '/vagetabals/onion.jpg',
    },
    {
      name: 'Mixed Vegetables',
      variety: 'Assorted Export Blend',
      description:
        'High-quality mixed vegetables from Punjab and Haryana, India, including carrots, beans, and cauliflower, FSSAI-compliant, perfect for ready-to-cook packs in European and North American markets.',
      features: [
        'Varied nutrient profile',
        'Fresh and crisp texture',
        'Convenient blend',
        'Seasonal availability (October–March)',
      ],
      season: 'October to March',
      packaging: 'Cartons (5 kg, 10 kg), Vacuum packs, bulk (10–20 MT)',
      hscode: '07109000',
      certificate: 'FSSAI, APEDA',
      image:
        '/vagetabals/veg.jpg',
    },
    {
      name: 'Potatoes',
      variety: 'Kufri Chandramukhi, Export Grade',
      description:
        'Premium potatoes from Uttar Pradesh and West Bengal, India, known for their smooth texture and versatility, FSSAI-compliant, ideal for processing and fresh consumption in Middle Eastern and African markets.',
      features: [
        'Smooth and firm texture',
        'Versatile for cooking',
        'Long storage life',
        'Year-round availability',
      ],
      season: 'Year-round availability',
      packaging: 'Mesh bags (10 kg, 25 kg), Crates, bulk (20–50 MT)',
      hscode: '07019000',
      certificate: 'FSSAI, APEDA',
      image:
        '/vagetabals/potatoo.jpg',
    },
    {
      name: 'Tomatoes',
      variety: 'Desi Red, Export Grade',
      description:
        'Premium red tomatoes from Maharashtra and Karnataka, India, known for their juicy flavor and vibrant color, GlobalGAP and FSSAI-compliant, perfect for fresh and processed markets in Europe and Southeast Asia.',
      features: [
        'Juicy and rich flavor',
        'Vibrant red color',
        'High lycopene content',
        'Seasonal availability (October–March)',
      ],
      season: 'October to March',
      packaging: 'Cartons (5 kg, 10 kg), Crates, Vacuum packs, bulk (10–20 MT)',
      hscode: '07020000',
      certificate: 'FSSAI, GlobalGAP, APEDA',
      image:
        '/vagetabals/tomato.jpg',
    },
    {
      name: 'Green Chilly',
      variety: 'Indian Green, Export Grade',
      description:
        'Spicy green chilies from Andhra Pradesh and Tamil Nadu, India, known for their fresh heat and vibrant green color, FSSAI-compliant, ideal for Southeast Asian and Middle Eastern cuisines.',
      features: [
        'Fresh and spicy heat',
        'Vibrant green color',
        'Rich flavor',
        'Seasonal availability (May–October)',
      ],
      season: 'May to October',
      packaging: 'Cartons (5 kg, 10 kg), Crates, Vacuum packs, bulk (10–15 MT)',
      hscode: '07096010',
      certificate: 'FSSAI, APEDA',
      image:
        '/vagetabals/chili.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              href="/"
              className="text-2xl font-['Pacifico'] text-green-600 cursor-pointer"
            >
              DAS Traders & Exports
            </Link>
            <nav className="flex space-x-8">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                Home
              </Link>
              <span className="text-green-600 font-medium">
                Fresh Vegetables
              </span>
              <Link
                href="/#contact"
                className="text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-lime-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Premium Fresh Vegetables
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Authentic Indian vegetables with exceptional freshness and quality
          </p>
          <button
            onClick={() =>
              handleWhatsAppOrder('Fresh Vegetables - General Inquiry')
            }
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
            {vegetableProducts.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      {product.name}
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                      {product.description}
                    </p>

                    <div className="space-y-4 mb-8">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          Varieties Available:
                        </h3>
                        <p className="text-gray-600">{product.variety}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          Key Features:
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          {product.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center">
                              <div className="w-4 h-4 flex items-center justify-center bg-green-100 rounded-full mr-2">
                                <i className="ri-check-line text-xs text-green-600"></i>
                              </div>
                              <span className="text-sm text-gray-700">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            Season:
                          </h3>
                          <p className="text-gray-600">{product.season}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            Packaging:
                          </h3>
                          <p className="text-gray-600">{product.packaging}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            HS Code:
                          </h3>
                          <p className="text-gray-600">{product.hscode}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            Certificates:
                          </h3>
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
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Place Your Order?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Contact us on WhatsApp for instant quotes and bulk order pricing
          </p>
          <button
            onClick={() => handleWhatsAppOrder('Bulk Vegetables Order')}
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
