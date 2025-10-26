<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useProductStore } from '@/stores/product.store'
import { formatNumber } from '@/utils/format'
import PaginationBar from './PaginationBar.vue'

const productStore = useProductStore()
const form = reactive({
  product_name: '',
  product_price: '',
  product_cost: '',
  product_code: '',
})
const error = ref('')
const page = ref(1)
const perPage = 4
const items = computed(() => productStore.items)
const paged = computed(() => {
  const start = (page.value - 1) * perPage
  return items.value.slice(start, start + perPage)
})

async function onAdd() {
  error.value = ''
  try {
    await productStore.addProduct(form)
    clear()
  } catch (e) {
    error.value = e.issues ? e.issues.map((i) => i.message).join(', ') : e.message
  }
}

function clear() {
  form.product_name = ''
  form.product_price = ''
  form.product_cost = ''
  form.product_code = ''
}

async function del(id) {
  if (confirm('Delete product?')) {
    await productStore.deleteProduct(id)
  }
  if (productStore.items.length == perPage) {
    page.value = 1
  }
}

onMounted(() => productStore.fetchProducts())
</script>
<template>
  <div class="card">
    <h3>Products</h3>
    <form @submit.prevent="onAdd">
      <div>
        <label for="name">Name</label>
        <input type="text" id="name" v-model.trim="form.product_name" required />
      </div>
      <div>
        <label for="price">Price (selling)</label>
        <input type="number" id="price" step="1" v-model.trim="form.product_price" required />
      </div>
      <div>
        <label for="cost">Cost (purchase)</label>
        <input type="number" id="cost" step="1" v-model.trim="form.product_cost" required />
      </div>
      <div>
        <label for="code">SKU / Code</label>
        <input
          type="text"
          id="code"
          v-model.trim="form.product_code"
          title="Product Code (A-Z, 0-9, -, _)"
        />
      </div>
      <div class="row">
        <button type="submit" class="btn">Add product</button>
        <button type="button" class="btn" @click="clear">Clear</button>
      </div>
      <p v-if="error" class="muted error">Error: {{ error }}</p>
    </form>
    <hr />
    <div class="product-table">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Cost</th>
            <th>SKU</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in paged" :key="p.id">
            <td>{{ p.product_name }}</td>
            <td>{{ formatNumber(p.product_price) }}</td>
            <td>{{ formatNumber(p.product_cost) }}</td>
            <td>{{ p.product_code }}</td>
            <td><button class="btn" @click="del(p.id)">Del</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <PaginationBar v-model="page" :total="items.length" :per-page="perPage" />
  </div>
</template>

<style lang="scss">
.card {
  @include card;

  label {
    display: block;
    font-size: 1.3rem;
    color: $color-muted;
    margin-bottom: 0.6rem;
  }

  input {
    width: 100%;
    padding: 0.8rem;
    border: 1px solid #e6eef2;
    border-radius: 0.6rem;
    font-size: 1.4rem;
  }

  .row {
    margin-top: 0.8rem;

    .btn:last-child {
      @include small;
    }
  }
}

hr {
  margin-block: 0.8rem;
}

.product-table {
  height: 23rem;
  overflow: auto;

  table {
    width: 100%;
    border-collapse: collapse;

    th,
    td {
      padding: 0.8rem;
      border-bottom: 1px solid #eef2f6;
      text-align: left;
      font-size: 1.3rem;
    }

    .btn {
      @include small;
    }
  }
}
</style>
