<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  initialCount: {
    type: Number,
    default: 0
  }
})

const count = ref(props.initialCount)
</script>

<template>
  <button type="button" class="counter" @click="count++">
    Count is {{ count }}
  </button>
</template>
