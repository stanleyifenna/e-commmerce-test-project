"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "./product-card"
import type { Product } from "@/contexts/cart-context"

// Mock product data
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 299.99,
    image: "/premium-wireless-headphones.png",
    description: "High-quality wireless headphones with noise cancellation",
    category: "Electronics",
    stock: 15,
  },
  {
    id: "2",
    name: "Organic Cotton T-Shirt",
    price: 49.99,
    image: "/organic-cotton-t-shirt.jpg",
    description: "Comfortable organic cotton t-shirt in various colors",
    category: "Clothing",
    stock: 25,
  },
  {
    id: "3",
    name: "Smart Fitness Watch",
    price: 199.99,
    image: "/smart-fitness-watch.png",
    description: "Track your fitness goals with this advanced smartwatch",
    category: "Electronics",
    stock: 8,
  },
  {
    id: "4",
    name: "Artisan Coffee Beans",
    price: 24.99,
    image: "/artisan-coffee-beans.jpg",
    description: "Premium single-origin coffee beans, freshly roasted",
    category: "Food",
    stock: 30,
  },
  {
    id: "5",
    name: "Minimalist Desk Lamp",
    price: 89.99,
    image: "/minimalist-desk-lamp.png",
    description: "Modern LED desk lamp with adjustable brightness",
    category: "Home",
    stock: 12,
  },
  {
    id: "6",
    name: "Leather Crossbody Bag",
    price: 149.99,
    image: "/leather-crossbody-bag.png",
    description: "Handcrafted leather bag perfect for everyday use",
    category: "Accessories",
    stock: 6,
  },
]

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    // Simulate API call
    setProducts(mockProducts)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
