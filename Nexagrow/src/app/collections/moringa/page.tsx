"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import type { IProduct } from "../../../models/Product";
import { useCart } from '../../../app/context/CartContext';
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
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

  const handlePricingSelect = (productId: string) => (pricing: Pricing) => {
    setSelectedPricing(prev => ({ ...prev, [productId]: pricing }));
    setDropdownOpen(prev => ({ ...prev, [productId]: false }));
  };

  const toggleDropdown = (productId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDropdownOpen(prev => ({ ...prev, [productId]: !prev[productId] }));
  };

  const setQuantity = (productId: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[productId] ?? 1;
      const next = Math.max(1, Math.min(99, current + delta));
      return { ...prev, [productId]: next };
    });
  };

  const handleAddToCart = async (item: IProduct) => {
    if (!item._id) return;
    const selected = selectedPricing[item._id];
    const qty = quantities[item._id] ?? 1;
    try {
      await addToCart(item._id, qty, selected);
      toast.success(
        `${item.name} (${qty} × ${selected.quantity}${getUnitDisplay(selected.unit)}) added to cart!`,
        { description: `₹${(selected.price * qty).toFixed(2)}`, duration: 3000 }
      );
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add item to cart. Please try again.");
    }
  };

  const handleCardClick = (item: IProduct, index: number) => () => {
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {items.map((item, index) => {
                const itemId = item._id || '';
                return (
                  <div key={item._id} className="w-full min-w-0">
                    <ProductCard
                      item={item}
                      selectedPricing={selectedPricing[itemId]}
                      quantity={quantities[itemId] ?? 1}
                      onQuantityChange={(delta) => setQuantity(itemId, delta)}
                      isDropdownOpen={!!dropdownOpen[itemId]}
                      onToggleDropdown={toggleDropdown(itemId)}
                      onPricingSelect={handlePricingSelect(itemId)}
                      onAddToCart={() => handleAddToCart(item)}
                      onCardClick={handleCardClick(item, index)}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {Object.values(dropdownOpen).some(Boolean) && (
            <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen({})} aria-hidden="true" />
          )}
        </div>
      </div>
    </div>
  );
}
