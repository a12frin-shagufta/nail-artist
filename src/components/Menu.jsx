import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Menu = () => {
  const navigate = useNavigate();

  const featuredItems = [
  {
    name: 'Street Viibe Bratz tee ',
    price: '₹1,299',
    image: './image/skirt.jpg',
    description: 'Bold prints. Oversized fit. The tee that screams weekend plans & iced coffee runs.',
    accentColor: '#A8A29E', // Muted beige/grey
  },
  {
    name: 'Retro pink bow black tee',
    price: '₹999',
    image: 'https://i.pinimg.com/736x/5f/5e/6a/5f5e6a8d63901159bd40f44985b6f78e.jpg',
    description: 'Throwback Y2K vibes with a modern Gen‑Z twist. Perfect for reels, selfies & soft‑girl fits.',
    accentColor: '#D6CCC2',
  },
  {
    name: 'Neon Pop Street Tee',
    price: '₹1,199',
    image: 'https://i.pinimg.com/1200x/d0/05/c5/d005c5e3b684cfd1c95fd241fd9b022b.jpg',
    description: 'Eye‑catching neon prints made for street snaps & late‑night café hangouts.',
    accentColor: '#B0A999',
  }
];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const fadeInItem = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="py-28 px-6 sm:px-10 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-24 h-1 bg-black mx-auto mb-8 rounded-full" />
          <h2 className="text-4xl sm:text-5xl font-serif font-semibold text-black mb-4 tracking-tight">
            New <span className="text-gray-600">Arrival</span>
          </h2>
          <p className="text-gray-500 text-lg sm:text-xl max-w-xl mx-auto">
            ✨ Pinterest-inspired designs, crafted for timeless elegance.
          </p>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {featuredItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInItem}
              onClick={() => navigate('/order', { state: { selectedItem: item.name } })}
              className="group relative bg-white rounded-2xl shadow-sm hover:shadow-lg cursor-pointer transition-all duration-500 overflow-hidden"
              whileHover={{ y: -10 }}
            >
              <div className="relative overflow-hidden h-80">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <button className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium shadow hover:bg-black hover:text-white transition-all">
                    ✍️ Customize Design
                  </button>
                </div>
              </div>
              <div className="p-6 text-center" style={{ borderTop: `4px solid ${item.accentColor}` }}>
                <h4 className="text-xl font-semibold text-black mb-2 font-serif">{item.name}</h4>
                <p className="text-gray-900 font-bold text-lg mb-3">{item.price}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>

              {/* Minimal Dot Accents */}
              <div className="absolute top-5 left-5 flex space-x-1.5">
                {[...Array(3)].map((_, i) => (
                  <span
                    key={i}
                    className="block w-2 h-2 rounded-full"
                    style={{ backgroundColor: item.accentColor, opacity: 0.8 }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-28"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <p className="text-gray-500 mb-8 text-lg sm:text-xl">
            Have a specific design in mind?
          </p>
          <motion.button
            onClick={() => navigate('/custom-order')}
            className="bg-black text-white font-medium py-3.5 px-8 rounded-full shadow-md hover:bg-gray-900 transition-all inline-flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-3">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Commission Custom Design
          </motion.button>

          <div className="relative mt-20 mb-10 h-px bg-gradient-to-r from-transparent via-black to-transparent max-w-2xl mx-auto" />
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
