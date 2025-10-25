import { defineStore } from "pinia"
import { z } from 'zod'
import { uid } from "./utils"

const ProductInput = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.coerce.number().min(1, 'Price must be >= 0'),
  cost: z.coerce.number().min(1, 'Cost must be >= 0'),
  sku: z.string().optional().default(''),
})

export const useProductStore = defineStore('products', {
  state: () => ({ items: []}),
  actions: {
    addProduct(input) {
      const parsed = ProductInput.safeParse(input)
      if (!parsed.success) throw parsed.error
      const data = parsed.data
      this.items.push({ id: uid(), ...data })
    },
    deleteProduct(id) { this.items = this.items.filter(item => item.id != id) },
    replaceAll(arr) { this.items = Array.isArray(arr) ? arr : [] },
    clear() { this.items = [] },
  }
})
