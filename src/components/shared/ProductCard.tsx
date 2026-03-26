"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/helpers";
import { useAuth } from "@/lib/auth-context";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  totalRatings: number;
  storeName: string;
  storeSlug: string;
  isFeatured?: boolean;
  isNew?: boolean;
  isWishlisted?: boolean;
  onAddToCart?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  rating,
  totalRatings,
  storeName,
  storeSlug,
  isFeatured = false,
  isNew = false,
  isWishlisted = false,
  onAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(isWishlisted);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const { user } = useAuth();

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted(!wishlisted);
    onToggleWishlist?.(id);
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(id);
      return;
    }
    if (!user) {
      toast.error("Please sign in to add items to your cart.");
      return;
    }
    setAddingToCart(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, productId: id, quantity: 1 }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Added to cart!");
      } else {
        toast.error(json.error || "Could not add to cart.");
      }
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setAddingToCart(false);
    }
  };

  const discount =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-xl border border-amber-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      {/* Image Container */}
      <Link href={`/product/${id}`} className="block">
        <div className="relative aspect-3/4 overflow-hidden bg-amber-50">
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="size-full"
          >
            {image ? (
              <Image
                src={image}
                alt={name}
                fill
                className={`object-cover transition-opacity duration-300 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                onLoad={() => setImageLoaded(true)}
              />
            ) : (
              <div className="flex size-full items-center justify-center text-amber-300">
                <ShoppingCart className="size-12" />
              </div>
            )}
          </motion.div>

          {/* Badges */}
          <div className="absolute left-2 top-2 flex flex-col gap-1">
            {isFeatured && (
              <Badge className="bg-amber-600 text-white hover:bg-amber-700">
                Featured
              </Badge>
            )}
            {isNew && (
              <Badge className="bg-emerald-600 text-white hover:bg-emerald-700">
                New
              </Badge>
            )}
            {discount > 0 && (
              <Badge className="bg-red-600 text-white hover:bg-red-700">
                -{discount}%
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className={`size-4 transition-colors ${
                wishlisted
                  ? "fill-red-500 text-red-500"
                  : "text-amber-600 hover:text-red-500"
              }`}
            />
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-3">
        {/* Store Name */}
        <Link
          href={`/store/${storeSlug}`}
          className="text-xs font-medium text-amber-600 hover:text-amber-800 transition-colors"
        >
          {storeName}
        </Link>

        {/* Product Name */}
        <Link href={`/product/${id}`}>
          <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-amber-950 transition-colors group-hover:text-amber-700">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-1.5 flex items-center gap-1">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`size-3 ${
                  i < Math.floor(rating)
                    ? "fill-amber-400 text-amber-400"
                    : i < rating
                    ? "fill-amber-400/50 text-amber-400"
                    : "text-amber-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-amber-500">({totalRatings})</span>
        </div>

        {/* Price */}
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-bold text-amber-900">
            {formatPrice(price)}
          </span>
          {originalPrice && originalPrice > price && (
            <span className="text-xs text-amber-400 line-through">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <Button
          onClick={handleAddToCart}
          disabled={addingToCart}
          size="sm"
          className="mt-3 w-full bg-amber-700 text-white hover:bg-amber-800"
        >
          <ShoppingCart className="mr-1.5 size-3.5" />
          {addingToCart ? "Adding..." : "Add to Cart"}
        </Button>
      </div>
    </motion.div>
  );
}
