import { defineStore } from 'pinia'
import { z } from 'zod'
import productService from '@/services/product.service'

const ProductInput = z.object({
  product_name: z.string().min(1, 'Name is required'),
  product_price: z.coerce.number().min(1, 'Price must be >= 0'),
  product_cost: z.coerce.number().min(1, 'Cost must be >= 0'),
  product_code: z
    .string({ pattern: /^[A-Z0-9_-]+$/ })
    .optional()
    .default(''),
})

export const useProductStore = defineStore('products', {
  state: () => ({ items: [] }),
  actions: {
    async fetchProducts() {
      try {
        const { data } = await productService.getProducts()
        this.items = data
      } catch (err) {
        throw new Error('Error fetching products:', err)
      }
    },
    async addProduct(input) {
      try {
        const parsed = ProductInput.safeParse(input)
        if (!parsed.success) {
          // TODO: Handle all zod errors
          console.log(parsed.error.issues[0].message)
          throw parsed.error.issues[0].message
        }
        const data = parsed.data
        const savedProduct = await productService.createProduct(data)
        this.items.push(savedProduct.data)
      } catch (err) {
        throw new Error(err)
      }
    },
    async deleteProduct(id) {
      await productService.deleteProduct(id)
      this.items = this.items.filter((i) => i.id !== id)
    },
    replaceAll(arr) {
      this.items = Array.isArray(arr) ? arr : []
    },
    clear() {
      this.items = []
    },
  },
})
