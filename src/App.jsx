import React, { useState } from 'react';
import { ShoppingCart, User, Package, Star, Plus, Minus, Trash2, Phone, Mail, MapPin, Shield, Truck, Clock, Award, ChevronRight, Facebook, Twitter, Instagram, Heart } from 'lucide-react';

// Sample product data - Traditional Indian/Rajasthani items
const products = [
  {
    id: 1,
    name: "Handcrafted Rajasthani Jewellery Set",
    price: 2499.99,
    originalPrice: 3499.99,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop",
    rating: 4.8,
    description: "Exquisite traditional Rajasthani jewellery with intricate mirror work and authentic craftsmanship",
    category: "Jewellery",
    featured: true
  },
  {
    id: 2,
    name: "Royal Marwari Bandhani Saree",
    price: 4299.99,
    originalPrice: 5999.99,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop",
    rating: 4.9,
    description: "Authentic Bandhani saree with traditional tie-dye patterns from the heart of Rajasthan",
    category: "Clothing",
    featured: true
  },
  {
    id: 3,
    name: "Marwar Palace Wall Art",
    price: 1899.99,
    originalPrice: 2599.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    rating: 4.7,
    description: "Hand-painted traditional wall art depicting royal Marwar heritage and culture",
    category: "Art & Decor",
    featured: false
  },
  {
    id: 4,
    name: "Handwoven Dhurrie Carpet",
    price: 3299.99,
    originalPrice: 4299.99,
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop",
    rating: 4.6,
    description: "Traditional handwoven dhurrie with geometric patterns and natural dyes",
    category: "Home Decor",
    featured: true
  },
  {
    id: 5,
    name: "Brass Rajasthani Handicrafts",
    price: 899.99,
    originalPrice: 1299.99,
    image: "https://images.unsplash.com/photo-1582746833059-093c2b6d0b59?w=400&h=400&fit=crop",
    rating: 4.5,
    description: "Intricately designed brass artifacts showcasing traditional Marwari craftsmanship",
    category: "Handicrafts",
    featured: false
  },
  {
    id: 6,
    name: "Embroidered Marwari Lehenga",
    price: 8999.99,
    originalPrice: 12999.99,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=400&fit=crop",
    rating: 4.9,
    description: "Stunning hand-embroidered lehenga with mirror work and traditional motifs",
    category: "Clothing",
    featured: true
  },
  {
    id: 7,
    name: "Wooden Carved Furniture Set",
    price: 15999.99,
    originalPrice: 19999.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    rating: 4.8,
    description: "Handcrafted wooden furniture with traditional Marwari carvings and designs",
    category: "Furniture",
    featured: false
  },
  {
    id: 8,
    name: "Traditional Marwari Turban",
    price: 799.99,
    originalPrice: 1199.99,
    image: "https://images.unsplash.com/photo-1594736797933-d0ca9886c446?w=400&h=400&fit=crop",
    rating: 4.4,
    description: "Authentic Marwari pagri (turban) in vibrant colors with traditional patterns",
    category: "Accessories",
    featured: false
  }
];

const categories = ["All", "Jewellery", "Clothing", "Art & Decor", "Home Decor", "Handicrafts", "Furniture", "Accessories"];

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [wishlist, setWishlist] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  });

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleOrderComplete = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Order completed successfully!\nTotal: ₹${total.toFixed(2)}\nThank you, ${formData.firstName}!\n\nYour order will be processed within 24 hours.`);
    setShowForm(false);
    setCart([]);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India'
    });
  };

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  // Header Component
  const renderHeader = () => (
    <header className="bg-green-900 text-white shadow-2xl">
      {/* Top Bar */}
      <div className="bg-green-950 py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-6">
            <div className="flex items-center space-x-1">
              <Phone className="h-3 w-3" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="h-3 w-3" />
              <span>info@themarwarhouse.com</span>
            </div>
          </div>
          <div className="flex space-x-3">
            <Facebook className="h-4 w-4 hover:text-green-300 cursor-pointer" />
            <Instagram className="h-4 w-4 hover:text-green-300 cursor-pointer" />
            <Twitter className="h-4 w-4 hover:text-green-300 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-green-700 p-2 rounded-lg">
              <Package className="h-8 w-8 text-green-200" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-green-100">The Marwar House</h1>
              <p className="text-green-300 text-sm">Authentic Rajasthani Heritage</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`hover:text-green-300 transition-colors font-medium ${currentPage === 'home' ? 'text-green-300 border-b-2 border-green-300 pb-1' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('products')}
              className={`hover:text-green-300 transition-colors font-medium ${currentPage === 'products' ? 'text-green-300 border-b-2 border-green-300 pb-1' : ''}`}
            >
              Products
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className={`hover:text-green-300 transition-colors font-medium ${currentPage === 'about' ? 'text-green-300 border-b-2 border-green-300 pb-1' : ''}`}
            >
              About Us
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`hover:text-green-300 transition-colors font-medium ${currentPage === 'contact' ? 'text-green-300 border-b-2 border-green-300 pb-1' : ''}`}
            >
              Contact
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="relative p-2 hover:bg-green-800 rounded-lg transition-colors">
              <Heart className="h-6 w-6" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 hover:bg-green-800 rounded-lg transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  // Product Card Component
  const renderProductCard = (product) => (
    <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative group">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          {product.featured && (
            <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
              Featured
            </span>
          )}
          <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <button 
            onClick={() => toggleWishlist(product)}
            className={`p-2 rounded-full transition-colors ${
              wishlist.find(item => item.id === product.id) 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-600 hover:bg-red-50'
            }`}
          >
            <Heart className="h-4 w-4 fill-current" />
          </button>
        </div>
        <div className="absolute bottom-3 right-3 bg-green-600 text-white px-2 py-1 rounded-full text-sm flex items-center">
          <Star className="h-4 w-4 mr-1 fill-current" />
          {product.rating}
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-2">
          <span className="text-green-600 text-sm font-medium">{product.category}</span>
        </div>
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-green-700">₹{product.price}</span>
            <span className="text-gray-400 line-through">₹{product.originalPrice}</span>
          </div>
        </div>
        <button 
          onClick={() => addToCart(product)}
          className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );

  // Home Page
  const renderHomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-900 via-green-800 to-green-700 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 text-center z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Royal <br />
            <span className="text-green-300">Rajasthani Heritage</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Authentic handcrafted treasures from the royal land of Marwar. Each piece tells a story of tradition, craftsmanship, and cultural richness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('products')}
              className="bg-green-600 hover:bg-green-500 px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <span>Shop Collection</span>
              <ChevronRight className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="border-2 border-green-300 text-green-300 hover:bg-green-300 hover:text-green-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Our Story
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-green-50 to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:bg-green-600 transition-colors">
                <Truck className="h-8 w-8 text-green-600 group-hover:text-white mx-auto" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders above ₹2000</p>
            </div>
            <div className="text-center group">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:bg-green-600 transition-colors">
                <Shield className="h-8 w-8 text-green-600 group-hover:text-white mx-auto" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
              <p className="text-gray-600">100% secure transactions</p>
            </div>
            <div className="text-center group">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:bg-green-600 transition-colors">
                <Award className="h-8 w-8 text-green-600 group-hover:text-white mx-auto" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Authentic Quality</h3>
              <p className="text-gray-600">Genuine handcrafted items</p>
            </div>
            <div className="text-center group">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:bg-green-600 transition-colors">
                <Clock className="h-8 w-8 text-green-600 group-hover:text-white mx-auto" />
              </div>
              <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
              <p className="text-gray-600">Always here to help</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Featured Collection</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Handpicked treasures showcasing the finest of Rajasthani craftsmanship and royal heritage
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.filter(p => p.featured).map(product => renderProductCard(product))}
          </div>
          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage('products')}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors inline-flex items-center space-x-2"
            >
              <span>View All Products</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-green-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-green-200 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new collections and exclusive offers
          </p>
          <div className="max-w-md mx-auto flex">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-l-lg text-gray-800 focus:outline-none"
            />
            <button className="bg-green-600 hover:bg-green-500 px-6 py-3 rounded-r-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  // Products Page
  const renderProductsPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our extensive collection of authentic Rajasthani handicrafts, textiles, and royal treasures
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-green-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => renderProductCard(product))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  );

  // About Page
  const renderAboutPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">About The Marwar House</h1>
            <p className="text-xl text-gray-600">Preserving the Royal Heritage of Rajasthan</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop" 
                alt="Marwar Heritage"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in the heart of Rajasthan, The Marwar House is dedicated to preserving and sharing the rich cultural heritage of the Marwar region. Our journey began with a simple mission: to bring authentic Rajasthani craftsmanship to the world.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Each product in our collection is handpicked from skilled artisans who have inherited their craft through generations. We believe in fair trade, sustainable practices, and maintaining the authenticity of traditional art forms.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From the royal palaces of Jodhpur to the bustling markets of Jaipur, we source the finest handcrafted items that tell the story of Rajasthan's glorious past and vibrant present.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4">
                  <Award className="h-8 w-8 text-green-600 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Authenticity</h3>
                <p className="text-gray-600">Every piece is genuine and traditionally crafted</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4">
                  <Heart className="h-8 w-8 text-green-600 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fair Trade</h3>
                <p className="text-gray-600">Supporting artisans and their communities</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4">
                  <Package className="h-8 w-8 text-green-600 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality</h3>
                <p className="text-gray-600">Uncompromising standards in every product</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Contact Page
  const renderContactPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">Contact Us</h1>
            <p className="text-xl text-gray-600">We'd love to hear from you</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p className="text-gray-600">123 Heritage Street, Jodhpur, Rajasthan 342001, India</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-gray-600">+91 9876543210</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-gray-600">info@themarwarhouse.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold">Business Hours</h3>
                    <p className="text-gray-600">Mon - Sat: 9:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Cart Page
  const renderCartPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Shopping Cart</h1>
          
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingCart className="h-24 w-24 text-gray-400 mx-auto mb-6" />
              <h2 className="text-3xl font-semibold text-gray-600 mb-4">Your cart is empty</h2>
              <p className="text-gray-500 mb-8">Discover our beautiful collection of Rajasthani treasures</p>
              <button 
                onClick={() => setCurrentPage('products')}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="bg-white rounded-lg shadow-lg p-6 flex items-center space-x-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                      <p className="text-gray-600">{item.category}</p>
                      <div className="flex items-center mt-2">
                        <span className="text-green-700 font-bold">₹{item.price}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-semibold text-lg w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="bg-red-100 hover:bg-red-200 text-red-600 p-2 rounded-lg transition-colors ml-3"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
                  <div className="space-y-3 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.name} × {item.quantity}</span>
                        <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-green-700">₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowForm(true)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Checkout</h2>
                <button 
                  onClick={() => setShowForm(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ×
                </button>
              </div>
              
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
                <textarea
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="3"
                  required
                ></textarea>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="ZIP Code"
                    value={formData.zipCode}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="India">India</option>
                  <option value="USA">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </select>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Order Summary</h3>
                  <div className="space-y-1 text-sm">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between">
                        <span>{item.name} × {item.quantity}</span>
                        <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t mt-2 pt-2 flex justify-between font-bold">
                    <span>Total:</span>
                    <span className="text-green-700">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOrderComplete}
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Complete Order
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Footer Component
  const renderFooter = () => (
    <footer className="bg-green-950 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-green-700 p-2 rounded-lg">
                <Package className="h-6 w-6 text-green-200" />
              </div>
              <h3 className="text-xl font-bold">The Marwar House</h3>
            </div>
            <p className="text-green-200 mb-4">
              Preserving the royal heritage of Rajasthan through authentic handcrafted treasures.
            </p>
            <div className="flex space-x-3">
              <Facebook className="h-5 w-5 text-green-300 hover:text-white cursor-pointer" />
              <Instagram className="h-5 w-5 text-green-300 hover:text-white cursor-pointer" />
              <Twitter className="h-5 w-5 text-green-300 hover:text-white cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button 
                onClick={() => setCurrentPage('home')}
                className="block text-green-200 hover:text-white transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentPage('products')}
                className="block text-green-200 hover:text-white transition-colors"
              >
                Products
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className="block text-green-200 hover:text-white transition-colors"
              >
                About Us
              </button>
              <button 
                onClick={() => setCurrentPage('contact')}
                className="block text-green-200 hover:text-white transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Categories</h4>
            <div className="space-y-2">
              {categories.slice(1).map(category => (
                <button 
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setCurrentPage('products');
                  }}
                  className="block text-green-200 hover:text-white transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3 text-green-200">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Jodhpur, Rajasthan, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm">info@themarwarhouse.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-green-800 mt-8 pt-8 text-center">
          <p className="text-green-200">
            © 2025 The Marwar House. All rights reserved. | Crafted with love in Rajasthan
          </p>
        </div>
      </div>
    </footer>
  );

  // Main App Render
  return (
    <div className="min-h-screen bg-gray-50">
      {renderHeader()}
      
      <main>
        {currentPage === 'home' && renderHomePage()}
        {currentPage === 'products' && renderProductsPage()}
        {currentPage === 'about' && renderAboutPage()}
        {currentPage === 'contact' && renderContactPage()}
        {currentPage === 'cart' && renderCartPage()}
      </main>
      
      {renderFooter()}
    </div>
  );
};

export default App;