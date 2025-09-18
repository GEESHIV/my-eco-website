import React from 'react';
import { Product } from '../types';
import ImageSlider from './ImageSlider';

interface ProductCardProps {
  product: Product;
  onOrderClick: (product: Product) => void;
}

export default function ProductCard({ product, onOrderClick }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative aspect-square">
        <ImageSlider 
          images={product.images}
          alt={product.name}
          className="w-full h-full"
          showControls={true}
        />
        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          {product.discount}% OFF
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mb-2">
          {product.name}
        </h3>
        
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-lg font-bold text-blue-600">
            ₹{product.discountedPrice.toLocaleString()}
          </span>
          <span className="text-sm text-gray-500 line-through">
            ₹{product.originalPrice.toLocaleString()}
          </span>
        </div>
        
        <button
          onClick={() => onOrderClick(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200"
        >
          Order Now
        </button>
      </div>
    </div>
  );
}