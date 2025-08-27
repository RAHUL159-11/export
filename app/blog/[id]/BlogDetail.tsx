
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface BlogDetailProps {
  blogId: string;
}

export default function BlogDetail({ blogId }: BlogDetailProps) {
  const [blogPost, setBlogPost] = useState<any>(null);

  const blogPosts = {
    '1': {
      id: 1,
      title: 'Top 10 Health Benefits of Fresh Mangoes',
      excerpt: 'Discover the incredible nutritional value and health benefits of premium mangoes.',
      category: 'Fruits',
      author: 'DAS Traders Team',
      date: '2024-01-15',
      readTime: '5 min read',
      image: 'https://readdy.ai/api/search-image?query=fresh%20ripe%20mangoes%20cut%20in%20pieces%20showing%20golden%20flesh%20nutritional%20benefits%20healthy%20fruit%20display%20on%20wooden%20background%20professional%20food%20photography%20vibrant%20colors&width=800&height=500&seq=blogdetail1&orientation=landscape',
      content: `
        <h2>The Nutritional Powerhouse</h2>
        <p>Mangoes are often called the "king of fruits," and for good reason. These tropical delights are packed with essential vitamins, minerals, and antioxidants that provide numerous health benefits.</p>
        
        <h3>1. Rich in Vitamin C</h3>
        <p>A single cup of mango provides about 67% of the daily recommended intake of vitamin C, which boosts immune function and promotes healthy skin.</p>
        
        <h3>2. High in Vitamin A</h3>
        <p>Mangoes are an excellent source of vitamin A, essential for good vision, immune function, and cellular communication.</p>
        
        <h3>3. Packed with Antioxidants</h3>
        <p>The vibrant orange color of mangoes indicates high levels of beta-carotene and other antioxidants that fight free radicals in the body.</p>
        
        <h3>4. Supports Heart Health</h3>
        <p>The fiber, potassium, and vitamin content in mangoes support cardiovascular health by helping to maintain healthy blood pressure levels.</p>
        
        <h3>5. Aids Digestion</h3>
        <p>Mangoes contain digestive enzymes called amylases, which help break down carbohydrates and improve digestion.</p>
        
        <h3>6. Boosts Brain Health</h3>
        <p>The vitamin B6 in mangoes is crucial for maintaining proper brain function and mood regulation.</p>
        
        <h3>7. Promotes Healthy Skin</h3>
        <p>The vitamin C and vitamin A in mangoes promote collagen production, keeping skin healthy and youthful.</p>
        
        <h3>8. May Help Prevent Cancer</h3>
        <p>Studies suggest that the antioxidants in mangoes may have anti-cancer properties, particularly against colon and breast cancers.</p>
        
        <h3>9. Supports Eye Health</h3>
        <p>The zeaxanthin and lutein in mangoes help protect the retina and may reduce the risk of macular degeneration.</p>
        
        <h3>10. Alkalizes the Body</h3>
        <p>Despite their sweet taste, mangoes help maintain the body's alkaline balance, which is important for overall health.</p>
        
        <h2>Choosing Quality Mangoes</h2>
        <p>At DAS Traders, we source only the finest mangoes from trusted orchards. Our mangoes are:</p>
        <ul>
          <li>Hand-picked at optimal ripeness</li>
          <li>Free from harmful pesticides</li>
          <li>Carefully packed to maintain freshness</li>
          <li>Available in premium varieties like Alphonso and Kesar</li>
        </ul>
        
        <p>Experience the incredible taste and health benefits of premium mangoes with DAS Traders. Contact us today to place your order!</p>
      `
    },
    '2': {
      id: 2,
      title: 'The Journey of Basmati Rice: From Farm to Table',
      excerpt: 'Explore the traditional cultivation methods and processing techniques that make Basmati rice special.',
      category: 'Rice',
      author: 'DAS Traders Team',
      date: '2024-01-12',
      readTime: '7 min read',
      image: 'https://readdy.ai/api/search-image?query=basmati%20rice%20cultivation%20in%20fields%20traditional%20farming%20methods%20workers%20harvesting%20premium%20rice%20grains%20agricultural%20landscape%20rural%20setting%20professional%20photography&width=800&height=500&seq=blogdetail2&orientation=landscape',
      content: `
        <h2>The Heritage of Basmati Rice</h2>
        <p>Basmati rice has been cultivated in the Indian subcontinent for centuries. This aromatic long-grain rice is prized worldwide for its distinctive fragrance, delicate flavor, and fluffy texture.</p>
        
        <h3>Traditional Cultivation Methods</h3>
        <p>Basmati rice requires specific climatic conditions and traditional farming techniques passed down through generations:</p>
        
        <h4>Soil Preparation</h4>
        <p>The fields are carefully prepared with organic matter and traditional fertilizers to ensure optimal growing conditions.</p>
        
        <h4>Seedling Preparation</h4>
        <p>Seeds are carefully selected and prepared in nurseries before transplanting to the main fields.</p>
        
        <h4>Water Management</h4>
        <p>Precise water management is crucial for basmati cultivation, with fields flooded and drained at specific intervals.</p>
        
        <h3>The Aging Process</h3>
        <p>What makes basmati truly special is the aging process:</p>
        <ul>
          <li>Rice is aged for 12-24 months in controlled conditions</li>
          <li>Aging reduces moisture content and enhances aroma</li>
          <li>The grains become longer and more fragrant</li>
          <li>Cooking quality improves significantly</li>
        </ul>
        
        <h3>Quality Processing</h3>
        <p>At DAS Traders, our basmati rice undergoes rigorous processing:</p>
        <ul>
          <li>Careful cleaning and sorting</li>
          <li>Removal of broken grains and impurities</li>
          <li>Polishing to achieve the perfect finish</li>
          <li>Quality testing at every stage</li>
        </ul>
        
        <h3>Varieties We Offer</h3>
        <ul>
          <li><strong>1121 Basmati:</strong> Extra long grain with excellent aroma</li>
          <li><strong>Pusa Basmati:</strong> Traditional variety with authentic taste</li>
          <li><strong>Traditional Basmati:</strong> Classic variety with time-tested quality</li>
        </ul>
        
        <p>Experience the authentic taste of premium aged basmati rice with DAS Traders. Our commitment to quality ensures you receive the finest rice for your table.</p>
      `
    },
    '3': {
      id: 3,
      title: 'Turmeric: The Golden Spice with Healing Powers',
      excerpt: 'Learn about the medicinal properties of turmeric and our premium quality standards.',
      category: 'Spices',
      author: 'DAS Traders Team',
      date: '2024-01-10',
      readTime: '6 min read',
      image: 'https://readdy.ai/api/search-image?query=golden%20turmeric%20powder%20and%20fresh%20turmeric%20roots%20arranged%20beautifully%20traditional%20indian%20spices%20healing%20properties%20medicinal%20herbs%20wooden%20background%20professional%20photography&width=800&height=500&seq=blogdetail3&orientation=landscape',
      content: `
        <h2>The Golden Healer</h2>
        <p>Turmeric, known as "Haldi" in India, has been revered for thousands of years for its medicinal properties and culinary uses. This golden spice is a cornerstone of Ayurvedic medicine and modern wellness.</p>
        
        <h3>Health Benefits of Turmeric</h3>
        
        <h4>1. Anti-Inflammatory Properties</h4>
        <p>Curcumin, the active compound in turmeric, has powerful anti-inflammatory effects that may help reduce chronic inflammation.</p>
        
        <h4>2. Antioxidant Power</h4>
        <p>Turmeric is rich in antioxidants that help protect cells from damage caused by free radicals.</p>
        
        <h4>3. Supports Heart Health</h4>
        <p>Regular consumption of turmeric may help improve heart health by reducing inflammation and oxidative stress.</p>
        
        <h4>4. Aids Digestion</h4>
        <p>Turmeric stimulates bile production, which aids in the digestion of fats and improves overall digestive health.</p>
        
        <h4>5. Boosts Immune System</h4>
        <p>The antimicrobial properties of turmeric help strengthen the immune system and fight infections.</p>
        
        <h3>Cultivation and Processing</h3>
        <p>Our premium turmeric is sourced from the finest farms:</p>
        
        <h4>Growing Conditions</h4>
        <ul>
          <li>Grown in mineral-rich soil</li>
          <li>Optimal climate with proper rainfall</li>
          <li>Organic farming practices</li>
          <li>Hand-harvested at peak maturity</li>
        </ul>
        
        <h4>Processing Excellence</h4>
        <ul>
          <li>Traditional curing methods</li>
          <li>Sun-drying for optimal flavor</li>
          <li>Steam sterilization for safety</li>
          <li>Fine grinding to achieve smooth texture</li>
        </ul>
        
        <h3>Quality Standards</h3>
        <p>DAS Traders ensures the highest quality turmeric:</p>
        <ul>
          <li><strong>Curcumin Content:</strong> Minimum 3.5% curcumin for maximum potency</li>
          <li><strong>Color:</strong> Vibrant golden-yellow indicating freshness</li>
          <li><strong>Purity:</strong> Free from adulterants and artificial colors</li>
          <li><strong>Moisture:</strong> Controlled moisture content for longer shelf life</li>
        </ul>
        
        <h3>Uses in Cooking</h3>
        <p>Turmeric is versatile in culinary applications:</p>
        <ul>
          <li>Essential spice in curry powders</li>
          <li>Natural food coloring agent</li>
          <li>Key ingredient in golden milk</li>
          <li>Seasoning for rice and vegetables</li>
        </ul>
        
        <p>Choose DAS Traders for premium quality turmeric that brings both flavor and health benefits to your kitchen.</p>
      `
    },
    '4': {
      id: 4,
      title: 'Organic Vegetable Farming: Our Sustainable Approach',
      excerpt: 'Discover our commitment to sustainable and organic farming practices.',
      category: 'Vegetables',
      author: 'DAS Traders Team',
      date: '2024-01-08',
      readTime: '8 min read',
      image: 'https://readdy.ai/api/search-image?query=organic%20vegetable%20farming%20fresh%20tomatoes%20onions%20potatoes%20growing%20in%20healthy%20soil%20sustainable%20agriculture%20eco-friendly%20farming%20methods%20professional%20photography&width=800&height=500&seq=blogdetail4&orientation=landscape',
      content: `
        <h2>Sustainable Agriculture for a Better Future</h2>
        <p>At DAS Traders, we believe in sustainable agriculture that not only produces high-quality vegetables but also protects the environment for future generations.</p>
        
        <h3>Our Organic Farming Principles</h3>
        
        <h4>1. Soil Health Management</h4>
        <p>We prioritize soil health through:</p>
        <ul>
          <li>Crop rotation to maintain soil fertility</li>
          <li>Composting and organic matter addition</li>
          <li>Minimal soil disturbance practices</li>
          <li>Cover cropping to prevent erosion</li>
        </ul>
        
        <h4>2. Natural Pest Management</h4>
        <p>Our integrated pest management includes:</p>
        <ul>
          <li>Beneficial insects for natural pest control</li>
          <li>Companion planting strategies</li>
          <li>Neem-based organic pesticides</li>
          <li>Physical barriers and traps</li>
        </ul>
        
        <h4>3. Water Conservation</h4>
        <p>We implement water-efficient practices:</p>
        <ul>
          <li>Drip irrigation systems</li>
          <li>Rainwater harvesting</li>
          <li>Mulching to reduce evaporation</li>
          <li>Proper drainage systems</li>
        </ul>
        
        <h3>Organic Vegetable Varieties</h3>
        
        <h4>Premium Tomatoes</h4>
        <p>Our organic tomatoes are grown without synthetic fertilizers or pesticides, resulting in:</p>
        <ul>
          <li>Rich, natural flavor</li>
          <li>Higher nutritional content</li>
          <li>Better shelf life</li>
          <li>Environmental sustainability</li>
        </ul>
        
        <h4>Fresh Onions</h4>
        <p>Organically grown onions offer:</p>
        <ul>
          <li>Stronger flavor profile</li>
          <li>Extended storage life</li>
          <li>Chemical-free cultivation</li>
          <li>Consistent quality</li>
        </ul>
        
        <h4>Quality Potatoes</h4>
        <p>Our organic potatoes feature:</p>
        <ul>
          <li>Superior cooking quality</li>
          <li>Uniform size and shape</li>
          <li>Natural resistance to diseases</li>
          <li>Better nutritional profile</li>
        </ul>
        
        <h3>Certification and Standards</h3>
        <p>Our organic vegetables meet international standards:</p>
        <ul>
          <li>USDA Organic certification</li>
          <li>EU Organic standards compliance</li>
          <li>Regular third-party inspections</li>
          <li>Detailed traceability records</li>
        </ul>
        
        <h3>Benefits of Organic Vegetables</h3>
        
        <h4>For Health</h4>
        <ul>
          <li>No harmful pesticide residues</li>
          <li>Higher antioxidant levels</li>
          <li>Better nutritional density</li>
          <li>Enhanced natural flavors</li>
        </ul>
        
        <h4>For Environment</h4>
        <ul>
          <li>Improved soil health</li>
          <li>Reduced water pollution</li>
          <li>Biodiversity conservation</li>
          <li>Lower carbon footprint</li>
        </ul>
        
        <h3>Our Commitment</h3>
        <p>DAS Traders is committed to:</p>
        <ul>
          <li>Supporting local farming communities</li>
          <li>Promoting sustainable agriculture</li>
          <li>Delivering premium quality organic vegetables</li>
          <li>Ensuring food safety and traceability</li>
        </ul>
        
        <p>Choose DAS Traders for organic vegetables that are good for you and good for the planet. Experience the difference that sustainable farming makes.</p>
      `
    },
    '5': {
      id: 5,
      title: 'Export Quality Standards: What Makes Our Products Premium',
      excerpt: 'Understanding the international quality standards that make DAS Traders products stand out.',
      category: 'Quality',
      author: 'DAS Traders Team',
      date: '2024-01-05',
      readTime: '6 min read',
      image: 'https://readdy.ai/api/search-image?query=quality%20control%20laboratory%20testing%20agricultural%20products%20international%20standards%20certification%20premium%20export%20quality%20professional%20testing%20environment%20modern%20facility&width=800&height=500&seq=blogdetail5&orientation=landscape',
      content: `
        <h2>Excellence in Every Export</h2>
        <p>At DAS Traders, quality is not just a promise—it's our commitment to delivering the finest agricultural products to international markets. Our rigorous quality standards ensure that every product meets or exceeds global expectations.</p>
        
        <h3>International Quality Certifications</h3>
        
        <h4>HACCP (Hazard Analysis Critical Control Points)</h4>
        <p>Our HACCP certification ensures:</p>
        <ul>
          <li>Systematic identification of food safety hazards</li>
          <li>Critical control points monitoring</li>
          <li>Preventive measures implementation</li>
          <li>Continuous improvement processes</li>
        </ul>
        
        <h4>ISO 22000 Food Safety Management</h4>
        <p>This certification guarantees:</p>
        <ul>
          <li>Comprehensive food safety management</li>
          <li>Risk-based approach to food safety</li>
          <li>Integration with other management systems</li>
          <li>Continuous monitoring and improvement</li>
        </ul>
        
        <h4>Global GAP Certification</h4>
        <p>Our Global GAP compliance ensures:</p>
        <ul>
          <li>Good Agricultural Practices</li>
          <li>Sustainable farming methods</li>
          <li>Worker safety and welfare</li>
          <li>Environmental protection</li>
        </ul>
        
        <h3>Quality Control Process</h3>
        
        <h4>Source Verification</h4>
        <ul>
          <li>Farmer selection and training</li>
          <li>Field inspection and monitoring</li>
          <li>Soil and water testing</li>
          <li>Seed quality verification</li>
        </ul>
        
        <h4>Harvesting Standards</h4>
        <ul>
          <li>Optimal harvesting time determination</li>
          <li>Proper harvesting techniques</li>
          <li>Immediate post-harvest handling</li>
          <li>Temperature control maintenance</li>
        </ul>
        
        <h4>Processing Excellence</h4>
        <ul>
          <li>State-of-the-art processing facilities</li>
          <li>Automated sorting and grading</li>
          <li>Contamination prevention measures</li>
          <li>Quality testing at every stage</li>
        </ul>
        
        <h3>Laboratory Testing</h3>
        
        <h4>Microbiological Testing</h4>
        <p>We conduct comprehensive testing for:</p>
        <ul>
          <li>Pathogenic bacteria (E.coli, Salmonella)</li>
          <li>Yeast and mold counts</li>
          <li>Total bacterial count</li>
          <li>Coliforms detection</li>
        </ul>
        
        <h4>Chemical Analysis</h4>
        <p>Our chemical testing includes:</p>
        <ul>
          <li>Pesticide residue analysis</li>
          <li>Heavy metals detection</li>
          <li>Aflatoxin testing</li>
          <li>Nutritional composition analysis</li>
        </ul>
        
        <h4>Physical Quality Parameters</h4>
        <ul>
          <li>Size and color uniformity</li>
          <li>Moisture content analysis</li>
          <li>Foreign matter detection</li>
          <li>Defect assessment</li>
        </ul>
        
        <h3>Packaging and Storage</h3>
        
        <h4>Food-Grade Packaging</h4>
        <ul>
          <li>FDA-approved packaging materials</li>
          <li>Moisture and contamination protection</li>
          <li>Proper labeling and traceability</li>
          <li>Temperature-controlled storage</li>
        </ul>
        
        <h4>Cold Chain Management</h4>
        <ul>
          <li>Temperature monitoring throughout transport</li>
          <li>Humidity control systems</li>
          <li>Real-time tracking systems</li>
          <li>Emergency response protocols</li>
        </ul>
        
        <h3>Continuous Improvement</h3>
        <p>Our commitment to quality includes:</p>
        <ul>
          <li>Regular quality audits and assessments</li>
          <li>Customer feedback integration</li>
          <li>Technology upgrades and innovations</li>
          <li>Staff training and development</li>
        </ul>
        
        <h3>Customer Assurance</h3>
        <p>When you choose DAS Traders, you get:</p>
        <ul>
          <li>Complete product traceability</li>
          <li>Quality certificates with each shipment</li>
          <li>24/7 customer support</li>
          <li>Satisfaction guarantee</li>
        </ul>
        
        <p>Experience the DAS Traders difference—where quality meets excellence in every shipment. Contact us today to learn more about our premium agricultural products.</p>
      `
    },
    '6': {
      id: 6,
      title: 'Seasonal Fruit Guide: Best Times to Source Premium Fruits',
      excerpt: 'A comprehensive guide to fruit seasons in India and optimal sourcing times.',
      category: 'Fruits',
      author: 'DAS Traders Team',
      date: '2024-01-03',
      readTime: '5 min read',
      image: 'https://readdy.ai/api/search-image?query=seasonal%20fresh%20fruits%20calendar%20different%20varieties%20mangoes%20oranges%20bananas%20arranged%20by%20seasons%20colorful%20display%20professional%20food%20photography&width=800&height=500&seq=blogdetail6&orientation=landscape',
      content: `
        <h2>Timing is Everything in Fruit Sourcing</h2>
        <p>Understanding fruit seasons is crucial for sourcing the highest quality produce. At DAS Traders, we leverage our deep knowledge of seasonal patterns to provide you with the freshest, most flavorful fruits year-round.</p>
        
        <h3>Spring Season (March - May)</h3>
        
        <h4>Mangoes - The King of Fruits</h4>
        <p><strong>Peak Season:</strong> March to July</p>
        <p><strong>Best Varieties:</strong></p>
        <ul>
          <li><strong>Alphonso:</strong> April-June, known for its sweetness and aroma</li>
          <li><strong>Kesar:</strong> May-July, distinctive saffron color</li>
          <li><strong>Totapuri:</strong> March-May, excellent for processing</li>
        </ul>
        <p><strong>Quality Indicators:</strong> Rich aroma, slight give when pressed, vibrant color</p>
        
        <h4>Early Summer Fruits</h4>
        <ul>
          <li><strong>Watermelons:</strong> March-May, high water content, refreshing</li>
          <li><strong>Muskmelons:</strong> March-June, sweet and aromatic</li>
          <li><strong>Pineapples:</strong> March-June, peak sweetness and juiciness</li>
        </ul>
        
        <h3>Summer Season (June - August)</h3>
        
        <h4>Late Mango Varieties</h4>
        <ul>
          <li><strong>Dasheri:</strong> June-August, excellent flavor</li>
          <li><strong>Langra:</strong> July-August, unique taste profile</li>
          <li><strong>Chausa:</strong> July-August, aromatic and sweet</li>
        </ul>
        
        <h4>Summer Specialties</h4>
        <ul>
          <li><strong>Lychees:</strong> May-July, delicate sweetness</li>
          <li><strong>Jackfruit:</strong> June-August, versatile usage</li>
          <li><strong>Grapes:</strong> June-September, various varieties available</li>
        </ul>
        
        <h3>Monsoon Season (September - November)</h3>
        
        <h4>Citrus Fruits Begin</h4>
        <p><strong>Peak Season:</strong> October-March</p>
        <ul>
          <li><strong>Sweet Lime:</strong> October-February, mild and refreshing</li>
          <li><strong>Oranges:</strong> November-March, high vitamin C content</li>
          <li><strong>Lemons:</strong> Year-round, peak quality in winter</li>
        </ul>
        
        <h4>Transitional Fruits</h4>
        <ul>
          <li><strong>Bananas:</strong> Year-round availability, consistent quality</li>
          <li><strong>Papayas:</strong> Year-round, peak quality in cooler months</li>
          <li><strong>Coconuts:</strong> Year-round, tender coconuts in summer</li>
        </ul>
        
        <h3>Winter Season (December - February)</h3>
        
        <h4>Citrus Peak Season</h4>
        <ul>
          <li><strong>Oranges:</strong> November-February, juiciest and sweetest</li>
          <li><strong>Sweet Lime:</strong> December-March, peak flavor</li>
          <li><strong>Pomegranates:</strong> October-February, antioxidant-rich</li>
        </ul>
        
        <h4>Winter Specialties</h4>
        <ul>
          <li><strong>Apples:</strong> October-March, crisp and sweet</li>
          <li><strong>Strawberries:</strong> December-March, peak flavor and aroma</li>
          <li><strong>Custard Apples:</strong> October-February, creamy texture</li>
        </ul>
        
        <h3>Year-Round Availability</h3>
        
        <h4>Consistent Quality Fruits</h4>
        <ul>
          <li><strong>Bananas:</strong> Cavendish, Robusta varieties</li>
          <li><strong>Papayas:</strong> Red Lady, Taiwan varieties</li>
          <li><strong>Coconuts:</strong> Fresh and tender varieties</li>
          <li><strong>Guavas:</strong> Peak quality in winter months</li>
        </ul>
        
        <h3>Sourcing Best Practices</h3>
        
        <h4>Pre-Season Planning</h4>
        <ul>
          <li>Advance contracts with reliable growers</li>
          <li>Quality specifications agreement</li>
          <li>Harvest scheduling coordination</li>
          <li>Transport and logistics preparation</li>
        </ul>
        
        <h4>Peak Season Management</h4>
        <ul>
          <li>Daily quality monitoring</li>
          <li>Optimal harvesting timing</li>
          <li>Rapid processing and packaging</li>
          <li>Temperature-controlled storage</li>
        </ul>
        
        <h3>Quality Indicators by Fruit</h3>
        
        <h4>Mangoes</h4>
        <ul>
          <li>Strong, sweet aroma</li>
          <li>Slight softness when gently pressed</li>
          <li>Vibrant color typical of variety</li>
          <li>No black spots or blemishes</li>
        </ul>
        
        <h4>Citrus Fruits</h4>
        <ul>
          <li>Heavy weight indicating high juice content</li>
          <li>Bright, uniform color</li>
          <li>Firm texture without soft spots</li>
          <li>Fresh citrus aroma</li>
        </ul>
        
        <h4>Bananas</h4>
        <ul>
          <li>Uniform yellow color (depending on ripeness required)</li>
          <li>No brown spots or bruises</li>
          <li>Firm texture</li>
          <li>Fresh appearance</li>
        </ul>
        
        <h3>DAS Traders Advantage</h3>
        <p>Our seasonal expertise ensures:</p>
        <ul>
          <li>Optimal harvesting timing for maximum flavor</li>
          <li>Direct relationships with seasonal growers</li>
          <li>Advanced storage and ripening facilities</li>
          <li>Year-round supply chain management</li>
        </ul>
        
        <p>Partner with DAS Traders for seasonal fruit sourcing that maximizes quality, flavor, and customer satisfaction. Our deep understanding of fruit seasons ensures you receive the best produce at the right time.</p>
      `
    }
  };

  useEffect(() => {
    const post = blogPosts[blogId as keyof typeof blogPosts];
    setBlogPost(post);
  }, [blogId]);

  if (!blogPost) {
    return <div>Blog post not found</div>;
  }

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
                DAS Traders
              </Link>
            </div>
            <nav className="flex space-x-8">
              <Link href="/" className="text-slate-600 hover:text-emerald-600 cursor-pointer transition-all duration-300">
                Home
              </Link>
              <Link href="/#products" className="text-slate-600 hover:text-emerald-600 cursor-pointer transition-all duration-300">
                Products
              </Link>
              <Link href="/blog" className="text-emerald-600 font-medium cursor-pointer transition-all duration-300">
                Blog
              </Link>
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

      {/* Article Header */}
      <section className="py-12 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                {blogPost.category}
              </span>
              <span className="text-slate-500">{blogPost.readTime}</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-800 mb-4">
              {blogPost.title}
            </h1>
            <div className="flex items-center justify-center space-x-4 text-slate-600">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 flex items-center justify-center bg-emerald-100 rounded-full">
                  <i className="ri-leaf-line text-emerald-600 text-sm"></i>
                </div>
                <span className="font-medium">{blogPost.author}</span>
              </div>
              <span>•</span>
              <span>{new Date(blogPost.date).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src={blogPost.image}
              alt={blogPost.title}
              className="w-full h-64 md:h-96 object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            <div 
              dangerouslySetInnerHTML={{ __html: blogPost.content }}
              className="text-slate-700 leading-relaxed"
              style={{
                fontSize: '18px',
                lineHeight: '1.8'
              }}
            />
          </div>

          {/* Social Share */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Share this article</h3>
            <div className="flex space-x-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer">
                <i className="ri-facebook-fill mr-2"></i>
                Facebook
              </button>
              <button className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors cursor-pointer">
                <i className="ri-twitter-fill mr-2"></i>
                Twitter
              </button>
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors cursor-pointer">
                <i className="ri-linkedin-fill mr-2"></i>
                LinkedIn
              </button>
            </div>
          </div>

          {/* Back to Blog */}
          <div className="mt-8 text-center">
            <Link 
              href="/blog"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-green-700 transition-all duration-300 cursor-pointer"
            >
              <i className="ri-arrow-left-line mr-2"></i>
              Back to Blog
            </Link>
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
                <div className="text-2xl font-['Pacifico'] text-emerald-400">DAS Traders</div>
              </div>
              <p className="text-slate-300 mb-4">Premium agricultural exports serving domestic and international markets with quality and reliability.</p>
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
                <li><Link href="/blog" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Fruits & Health</Link></li>
                <li><Link href="/blog" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Farming Tips</Link></li>
                <li><Link href="/blog" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Export Guidelines</Link></li>
                <li><Link href="/blog" className="hover:text-emerald-400 cursor-pointer transition-colors duration-300">Quality Standards</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Contact Info</h3>
              <div className="space-y-2 text-slate-300">
                <p><i className="ri-whatsapp-line mr-2 text-emerald-400"></i> +91 9635069752</p>
                <p><i className="ri-phone-line mr-2 text-emerald-400"></i> +91 9883927317</p>
                <p><i className="ri-mail-line mr-2 text-emerald-400"></i> dastraders@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-emerald-400 to-green-500 rounded-full">
                  <i className="ri-leaf-line text-white text-sm"></i>
                </div>
                <span className="text-xl font-['Pacifico'] text-emerald-400">DAS Traders</span>
              </div>
              <p className="text-slate-400 text-center">&copy; 2024 DAS Traders. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .prose h2 {
          color: #1e293b;
          font-size: 1.875rem;
          font-weight: 700;
          margin: 2rem 0 1rem 0;
          line-height: 1.2;
        }
        .prose h3 {
          color: #334155;
          font-size: 1.5rem;
          font-weight: 600;
          margin: 1.5rem 0 0.75rem 0;
          line-height: 1.3;
        }
        .prose h4 {
          color: #475569;
          font-size: 1.25rem;
          font-weight: 600;
          margin: 1.25rem 0 0.5rem 0;
          line-height: 1.4;
        }
        .prose p {
          margin: 1rem 0;
          color: #64748b;
        }
        .prose ul {
          margin: 1rem 0;
          padding-left: 1.5rem;
        }
        .prose li {
          margin: 0.5rem 0;
          color: #64748b;
        }
        .prose strong {
          color: #1e293b;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}