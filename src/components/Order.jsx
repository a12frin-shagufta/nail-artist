import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaCreditCard } from 'react-icons/fa';

const Order = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [order, setOrder] = useState({
    cake: location.state?.selectedCake || 'Custom Cake',
    quantity: 1,
    size: 'whole',
    flavor: 'vanilla',
    frosting: 'buttercream',
    toppings: [],
    specialInstructions: '',
    deliveryOption: 'pickup',
    deliveryDate: '',
    deliveryTime: '',
    address: '',
    paymentMethod: 'credit',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const cakePrices = {
    'Triffle Cake': 32.00,
    'Beno Cake': 28.50,
    'Brownie': 24.00,
    'Custom Cake': 35.00,
    'Vanilla Dream': 3.50,
    'Chocolate Bliss': 3.75,
    'Red Velvet': 4.00,
    'Lemon Drop': 3.50,
    'Classic Cheesecake': 5.00,
    'Chocolate Fudge': 4.50,
    'Carrot Cake': 4.75
  };

  const sizeOptions = [
    { value: 'slice', label: 'Slice', priceModifier: 1 },
    { value: 'half', label: 'Half Cake', priceModifier: 0.5 },
    { value: 'whole', label: 'Whole Cake', priceModifier: 1 }
  ];

  const flavorOptions = ['vanilla', 'chocolate', 'red velvet', 'lemon', 'carrot'];
  const frostingOptions = ['buttercream', 'cream cheese', 'ganache', 'whipped cream', 'fondant'];
  const toppingOptions = ['fresh berries', 'chocolate shavings', 'sprinkles', 'nuts', 'edible flowers'];

  const calculateSubtotal = () => {
    const basePrice = cakePrices[order.cake] || 35.00;
    const sizeModifier = sizeOptions.find(s => s.value === order.size)?.priceModifier || 1;
    return (basePrice * sizeModifier * order.quantity).toFixed(2);
  };

  const calculateTotal = () => {
    const subtotal = parseFloat(calculateSubtotal());
    const deliveryFee = order.deliveryOption === 'delivery' ? 5.00 : 0;
    const tax = subtotal * 0.08;
    return (subtotal + deliveryFee + tax).toFixed(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this to your backend
    console.log('Order submitted:', order);
    alert(`Order placed successfully! Total: $${calculateTotal()}`);
    navigate('/confirmation', { state: { order } });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setOrder(prev => ({
        ...prev,
        toppings: checked 
          ? [...prev.toppings, value]
          : prev.toppings.filter(t => t !== value)
      }));
    } else {
      setOrder(prev => ({ ...prev, [name]: value }));
    }
  };

  useEffect(() => {
    // Set default delivery date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const formattedDate = tomorrow.toISOString().split('T')[0];
    setOrder(prev => ({ ...prev, deliveryDate: formattedDate }));
  }, []);

  return (
    <section className="py-12 px-4 sm:px-8 bg-[#fff8f9] min-h-screen">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-[#a64b5d] mb-6 hover:text-[#744249] transition-colors"
        >
          <FaArrowLeft className="mr-2" /> Back to Menu
        </button>

        <h1 className="text-3xl sm:text-4xl font-serif text-[#a64b5d] mb-2">
          Order {order.cake}
        </h1>
        <div className="w-20 h-1 bg-[#d17a8a] mb-8"></div>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Cake Details */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-serif text-[#a64b5d] mb-4">Cake Details</h2>
              
              <div className="mb-4">
                <label className="block text-[#744249] mb-2">Quantity</label>
                <select
                  name="quantity"
                  value={order.quantity}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-[#f0d6d2] rounded"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-[#744249] mb-2">Size</label>
                <div className="flex gap-4">
                  {sizeOptions.map(option => (
                    <label key={option.value} className="flex items-center">
                      <input
                        type="radio"
                        name="size"
                        value={option.value}
                        checked={order.size === option.value}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-[#744249] mb-2">Flavor</label>
                <select
                  name="flavor"
                  value={order.flavor}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-[#f0d6d2] rounded"
                >
                  {flavorOptions.map(flavor => (
                    <option key={flavor} value={flavor}>
                      {flavor.charAt(0).toUpperCase() + flavor.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-[#744249] mb-2">Frosting</label>
                <select
                  name="frosting"
                  value={order.frosting}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-[#f0d6d2] rounded"
                >
                  {frostingOptions.map(frosting => (
                    <option key={frosting} value={frosting}>
                      {frosting.charAt(0).toUpperCase() + frosting.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-[#744249] mb-2">Toppings ($1 each)</label>
                <div className="grid grid-cols-2 gap-2">
                  {toppingOptions.map(topping => (
                    <label key={topping} className="flex items-center">
                      <input
                        type="checkbox"
                        name="toppings"
                        value={topping}
                        checked={order.toppings.includes(topping)}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      {topping.charAt(0).toUpperCase() + topping.slice(1)}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[#744249] mb-2">Special Instructions</label>
                <textarea
                  name="specialInstructions"
                  value={order.specialInstructions}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-[#f0d6d2] rounded"
                  rows="3"
                  placeholder="Allergies, decorations, etc."
                ></textarea>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-serif text-[#a64b5d] mb-4">Delivery Options</h2>
              
              <div className="mb-4">
                <label className="block text-[#744249] mb-2">Delivery Method</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="deliveryOption"
                      value="pickup"
                      checked={order.deliveryOption === 'pickup'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Pickup in Store
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="deliveryOption"
                      value="delivery"
                      checked={order.deliveryOption === 'delivery'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Delivery (+$5)
                  </label>
                </div>
              </div>

              {order.deliveryOption === 'delivery' && (
                <div className="mb-4">
                  <label className="block text-[#744249] mb-2">Delivery Address</label>
                  <input
                    type="text"
                    name="address"
                    value={order.address}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-[#f0d6d2] rounded"
                    placeholder="123 Sweet Street"
                    required
                  />
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-[#744249] mb-2">Delivery Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      name="deliveryDate"
                      value={order.deliveryDate}
                      onChange={handleInputChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full p-2 border border-[#f0d6d2] rounded pl-10"
                      required
                    />
                    <FaCalendarAlt className="absolute left-3 top-3 text-[#a64b5d]" />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-[#744249] mb-2">Delivery Time</label>
                  <div className="relative">
                    <input
                      type="time"
                      name="deliveryTime"
                      value={order.deliveryTime}
                      onChange={handleInputChange}
                      className="w-full p-2 border border-[#f0d6d2] rounded pl-10"
                      required
                    />
                    <FaClock className="absolute left-3 top-3 text-[#a64b5d]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment & Summary */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-serif text-[#a64b5d] mb-4">Payment Method</h2>
              
              <div className="mb-4">
                <label className="block text-[#744249] mb-2">Payment Type</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit"
                      checked={order.paymentMethod === 'credit'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Credit Card
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={order.paymentMethod === 'cash'}
                      onChange={handleInputChange}
                      className="mr-2"
                    />
                    Cash on Delivery
                  </label>
                </div>
              </div>

              {order.paymentMethod === 'credit' && (
                <>
                  <div className="mb-4">
                    <label className="block text-[#744249] mb-2">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="cardNumber"
                        value={order.cardNumber}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-[#f0d6d2] rounded pl-10"
                        placeholder="1234 5678 9012 3456"
                        required={order.paymentMethod === 'credit'}
                      />
                      <FaCreditCard className="absolute left-3 top-3 text-[#a64b5d]" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#744249] mb-2">Expiry Date</label>
                      <input
                        type="text"
                        name="expiry"
                        value={order.expiry}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-[#f0d6d2] rounded"
                        placeholder="MM/YY"
                        required={order.paymentMethod === 'credit'}
                      />
                    </div>
                    <div>
                      <label className="block text-[#744249] mb-2">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={order.cvv}
                        onChange={handleInputChange}
                        className="w-full p-2 border border-[#f0d6d2] rounded"
                        placeholder="123"
                        required={order.paymentMethod === 'credit'}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-serif text-[#a64b5d] mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#744249]">{order.quantity} x {order.cake}</span>
                  <span className="text-[#a64b5d]">${(cakePrices[order.cake] * order.quantity).toFixed(2)}</span>
                </div>
                
               {order.size !== 'whole' && (
  <div className="flex justify-between">
    <span className="text-[#744249]">
      {order.size === 'slice' ? 'Slice' : 'Half Cake'}
    </span>
    <span className="text-[#a64b5d]">
      -${(
        cakePrices[order.cake] *
        (1 - (sizeOptions.find((s) => s.value === order.size)?.priceModifier || 1))
      ).toFixed(2)}
    </span>
  </div>
)}


                {order.toppings.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#744249]">
                      {order.toppings.length} Topping{order.toppings.length > 1 ? 's' : ''}
                    </span>
                    <span className="text-[#a64b5d]">+${order.toppings.length}.00</span>
                  </div>
                )}

                {order.deliveryOption === 'delivery' && (
                  <div className="flex justify-between">
                    <span className="text-[#744249]">Delivery Fee</span>
                    <span className="text-[#a64b5d]">+$5.00</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-[#744249]">Tax (8%)</span>
                  <span className="text-[#a64b5d]">+${(parseFloat(calculateSubtotal()) * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-[#f0d6d2] pt-4">
                <div className="flex justify-between font-medium text-lg">
                  <span className="text-[#744249]">Total</span>
                  <span className="text-[#a64b5d]">${calculateTotal()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-[#d17a8a] hover:bg-[#a64b5d] text-white font-medium py-3 px-6 rounded-full transition-colors duration-300"
              >
                Place Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Order;