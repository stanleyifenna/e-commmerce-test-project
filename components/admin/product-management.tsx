"use client"

import { useState, useEffect } from "react"
import { Plus, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ProductDialog } from "./product-dialog"
import type { Product } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"

// Mock products data - in real app this would come from API/database
const initialProducts: Product[] = [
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

export function ProductManagement() {
  const [products, setProducts] = useState<Product[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    setProducts(initialProducts)
  }, [])

  const handleAddProduct = (product: Omit<Product, "id">) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
    }
    setProducts((prev) => [...prev, newProduct])
    toast({
      title: "Product added",
      description: `${product.name} has been added successfully`,
    })
  }

  const handleEditProduct = (product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)))
    toast({
      title: "Product updated",
      description: `${product.name} has been updated successfully`,
    })
  }

  const handleDeleteProduct = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    setProducts((prev) => prev.filter((p) => p.id !== productId))
    toast({
      title: "Product deleted",
      description: `${product?.name} has been deleted successfully`,
    })
  }

  const openEditDialog = (product: Product) => {
    setEditingProduct(product)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingProduct(null)
    setIsDialogOpen(true)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Products</CardTitle>
        <Button onClick={openAddDialog}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>₦{product.price}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>
                  <Badge variant={product.stock > 0 ? "default" : "destructive"}>
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => openEditDialog(product)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>

      <ProductDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        product={editingProduct}
        onSave={editingProduct ? handleEditProduct : handleAddProduct}
      />
    </Card>
  )
}
