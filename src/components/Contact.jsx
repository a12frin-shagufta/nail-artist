import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaInstagram, FaFacebook, FaPinterest } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-16 px-4 sm:px-8 bg-[#fff8f9]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#a64b5d] mb-4">
            Visit Us
          </h2>
          <div className="w-20 h-1 bg-[#d17a8a] mx-auto mb-6"></div>
          <p className="text-[#744249] max-w-2xl mx-auto text-lg">
            We'd love to hear from you! Come by or send us a sweet message.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info Card */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-serif text-[#a64b5d] mb-6 pb-2 border-b border-[#f0d6d2]">
              Get in Touch
            </h3>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#f8e1e5] rounded-full text-[#d17a8a]">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-[#744249]">Our Bakery</h4>
                  <p className="text-[#744249]">123 Sweet Street, Dessertville, DV 12345</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#f8e1e5] rounded-full text-[#d17a8a]">
                  <FaPhone className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-[#744249]">Call Us</h4>
                  <p className="text-[#744249]">(123) 456-7890</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#f8e1e5] rounded-full text-[#d17a8a]">
                  <FaEnvelope className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-[#744249]">Email Us</h4>
                  <p className="text-[#744249]">hello@oliviawilson.com</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#f8e1e5] rounded-full text-[#d17a8a]">
                  <FaClock className="text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-[#744249]">Hours</h4>
                  <p className="text-[#744249]">
                    Mon-Fri: 8AM - 6PM<br />
                    Sat-Sun: 9AM - 5PM
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div className="pt-4">
                <h4 className="font-medium text-[#744249] mb-3">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-[#f8e1e5] flex items-center justify-center text-[#d17a8a] hover:bg-[#d17a8a] hover:text-white transition-colors">
                    <FaInstagram />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#f8e1e5] flex items-center justify-center text-[#d17a8a] hover:bg-[#d17a8a] hover:text-white transition-colors">
                    <FaFacebook />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#f8e1e5] flex items-center justify-center text-[#d17a8a] hover:bg-[#d17a8a] hover:text-white transition-colors">
                    <FaPinterest />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-serif text-[#a64b5d] mb-6 pb-2 border-b border-[#f0d6d2]">
              Send a Message
            </h3>

            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-[#744249] mb-1">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-2 border border-[#f0d6d2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d17a8a]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[#744249] mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-2 border border-[#f0d6d2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d17a8a]"
                  placeholder="Your email"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-[#744249] mb-1">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-2 border border-[#f0d6d2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d17a8a]"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[#744249] mb-1">Message</label>
                <textarea 
                  id="message" 
                  rows="4"
                  className="w-full px-4 py-2 border border-[#f0d6d2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d17a8a]"
                  placeholder="Your sweet message..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#d17a8a] hover:bg-[#a64b5d] text-white font-medium py-3 px-6 rounded-full transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map Embed */}
        <div className="mt-12 rounded-lg overflow-hidden shadow-md">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215209105873!2d-73.98784492453978!3d40.74844097138925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU0LjQiTiA3M8KwNTknMDkuOSJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
            width="100%" 
            height="400" 
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Olivia Wilson Bakery Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;