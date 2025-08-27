'use client';
import Head from 'next/head';
import Link from 'next/link';
import { useEffect } from 'react';
import AwardCertificate from "../components/AwardCertificate";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";


export default function Home() {
  useEffect(() => {
    // Smooth scrolling for the entire document
    document.documentElement.style.scrollBehavior = 'smooth';

    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all elements with animation class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppOrder = (product: string) => {
    const message = `Hi! I want to place an order for ${product}. Please provide more details about pricing and availability.`;
    const whatsappUrl = `https://wa.me/919883927317?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleLocationClick = () => {
    window.open('https://maps.app.goo.gl/PTgmhMURGMqzCMZ4A', '_blank');
  };

  const products = [
    {
      name: 'Fresh Fruits',
      description: 'Premium quality fresh fruits including mangoes, bananas, oranges, and seasonal varieties',
      image: 'https://readdy.ai/api/search-image?query=vibrant%20colorful%20fresh%20tropical%20fruits%20mangoes%20bananas%20oranges%20arranged%20beautifully%20on%20clean%20white%20background%20professional%20food%20photography%20high%20quality%20export%20grade%20fruits%20with%20natural%20lighting%20studio%20photography&width=400&height=300&seq=fruits1&orientation=landscape',
      link: '/products/fruits'
    },
    {
      name: 'Fresh Vegetables',
      description: 'Farm-fresh vegetables including tomatoes, onions, potatoes, and leafy greens......',
      image: 'https://readdy.ai/api/search-image?query=fresh%20colorful%20vegetables%20tomatoes%20onions%20potatoes%20leafy%20greens%20arranged%20neatly%20on%20clean%20white%20background%20professional%20food%20photography%20export%20quality%20vegetables%20studio%20lighting&width=400&height=300&seq=vegetables1&orientation=landscape',
      link: '/products/vegetables'
    },
    {
      name: 'Aromatic Spices',
      description: 'High-quality spices including turmeric, cardamom, black pepper, and traditional spice blends',
      image: 'https://readdy.ai/api/search-image?query=colorful%20aromatic%20spices%20turmeric%20cardamom%20black%20pepper%20cinnamon%20arranged%20in%20wooden%20bowls%20on%20clean%20white%20background%20professional%20food%20photography%20export%20grade%20spices%20studio%20lighting&width=400&height=300&seq=spices1&orientation=landscape',
      link: '/products/spices'
    },
    {
      name: 'Premium Rice',
      description: 'Various rice varieties including basmati, jasmine, and long-grain rice........................',
      image: 'https://readdy.ai/api/search-image?query=different%20varieties%20of%20premium%20rice%20grains%20basmati%20jasmine%20long%20grain%20rice%20displayed%20in%20wooden%20bowls%20on%20clean%20white%20background%20professional%20food%20photography%20export%20quality%20rice%20studio%20lighting&width=400&height=300&seq=rice1&orientation=landscape',
      link: '/products/rice'
    },
    {
      name: 'Premium Tea',
      description: 'Finest quality tea leaves including black tea, green tea, chai blends, and specialty Darjeeling varieties',
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      link: '/products/tea'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Quality Sourcing',
      description: 'We carefully select the finest products directly from trusted farmers and suppliers',
      icon: 'ri-plant-line'
    },
    {
      step: '02',
      title: 'Quality Control',
      description: 'Rigorous testing and inspection ensures only premium quality products are processed',
      icon: 'ri-shield-check-line'
    },
    {
      step: '03',
      title: 'Processing & Packaging',
      description: 'State-of-the-art facilities process and package products maintaining freshness',
      icon: 'ri-box-3-line'
    },
    {
      step: '04',
      title: 'Global Shipping',
      description: 'Efficient logistics network delivers fresh products worldwide with care',
      icon: 'ri-ship-line'
    }
  ];

  const globalCountries = [
    { name: 'Bangladesh', flag: '🇧🇩', image: 'https://readdy.ai/api/search-image?query=beautiful%20landmark%20or%20cityscape%20of%20Bangladesh%20Dhaka%20city%20skyline%20modern%20buildings%20traditional%20architecture%20representing%20the%20country%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=bangladesh1&orientation=landscape' },
    { name: 'Nepal', flag: '🇳🇵', image: 'https://readdy.ai/api/search-image?query=beautiful%20landmark%20or%20cityscape%20of%20Nepal%20Kathmandu%20city%20traditional%20architecture%20mountains%20backdrop%20representing%20the%20country%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=nepal1&orientation=landscape' },
    { name: 'Sri Lanka', flag: '🇱🇰', image: 'https://readdy.ai/api/search-image?query=beautiful%20landmark%20or%20cityscape%20of%20Sri%20Lanka%20Colombo%20city%20coastal%20view%20modern%20buildings%20traditional%20architecture%20representing%20the%20country%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=srilanka1&orientation=landscape' },
    { name: 'Saudi Arabia', flag: '🇸🇦', image: 'https://readdy.ai/api/search-image?query=beautiful%20landmark%20or%20cityscape%20of%20Saudi%20Arabia%20Riyadh%20city%20modern%20skyscrapers%20desert%20architecture%20representing%20the%20country%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=saudi1&orientation=landscape' },
    { name: 'UAE', flag: '🇦🇪', image: 'https://readdy.ai/api/search-image?query=beautiful%20landmark%20or%20cityscape%20of%20UAE%20Dubai%20city%20modern%20skyscrapers%20futuristic%20architecture%20representing%20the%20country%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=uae1&orientation=landscape' },
    { name: 'Vietnam', flag: '🇻🇳', image: 'https://readdy.ai/api/search-image?query=beautiful%20landmark%20or%20cityscape%20of%20Vietnam%20Ho%20Chi%20Minh%20City%20traditional%20and%20modern%20architecture%20representing%20the%20country%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=vietnam1&orientation=landscape' },
    { name: 'Malaysia', flag: '🇲🇾', image: 'https://readdy.ai/api/search-image?query=beautiful%20landmark%20or%20cityscape%20of%20Malaysia%20Kuala%20Lumpur%20city%20Petronas%20Towers%20modern%20skyscrapers%20representing%20the%20country%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=malaysia1&orientation=landscape' },
    { name: 'Europe', flag: '🇪🇺', image: 'https://readdy.ai/api/search-image?query=beautiful%20European%20cityscape%20modern%20buildings%20historical%20architecture%20representing%20Europe%20for%20business%20export%20trading%20professional%20photography&width=300&height=200&seq=europe1&orientation=landscape' }
  ];

  const domesticStates = [
    { name: 'West Bengal', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20Kolkata%20West%20Bengal%20iconic%20landmarks%20Victoria%20Memorial%20Howrah%20Bridge%20representing%20the%20state%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=westbengal1&orientation=landscape' },
    { name: 'Delhi', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20New%20Delhi%20India%20Gate%20Red%20Fort%20modern%20buildings%20representing%20the%20capital%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=delhi1&orientation=landscape' },
    { name: 'Mumbai', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20Mumbai%20Gateway%20of%20India%20Marine%20Drive%20skyscrapers%20representing%20the%20financial%20capital%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=mumbai1&orientation=landscape' },
    { name: 'Chennai', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20Chennai%20Marina%20Beach%20modern%20buildings%20traditional%20architecture%20representing%20Tamil%20Nadu%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=chennai1&orientation=landscape' },
    { name: 'Bangalore', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20Bangalore%20modern%20IT%20buildings%20gardens%20representing%20the%20Silicon%20Valley%20of%20India%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=bangalore1&orientation=landscape' },
    { name: 'Kolkata', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20Kolkata%20Howrah%20Bridge%20Dakshineswar%20Temple%20representing%20the%20cultural%20capital%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=kolkata1&orientation=landscape' },
    { name: 'Hyderabad', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20Hyderabad%20Charminar%20modern%20HITEC%20City%20representing%20the%20pearl%20city%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=hyderabad1&orientation=landscape' },
    { name: 'Pune', image: 'https://readdy.ai/api/search-image?query=beautiful%20cityscape%20of%20Pune%20modern%20buildings%20traditional%20architecture%20representing%20Maharashtra%20for%20business%20trading%20professional%20photography&width=300&height=200&seq=pune1&orientation=landscape' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Head>
  {/* Primary Title & Description */}
  <title>DAS Traders & Exports | Basmati Rice, Spices & Fresh Vegetables</title>
  <meta 
    name="description" 
    content="DAS Traders & Exports is a trusted supplier of premium basmati rice, organic spices, potatoes, onions, pineapples, and fresh vegetables from West Bengal, India. Exporting worldwide with consistent quality." 
  />
  
  {/* Keywords (optional, low SEO impact but fine to keep) */}
  <meta 
    name="keywords" 
    content="basmati rice export, onion export, potato supplier, Indian spices, fresh vegetables export, DAS Traders" 
  />
  
  {/* Mobile Responsive */}
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  {/* Open Graph for Social Sharing */}
  <meta property="og:title" content="DAS Traders & Exports | Premium Agricultural Exports" />
  <meta property="og:description" content="Your trusted partner for high-quality basmati rice, spices, and fresh produce exports from India." />
  <meta property="og:image" content="/image/dastraders.jpg" />
  <meta property="og:url" content="https://yourwebsite.com" />
  <meta property="og:type" content="website" />

  {/* Canonical URL */}
  <link rel="canonical" href="https://yourwebsite.com" />

  {/* Fonts & Icons */}
  <link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css" rel="stylesheet" />

  {/* Google Translate */}
  <script
    type="text/javascript"
    src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    defer
  ></script>
  <script
    type="text/javascript"
    dangerouslySetInnerHTML={{
      __html: `
        function googleTranslateElementInit() {
          if (typeof google !== 'undefined' && google.translate) {
            new google.translate.TranslateElement({
              pageLanguage: 'en',
              layout: google.translate.TranslateElement.InlineLayout.HORIZONTAL,
              autoDisplay: false
            }, 'google_translate_element');
          }
        }
      `,
    }}
  />
</Head>


      <Navbar />
      <Hero />
     
      {/* Domestic Supply Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12 animate-on-scroll">
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full">
              <i className="ri-map-2-line text-xl sm:text-2xl text-blue-600"></i>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mb-3 sm:mb-4">
              Domestic Supply Network
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto px-4">
              Serving major cities and states across India with fresh, quality agricultural products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 animate-on-scroll">
            {domesticStates.map((state, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-32 sm:h-40 overflow-hidden">
                  <img
                    src={state.image}
                    alt={state.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl mb-1 sm:mb-2">🇮🇳</div>
                  <span className="text-slate-800 font-semibold text-sm sm:text-base">{state.name}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center animate-on-scroll">
            <button
              onClick={() => handleWhatsAppOrder('domestic supply inquiry')}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer text-sm sm:text-base"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              Order for Domestic Supply
            </button>
          </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="py-12 sm:py-16 bg-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12 animate-on-scroll">
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center bg-emerald-600 rounded-full">
              <i className="ri-global-line text-xl sm:text-2xl text-white"></i>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
              Global Reach
            </h2>
            <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto px-4">
              Exporting premium quality products to countries across Asia, Middle East, and Europe
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 animate-on-scroll">
            {globalCountries.map((country, index) => (
              <div key={index} className="bg-slate-700 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-32 sm:h-40 overflow-hidden">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-3 sm:p-4 text-center">
                  <div className="text-lg sm:text-2xl mb-1 sm:mb-2">{country.flag}</div>
                  <span className="text-white font-semibold text-sm sm:text-base">{country.name}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center animate-on-scroll">
            <button
              onClick={() => handleWhatsAppOrder('international export inquiry')}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer text-sm sm:text-base"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              Get International Quote
            </button>
          </div>
        </div>
      </section>

 
        

      {/* Products Section */}
      <section id="products" className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-slate-800 mb-3 sm:mb-4 animate-on-scroll">
            Our Premium Products
          </h2>
          <p className="text-center text-slate-600 mb-8 sm:mb-12 max-w-2xl mx-auto animate-on-scroll px-4 text-sm sm:text-base">
            We offer the finest selection of agricultural products, carefully sourced and quality-tested for domestic and international markets.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100 animate-on-scroll">
                <div className="h-40 sm:h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-2 sm:mb-3">{product.name}</h3>
                  <p className="text-slate-600 mb-3 sm:mb-4 text-sm sm:text-base">{product.description}</p>
                  <div className="space-y-2">
                    <Link
                      href={product.link}
                      className="w-full px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-green-700 transition-all duration-300 whitespace-nowrap cursor-pointer block text-center text-sm sm:text-base shadow-lg"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-slate-800 mb-3 sm:mb-4 animate-on-scroll">
            Our Process
          </h2>
          <p className="text-center text-slate-600 mb-8 sm:mb-12 max-w-2xl mx-auto animate-on-scroll px-4 text-sm sm:text-base">
            From farm to your doorstep, we follow a meticulous process to ensure the highest quality products reach you.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative mb-4 sm:mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-white border-2 border-emerald-200 rounded-full flex items-center justify-center mb-4 shadow-lg transition-all duration-300 hover:scale-110">
                    <i className={`${step.icon} text-xl sm:text-2xl text-emerald-600`}></i>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shadow-lg">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-2 sm:mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base px-2">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Rates Section */}
      <section className="py-12 sm:py-16 bg-emerald-600">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 sm:p-12 text-white text-center animate-on-scroll border border-white/20">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">Competitive International Rates</h2>
            <p className="text-base sm:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto opacity-90 px-4">
              We offer the most competitive pricing in the market without compromising on quality.
              Our direct relationships with farmers and efficient logistics ensure the best rates for our customers worldwide.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
              <div className="bg-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-white/20 rounded-full">
                  <i className="ri-money-dollar-circle-line text-xl sm:text-2xl"></i>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Best Market Prices</h3>
                <p className="opacity-90 text-sm sm:text-base">Competitive rates for bulk and retail orders</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-white/20 rounded-full">
                  <i className="ri-global-line text-xl sm:text-2xl"></i>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Worldwide Shipping</h3>
                <p className="opacity-90 text-sm sm:text-base">Cost-effective international delivery options</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-white/20 rounded-full">
                  <i className="ri-discount-percent-line text-xl sm:text-2xl"></i>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">Volume Discounts</h3>
                <p className="opacity-90 text-sm sm:text-base">Special pricing for large quantity orders</p>
              </div>
            </div>
            <button
              onClick={() => handleWhatsAppOrder('pricing inquiry')}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-slate-50 transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer text-sm sm:text-base"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              Get Quote on WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Customer Care Section */}
      <section className="py-12 sm:py-16 bg-blue-600">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-8 sm:mb-12 animate-on-scroll">
            Exceptional Customer Care
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="animate-on-scroll">
              <h3 className="text-black sm:text-2xl font-bold text-slate-800 mb-4 sm:mb-6">24/7 Support for Our Global Customers</h3>
              <p className="text-black mb-4 sm:mb-6 text-sm sm:text-base">
  Our dedicated customer care team is always ready to assist you with orders, inquiries, and support.
  We understand the importance of timely communication in international trade.
</p>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center p-3 sm:p-4 bg-emerald-50 rounded-xl">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-emerald-100 rounded-full mr-3 sm:mr-4">
                    <i className="ri-customer-service-2-line text-emerald-600 text-sm sm:text-base"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm sm:text-base">Instant WhatsApp Support</h4>
                    <p className="text-slate-600 text-xs sm:text-sm">Quick responses to all your queries</p>
                  </div>
                </div>
                <div className="flex items-center p-3 sm:p-4 bg-blue-50 rounded-xl">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-blue-100 rounded-full mr-3 sm:mr-4">
                    <i className="ri-time-line text-blue-600 text-sm sm:text-base"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm sm:text-base">Order Tracking</h4>
                    <p className="text-slate-600 text-xs sm:text-sm">Real-time updates on your shipments</p>
                  </div>
                </div>
                <div className="flex items-center p-3 sm:p-4 bg-purple-50 rounded-xl">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-purple-100 rounded-full mr-3 sm:mr-4">
                    <i className="ri-shield-check-line text-purple-600 text-sm sm:text-base"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm sm:text-base">Quality Assurance</h4>
                    <p className="text-slate-600 text-xs sm:text-sm">100% satisfaction guarantee</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:pl-8 animate-on-scroll">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20customer%20service%20representative%20in%20modern%20office%20environment%20helping%20international%20clients%20with%20agricultural%20export%20orders%20friendly%20business%20atmosphere%20with%20computers%20and%20communication%20equipment&width=500&height=400&seq=customer1&orientation=landscape"
                alt="Customer Service"
                className="w-full h-64 sm:h-96 object-cover object-top rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-slate-800 mb-8 sm:mb-12 animate-on-scroll">
            Why Choose DAS Traders & Exports ?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center p-6 sm:p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 animate-on-scroll">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center bg-emerald-100 rounded-full">
                <i className="ri-global-line text-xl sm:text-2xl text-emerald-600"></i>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-3 sm:mb-4">International Export</h3>
              <p className="text-slate-600 text-sm sm:text-base">Serving customers worldwide with reliable shipping and quality assurance for international markets.</p>
            </div>
            <div className="text-center p-6 sm:p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 animate-on-scroll">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center bg-blue-100 rounded-full">
                <i className="ri-shield-check-line text-xl sm:text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-3 sm:mb-4">Quality Guaranteed</h3>
              <p className="text-slate-600 text-sm sm:text-base">Rigorous quality control and certification processes ensure only the finest products reach our customers.</p>
            </div>
            <div className="text-center p-6 sm:p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 animate-on-scroll sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center bg-orange-100 rounded-full">
                <i className="ri-truck-line text-xl sm:text-2xl text-orange-600"></i>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-3 sm:mb-4">Fast Delivery</h3>
              <p className="text-slate-600 text-sm sm:text-base">Efficient logistics network ensuring fresh products reach you quickly, both domestically and internationally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mb-4 sm:mb-6">About DAS Traders & Exports</h2>
              <p className="text-slate-600 mb-3 sm:mb-4 text-sm sm:text-base">
                With years of experience in agricultural exports, DAS Traders has built a reputation for delivering premium quality fruits, vegetables, spices, and rice to customers worldwide.
              </p>
              <p className="text-slate-600 mb-4 sm:mb-6 text-sm sm:text-base">
                We work directly with farmers and suppliers to ensure the highest quality products while maintaining competitive prices for both domestic and international markets.
              </p>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-emerald-100 rounded-full mr-3">
                    <i className="ri-check-line text-emerald-600 text-sm sm:text-base"></i>
                  </div>
                  <span className="text-slate-700 text-sm sm:text-base">Direct farmer partnerships</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-emerald-100 rounded-full mr-3">
                    <i className="ri-check-line text-emerald-600 text-sm sm:text-base"></i>
                  </div>
                  <span className="text-slate-700 text-sm sm:text-base">Direct collaboration with manufacturers</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-emerald-100 rounded-full mr-3">
                    <i className="ri-check-line text-emerald-600 text-sm sm:text-base"></i>
                  </div>
                  <span className="text-slate-700 text-sm sm:text-base">International quality standards</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-emerald-100 rounded-full mr-3">
                    <i className="ri-check-line text-emerald-600 text-sm sm:text-base"></i>
                  </div>
                  <span className="text-slate-700 text-sm sm:text-base">Competitive pricing</span>
                </div>
              </div>
            </div>
            <div className="lg:pl-8 animate-on-scroll">
              <img
                src="/image/dastraders.jpg"
                alt="DAS Traders Facility"
              className="w-[700px] h-[450px] object-cover rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105"

              />
            </div>
          </div>
        </div>
      </section>

{/* ✅ Add Award Section here */}
      <AwardCertificate />

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 bg-slate-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 animate-on-scroll">Contact Us</h2>
          <p className="text-base sm:text-xl text-slate-300 mb-8 sm:mb-12 animate-on-scroll px-4">
            Ready to place an order or have questions? Get in touch with us through any of these channels.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="bg-slate-700 p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 animate-on-scroll">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-green-100 rounded-full">
                <i className="ri-whatsapp-fill text-xl sm:text-2xl text-green-600"></i>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">WhatsApp</h3>
              <p className="text-slate-300 mb-3 sm:mb-4 text-xs sm:text-sm">Quick orders and instant responses</p>
              <button
                onClick={() => handleWhatsAppOrder('inquiry')}
                className="px-3 sm:px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-300 whitespace-nowrap cursor-pointer text-xs sm:text-sm"
              >
                Chat Now
              </button>
            </div>
            <div className="bg-slate-700 p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 animate-on-scroll">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-blue-100 rounded-full">
                <i className="ri-phone-fill text-xl sm:text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Phone</h3>
              <p className="text-slate-300 mb-3 sm:mb-4 text-xs sm:text-sm">Direct business inquiries  <br />for produce related inquiries</p>
              <a
                href="tel:+919883927317"
                className="px-3 sm:px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block text-xs sm:text-sm"
              >
                Call Now
              </a>
            </div>
            <div className="bg-slate-700 p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 animate-on-scroll">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-purple-100 rounded-full">
                <i className="ri-mail-fill text-xl sm:text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Email</h3>
              <p className="text-slate-300 mb-3 sm:mb-4 text-xs sm:text-sm">Detailed quotes and documentation</p>
              <a
  href="mailto:dastradersandexports@gmail.com?subject=Business%20Inquiry&body=Hello%20DAS%20TRADERS%2C%0AI%20would%20like%20to%20know%20more%20about%20your%20products."
  className="px-3 sm:px-6 py-2 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg font-medium hover:from-purple-600 hover:to-violet-700 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block text-xs sm:text-sm break-all"
>
  Email Us
</a>

            </div>
            <div className="bg-slate-700 p-4 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 animate-on-scroll">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-red-100 rounded-full">
                <i className="ri-map-pin-fill text-xl sm:text-2xl text-red-600"></i>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Location</h3>
              <p className="text-slate-300 mb-3 sm:mb-4 text-xs sm:text-sm">Wherehouse, Islampur <br /> Uttardanaj Pur, West Bengal</p>
              <button
                onClick={handleLocationClick}
                className="px-3 sm:px-6 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg font-medium hover:from-red-600 hover:to-pink-700 transition-all duration-300 whitespace-nowrap cursor-pointer text-xs sm:text-sm"
              >
                View on Map




              </button>
            </div>
          </div>
          <div className="bg-slate-700 text-white rounded-2xl p-6 sm:p-8 animate-on-scroll">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Ready to Order?</h3>
            <p className="text-base sm:text-lg mb-4 sm:mb-6 px-4">Click below to start your order on WhatsApp with our team</p>
            <button
              onClick={() => handleWhatsAppOrder('bulk order inquiry')}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer text-sm sm:text-lg"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              Order on WhatsApp Now
            </button>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="animate-on-scroll">
              <div className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className="text-lg sm:text-2xl font-['Pacifico'] text-emerald-400">DAS Traders & Exports</div>
              </div>
              <p className="text-slate-300 mb-3 sm:mb-4 text-sm sm:text-base">Premium agricultural exports serving domestic and international markets with quality and reliability.</p>
              <div className="flex space-x-3 sm:space-x-4">
                <a href="#" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-slate-800 hover:bg-blue-600 rounded-full transition-all duration-300 cursor-pointer">
                  <i className="ri-facebook-fill text-white text-sm"></i>
                </a>
                <a href="https://www.instagram.com/dastraders_and_exports_1?igsh=MXJqMnludWlvbDh5aw==" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-slate-800 hover:bg-pink-600 rounded-full transition-all duration-300 cursor-pointer">
                  <i className="ri-instagram-fill text-white text-sm"></i>
                </a>
                <a href="https://www.linkedin.com/in/rahul-das-3b3932293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_apps" className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-slate-800 hover:bg-blue-500 rounded-full transition-all duration-300 cursor-pointer">
                  <i className="ri-linkedin-fill text-white text-sm"></i>
                </a>
              </div>
            </div>
            <div className="animate-on-scroll">
              <h3 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Products</h3>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                <li><a href="#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Fresh Fruits</a></li>
                <li><a href="#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Vegetables</a></li>
                <li><a href="#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Spices</a></li>
                <li><a href="#products" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Rice</a></li>
              </ul>
            </div>
            <div className="animate-on-scroll">
              <h3 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Services</h3>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                <li><a href="#" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Domestic Supply</a></li>
                <li><a href="#" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">International Export</a></li>
                <li><a href="#" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Bulk Orders</a></li>
                <li><a href="#" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Custom Packaging</a></li>
              </ul>
            </div>
            <div className="animate-on-scroll">
              <h3 className="font-semibold text-white mb-3 sm:mb-4 text-sm sm:text-base">Contact Info</h3>
              <div className="space-y-2 text-slate-300 text-xs sm:text-sm">
                <p><i className="ri-whatsapp-line mr-2 text-emerald-400"></i>+91 9883927317</p>
                <p><i className="ri-phone-line mr-2 text-emerald-400"></i>+91 963506975 </p>
                <p><i className="ri-mail-line mr-2 text-emerald-400"></i> dastradersandexports@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-6 sm:mt-8 pt-6 sm:pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-2 sm:space-x-3 mb-3 md:mb-0">
                <span className="text-lg sm:text-xl font-['Pacifico'] text-emerald-400">DAS Traders & Exports</span>
              </div>
              <p className="text-slate-400 text-center text-xs sm:text-sm">&copy; 2024 DAS Traders & Exports. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}