<template>
  <div class="min-h-screen p-4 bg-[#EDEFF2]">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-8 pt-8">
        <h1 class="text-4xl font-bold text-black mb-2 flex items-center justify-center gap-3">
          <Sun class="text-yellow-300" :size="50" />
          Galaxy Weather
        </h1>
        <p class="text-gray-800 text-lg">Consulta el estado meteorológico de cualquier ciudad</p>
      </div>

      <SearchForm v-model:city="city" :loading="loading" :error="error" @submit="handleSubmit" />

      <SavedCities :cities="savedCities" :selectedCity="selectedCity" @select="handleSelectSaved" />

      <div v-if="!weather && loading" class="text-center text-gray-500 mt-8">
        <p>Cargando...</p>
      </div>

      <div v-if="!weather && !loading && !error" class="text-center text-gray-500 mt-8">
        <p>Ingresa el nombre de una ciudad para ver el clima.</p>
      </div>

      <WeatherDisplay v-if="displayWeather" :weather="displayWeather" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWeather } from '@/api/weather'
import type { WeatherData } from '@/interfaces/weather-data'
import { Sun } from 'lucide-vue-next'
import { computed, onMounted, ref, watch } from 'vue'
import SavedCities from './components/SavedCities.vue'
import SearchForm from './components/SearchForm.vue'
import WeatherDisplay from './components/WeatherDisplay.vue'
// Estado reactivo
const city = ref('')
const selectedCity = ref<string | null>(null)
const savedCities = ref<{ [name: string]: WeatherData }>({})

const { weather, loading, error, searchWeather } = useWeather()

onMounted(() => {
  const stored = localStorage.getItem('savedCities')
  if (stored) {
    savedCities.value = JSON.parse(stored)
  }
})

watch(
  savedCities,
  (newCities) => {
    localStorage.setItem('savedCities', JSON.stringify(newCities))
  },
  { deep: true },
)

watch([weather, error], ([newWeather, newError]) => {
  if (newWeather && !newError && 'name' in newWeather) {
    const weatherData = newWeather as WeatherData
    savedCities.value = {
      ...savedCities.value,
      [weatherData.name]: weatherData,
    }
  }
})

const displayWeather = computed(() => {
  return selectedCity.value && savedCities.value[selectedCity.value]
    ? savedCities.value[selectedCity.value]
    : weather.value
})

function handleSubmit() {
  searchWeather(city.value)
  selectedCity.value = null
}

function handleSelectSaved(name: string) {
  selectedCity.value = name
  city.value = name
}
</script>
