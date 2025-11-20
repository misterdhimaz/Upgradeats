import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  ShoppingCart, ArrowLeft, Star, Leaf, Flame, Heart, Zap, 
  ChevronRight, MapPin, Phone, Send, CheckCircle2, Sparkles,
  Instagram, ArrowUpRight
} from 'lucide-react';

// --- DATA PRODUK (TETAP) ---
const products = [
  {
    id: 1,
    name: "Salad Wrap Upgradeats",
    price: "20.000",
    category: "Signature Dish",
    shortDesc: "Tortilla gandum, ayam crispy & sayur organik.",
    desc: "Menu best-seller kami! Kombinasi sempurna antara karbohidrat kompleks dari tortilla gandum, protein dari dada ayam fillet premium, dan serat dari 5 jenis sayuran hidroponik segar.",
    nutrition: [
      { icon: <Flame/>, label: "Cal", val: "320" },
      { icon: <Zap/>, label: "Prot", val: "25g" },
      { icon: <Heart/>, label: "Fat", val: "Low" },
    ],
    benefits: ["Kenyang lebih lama", "Masa otot", "Pencernaan lancar"],
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=1200&auto=format&fit=crop" 
  },
  {
    id: 2,
    name: "Jus Buah Kombinasi",
    price: "15.000",
    category: "Immune Booster",
    shortDesc: "Mix buah naga, nanas & pisang murni.",
    desc: "Dibuat dengan teknik slow juicing menjaga enzim buah tetap hidup. Tanpa tambahan gula pasir dan air, murni sari buah 100%.",
    nutrition: [
      { icon: <Flame/>, label: "Cal", val: "110" },
      { icon: <Zap/>, label: "Vit C", val: "High" },
      { icon: <Heart/>, label: "Sug", val: "Nat" },
    ],
    benefits: ["Detoksifikasi", "Imun Booster", "Kulit Cerah"],
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Crumble Cheesecake",
    price: "18.000",
    category: "Healthy Dessert",
    shortDesc: "Dessert manis rendah gula & kalori.",
    desc: "Cheesecake jar dengan bahan dasar low-fat cream cheese dan yogurt Yunani. Bagian bawahnya adalah crumble gandum utuh yang renyah.",
    nutrition: [
      { icon: <Flame/>, label: "Cal", val: "180" },
      { icon: <Zap/>, label: "Calc", val: "High" },
      { icon: <Heart/>, label: "Sug", val: "Low" },
    ],
    benefits: ["Mood Booster", "Tulang Sehat", "Rendah Lemak"],
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1200&auto=format&fit=crop"
  }
];

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
};

// --- KOMPONEN UI BARU ---

// 1. Floating Navbar (Kapsul Melayang)
const FloatingNavbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => setIsScrolled(latest > 50));
  }, [scrollY]);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={`
          relative flex items-center justify-between 
          px-6 py-3 rounded-full transition-all duration-500
          ${isScrolled 
            ? "w-full max-w-xl bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50" 
            : "w-full max-w-6xl bg-transparent"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-400 text-white p-1.5 rounded-lg group-hover:rotate-12 transition duration-300">
            <Leaf size={18} fill="currentColor"/>
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-800">Upgradeats</span>
        </div>

        {/* Menu Desktop */}
        <div className={`hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 ${isScrolled ? "hidden" : "block"}`}>
          <a href="/" className="hover:text-emerald-600 transition">Home</a>
          <a href="/#menu" className="hover:text-emerald-600 transition">Menu</a>
          <a href="/#contact" className="hover:text-emerald-600 transition">Contact</a>
        </div>

        {/* CTA Button */}
        <a 
          href="https://wa.me/628973170628" 
          target="_blank"
          className="bg-gray-900 hover:bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-emerald-500/30 flex items-center gap-2 group"
        >
          Order
          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition"/>
        </a>
      </motion.nav>
    </div>
  );
};

// 2. Background Aurora (Gradasi Bergerak)
const AuroraBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#f8fafc]">
    <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-[120px] animate-pulse" />
    <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-yellow-300/20 rounded-full blur-[100px] animate-pulse delay-1000" />
    <div className="absolute top-[40%] left-[40%] w-[600px] h-[600px] bg-blue-300/10 rounded-full blur-[150px]" />
  </div>
);

// --- PAGE: HOMEPAGE ---
const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <FloatingNavbar />
      <AuroraBackground />

      {/* HERO SECTION */}
      <section className="pt-44 pb-20 px-6 relative">
        <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
          
          {/* Label Keren */}
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-emerald-100 shadow-sm mb-8"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-semibold bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
              #1 Healthy Food Choice
            </span>
          </motion.div>

          {/* Heading Gradasi */}
          <motion.h1 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight"
          >
            Eat Clean. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-yellow-400 animate-gradient">
              Live Better.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mb-10 leading-relaxed"
          >
            Upgradeats menghadirkan revolusi makanan sehat yang 
            <span className="font-bold text-gray-800"> enak</span>, 
            <span className="font-bold text-gray-800"> terjangkau</span>, dan 
            <span className="font-bold text-gray-800"> bergizi tinggi</span>.
          </motion.p>

          {/* Tombol Modern */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex gap-4"
          >
            <a href="#menu" className="px-8 py-4 bg-gray-900 text-white rounded-full font-bold text-lg hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/20 transition duration-300 flex items-center gap-2">
              Lihat Menu <ChevronRight size={20}/>
            </a>
          </motion.div>

          {/* Floating Cards Hero Image */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-20 relative w-full max-w-4xl"
          >
            {/* Glow di belakang gambar */}
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent blur-3xl -z-10 rounded-full"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop" 
              alt="Salad Bowl" 
              className="w-full h-[400px] md:h-[500px] object-cover rounded-[3rem] shadow-2xl border border-white/50"
            />

            {/* Floating Badge 1 */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-4 md:-left-10 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3"
            >
              <div className="bg-emerald-100 p-2 rounded-full text-emerald-600"><Leaf size={24}/></div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Ingredients</p>
                <p className="font-bold text-gray-800">100% Organic</p>
              </div>
            </motion.div>

            {/* Floating Badge 2 */}
            <motion.div 
              animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -right-4 md:-right-10 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3"
            >
              <div className="bg-yellow-100 p-2 rounded-full text-yellow-600"><Star size={24} fill="currentColor"/></div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Reviews</p>
                <p className="font-bold text-gray-800">4.9/5.0 (Best!)</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* MENU SECTION (GLASS CARDS) */}
      <section id="menu" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">Menu Pilihan</h2>
              <p className="text-gray-500">Nutrisi lengkap dalam satu piring lezat.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => navigate(`/product/${item.id}`)}
                className="group cursor-pointer relative bg-white/40 backdrop-blur-md border border-white/60 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-[0_20px_50px_rgba(8,112,184,0.1)] transition-all duration-500"
              >
                <div className="h-72 overflow-hidden relative">
                  <img src={item.image} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt={item.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                    <div>
                      <p className="text-xs font-bold bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg inline-block mb-2 border border-white/20">{item.category}</p>
                      <h3 className="text-xl font-bold leading-tight">{item.name}</h3>
                    </div>
                    <div className="bg-emerald-500 text-white px-3 py-1 rounded-lg font-bold text-sm shadow-lg">
                      {item.price}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2">{item.shortDesc}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[1,2,3].map(av => <div key={av} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] text-gray-500">😋</div>)}
                    </div>
                    <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition duration-300">
                      <ArrowUpRight size={20}/>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-200 pt-20 pb-10 px-6">
        <div className="max-w-6xl mx-auto text-center">
           <h2 className="text-2xl font-bold text-emerald-900 mb-6">Upgradeats.</h2>
           <div className="flex justify-center gap-6 mb-8">
             <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition"><Instagram size={18}/></a>
             <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition"><Phone size={18}/></a>
             <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition"><MapPin size={18}/></a>
           </div>
           <p className="text-gray-400 text-sm">© 2025 Upgradeats. Designed with ❤️ for Healthy Life.</p>
        </div>
      </footer>
    </div>
  );
};

// --- PAGE: DETAIL PRODUK (PARALLAX) ---
const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleOrder = () => {
    const text = `Halo Upgradeats!%0A%0AOrder: *${product.name}*%0AQty: *${qty}*`;
    window.open(`https://wa.me/628973170628?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white min-h-screen relative">
      <FloatingNavbar />
      
      {/* Big Image Header */}
      <div className="h-[60vh] w-full relative overflow-hidden">
         <motion.img 
            initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }}
            src={product.image} 
            className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-white"></div>
         
         <button onClick={() => navigate(-1)} className="absolute top-24 left-6 z-20 bg-white/20 backdrop-blur-md border border-white/30 text-white p-3 rounded-full hover:bg-white hover:text-black transition">
            <ArrowLeft size={24}/>
         </button>
      </div>

      {/* Content Card */}
      <div className="max-w-4xl mx-auto -mt-20 relative z-10 px-6 pb-20">
         <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-[3rem] shadow-2xl p-8 md:p-12"
         >
            {/* Header Produk */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
               <div>
                  <div className="flex items-center gap-2 mb-3">
                     <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase">{product.category}</span>
                     <div className="flex text-yellow-400"><Star size={14} fill="currentColor"/> 4.9</div>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{product.name}</h1>
                  <p className="text-emerald-600 font-bold text-2xl">IDR {product.price}</p>
               </div>
               
               {/* Nutrition Bubbles */}
               <div className="flex gap-3">
                  {product.nutrition.map((nut, i) => (
                     <div key={i} className="w-16 h-20 bg-gray-50 rounded-2xl flex flex-col items-center justify-center border border-gray-100">
                        <div className="text-emerald-500 mb-1">{nut.icon}</div>
                        <span className="text-[10px] uppercase font-bold text-gray-400">{nut.label}</span>
                        <span className="font-bold text-gray-800 text-sm">{nut.val}</span>
                     </div>
                  ))}
               </div>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">{product.desc}</p>

            {/* Benefits Grid */}
            <div className="grid md:grid-cols-2 gap-4 mb-10">
               <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100">
                  <h3 className="font-bold text-emerald-800 mb-4 flex items-center gap-2"><Sparkles size={18}/> Why it's good?</h3>
                  <ul className="space-y-3">
                     {product.benefits.map((ben, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                           <CheckCircle2 size={18} className="text-emerald-500"/> {ben}
                        </li>
                     ))}
                  </ul>
               </div>
               
               {/* Order Controls */}
               <div className="bg-gray-900 p-6 rounded-3xl text-white flex flex-col justify-between">
                  <div>
                     <p className="text-gray-400 text-sm mb-4">Atur Jumlah Pesanan</p>
                     <div className="flex items-center gap-6 text-3xl font-bold">
                        <button onClick={() => qty > 1 && setQty(qty-1)} className="opacity-50 hover:opacity-100">-</button>
                        <span>{qty}</span>
                        <button onClick={() => setQty(qty+1)} className="opacity-50 hover:opacity-100">+</button>
                     </div>
                  </div>
                  <button onClick={handleOrder} className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-4 rounded-2xl font-bold mt-6 transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2">
                     Pesan Sekarang <Send size={18}/>
                  </button>
               </div>
            </div>

         </motion.div>
      </div>

    </div>
  );
};

// --- MAIN APP ---
const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <AnimatePresence mode='wait'>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
};

export default App;