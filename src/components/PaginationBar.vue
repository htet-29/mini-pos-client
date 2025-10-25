<script setup>
import { computed } from 'vue';
const props = defineProps({
  modelValue: {
    type: Number,
    default: 1,
  },
  total: {
    type: Number,
    required: true,
  },
  perPage: {
    type: Number,
    default: 10,
  },
})

defineEmits(['update:modelValue'])
const page = computed(() => props.modelValue)
const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.perPage)))
</script>

<template>
  <div class="pagination" v-if="totalPages > 1">
    <button class="btn" :disabled="page <= 1" @click="$emit('update:modelValue', page - 1)">Prev</button>
    <span class="muted">Page {{ page }} / {{ totalPages }}</span>
    <button class="btn" :disabled="page >= totalPages" @click="$emit('update:modelValue', page + 1)">Next</button>
  </div>
</template>

<style lang="scss">
.pagination {
  display: flex;
  gap: .8rem;
  align-items: center;
  padding-top: 0.8rem;
}
</style>
