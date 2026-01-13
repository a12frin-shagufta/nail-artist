import React, { useState } from 'react';
import { FiClock, FiDollarSign, FiCheckCircle, FiHeart, FiShield } from 'react-icons/fi';

const About = () => {
  const [selectedCategory, setSelectedCategory] = useState('bridal');

  // Nail service data
  const serviceCategories = {
    bridal: {
      title: "Bridal Nails",
      description: "Luxury nail services designed to make your wedding day even more special.",
      services: [
        {
          name: "Bridal Nail Trial",
          price: "$80",
          duration: "1.5 hours",
          description: "Trial session to finalize nail shape, color, and design for your big day"
        },
        {
          name: "Wedding Day Nails",
          price: "$150",
          duration: "2 hours",
          description: "Premium bridal manicure with custom nail art and long-lasting finish"
        },
        {
          name: "Bridal Party Nails",
          price: "$70",
          duration: "1 hour",
          description: "Matching or coordinated nail designs for bridesmaids"
        },
        {
          name: "Mother of the Bride Nails",
          price: "$75",
          duration: "1 hour",
          description: "Elegant and classic manicure with soft tones"
        }
      ]
    },

    special: {
      title: "Special Occasion Nails",
      description: "Perfect nails for parties, events, photoshoots, and celebrations.",
      services: [
        {
          name: "Evening Glam Nails",
          price: "$65",
          duration: "1 hour",
          description: "Bold colors, chrome, glitter, or statement nail art"
        },
        {
          name: "Photoshoot Nails",
          price: "$90",
          duration: "1.5 hours",
          description: "Camera-ready nail designs with flawless detailing"
        },
        {
          name: "Prom / Party Nails",
          price: "$60",
          duration: "1 hour",
          description: "Trendy and youthful nail designs for special nights"
        }
      ]
    },

    other: {
      title: "Other Nail Services",
      description: "Essential nail care and add-on services to complete your look.",
      services: [
        {
          name: "Gel Manicure",
          price: "$45",
          duration: "45 min",
          description: "Chip-resistant gel polish with a glossy finish"
        },
        {
          name: "Acrylic / Extensions",
          price: "$85",
          duration: "1.5 hours",
          description: "Strong and stylish nail extensions with custom shape"
        },
        {
          name: "Nail Art Add-On",
          price: "$25",
          duration: "30 min",
          description: "Hand-painted designs, stones, or minimal art"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fefefe] via-[#faf6ff] to-[#fff9f0] py-16 px-4 sm:px-6 lg:px-8">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#ffd6e7] to-[#c1f0ff] text-[#5a5a5a] text-sm tracking-wide mb-6 shadow-sm">
          <FiHeart className="text-[#ff9bc9]" /> Premium Nail Services
        </div>
        <h1 className="text-5xl font-light text-[#4a4a4a] mb-6 leading-tight">
          Nail Services & <span className="font-medium text-[#ff9bc9]">Pricing</span>
        </h1>
        <p className="text-xl text-[#777777] max-w-3xl mx-auto leading-relaxed">
          Beautiful, detailed, and long-lasting nail services customized to match your style and occasion.
        </p>
      </div>

      {/* Category Selection */}
      <div className="flex justify-center mb-16">
        <div className="inline-flex rounded-xl shadow-sm bg-white/80 backdrop-blur-sm p-2 border border-[#ffd6e7]" role="group">
          {Object.keys(serviceCategories).map((category) => (
            <button
              key={category}
              type="button"
              className={`px-8 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] text-white shadow-md'
                  : 'text-[#777777] hover:text-[#ff9bc9] hover:bg-white'
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {serviceCategories[category].title}
            </button>
          ))}
        </div>
      </div>

      {/* Category Description */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-2xl font-light text-[#666666] mb-4">
          {serviceCategories[selectedCategory].description}
        </h2>
      </div>

      {/* Services Display */}
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {serviceCategories[selectedCategory].services.map((service, index) => (
          <div
            key={index}
            className="group bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-[#ffd6e7] hover:border-[#ff9bc9] transition-all duration-300 hover:shadow-xl"
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-medium text-[#5a5a5a] group-hover:text-[#ff9bc9] transition-colors duration-300">
                  {service.name}
                </h3>
                <span className="text-2xl font-bold bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] bg-clip-text text-transparent">
                  {service.price}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-[#777777] mb-5">
                <FiClock className="text-[#ff9bc9]" />
                <span className="text-sm">{service.duration}</span>
              </div>
              
              <p className="text-[#666666] mb-8 leading-relaxed">{service.description}</p>
              
              <button className="w-full bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] text-white py-3 px-4 rounded-xl hover:from-[#ffa5cc] hover:to-[#ff88bc] transition-all duration-300 shadow-md hover:shadow-lg font-medium">
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto mt-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-[#4a4a4a] mb-6">
            Why Choose <span className="font-medium text-[#ff9bc9]">Pearl Nail Artistry</span>
          </h2>
          <p className="text-[#777777] text-lg max-w-2xl mx-auto">
            Experience the difference with our professional nail care approach
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: FiShield, title: "Hygienic & Safe", desc: "Sterilized tools and premium products for your safety" },
            { icon: FiCheckCircle, title: "Long-Lasting", desc: "High-quality products that maintain beauty for weeks" },
            { icon: FiHeart, title: "Custom Designs", desc: "Personalized nail art tailored to your style and occasion" }
          ].map((benefit, idx) => (
            <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#ffd6e7] text-center hover:border-[#ff9bc9] transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#ffd6e7] to-[#e8f7ff] mb-6">
                <benefit.icon className="text-2xl text-[#ff9bc9]" />
              </div>
              <h3 className="text-xl font-medium text-[#5a5a5a] mb-3">{benefit.title}</h3>
              <p className="text-[#777777]">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-7xl mx-auto mt-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#ffd6e7] to-[#c1f0ff] text-[#5a5a5a] text-sm tracking-wide mb-6 shadow-sm">
            <FiDollarSign className="text-[#ff9bc9]" /> Questions & Answers
          </div>
          <h2 className="text-4xl font-light text-[#4a4a4a] mb-6">
            Frequently Asked <span className="font-medium text-[#ff9bc9]">Questions</span>
          </h2>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              question: "How far in advance should I book?",
              answer: "Bridal nail appointments should be booked 1–2 months in advance. Regular services can be booked 1–2 weeks prior."
            },
            {
              question: "Do you offer home or on-location service?",
              answer: "Yes, on-location nail services are available for bridal and group bookings with an additional travel fee."
            },
            {
              question: "What products do you use?",
              answer: "I use high-quality professional nail products, gel systems, and hygienic tools for long-lasting and safe results."
            },
            {
              question: "Can you work with sensitive nails?",
              answer: "Absolutely! Gentle products are available, and nail health is always a priority."
            }
          ].map((faq, idx) => (
            <div
              key={idx}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#ffd6e7] hover:border-[#ff9bc9] transition-all duration-300"
            >
              <h3 className="text-lg font-medium text-[#5a5a5a] mb-4 flex items-center gap-3">
                <FiCheckCircle className="text-[#ff9bc9]" />
                {faq.question}
              </h3>
              <p className="text-[#666666] pl-9">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-6xl mx-auto mt-24 text-center bg-gradient-to-r from-[#ffd6e7] to-[#e8f7ff] rounded-3xl p-14 border border-[#ffb8d9]/50 shadow-lg">
        <h2 className="text-4xl font-light text-[#5a5a5a] mb-6">
          Ready for <span className="font-medium text-[#ff9bc9]">Perfect Nails</span>?
        </h2>
        <p className="text-xl text-[#777777] mb-10 max-w-3xl mx-auto leading-relaxed">
          Book your appointment today or contact me to discuss a custom nail design made just for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] text-white rounded-xl hover:from-[#ffa5cc] hover:to-[#ff88bc] transition-all duration-300 shadow-lg hover:shadow-xl text-lg font-medium">
            Book Appointment Now
          </button>
          <button className="px-10 py-4 bg-white/90 backdrop-blur-sm text-[#777777] border-2 border-[#ffd6e7] rounded-xl hover:border-[#ff9bc9] hover:text-[#ff9bc9] transition-all duration-300 shadow-sm hover:shadow-md text-lg font-medium">
            Contact Nail Artist
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;