<script setup>
import { reactive, ref, computed } from 'vue'
import { useProductStore } from '@/stores/product'
import { formatNumber } from '@/utils/format'
import Pagination from './Pagination.vue'

const productStore = useProductStore()
const form = reactive({ name: '', price: '', cost: '', sku: ''})
const error = ref('')
const page = ref(1)
const perPage = 4;
const items = computed(() => productStore.items)
const paged = computed(() => {
  if (productStore.items.length == perPage) {
    page.value = 1
  }
  const start = (page.value - 1) * perPage
  return items.value.slice(start, start+perPage)
})

function onAdd() {
  error.value='';
  try {
    productStore.addProduct(form)
    clear()
  } catch (e) {
    error.value = e.issues ? e.issues.map(i=>i.message).join(', ') : e.message
  }
}

function clear() {
  form.name = ''
  form.price = ''
  form.cost = ''
  form.sku = ''
}

function del(id) {
  if (confirm('Delete product?')) productStore.deleteProduct(id)
}

</script>
<template>
  <div class="card">
    <h3>Products</h3>
    <form @submit.prevent="onAdd">
      <div>
        <label for="name">Name</label>
        <input type="text" id="name" v-model.trim="form.name" required>
      </div>
      <div>
        <label for="price">Price (selling)</label>
        <input type="number" id="price" step="1" v-model.trim="form.price" required>
      </div>
      <div>
        <label for="cost">Cost (purchase)</label>
        <input type="number" id="cost" step="1" v-model.trim="form.cost" required>
      </div>
      <div>
        <label for="code">SKU / Code</label>
        <input type="text" id="code" v-model.trim="form.sku">
      </div>
      <div class="row">
        <button type="submit" class="btn">Add product</button>
        <button type="button" class="btn" @click="clear">Clear</button>
      </div>
      <p v-if="error" class="muted">Error: {{ error }}</p>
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
            <td>{{ p.name }}</td>
            <td>{{ formatNumber(p.price) }}</td>
            <td>{{ formatNumber(p.cost) }}</td>
            <td>{{ p.sku }}</td>
            <td><button class="btn" @click="del(p.id)">Del</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <Pagination v-model="page" :total="items.length" :per-page="perPage"/>
  </div>
</template>

<style lang="scss">
  .card {
    @include card;

    label {
      display: block;
      font-size: 1.3rem;
      color: $color-muted;
      margin-bottom: .6rem;
    }

    input {
      width: 100%;
      padding: .8rem;
      border: 1px solid #e6eef2;
      border-radius: .6rem;
      font-size: 1.4rem;
    }

    .row {
      margin-top: .8rem;

      .btn:last-child {
        @include small;
      }
    }
  }

  hr {
    margin-block: .8rem;
  }

  .product-table {
    height: 23rem;
    overflow: auto;

    table {
      width: 100%;
      border-collapse: collapse;

      th,
      td {
        padding: .8rem;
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
