// components/Confirmation.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Confirmation = () => {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-[#fffaf3] px-6">
      <h1 className="text-4xl font-serif text-[#a64b5d] mb-4">Thank You!</h1>
      <p className="text-[#744249] text-lg mb-6">Your order for <strong>{order?.cake}</strong> has been placed.</p>
      <Link
        to="/"
        className="bg-[#d17a8a] hover:bg-[#a64b5d] text-white py-3 px-6 rounded-full transition duration-300"
      >
        Back to Home
      </Link>
    </section>
  );
};

export default Confirmation;
