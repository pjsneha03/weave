"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Menu,
  Search,
  ShoppingCart,
  Heart,
  User,
  Phone,
  Mail,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Stores", href: "/stores" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 🔥 NO FIREBASE
  const user = null;
  const loading = false;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      
      {/* Top Bar */}
      <div className="bg-amber-900 text-amber-50 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5">
          <div className="flex items-center gap-4">
            <a href="tel:+919876543210" className="flex items-center gap-1">
              <Phone className="size-3" />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@weavewonders.com" className="hidden sm:flex items-center gap-1">
              <Mail className="size-3" />
              <span>info@weavewonders.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu />
              </Button>
            </SheetTrigger>

            <SheetContent side="left" className="w-80 p-4">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>

              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link href={link.href} className="block py-2">
                    {link.label}
                  </Link>
                </SheetClose>
              ))}

              <Separator className="my-3" />

              {!user && (
                <>
                  <Link href="/login">
                    <Button className="w-full mb-2">Login</Button>
                  </Link>
                  <Link href="/register">
                    <Button className="w-full">Register</Button>
                  </Link>
                </>
              )}
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="logo" width={40} height={40} />
            <span className="font-bold">WeaveWonders</span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex w-full max-w-md">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
            />
            <Button type="submit">Search</Button>
          </form>

          {/* Icons */}
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="icon">
                <User />
              </Button>
            </Link>

            <Link href="/dashboard/wishlist">
              <Button variant="ghost" size="icon">
                <Heart />
              </Button>
            </Link>

            <Link href="/dashboard/cart">
              <Button variant="ghost" size="icon">
                <ShoppingCart />
              </Button>
            </Link>
          </div>

        </div>
      </div>

      {/* Nav */}
      <nav className="hidden lg:flex justify-center gap-4 py-2 bg-amber-50">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

    </header>
  );
}