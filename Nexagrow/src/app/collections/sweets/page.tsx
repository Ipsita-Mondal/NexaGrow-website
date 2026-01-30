"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import type { IProduct } from "../../../models/Product";
import { useCart } from '../../../app/context/CartContext';
import Image from "next/image";
import { ChevronDown } from 'lucide-react';
import Navbar from "@/components/Navbar";
import { toast } from 'sonner';

interface Pricing {
  quantity: number;
  unit: 'gm' | 'kg' | 'piece' | 'dozen';
  price: number;
  _id?: string;
}

export default function MoringaCollection() {
  const [items, setItems] = useState<IProduct[]>([]);
  const [selectedPricing, setSelectedPricing] = useState<{[key: string]: Pricing}>({});
  const [dropdownOpen, setDropdownOpen] = useState<{[key: string]: boolean}>({});
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchMoringaProducts = async () => {
      try {
        const productsRes = await axios.get("/api/product");
        const moringaProducts = productsRes.data;

        setItems(moringaProducts);

        const defaultPricing: {[key: string]: Pricing} = {};
        moringaProducts.forEach((product: IProduct) => {
          if (product._id && product.pricing && product.pricing.length > 0) {
            defaultPricing[product._id] = product.pricing[0];
          }
        });
        setSelectedPricing(defaultPricing);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching moringa products:", error);
        setLoading(false);
      }
    };

    fetchMoringaProducts();
  }, []);

  const handlePricingSelect = (productId: string, pricing: Pricing, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setSelectedPricing(prev => ({
      ...prev,
      [productId]: pricing
    }));
    setDropdownOpen(prev => ({
      ...prev,
      [productId]: false
    }));
  };

  const toggleDropdown = (productId: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setDropdownOpen(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const handleAddToCart = async (item: IProduct, event: React.MouseEvent) => {
    // Prevent navigation when clicking add to cart
    event.preventDefault();
    event.stopPropagation();
    
    if (!item._id) return;

    const selected = selectedPricing[item._id];
  
    
    try {
      console.log('Adding to cart:', { itemId: item._id, selected }); // Debug log
      // Pass the selected pricing to the cart
      await addToCart(item._id, 1, selected);
      console.log('Successfully added to cart'); // Debug log
      
      // Show success toast
      toast.success(
        `${item.name} (${selected.quantity}${getUnitDisplay(selected.unit)}) added to cart!`,
        {
          description: `₹${selected.price}`,
          duration: 3000,
        }
      );
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart. Please try again.");
    }
  };


  const handleCardClick = (item: IProduct, index: number) => {
    // Only navigate if no dropdown is open for this item
    const itemId = item._id || '';
    if (!dropdownOpen[itemId]) {
      window.location.href = `/products/${item._id}?_pos=${index + 1}&_psq=moringa&_ss=e&_v=1.0`;
    }
  };

  const getUnitDisplay = (unit: string) => {
    const unitMap = {
      'gm': 'g',
      'kg': 'kg',
      'piece': 'pc',
      'dozen': 'dz'
    };
    return unitMap[unit as keyof typeof unitMap] || unit;
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setDropdownOpen({});
    };

    if (Object.values(dropdownOpen).some(open => open)) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [dropdownOpen]);

  if (loading) {
    return (
      <div className="min-h-screen mt-16" style={{ background: 'linear-gradient(to bottom, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
        <Navbar />
        <div className="flex justify-center items-center py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--leaf-500)' }}></div>
            <p className="font-medium" style={{ color: 'var(--leaf-700)' }}>Loading moringa products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-16 py-12 pt-24 relative" style={{ background: 'linear-gradient(to bottom, var(--leaf-50), var(--leaf-100), var(--cream))' }}>
      {/* Subtle leaf pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 5 Q55 25 40 45 Q25 25 40 5' fill='%23547238'/%3E%3Cpath d='M40 35 Q52 48 40 72 Q28 48 40 35' fill='%23547238'/%3E%3C/svg%3E")`,
        }}
      />
      <Navbar />
      <div className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8" />

          {/* Page Title - Moringa, organic focused */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--leaf-800)' }}>Moringa</h2>
            <p className="text-lg mb-4" style={{ color: 'var(--leaf-700)' }}>Discover our range of pure, organic moringa products</p>
            <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: 'var(--leaf-500)' }} />
          </div>

          <div className="mb-6">
            <p style={{ color: 'var(--leaf-700)' }}>
              Showing <span className="font-semibold">{items.length}</span> products
            </p>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4 opacity-40" style={{ color: 'var(--leaf-500)' }}>🌿</div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--leaf-700)' }}>No moringa products available</h3>
              <p style={{ color: 'var(--leaf-600)' }}>Check back later for new arrivals.</p>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-8xl">
                {items.map((item, index) => {
                  const itemId = item._id || '';
                  const selected = selectedPricing[itemId];
                  const isDropdownOpen = dropdownOpen[itemId];
                  const hasPricingOptions = item.pricing && item.pricing.length > 0;
                  
                  return (
                    <div 
                      key={item._id || Math.random()} 
                      className="block"
                    >
                      <div 
                        className="bg-white rounded-2xl shadow-lg overflow-visible hover:shadow-2xl transition-all duration-300 border-2 transform hover:-translate-y-1 cursor-pointer relative"
                        style={{ zIndex: isDropdownOpen ? 1000 : 1, borderColor: 'var(--leaf-200)' }}
                        onClick={() => handleCardClick(item, index)}
                      >
                        <div className="relative h-56 w-full overflow-hidden" style={{ background: 'linear-gradient(to bottom, var(--leaf-100), var(--leaf-50))' }}>
                          <Image
                            src={item.image || "/placeholder-image.jpg"}
                            alt={item.name}
                            fill
                            className="object-cover hover:scale-110 transition-transform duration-500"
                          />
                          {item.type && (
                            <div
                              className="absolute top-3 left-3 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md uppercase"
                              style={{
                                backgroundColor: item.type === 'healthy' || item.type === 'latest' ? 'var(--leaf-600)' : 'var(--stem)'
                              }}
                            >
                              {item.type === 'healthy' ? 'HEALTHY' : item.type.toUpperCase()}
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                        </div>

                        <div className="p-6" style={{ background: 'linear-gradient(to bottom, #fff, var(--leaf-50))' }}>
                          <h3 className="font-bold text-xl mb-3 line-clamp-1 text-center" style={{ color: 'var(--leaf-800)' }}>
                            {item.name}
                          </h3>
                          <p className="text-sm mb-6 line-clamp-2 leading-relaxed text-center" style={{ color: 'var(--leaf-700)' }}>
                            {item.description}
                          </p>

                          {hasPricingOptions ? (
                            <div className="mb-6" onClick={(e) => e.stopPropagation()}>
                              <label className="block text-sm font-semibold mb-3 text-center" style={{ color: 'var(--leaf-700)' }}>
                                Select Size & Price:
                              </label>
                              <div className="relative">
                                <button
                                  type="button"
                                  onClick={(e) => toggleDropdown(itemId, e)}
                                  className="w-full flex items-center justify-between p-4 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-200 bg-white shadow-sm"
                                  style={{ borderColor: 'var(--leaf-200)' }}
                                >
                                  <div className="flex flex-col items-start">
                                    {selected ? (
                                      <>
                                        <span className="text-sm font-semibold" style={{ color: 'var(--leaf-800)' }}>
                                          {selected.quantity}{getUnitDisplay(selected.unit)}
                                        </span>
                                        <span className="text-xl font-bold" style={{ color: 'var(--leaf-600)' }}>
                                          ₹{selected.price}
                                        </span>
                                      </>
                                    ) : (
                                      <span className="font-medium" style={{ color: 'var(--stem)' }}>Select option</span>
                                    )}
                                  </div>
                                  <ChevronDown 
                                    className={`h-5 w-5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                                    style={{ color: 'var(--leaf-500)' }}
                                  />
                                </button>

                                {isDropdownOpen && (
                                  <div
                                    className="absolute top-full left-0 right-0 mt-2 bg-white border-2 rounded-xl shadow-2xl max-h-60 overflow-y-auto"
                                    style={{ zIndex: 9999, borderColor: 'var(--leaf-200)' }}
                                  >
                                    {item.pricing!.map((pricing, pricingIndex) => (
                                      <button
                                        key={pricingIndex}
                                        type="button"
                                        onClick={(e) => handlePricingSelect(itemId, pricing, e)}
                                        className="w-full flex items-center justify-between p-4 transition-colors last:border-b-0"
                                        style={{
                                          borderBottom: '1px solid var(--leaf-100)',
                                          backgroundColor: selected && selected.quantity === pricing.quantity && selected.unit === pricing.unit && selected.price === pricing.price ? 'var(--leaf-100)' : undefined,
                                          color: selected && selected.quantity === pricing.quantity && selected.unit === pricing.unit && selected.price === pricing.price ? 'var(--leaf-700)' : 'var(--leaf-800)'
                                        }}
                                      >
                                        <div className="flex flex-col items-start">
                                          <span className="font-semibold text-base">
                                            {pricing.quantity}{getUnitDisplay(pricing.unit)}
                                          </span>
                                          <span className="text-sm" style={{ color: 'var(--stem)' }}>
                                            Per {pricing.unit === 'piece' ? 'piece' : pricing.unit === 'dozen' ? 'dozen' : 'unit'}
                                          </span>
                                        </div>
                                        <span className="font-bold text-lg" style={{ color: 'var(--leaf-600)' }}>
                                          ₹{pricing.price}
                                        </span>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="mb-6 text-center">
                              <span className="text-2xl font-bold" style={{ color: 'var(--leaf-600)' }}>
                                {item.pricing && item.pricing.length > 0 ? `₹${item.pricing[0].price}` : 'Price not available'}
                              </span>
                            </div>
                          )}

                          <div className="flex justify-center" onClick={(e) => e.stopPropagation()}>
                            <button
                              type="button"
                              className={`w-full max-w-xs py-4 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg ${
                                (!hasPricingOptions || selected)
                                  ? 'text-white hover:shadow-xl transform hover:-translate-y-1 hover:scale-105'
                                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              }`}
                              style={(!hasPricingOptions || selected) ? { background: 'linear-gradient(to right, var(--leaf-500), var(--leaf-600))' } : undefined}
                              onClick={(e) => handleAddToCart(item, e)}
                              disabled={hasPricingOptions && !selected}
                            >
                              {hasPricingOptions ? (
                                selected ? <>Add to Cart - ₹{selected.price}</> : 'Select Size First'
                              ) : (
                                <>Add to Cart{item.pricing && item.pricing.length > 0 ? ` - ₹${item.pricing[0].price}` : ''}</>
                              )}
                            </button>
                          </div>

                          {hasPricingOptions && item.pricing!.length > 1 && (
                            <p className="text-xs mt-3 text-center font-medium" style={{ color: 'var(--leaf-600)' }}>
                              {item.pricing!.length} size options available
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}