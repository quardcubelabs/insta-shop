// Shared product data to be used across the app
// This acts as a simple "data store" to simulate a backend API

// All available products in the app
export const ALL_PRODUCTS = [
  // Featured products
  {
    id: 'p1',
    productName: 'Summer Dress',
    price: 'TSh 120,000',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Beautiful summer dress, perfect for beach days and casual outings.',
    user: 'fashionstore',
    userImage: 'https://randomuser.me/api/portraits/women/43.jpg',
    likes: 342,
    rating: 4.7,
    reviews: 48,
  },
  {
    id: 'p2',
    productName: 'Wireless Earbuds',
    price: 'TSh 315,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'High-quality wireless earbuds with noise cancellation.',
    user: 'techgadgets',
    userImage: 'https://randomuser.me/api/portraits/men/32.jpg',
    likes: 568,
    rating: 4.8,
    reviews: 92,
  },
  {
    id: 'p3',
    productName: 'Modern Lamp',
    price: 'TSh 195,000',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Elegant modern lamp for your living room or bedroom.',
    user: 'homedesign',
    userImage: 'https://randomuser.me/api/portraits/women/65.jpg',
    likes: 226,
    rating: 4.5,
    reviews: 36,
  },
  
  // Mobile phones
  {
    id: 'p4',
    productName: 'iPhone 13 Pro Max',
    price: 'TSh 2,350,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'The latest iPhone with A15 Bionic chip, Pro camera system and incredible battery life.',
    user: 'mobilehub',
    userImage: 'https://randomuser.me/api/portraits/men/85.jpg',
    likes: 987,
    rating: 4.9,
    reviews: 124,
  },
  {
    id: 'p5',
    productName: 'Samsung Galaxy S21 Ultra',
    price: 'TSh 1,890,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Experience next-level performance with this flagship smartphone featuring a 108MP camera and 120Hz display.',
    user: 'samsungofficial',
    userImage: 'https://randomuser.me/api/portraits/women/28.jpg',
    likes: 754,
    rating: 4.7,
    reviews: 98,
  },
  {
    id: 'p6',
    productName: 'Google Pixel 6 Pro',
    price: 'TSh 1,650,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Google\'s best smartphone yet with the custom Tensor chip and amazing photography capabilities.',
    user: 'pixelfans',
    userImage: 'https://randomuser.me/api/portraits/men/22.jpg',
    likes: 432,
    rating: 4.6,
    reviews: 75,
  },
  {
    id: 'p7',
    productName: 'Huawei P50 Pro',
    price: 'TSh 1,850,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1615649913524-21f720a0a0e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Huawei\'s premium flagship with exceptional camera system and sleek design.',
    user: 'huaweiofficial',
    userImage: 'https://randomuser.me/api/portraits/women/33.jpg',
    likes: 623,
    rating: 4.5,
    reviews: 82,
  },
  {
    id: 'p8',
    productName: 'Infinix Zero Ultra',
    price: 'TSh 720,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587714656374-fb3c9c3a4977?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Flagship killer with 200MP camera, 180W fast charging and curved AMOLED display.',
    user: 'infinixmobile',
    userImage: 'https://randomuser.me/api/portraits/men/52.jpg',
    likes: 415,
    rating: 4.3,
    reviews: 65,
  },
  {
    id: 'p9',
    productName: 'Tecno Phantom X2 Pro',
    price: 'TSh 850,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Premium smartphone with retractable portrait lens, MediaTek Dimensity 9000 processor and premium build quality.',
    user: 'technomobile',
    userImage: 'https://randomuser.me/api/portraits/women/46.jpg',
    likes: 374,
    rating: 4.4,
    reviews: 57,
  },
  
  // Additional products
  {
    id: 'p10',
    productName: 'Winter Jacket',
    price: 'TSh 250,000',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Stay warm and stylish with this premium winter jacket, perfect for cold weather.',
    user: 'fashiontrends',
    userImage: 'https://randomuser.me/api/portraits/women/23.jpg',
    likes: 289,
    rating: 4.5,
    reviews: 41,
  },
  {
    id: 'p11',
    productName: 'Running Shoes',
    price: 'TSh 180,000',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Professional running shoes with advanced cushioning and support for maximum comfort.',
    user: 'sportsgear',
    userImage: 'https://randomuser.me/api/portraits/men/45.jpg',
    likes: 521,
    rating: 4.7,
    reviews: 88,
  },
  {
    id: 'p12',
    productName: 'Coffee Maker',
    price: 'TSh 220,000',
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Premium coffee maker that brews perfect coffee every time, with programmable settings.',
    user: 'homeessentials',
    userImage: 'https://randomuser.me/api/portraits/women/37.jpg',
    likes: 347,
    rating: 4.6,
    reviews: 53,
  },
  
  // More phones
  {
    id: 'p13',
    productName: 'Xiaomi Mi 11',
    price: 'TSh 1,250,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1598965402089-897c69523374?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Powerful performance with Snapdragon 888, 108MP camera and 120Hz AMOLED display.',
    user: 'xiaomiofficial',
    userImage: 'https://randomuser.me/api/portraits/men/67.jpg',
    likes: 678,
    rating: 4.5,
    reviews: 94,
  },
  {
    id: 'p14',
    productName: 'Oppo Find X5 Pro',
    price: 'TSh 1,790,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1598327952558-4d1f526aae23?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Cutting-edge smartphone with Hasselblad camera system and stunning design.',
    user: 'oppostore',
    userImage: 'https://randomuser.me/api/portraits/women/55.jpg',
    likes: 492,
    rating: 4.6,
    reviews: 76,
  },
  {
    id: 'p15',
    productName: 'Vivo X80 Pro',
    price: 'TSh 1,580,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Photography focused smartphone with ZEISS optics and professional portrait mode.',
    user: 'vivomobile',
    userImage: 'https://randomuser.me/api/portraits/men/72.jpg',
    likes: 408,
    rating: 4.4,
    reviews: 62,
  },
  {
    id: 'p16',
    productName: 'Nothing Phone (1)',
    price: 'TSh 1,200,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1490885578174-acda8905c2c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Innovative smartphone with unique Glyph interface and clean Nothing OS experience.',
    user: 'nothingtech',
    userImage: 'https://randomuser.me/api/portraits/men/19.jpg',
    likes: 567,
    rating: 4.3,
    reviews: 79,
  },
  {
    id: 'p17',
    productName: 'Realme GT 2 Pro',
    price: 'TSh 1,350,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1570891836654-32f9c2e0ed6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Flagship killer with Snapdragon 8 Gen 1, sustainable bio-based design and large AMOLED display.',
    user: 'realmeofficial',
    userImage: 'https://randomuser.me/api/portraits/women/39.jpg',
    likes: 389,
    rating: 4.5,
    reviews: 58,
  },
  {
    id: 'p18',
    productName: 'Nokia X30 5G',
    price: 'TSh 950,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1589634749000-1e72e2c0c866?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Eco-friendly smartphone with 100% recycled aluminum frame and 65% recycled plastic back.',
    user: 'nokiamobile',
    userImage: 'https://randomuser.me/api/portraits/men/91.jpg',
    likes: 412,
    rating: 4.2,
    reviews: 47,
  },
  {
    id: 'p19',
    productName: 'Itel S23',
    price: 'TSh 380,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Affordable smartphone with stylish design, large display and long-lasting battery.',
    user: 'itelmobile',
    userImage: 'https://randomuser.me/api/portraits/women/57.jpg',
    likes: 295,
    rating: 4.0,
    reviews: 38,
  },
  {
    id: 'p20',
    productName: 'Motorola Edge 30 Pro',
    price: 'TSh 1,450,000',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1533228876829-65c94e7b5025?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Flagship smartphone with Snapdragon 8 Gen 1, 144Hz OLED display and 68W fast charging.',
    user: 'motorolaofficial',
    userImage: 'https://randomuser.me/api/portraits/men/36.jpg',
    likes: 458,
    rating: 4.5,
    reviews: 67,
  },
];

// Function to get products by category
export const getProductsByCategory = (category) => {
  if (category === 'All') {
    return ALL_PRODUCTS;
  }
  return ALL_PRODUCTS.filter(product => product.category === category);
};

// Function to search products
export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase().trim();
  return ALL_PRODUCTS.filter(product => 
    product.productName.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
};

// Function to get featured products
export const getFeaturedProducts = (limit = 6) => {
  return [...ALL_PRODUCTS]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, limit);
};

// Function to get new arrivals
export const getNewArrivals = (limit = 6) => {
  // In a real app, this would sort by date added
  return [...ALL_PRODUCTS]
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);
};

// Function to get related products
export const getRelatedProducts = (productId, limit = 4) => {
  const product = ALL_PRODUCTS.find(p => p.id === productId);
  if (!product) return [];
  
  return ALL_PRODUCTS
    .filter(p => p.id !== productId && p.category === product.category)
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);
};

// Function to get product by ID
export const getProductById = (productId) => {
  return ALL_PRODUCTS.find(p => p.id === productId);
}; 