"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import type { IProduct } from "../../../models/Product";
import { useCart } from '../../../app/context/CartContext';
import Image from "next/image";
import { ChevronDown, Minus, Plus } from 'lucide-react';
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
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchMoringaProducts = async () => {
      try {
        const productsRes = await axios.get("/api/product");
        const moringaProducts = productsRes.data;

        setItems(moringaProducts);

        const defaultPricing: {[key: string]: Pricing} = {};
        const defaultQuantities: {[key: string]: number} = {};
        moringaProducts.forEach((product: IProduct) => {
          if (product._id) {
            defaultQuantities[product._id] = 1;
            if (product.pricing && product.pricing.length > 0) {
              defaultPricing[product._id] = product.pricing[0];
            }
          }
        });
        setSelectedPricing(defaultPricing);
        setQuantities(defaultQuantities);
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

  const setQuantity = (productId: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[productId] ?? 1;
      const next = Math.max(1, Math.min(99, current + delta));
      return { ...prev, [productId]: next };
    });
  };

  const handleAddToCart = async (item: IProduct, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (!item._id) return;

    const selected = selectedPricing[item._id];
    const qty = quantities[item._id] ?? 1;

    try {
      await addToCart(item._id, qty, selected);
      toast.success(
        `${item.name} (${qty} × ${selected.quantity}${getUnitDisplay(selected.unit)}) added to cart!`,
        {
          description: `₹${(selected.price * qty).toFixed(2)}`,
          duration: 3000,
        }
      );
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart. Please try again.");
    }
  };

  const handleCardClick = (item: IProduct, index: number) => {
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
      <Navbar />
      <div className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8" />

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--leaf-800)' }}>Moringa Products</h2>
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
            <div className="flex justify-center -mx-4 px-4 md:mx-0 md:px-0">
              <div className="flex gap-6 overflow-x-auto pb-2 flex-nowrap md:overflow-visible md:flex-wrap md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-8 max-w-8xl w-full scroll-smooth" style={{ WebkitOverflowScrolling: 'touch' }}>
                {items.map((item, index) => {
                  const itemId = item._id || '';
                  const selected = selectedPricing[itemId];
                  const isDropdownOpen = dropdownOpen[itemId];
                  const hasPricingOptions = item.pricing && item.pricing.length > 0;

                  return (
                    <div
                      key={item._id || Math.random()}
                      className="flex-shrink-0 w-[280px] sm:w-[300px] md:w-auto md:min-w-0 block"
                    >
                      <div
                        className="bg-white rounded-2xl shadow-lg overflow-visible hover:shadow-2xl transition-all duration-300 border-2 transform hover:-translate-y-1 cursor-pointer relative"
                        style={{ zIndex: isDropdownOpen ? 1000 : 1, borderColor: 'var(--leaf-200)' }}
                        onClick={() => handleCardClick(item, index)}
                      >
                        <div className="relative h-56 w-full overflow-hidden rounded-t-2xl" style={{ background: 'linear-gradient(to bottom, var(--leaf-100), var(--leaf-50))' }}>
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

                          {/* Quantity +/- */}
                          <div className="flex items-center justify-center gap-3 mb-6" onClick={(e) => e.stopPropagation()}>
                            <span className="text-sm font-semibold" style={{ color: 'var(--leaf-700)' }}>Qty</span>
                            <div className="flex items-center gap-2 border-2 rounded-xl p-1" style={{ borderColor: 'var(--leaf-200)' }}>
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setQuantity(itemId, -1); }}
                                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[var(--leaf-100)] transition-colors"
                                style={{ color: 'var(--leaf-700)' }}
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="text-base font-bold min-w-[28px] text-center" style={{ color: 'var(--leaf-800)' }}>
                                {quantities[itemId] ?? 1}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setQuantity(itemId, 1); }}
                                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[var(--leaf-100)] transition-colors"
                                style={{ color: 'var(--leaf-700)' }}
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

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
                                selected ? <>Add to Cart - ₹{(selected.price * (quantities[itemId] ?? 1)).toFixed(0)}</> : 'Select Size First'
                              ) : (
                                <>Add to Cart{item.pricing && item.pricing.length > 0 ? ` - ₹${(item.pricing[0].price * (quantities[itemId] ?? 1)).toFixed(0)}` : ''}</>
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
