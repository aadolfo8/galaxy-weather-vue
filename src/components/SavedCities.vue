<script setup lang="ts">
import { Card } from '@/components/ui/card'
import type { WeatherData } from '@/interfaces/weather-data'

interface Props {
  cities: { [name: string]: WeatherData }
  selectedCity: string | null
}

defineProps<Props>()

defineEmits<{
  select: [name: string]
}>()
</script>

<template>
  <div v-if="Object.keys(cities).length > 0">
    <Card class="mb-8 shadow-xl border-0 overflow-hidden p-4">
      <h2 class="text-lg font-semibold mb-4 text-center">Ciudades guardadas</h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <button
          v-for="[name, data] in Object.entries(cities)"
          :key="name"
          :class="[
            'flex flex-col items-center justify-center rounded-lg shadow transition-all border-2',
            'w-full min-h-[7rem] sm:min-h-[8rem] md:min-h-[9rem] lg:min-h-[10rem]',
            selectedCity === name
              ? 'bg-blue-600 text-white border-blue-600 scale-105'
              : 'bg-white text-blue-600 border-blue-200 hover:border-blue-400 hover:bg-blue-50',
          ]"
          @click="$emit('select', name)"
        >
          <span class="font-bold text-lg">{{ name }}</span>
          <span
            :class="[
              'text-sm capitalize',
              selectedCity === name ? 'text-blue-200' : 'text-gray-500',
            ]"
          >
            {{ data.weather?.[0]?.description }}
          </span>
          <span class="text-xl font-semibold mt-1"> {{ Math.round(data.main?.temp) }}°C </span>
        </button>
      </div>
    </Card>
  </div>
</template>
