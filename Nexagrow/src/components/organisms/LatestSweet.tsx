'use client';

import { useEffect, useMemo, useState } from "react";
import { useSession, signIn } from 'next-auth/react';
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Plus, Minus } from 'lucide-react';
import { useCart } from '@/app/context/CartContext';
import { useProducts } from "@/hooks/useProducts";
import SignInPopup from './SigninPopup';
import { toast } from 'sonner';

interface Pricing {
  quantity: number;
  unit: 'gm' | 'kg' | 'piece' | 'dozen';
  price: number;
  _id?: string;
}
// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   type: string;
//   image?: string;
//   pricing: Pricing[];
// }


  interface Product {
    _id?: string;
    name: string;
    description: string;
    type: string;
    image?: string;
    pricing: Pricing[];
  }


export default function LatestSweet() {
  const { data: session, status } = useSession();
  const { addToCart } = useCart();
  const { data: items = [], isLoading, error } = useProducts();

  const [selectedPricing, setSelectedPricing] = useState<{ [key: string]: Pricing }>({});
  const [dropdownOpen, setDropdownOpen] = useState<{ [key: string]: boolean }>({});
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [showSignInPopup, setShowSignInPopup] = useState(false);

  const setQuantity = (productId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[productId] ?? 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [productId]: next };
    });
  };

  const latestItems = useMemo(() => {
    // Show products marked as "latest" or all products if none marked as latest
    const latestProducts = items.filter(p => p.type === "latest");
    if (latestProducts.length > 0) {
      return latestProducts.slice(0, 3);
    }
    // If no products marked as latest, show all products (latest 3)
    return items.slice(0, 3);
  }, [items]);

  useEffect(() => {
    // Compute latestItems inside useEffect to avoid dependency issues
    const latestProducts = items.filter(p => p.type === "latest");
    const displayItems = latestProducts.length > 0 
      ? latestProducts.slice(0, 3)
      : items.slice(0, 3);
    
    if (displayItems.length === 0) return;
    
    const defaultPricing: { [key: string]: Pricing } = {};
    displayItems.forEach((product) => {
      if (product._id && product.pricing && product.pricing.length > 0) {
        defaultPricing[product._id] = product.pricing[0];
      }
    });
    
    setSelectedPricing(prev => {
      // Only update if the product IDs have changed
      const prevIds = Object.keys(prev).sort().join(',');
      const newIds = Object.keys(defaultPricing).sort().join(',');
      
      if (prevIds === newIds) {
        return prev; // No change, return previous state
      }
      
      return defaultPricing;
    });
  }, [items]);
  

  const handlePricingSelect = (productId: string, pricing: Pricing) => {
    setSelectedPricing(prev => ({ ...prev, [productId]: pricing }));
    setDropdownOpen(prev => ({ ...prev, [productId]: false }));
  };

  const toggleDropdown = (productId: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setDropdownOpen(prev => ({ ...prev, [productId]: !prev[productId] }));
  };
  

  const handleAddToCart = async (item: Product) => {
    if (!item._id) return;

    const selected = selectedPricing[item._id];

    // Check if user is authenticated
    if (!session) {
      console.log("User is not logged in - showing popup");
      setShowSignInPopup(true);
      return;
    }
    
    try {
      console.log('Adding to cart:', { itemId: item._id, selected }); // Debug log
      // Pass the selected pricing to the cart
      const qty = quantities[item._id] ?? 1;
      await addToCart(item._id, qty, selected);
      console.log('Successfully added to cart'); // Debug log

      // Show success toast
      toast.success(
        `${item.name} (${selected.quantity}${getUnitDisplay(selected.unit)} × ${qty}) added to cart!`,
        {
          description: `₹${(selected.price * qty).toFixed(0)}`,
          duration: 3000,
        }
      );
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart. Please try again.");
    }
  };
  

  const handleSignIn = () => {
    signIn('google', { callbackUrl: window.location.href });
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

  if (isLoading || (status !== "authenticated" && status !== "unauthenticated")) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--leaf-500)' }} />
          <p className="font-medium" style={{ color: 'var(--leaf-700)' }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500">Error loading products.</p>;
  }

  return (
    <div className="py-12" style={{ background: 'linear-gradient(to bottom, var(--leaf-50), var(--cream))' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--leaf-800)' }}>Latest Moringa Product</h2>
          <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: 'var(--leaf-500)' }} />
        </div>

        <div className="flex justify-center -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex gap-6 overflow-x-auto pb-2 flex-nowrap md:overflow-visible md:flex-wrap md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 max-w-6xl w-full scroll-smooth" style={{ WebkitOverflowScrolling: 'touch' }}>
            {latestItems.map((item) => {
              const itemId = item._id || '';
              const selected = selectedPricing[itemId];
              const isDropdownOpen = dropdownOpen[itemId];
              const hasPricingOptions = item.pricing && item.pricing.length > 0;

              return (
                <div
                  key={item._id}
                  className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-auto md:min-w-0 bg-white rounded-2xl shadow-lg overflow-visible hover:shadow-2xl transition-all duration-300 border-2 transform hover:-translate-y-1"
                  style={{ zIndex: isDropdownOpen ? 1000 : 1, borderColor: 'var(--leaf-200)' }}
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
                        style={{ backgroundColor: item.type === 'healthy' || item.type === 'latest' ? 'var(--leaf-600)' : 'var(--stem)' }}
                      >
                        {item.type === 'healthy' ? 'HEALTHY' : item.type.toUpperCase()}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                  </div>

                  <div className="p-6" style={{ background: 'linear-gradient(to bottom, #fff, var(--leaf-50))' }}>
                    <h3 className="font-bold text-xl mb-3 text-center line-clamp-1" style={{ color: 'var(--leaf-800)' }}>{item.name}</h3>
                    <p className="text-sm mb-6 text-center line-clamp-2" style={{ color: 'var(--leaf-700)' }}>{item.description}</p>

                    {hasPricingOptions ? (
                      <div className="mb-6">
                        <label className="block text-sm font-semibold text-gray-700 mb-3 text-center">Select Size & Price:</label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={(e) => toggleDropdown(itemId, e)}
                            className="w-full flex items-center justify-between p-4 border-2 rounded-xl focus:outline-none bg-white shadow-sm"
                            style={{ borderColor: 'var(--leaf-200)' }}
                          >
                            <div className="flex flex-col items-start">
                              {selected ? (
                                <>
                                  <span className="text-sm font-semibold" style={{ color: 'var(--leaf-800)' }}>{selected.quantity}{getUnitDisplay(selected.unit)}</span>
                                  <span className="text-xl font-bold" style={{ color: 'var(--leaf-600)' }}>₹{selected.price}</span>
                                </>
                              ) : (
                                <span className="font-medium" style={{ color: 'var(--stem)' }}>Select option</span>
                              )}
                            </div>
                            <ChevronDown className={`h-5 w-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} style={{ color: 'var(--leaf-500)' }} />
                          </button>

                          {isDropdownOpen && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 rounded-xl shadow-2xl max-h-60 overflow-y-auto z-50" style={{ borderColor: 'var(--leaf-200)' }}>
                              {item.pricing.map((pricing: Pricing, index: number) => (
                              <button
                                key={index}
                                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handlePricingSelect(itemId, pricing);
                                }}
                                className="w-full flex items-center justify-between p-4 transition-colors last:border-b-0"
                                style={{
                                  borderBottom: '1px solid var(--leaf-100)',
                                  backgroundColor: selected?.quantity === pricing.quantity && selected?.unit === pricing.unit && selected?.price === pricing.price ? 'var(--leaf-100)' : undefined,
                                  color: selected?.quantity === pricing.quantity && selected?.unit === pricing.unit && selected?.price === pricing.price ? 'var(--leaf-700)' : 'var(--leaf-800)'
                                }}
                              >
                                <div className="flex flex-col items-start">
                                <span className="font-semibold text-base">{pricing.quantity}{getUnitDisplay(pricing.unit)}</span>
                                <span className="text-sm" style={{ color: 'var(--stem)' }}>Per {pricing.unit}</span>
                                </div>
                                <span className="font-bold text-lg" style={{ color: 'var(--leaf-600)' }}>₹{pricing.price}</span>
                              </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="mb-6 text-center">
                        <div className="p-4 rounded-xl border-2" style={{ backgroundColor: 'var(--leaf-50)', borderColor: 'var(--leaf-200)' }}>
                          <span className="text-2xl font-bold" style={{ color: 'var(--leaf-600)' }}>
                            {item.pricing?.[0]?.price ? `₹${item.pricing[0].price}` : 'Price not available'}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Quantity +/- */}
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <span className="text-sm font-semibold" style={{ color: 'var(--leaf-700)' }}>Qty</span>
                      <div className="flex items-center gap-2 border-2 rounded-xl p-1" style={{ borderColor: 'var(--leaf-200)' }}>
                        <button
                          type="button"
                          onClick={() => setQuantity(itemId, -1)}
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
                          onClick={() => setQuantity(itemId, 1)}
                          className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[var(--leaf-100)] transition-colors"
                          style={{ color: 'var(--leaf-700)' }}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <button
                        type="button"
                        className={`w-full max-w-xs py-4 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg ${
                          (!hasPricingOptions || selected)
                            ? 'text-white transform hover:-translate-y-1 hover:scale-105'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        style={(!hasPricingOptions || selected) ? { background: 'linear-gradient(to right, var(--leaf-500), var(--leaf-600))' } : undefined}
                        onClick={() => handleAddToCart(item)}
                        disabled={hasPricingOptions && !selected}
                      >
                        {hasPricingOptions ? (
                          selected ? `Add to Cart - ₹${((selected.price) * (quantities[itemId] ?? 1)).toFixed(0)}` : 'Select Size First'
                        ) : (
                          `Add to Cart${item.pricing?.[0]?.price ? ` - ₹${(item.pricing[0].price * (quantities[itemId] ?? 1)).toFixed(0)}` : ''}`
                        )}
                      </button>
                    </div>

                    {hasPricingOptions && item.pricing.length > 1 && (
                      <p className="text-xs mt-3 text-center font-medium" style={{ color: 'var(--leaf-600)' }}>
                        {item.pricing.length} size options available
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {(items.filter((p: { type: string }) => p.type === "latest").length > 3 || 
          (items.filter((p: { type: string }) => p.type === "latest").length === 0 && items.length > 3)) && (
          <div className="flex justify-center mt-12">
            <Link href="/collections/moringa">
              <button className="text-white px-10 py-4 rounded-xl font-semibold transition-all shadow-lg" style={{ background: 'linear-gradient(to right, var(--leaf-500), var(--leaf-600))' }}>
                View More Moringa
              </button>
            </Link>
          </div>
        )}

        {Object.values(dropdownOpen).some(open => open) && (
          <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen({})} />
        )}

        <SignInPopup
          isOpen={showSignInPopup}
          onClose={() => setShowSignInPopup(false)}
          onSignIn={handleSignIn}
        />
      </div>
    </div>
  );
}
