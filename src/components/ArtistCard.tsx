/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  artist: Product; // Keeping prop name 'artist' to minimize parent changes, effectively represents product
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ artist: product, onClick }) => {
  return (
    <motion.div
      className="group relative h-[500px] w-full overflow-hidden border-b md:border-r border-[#3A2A1F]/10 bg-[#FAF6F1] cursor-pointer"
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      animate="rest"
      data-hover="true"
      onClick={onClick}
    >
      {/* Image Background with Zoom */}
      <div className="absolute inset-0 overflow-hidden bg-[#E5E5E5]">
        <motion.img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover will-change-transform"
          variants={{
            rest: { scale: 1, filter: 'grayscale(20%) contrast(90%)' },
            hover: { scale: 1.05, filter: 'grayscale(0%) contrast(100%)' }
          }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        />
        {/* Tint overlay */}
        <div className="absolute inset-0 bg-[#3A2A1F]/0 group-hover:bg-[#3A2A1F]/10 transition-colors duration-500" />
      </div>

      {/* Overlay Info */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between pointer-events-none">
        <div className="flex justify-between items-start">
           <span className="text-xs font-mono border border-[#1C1C1C]/20 bg-[#FAF6F1]/80 text-[#1C1C1C] px-3 py-1 backdrop-blur-md uppercase tracking-widest">
             {product.category}
           </span>
        </div>

        <div className="bg-gradient-to-t from-[#1C1C1C]/80 via-[#1C1C1C]/40 to-transparent -mx-8 -mb-8 p-8 pt-12">
          <div className="overflow-hidden flex justify-between items-end">
            <div>
              <motion.h3 
                className="font-heading text-2xl md:text-3xl font-bold uppercase text-[#FAF6F1] will-change-transform"
                variants={{
                  rest: { y: 0 },
                  hover: { y: -5 }
                }}
                transition={{ duration: 0.4 }}
              >
                {product.name}
              </motion.h3>
              <motion.p 
                className="text-sm font-medium uppercase tracking-widest text-[#F2E8DC] mt-1 will-change-transform"
                variants={{
                  rest: { opacity: 0.8, y: 0 },
                  hover: { opacity: 1, y: -2 }
                }}
              >
                {product.price}
              </motion.p>
            </div>
            
            <motion.div
              variants={{
                rest: { opacity: 0, x: 20 },
                hover: { opacity: 1, x: 0 }
              }}
              className="bg-[#FAF6F1] text-[#3A2A1F] p-3 rounded-full"
            >
              <ShoppingBag className="w-5 h-5" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;