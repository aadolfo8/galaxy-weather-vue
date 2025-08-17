<script setup lang="ts">
import { defineEmits, defineProps } from 'vue'

import Button from '@/components/ui/button/Button.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Input from '@/components/ui/input/Input.vue'
import { MapPin, Search } from 'lucide-vue-next'

interface SearchFormProps {
  city: string
  loading: boolean
  error: string
}

defineProps<SearchFormProps>()

const emit = defineEmits<{
  'update:city': [value: string]
  submit: [e: Event]
}>()

function handleSubmit(e: Event) {
  e.preventDefault()
  emit('submit', e)
}
</script>

<template>
  <Card class="mb-8 shadow-xl border-0">
    <CardContent class="p-6">
      <form @submit="handleSubmit" class="flex gap-4">
        <div class="flex-1 relative">
          <MapPin
            class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            :size="20"
          />
          <Input
            type="text"
            placeholder="Ingresa el nombre de una ciudad..."
            :value="city"
            @input="$emit('update:city', $event.target.value)"
            class="pl-10 h-12 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <Button
          type="submit"
          :disabled="loading || !city.trim()"
          class="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white"
        >
          <div v-if="loading" class="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
          <template v-else>
            <Search class="mr-2" :size="20" />
            Buscar
          </template>
        </Button>
      </form>
      <p v-if="error" class="text-pink-500 mt-5 text-center font-medium">
        {{ error }}
      </p>
    </CardContent>
  </Card>
</template>
