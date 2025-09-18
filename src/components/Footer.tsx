import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Phone size={20} />
            <span>Contact Us</span>
          </button>
          
          <div className="mt-6 text-gray-400 text-sm">
            <p>&copy; 2025 WatchStore. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}