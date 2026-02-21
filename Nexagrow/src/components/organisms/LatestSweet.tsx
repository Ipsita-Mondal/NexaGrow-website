'use client';

import { useEffect, useMemo, useState, useRef } from "react";
import { useSession, signIn } from 'next-auth/react';
import Link from "next/link";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '@/app/context/CartContext';
import { useProducts } from "@/hooks/useProducts";
import ProductCard from '@/components/ProductCard';
import SignInPopup from './SigninPopup';
import { toast } from 'sonner';

interface Pricing {
  quantity: number;
  unit: 'gm' | 'kg' | 'piece' | 'dozen';
  price: number;
  _id?: string;
}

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
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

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
      return latestProducts.slice(0, 8);
    }
    return items.slice(0, 8);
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

  // Auto-advance carousel every 10 seconds
  useEffect(() => {
    if (latestItems.length <= 1) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % latestItems.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [latestItems.length]);

  // Scroll carousel when index changes
  useEffect(() => {
    if (!carouselRef.current || latestItems.length === 0) return;
    const cardWidth = 300;
    const gap = 24;
    const scrollX = carouselIndex * (cardWidth + gap);
    carouselRef.current.scrollTo({ left: scrollX, behavior: 'smooth' });
  }, [carouselIndex, latestItems.length]);

  const scrollPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCarouselIndex((prev) => (prev === 0 ? latestItems.length - 1 : prev - 1));
  };
  const scrollNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCarouselIndex((prev) => (prev + 1) % latestItems.length);
  };
  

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
    const unitMap: Record<string, string> = { gm: 'g', kg: 'kg', piece: 'pc', dozen: 'dz' };
    return unitMap[unit] || unit;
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--leaf-800)' }}>Latest Moringa Product</h2>
          <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: 'var(--leaf-500)' }} />
        </div>

        <div className="flex items-center gap-2 sm:gap-4 px-4 max-w-6xl mx-auto">
          {latestItems.length > 1 && (
            <button
              type="button"
              onClick={scrollPrev}
              className="hidden sm:flex shrink-0 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/90 shadow-lg border-2 transition-all hover:bg-white"
              style={{ borderColor: 'var(--leaf-200)', color: 'var(--leaf-700)' }}
              aria-label="Previous product"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto overflow-y-hidden pb-4 scroll-smooth scrollbar-hide flex-1 min-w-0"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {latestItems.map((item) => (
              <div key={item._id} className="shrink-0">
                <ProductCard
                  item={item}
                  selectedPricing={selectedPricing[item._id || '']}
                  quantity={quantities[item._id || ''] ?? 1}
                  onQuantityChange={(delta) => setQuantity(item._id || '', delta)}
                  isDropdownOpen={!!dropdownOpen[item._id || '']}
                  onToggleDropdown={(e) => toggleDropdown(item._id || '', e)}
                  onPricingSelect={(p) => handlePricingSelect(item._id || '', p)}
                  onAddToCart={() => handleAddToCart(item)}
                  variant="compact"
                />
              </div>
            ))}
          </div>
          {latestItems.length > 1 && (
            <button
              type="button"
              onClick={scrollNext}
              className="hidden sm:flex shrink-0 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/90 shadow-lg border-2 transition-all hover:bg-white"
              style={{ borderColor: 'var(--leaf-200)', color: 'var(--leaf-700)' }}
              aria-label="Next product"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>

        {(items.filter((p: { type: string }) => p.type === "latest").length > 8 || 
          (items.filter((p: { type: string }) => p.type === "latest").length === 0 && items.length > 8)) && (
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
