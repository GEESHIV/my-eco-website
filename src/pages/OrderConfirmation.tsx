
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Phone, Truck } from 'lucide-react';




export default function OrderConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Accept quantity and totalPrice from location.state
  const { orderId, product, quantity, totalPrice } = location.state || {};

  if (!orderId || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleContinueShopping = () => {
    navigate('/');
  };

  const handleViewOrders = () => {
    navigate('/orders');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8 text-center">
        <div className="mb-6">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            🎉 Your Order Has Been Placed Successfully!
          </h1>
          <p className="text-gray-600">Order ID: #{orderId}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-3 mb-3">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-12 h-12 object-cover rounded-lg"
            />
            <div className="text-left">
              <h3 className="font-semibold text-gray-800 text-sm">{product.name}</h3>
              <p className="text-blue-600 font-bold">
                ₹{product.discountedPrice.toLocaleString()}
              </p>
              {/* Show quantity and total price */}
              <p className="text-gray-700 text-sm">Quantity: <span className="font-semibold">{quantity || 1}</span></p>
              <p className="text-gray-700 text-sm">Total Price: <span className="font-semibold">₹{totalPrice || product.discountedPrice.toLocaleString()}</span></p>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8 text-left">
          <div className="flex items-center space-x-3">
            <Phone className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">We'll confirm your order via call</span>
          </div>
          <div className="flex items-center space-x-3">
            <Truck className="w-5 h-5 text-blue-600" />
            <span className="text-gray-700">Delivery in 5–7 working days</span>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleContinueShopping}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Continue Shopping
          </button>
          <button
            onClick={handleViewOrders}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
}