// Sample data for testing the fashion thrift marketplace
// This can be used to populate the app with test data

export const sampleProducts = [
  {
    name: "Vintage Levi's 501 Jeans",
    description: "Classic vintage Levi's 501 jeans in excellent condition. Perfect fade and authentic vintage styling. Size 30x32.",
    category: "vintage",
    condition: "good",
    price: 7499.00,
    originalPrice: 9999.00,
    stock: 1,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
      "https://images.unsplash.com/photo-1541840031508-326b77c9a17e?w=500"
    ]
  },
  {
    name: "Designer Silk Blouse",
    description: "Beautiful designer silk blouse in pristine condition. Perfect for professional or evening wear. Size M.",
    category: "tops-blouses",
    condition: "like-new",
    price: 13499.00,
    originalPrice: 26999.00,
    stock: 1,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500"
    ]
  },
  {
    name: "Leather Ankle Boots",
    description: "Stylish leather ankle boots in black. Barely worn, excellent condition. Perfect for any season. Size 8.",
    category: "shoes",
    condition: "like-new",
    price: 10999.00,
    originalPrice: 18499.00,
    stock: 1,
    images: [
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5c?w=500",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    ]
  },
  {
    name: "Vintage Chanel Handbag",
    description: "Authentic vintage Chanel quilted handbag. Classic design with gold chain. Some vintage wear but adds character.",
    category: "bags-accessories",
    condition: "good",
    price: 242999.00,
    originalPrice: 377999.00,
    stock: 1,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    ]
  },
  {
    name: "Bohemian Maxi Dress",
    description: "Beautiful flowy maxi dress with boho prints. Perfect for summer festivals or casual outings. Size S.",
    category: "dresses",
    condition: "like-new",
    price: 6699.00,
    originalPrice: 12199.00,
    stock: 2,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
    ]
  },
  {
    name: "Men's Vintage Leather Jacket",
    description: "Classic brown leather jacket with vintage styling. Authentic wear that adds character. Size L.",
    category: "mens-clothing",
    condition: "good",
    price: 20999.00,
    originalPrice: 37799.00,
    stock: 1,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
      "https://images.unsplash.com/photo-1520975480222-0c40d1ba9ec3?w=500"
    ]
  },
  {
    name: "Statement Gold Earrings",
    description: "Gorgeous gold statement earrings perfect for special occasions. Designer piece in excellent condition.",
    category: "jewelry",
    condition: "like-new",
    price: 15999.00,
    originalPrice: 26999.00,
    stock: 1,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500"
    ]
  },
  {
    name: "Designer Wool Coat",
    description: "Elegant wool coat in navy blue. Perfect for winter styling. Classic cut that never goes out of style. Size M.",
    category: "jackets-coats",
    condition: "good",
    price: 24999.00,
    originalPrice: 54499.00,
    stock: 1,
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500",
      "https://images.unsplash.com/photo-1582142306909-195724d33cb0?w=500"
    ]
  }
];

export const sampleUsers = [
  {
    name: "Emma Fashion",
    email: "seller@thriftx.com",
    role: "seller",
    phone: "+91 98765 43210",
    location: "NIT Tiruchirappalli, Tamil Nadu",
    favoriteStyles: "Vintage, Boho, Sustainable",
    sustainabilityGoals: "Reduce fast fashion impact"
  },
  {
    name: "Alex Style",
    email: "buyer@thriftx.com", 
    role: "buyer",
    phone: "+91 98765 43211",
    location: "Chennai, Tamil Nadu",
    favoriteStyles: "Minimalist, Designer",
    sustainabilityGoals: "Support circular fashion"
  }
];

export const sampleCategories = [
  { id: 'womens-clothing', name: "Women's Clothing", description: 'Dresses, tops, pants, and more' },
  { id: 'mens-clothing', name: "Men's Clothing", description: 'Shirts, pants, jackets, and accessories' },
  { id: 'dresses', name: 'Dresses', description: 'Casual, formal, and vintage dresses' },
  { id: 'tops-blouses', name: 'Tops & Blouses', description: 'Shirts, blouses, and casual tops' },
  { id: 'pants-jeans', name: 'Pants & Jeans', description: 'Denim, trousers, and casual pants' },
  { id: 'skirts-shorts', name: 'Skirts & Shorts', description: 'Mini, midi, maxi skirts and shorts' },
  { id: 'jackets-coats', name: 'Jackets & Coats', description: 'Outerwear for all seasons' },
  { id: 'shoes', name: 'Shoes', description: 'Sneakers, heels, boots, and sandals' },
  { id: 'bags-accessories', name: 'Bags & Accessories', description: 'Handbags, wallets, and accessories' },
  { id: 'jewelry', name: 'Jewelry', description: 'Necklaces, earrings, rings, and watches' },
  { id: 'vintage', name: 'Vintage', description: 'Authentic vintage fashion pieces' },
  { id: 'designer', name: 'Designer', description: 'Luxury and designer fashion items' }
];

// Instructions for using this data:
// 1. Create test user accounts through the registration form
// 2. Login as a seller account
// 3. Manually add fashion products using the sample data above as reference
// 4. Test the full fashion marketplace flow

console.log('Sample fashion data ready for ThriftX Marketplace!');
console.log('Use this data as reference when creating test fashion products.');

export default {
  products: sampleProducts,
  users: sampleUsers,
  categories: sampleCategories
};