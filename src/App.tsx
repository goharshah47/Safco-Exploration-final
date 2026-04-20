/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  ChevronDown, 
  Phone, 
  Truck, 
  Filter, 
  Grid, 
  List,
  Mail,
  ChevronRight,
  Play,
  Heart
} from 'lucide-react';
import { motion } from 'motion/react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discount: string;
  image: string;
  isFavorite?: boolean;
}

// --- Mock Data ---
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "SafeGauze HemoStat Topical Hemostatic Agent",
    price: 142.95,
    originalPrice: 189.99,
    discount: "40% OFF",
    image: "https://picsum.photos/seed/gauze/400/400",
  },
  {
    id: 2,
    name: "CaviWipes Disinfecting Towelettes - Large",
    price: 12.49,
    originalPrice: 15.99,
    discount: "25% OFF",
    image: "https://picsum.photos/seed/wipes/400/400",
  },
  {
    id: 3,
    name: "3M Filtek Supreme Ultra Universal Restorative",
    price: 94.50,
    originalPrice: 110.00,
    discount: "BUY 3 GET 1 FREE",
    image: "https://picsum.photos/seed/filtek/400/400",
  },
  {
    id: 4,
    name: "Dentsply Sirona Cavitron Ultrasonic Scaler",
    price: 2450.00,
    originalPrice: 2800.00,
    discount: "SAVE $350",
    image: "https://picsum.photos/seed/scaler/400/400",
  },
];

const FEATURED_DEALS = [
  { title: "Gloves & PPE", discount: "25% OFF", color: "bg-blue-50", image: "https://picsum.photos/seed/gloves/800/600" },
  { title: "Composites", discount: "BUY 3 GET 1 FREE", color: "bg-green-50", image: "https://picsum.photos/seed/comp/800/600" },
  { title: "Burs & Diamonds", discount: "40% OFF", color: "bg-orange-50", image: "https://picsum.photos/seed/burs/800/600" },
  { title: "Anesthetics", discount: "SAVE $50", color: "bg-purple-50", image: "https://picsum.photos/seed/anes/800/600" },
];

// --- Shared Components ---
const Button = ({ children, variant = 'primary', className = '' }: { children: React.ReactNode, variant?: 'primary' | 'secondary' | 'outline' | 'green', className?: string }) => {
  const base = "px-6 py-2.5 rounded-full font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm";
  const variants = {
    primary: "bg-safco-blue text-white hover:bg-opacity-90",
    secondary: "bg-white text-safco-blue border border-safco-blue hover:bg-safco-light-blue",
    outline: "border border-gray-200 text-gray-700 hover:bg-gray-50",
    green: "bg-safco-green text-white hover:bg-opacity-90 shadow-lg shadow-safco-green/20"
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const ProductCard = ({ product, ...props }: { product: Product } & React.Attributes) => (
  <motion.div 
    {...props}
    whileHover={{ y: -5 }}
    className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group relative"
  >
    <div className="absolute top-4 left-4 z-10">
      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
        {product.discount}
      </span>
    </div>
    <button className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full text-gray-400 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
      <Heart size={16} />
    </button>
    
    <div className="aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
    </div>
    
    <h3 className="font-medium text-sm text-gray-800 line-clamp-2 h-10 mb-2 leading-tight">
      {product.name}
    </h3>
    
    <div className="flex items-baseline gap-2 mb-4">
      <span className="text-lg font-bold text-safco-blue">${product.price}</span>
      {product.originalPrice && (
        <span className="text-xs text-gray-400 line-through">${product.originalPrice}</span>
      )}
    </div>
    
    <Button className="w-full py-2">Add to Cart</Button>
  </motion.div>
);

// --- Main Application ---
export default function App() {
  const [activeCategory, setActiveCategory] = useState('All Products');

  return (
    <div className="min-h-screen bg-white">
      {/* 🔹 UTILITY BAR */}
      <div className="bg-safco-blue text-white py-2 px-4 md:px-8 text-xs flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Phone size={14} className="opacity-80" />
            <span className="font-medium">800-621-2178</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <Truck size={14} className="text-safco-green" />
          <span className="font-medium">Free Shipping on orders over $250</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:underline cursor-pointer">Support</span>
          <span className="hover:underline cursor-pointer">Contact</span>
        </div>
      </div>

      {/* 🔹 MAIN HEADER */}
      <header className="py-4 px-4 md:px-8 bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-safco-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-safco-blue">Safco<span className="text-safco-green">Dental</span></span>
          </div>

          <div className="flex-1 w-full relative">
            <input 
              type="text" 
              placeholder="Search by product name or item number"
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-safco-blue/20 transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-gray-600 hover:text-safco-blue transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                <User size={20} />
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Account</p>
                <div className="flex items-center gap-1 group">
                  <span className="text-sm font-semibold">Sign In</span>
                  <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
                </div>
              </div>
            </button>
            <button className="relative p-2 text-gray-600 hover:text-safco-blue transition-colors">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-safco-green text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>
        </div>
      </header>

      {/* 🔹 NAVIGATION BAR */}
      <nav className="bg-white border-b border-gray-100 hidden md:block overflow-x-auto">
        <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between whitespace-nowrap">
          <div className="flex items-center gap-8">
            {['All Products', 'Restorative & Preventives', 'Services & Equipment', 'Laboratory', 'Endodontics'].map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  activeCategory === cat ? 'text-safco-blue' : 'text-gray-500 hover:text-safco-blue'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div layoutId="nav-pill" className="absolute -bottom-3 left-0 right-0 h-0.5 bg-safco-blue" />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-6 border-l border-gray-100 pl-8">
            {['Personalized', 'Quick Order', 'Order History'].map((item) => (
              <button key={item} className="text-sm font-semibold text-safco-blue hover:underline">
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto pb-20">
        {/* 🔹 HERO SECTION */}
        <section className="p-4 md:p-8">
          <div className="rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-blue-50 via-teal-50 to-green-50 relative min-h-[460px] flex items-center">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
            
            <div className="grid md:grid-cols-2 gap-12 px-8 md:px-16 py-12 items-center relative z-10 w-full">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <span className="inline-block bg-white/80 backdrop-blur-sm text-safco-blue text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-blue-100">
                  AAE26 ANNUAL MEETING
                </span>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Exclusive <br />
                  <span className="text-safco-blue">Deals!</span>
                </h1>
                <p className="text-gray-600 text-lg max-w-md">
                  Join us for special pricing on your favorite products. Quality you trust, at a value you deserve.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button variant="green" className="px-8 py-4 text-base">Visit us at Booth #910</Button>
                  <div className="flex gap-2">
                    <Button variant="primary">Shop Meeting Specials</Button>
                    <Button variant="secondary">Learn More</Button>
                  </div>
                </div>
              </motion.div>

              <div className="relative hidden md:block">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex justify-center items-center"
                >
                  <div className="relative w-80 h-80">
                    <motion.div 
                      animate={{ rotate: -5 }}
                      className="absolute top-0 left-0 w-full h-full bg-white rounded-3xl shadow-2xl p-4 transform"
                    >
                      <img src="https://picsum.photos/seed/dental1/600/600" alt="Special Product" className="w-full h-full object-cover rounded-2xl" referrerPolicy="no-referrer" />
                    </motion.div>
                    <motion.div 
                      animate={{ rotate: 10, x: 40, y: 40 }}
                      className="absolute top-0 left-0 w-full h-full bg-white rounded-3xl shadow-xl p-4 transform border border-gray-100"
                    >
                      <img src="https://picsum.photos/seed/dental2/600/600" alt="Special Product" className="w-full h-full object-cover rounded-2xl" referrerPolicy="no-referrer" />
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* 🔹 FEATURED DEALS ROW */}
        <section className="px-4 md:px-8 mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="w-2 h-8 bg-safco-blue rounded-full"></span>
              Featured Deals
            </h2>
            <button className="text-safco-blue font-semibold hover:underline flex items-center gap-1">
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_DEALS.map((deal, i) => (
              <motion.div 
                key={deal.title}
                whileHover={{ scale: 1.02 }}
                className={`relative h-64 rounded-[2rem] overflow-hidden border border-gray-100 transition-all cursor-pointer group shadow-sm`}
              >
                <img 
                  src={deal.image} 
                  alt={deal.title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors" />
                
                <div className="relative z-10 p-6 flex flex-col h-full justify-between">
                  <div>
                    <span className="inline-block bg-safco-green text-white text-[10px] font-bold px-3 py-1 rounded-full mb-3 shadow-md">
                      {deal.discount}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight leading-tight">
                      {deal.title}
                    </h3>
                  </div>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-white/90 uppercase tracking-widest group-hover:text-white group-hover:gap-3 transition-all">
                    Shop Now <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 🔹 PROMO GRID SECTION (Bento) */}
        <section className="px-4 md:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
            {/* Tile 1: Brand Promo */}
            <div className="md:col-span-2 md:row-span-1 bg-safco-light-blue rounded-3xl relative group cursor-pointer overflow-hidden border border-gray-100 shadow-sm">
              <img src="https://picsum.photos/seed/dental-restorative/1000/600" alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-40" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent" />
              <div className="relative z-10 h-full p-8 flex flex-col justify-between">
                <div>
                  <p className="text-safco-blue font-bold text-xs uppercase tracking-widest mb-2">Restorative Materials</p>
                  <h3 className="text-3xl font-bold max-w-xs text-gray-900 leading-tight">Next Generation Composites</h3>
                </div>
                <Button variant="primary" className="w-fit">Browse Brand</Button>
              </div>
            </div>

            {/* Tile 2: Pricing Highlight */}
            <div className="bg-orange-600 rounded-3xl relative flex flex-col items-center justify-center text-center text-white group cursor-pointer overflow-hidden shadow-sm">
              <img src="https://picsum.photos/seed/dental-chair/600/600" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="relative z-10 p-8">
                <p className="text-sm font-medium opacity-80 mb-1">Starting at</p>
                <h4 className="text-6xl font-black mb-4 group-hover:scale-110 transition-transform">$99</h4>
                <p className="text-xs uppercase font-bold tracking-widest">Select Dental Units</p>
              </div>
            </div>

            {/* Tile 3: Coming Soon */}
            <div className="bg-gray-900 rounded-3xl relative text-white flex flex-col justify-center gap-2 group cursor-pointer overflow-hidden shadow-sm">
              <img src="https://picsum.photos/seed/sterilizer/600/600" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
              <div className="relative z-10 p-8">
                <div className="absolute top-0 right-0 p-8">
                  <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-white/20">New</span>
                </div>
                <h4 className="text-xl font-bold tracking-tight">Coming Soon</h4>
                <p className="text-sm text-gray-400 max-w-xs group-hover:translate-x-1 transition-transform">A brand new era of sterilization technology.</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-safco-green font-bold">
                  Notify Me <ChevronRight size={16} />
                </div>
              </div>
            </div>

            {/* Tile 4: Product Promo */}
            <div className="bg-safco-pastel-green rounded-3xl relative md:row-span-1 flex flex-col justify-between group cursor-pointer overflow-hidden shadow-sm border border-gray-100">
              <img src="https://picsum.photos/seed/impression/400/800" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/90" />
              <div className="relative z-10 p-8 flex flex-col h-full justify-between">
                <div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">Buy 10 <br />Get 2 FREE</h4>
                  <p className="text-sm text-gray-600 font-medium">On all standard impression materials.</p>
                </div>
                <div className="w-12 h-12 bg-safco-green rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg shadow-safco-green/20">
                  <ChevronRight size={24} />
                </div>
              </div>
            </div>

            {/* Tile 5: Discount Tile */}
            <div className="bg-safco-blue rounded-3xl relative text-white flex flex-col items-center justify-center text-center group cursor-pointer overflow-hidden shadow-sm">
              <img src="https://picsum.photos/seed/dental-office/600/600" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="relative z-10 p-8">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform border border-white/20 backdrop-blur-sm">
                  <span className="text-3xl font-black">30%</span>
                </div>
                <p className="text-lg font-bold tracking-tight">First Order Discount</p>
                <p className="text-xs opacity-60 mt-1 uppercase font-bold tracking-widest">Use code: SAFCO30</p>
              </div>
            </div>

            {/* Tile 6: Quick Reorder */}
            <div className="md:col-span-2 bg-gray-50 rounded-3xl relative border border-gray-100 group cursor-pointer overflow-hidden shadow-sm">
               <img src="https://picsum.photos/seed/supplies/1000/400" alt="" className="absolute inset-0 w-full h-full object-cover opacity-5 grayscale group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="relative z-10 p-8 flex items-center gap-8 h-full">
                <div className="flex-1">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">Restock quickly with one-click reorder.</h4>
                  <p className="text-sm text-gray-500 mb-6 font-medium">Never run out of your essential dental supplies.</p>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-md border border-gray-100 overflow-hidden group-hover:-translate-y-1 transition-transform">
                      <img src="https://picsum.photos/seed/tool1/100/100" alt="" referrerPolicy="no-referrer" />
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-white shadow-md border border-gray-100 overflow-hidden group-hover:-translate-y-1 transition-transform delay-75">
                      <img src="https://picsum.photos/seed/tool2/100/100" alt="" referrerPolicy="no-referrer" />
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-white shadow-md border border-gray-100 overflow-hidden group-hover:-translate-y-1 transition-transform delay-150">
                      <img src="https://picsum.photos/seed/tool3/100/100" alt="" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                </div>
                <Button variant="secondary" className="group-hover:bg-safco-blue group-hover:text-white group-hover:border-safco-blue transition-all shadow-md">Sign In</Button>
              </div>
            </div>
          </div>
        </section>

        {/* 🔹 LIFESTYLE / SEASONAL SECTION */}
        <section className="px-4 md:px-8 mb-20 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="h-[400px] rounded-[2rem] overflow-hidden relative group cursor-pointer">
              <img src="https://picsum.photos/seed/lifestyle1/800/600" alt="Seasonal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-10 flex flex-col justify-end">
                <h4 className="text-white text-2xl font-bold mb-2">Sustainable Solutions</h4>
                <p className="text-white/80 text-sm max-w-sm mb-4">Discover our new eco-friendly range designed for modern practices.</p>
                <button className="text-white font-bold inline-flex items-center gap-1 hover:gap-2 transition-all">EXPLORE NOW <ChevronRight size={18} /></button>
              </div>
            </div>
            <div className="h-[400px] rounded-[2rem] overflow-hidden relative group cursor-pointer bg-gradient-to-tr from-purple-100 to-pink-100 flex items-center justify-center">
              <img src="https://picsum.photos/seed/abstract1/800/600" alt="Pattern" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-20 h-20 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                  <Play size={24} className="text-pink-600 ml-1" />
                </div>
                <h4 className="text-pink-900 text-3xl font-black tracking-tight mb-2 uppercase">Creative Studio</h4>
                <p className="text-pink-800/80 font-medium max-w-xs">Interactive guides for your dental team.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
            <div className="grid md:grid-cols-3">
              <div className="md:col-span-2 h-[300px] md:h-auto overflow-hidden">
                <img src="https://picsum.photos/seed/mothersday/1200/800" alt="Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-10 flex flex-col justify-center items-start gap-6 bg-safco-light-blue">
                <p className="text-safco-blue font-bold text-[10px] uppercase tracking-widest px-3 py-1 bg-white inline-block rounded-full">Community</p>
                <h4 className="text-3xl font-bold text-gray-900 leading-tight">Host a Charming Mother’s Day Event</h4>
                <div className="space-y-3 w-full">
                  <Button variant="primary" className="w-full justify-center">WATCH VIDEO</Button>
                  <Button variant="outline" className="w-full justify-center">EXPLORE ANNIE’S CREATIVE STUDIO</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 🔹 REWARDS BANNER */}
        <section className="px-4 md:px-8 mb-20">
          <div className="bg-gray-900 rounded-[2.5rem] p-4 flex flex-col md:flex-row items-center justify-between gap-6 px-12 md:py-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />
            <div className="flex items-center gap-6 relative z-10 text-center md:text-left">
              <div className="w-16 h-16 bg-safco-green rounded-2xl flex items-center justify-center rotate-3 shadow-lg shadow-safco-green/30">
                <span className="text-white text-3xl font-black">$</span>
              </div>
              <div>
                <h4 className="text-white text-2xl font-bold">Earn Rewards on Every Order</h4>
                <p className="text-gray-400">Exclusive points, early access to sales, and special practice perks.</p>
              </div>
            </div>
            <Button variant="green" className="px-10 py-4 text-base relative z-10">JOIN NOW</Button>
          </div>
        </section>

        {/* 🔹 ALL DEALS SECTION */}
        <section className="px-4 md:px-8 mb-20 scroll-mt-20" id="deals">
          <div className="flex flex-col md:flex-row gap-12">
            {/* Sidebar Filters */}
            <aside className="w-full md:w-64 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">Filters</h3>
                <button className="text-xs text-safco-blue font-bold hover:underline">Clear All</button>
              </div>

              {/* Filter: Categories */}
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Category</p>
                <div className="space-y-2">
                  {['Instruments', 'Gloving & PPE', 'Restorative', 'Infection Control', 'Anesthetics'].map(cat => (
                    <label key={cat} className="flex items-center gap-3 group cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-safco-blue focus:ring-safco-blue" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filter: Price Range */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Price Range</p>
                <div className="flex items-center gap-2">
                  <input type="number" placeholder="Min" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-safco-blue/20" />
                  <span className="text-gray-300">—</span>
                  <input type="number" placeholder="Max" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-safco-blue/20" />
                </div>
              </div>

              {/* Filter: Brand */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Brand</p>
                <div className="space-y-2">
                  {['3M', 'Dentsply Sirona', 'Safco', 'Kerr', 'Hu-Friedy'].map(brand => (
                    <label key={brand} className="flex items-center gap-3 group cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-safco-blue focus:ring-safco-blue" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Filter: Discount */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Discount</p>
                <div className="space-y-2">
                  {['20% or more', '40% or more', 'Buy 3 Get 1'].map(discount => (
                    <label key={discount} className="flex items-center gap-3 group cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-safco-blue focus:ring-safco-blue" />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{discount}</span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                <div className="flex items-center gap-4">
                   <h2 className="text-2xl font-bold">All Deals</h2>
                   <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
                      <button className="p-1 px-2 rounded bg-white shadow-sm text-safco-blue"><Grid size={16} /></button>
                      <button className="p-1 px-2 rounded text-gray-400 hover:text-gray-600"><List size={16} /></button>
                   </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sort By:</span>
                  <select className="bg-transparent text-sm font-semibold text-gray-800 focus:outline-none cursor-pointer">
                    <option>Best Deals</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest Arrivals</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...PRODUCTS, ...PRODUCTS, ...PRODUCTS].map((product, idx) => (
                  <ProductCard key={`${product.id}-${idx}`} product={product} />
                ))}
              </div>

              <div className="mt-16 flex justify-center">
                <Button variant="secondary" className="px-12 py-4 text-base shadow-lg shadow-safco-blue/5">
                  Load More Deals
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 🔹 NEWSLETTER SECTION */}
        <section className="px-4 md:px-8">
           <div className="bg-safco-blue rounded-[2.5rem] p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-safco-blue via-transparent to-white/10 pointer-events-none" />
              <div className="max-w-2xl mx-auto text-center relative z-10 space-y-6">
                 <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                    <Mail size={32} className="text-white" />
                 </div>
                 <h2 className="text-4xl font-bold text-white tracking-tight">Sign up for Exclusive Savings!</h2>
                 <p className="text-white/70 text-lg">Receive early access to seasonal deals, new arrivals, and expert practice tips right in your inbox.</p>
                 <form className="flex flex-col sm:flex-row gap-3 pt-4">
                    <input 
                      type="email" 
                      placeholder="Enter your email address"
                      className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-md transition-all"
                    />
                    <button className="bg-white text-safco-blue px-10 py-4 rounded-full font-bold hover:bg-safco-green hover:text-white transition-all shadow-xl shadow-black/10">
                      Subscribe
                    </button>
                 </form>
                 <p className="text-white/40 text-[10px] uppercase tracking-widest">No spam, just quality. Unsubscribe at any time.</p>
              </div>
           </div>
        </section>
      </main>

      {/* 🔹 FOOTER */}
      <footer className="bg-gray-900 border-t border-white/5 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20 text-center md:text-left">
            <div className="col-span-2 md:col-span-1 space-y-6">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="w-8 h-8 bg-safco-blue rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-white">Safco<span className="text-safco-green">Dental</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">Serving the dental community since 1945 with unmatched reliability and commitment to service.</p>
            </div>
            
            <div className="space-y-6">
              <h5 className="text-white font-bold text-sm uppercase tracking-widest">Shop</h5>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Categories</li>
                <li className="hover:text-white cursor-pointer transition-colors">Featured Deals</li>
                <li className="hover:text-white cursor-pointer transition-colors">New Arrivals</li>
                <li className="hover:text-white cursor-pointer transition-colors">Brands</li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h5 className="text-white font-bold text-sm uppercase tracking-widest">Support</h5>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="hover:text-white cursor-pointer transition-colors">Shipping Policy</li>
                <li className="hover:text-white cursor-pointer transition-colors">Returns & Exchanges</li>
                <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-white cursor-pointer transition-colors">Trust Center</li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h5 className="text-white font-bold text-sm uppercase tracking-widest">Contact</h5>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li className="flex items-center justify-center md:justify-start gap-2">
                  <Phone size={14} /> 800-621-2178
                </li>
                <li className="flex items-center justify-center md:justify-start gap-2">
                  <Mail size={14} /> support@safcodental.com
                </li>
                <li className="text-xs italic pt-4">© 2026 Safco Dental Supply Co.</li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-10 gap-6">
            <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em]">Crafted for Dental Professionals</p>
            <div className="flex gap-8">
               {['Visa', 'Mastercard', 'Amex', 'Discover'].map(p => (
                 <span key={p} className="text-xs font-bold text-gray-700 tracking-tighter uppercase">{p}</span>
               ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
