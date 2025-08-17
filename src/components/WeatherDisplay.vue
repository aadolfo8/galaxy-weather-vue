<script setup lang="ts">
import { defineProps, h } from 'vue'

import type { WeatherData } from '@/interfaces/weather-data'
import { CircleQuestionMark, Droplets, Eye, Gauge, Thermometer, Wind } from 'lucide-vue-next'

import Badge from '@/components/ui/badge/Badge.vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'

defineProps<{ weather: WeatherData }>()

const getWeatherIcon = (weatherIcon: string) => {
  if (!weatherIcon) {
    return h(CircleQuestionMark, {
      size: 50,
      class: 'text-red-500',
    })
  }

  const iconUrl = `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`
  return h('img', {
    src: iconUrl,
    alt: weatherIcon,
    class: 'w-25 h-25',
  })
}
</script>

<template>
  <div class="space-y-6">
    <!-- Tarjeta principal del clima -->
    <Card class="shadow-xl border-0 overflow-hidden p-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-3xl font-bold mb-1">{{ weather.name }}, {{ weather.sys.country }}</h2>
          <p class="text-gray-700 text-lg capitalize">
            {{ weather.weather[0].description }}
          </p>
        </div>
        <div class="text-center">
          <component :is="getWeatherIcon(weather.weather[0].icon)" />
        </div>
      </div>
      <div class="mt-6 flex items-end gap-4">
        <div class="text-6xl font-bold">{{ Math.round(weather.main.temp) }}°C</div>
        <div class="text-gray-700 mb-2">
          <div>Sensación: {{ Math.round(weather.main.feels_like) }}°C</div>
        </div>
      </div>
    </Card>

    <div class="grid md:grid-cols-2 gap-6">
      <!-- Detalles de temperatura -->
      <Card class="shadow-xl border-0">
        <CardHeader class="pb-3">
          <CardTitle class="flex items-center gap-2 text-lg">
            <Thermometer class="text-red-500" :size="24" />
            Temperatura
          </CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex justify-between items-center p-3 bg-red-50 rounded-lg">
            <span class="font-medium text-gray-700">Máxima</span>
            <Badge variant="destructive" class="text-lg px-3 py-1 bg-red-600">
              {{ Math.round(weather.main.temp_max) }}°C
            </Badge>
          </div>
          <div class="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <span class="font-medium text-gray-700">Mínima</span>
            <Badge variant="secondary" class="text-lg px-3 py-1 bg-blue-600 text-white">
              {{ Math.round(weather.main.temp_min) }}°C
            </Badge>
          </div>
        </CardContent>
      </Card>

      <!-- Detalles de viento -->
      <Card class="shadow-xl border-0">
        <CardHeader class="pb-3">
          <CardTitle class="flex items-center gap-2 text-lg">
            <Wind class="text-green-500" :size="24" />
            Viento
          </CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span class="font-medium text-gray-700">Velocidad</span>
            <Badge class="text-lg px-3 py-1 bg-green-600"> {{ weather.wind.speed }} m/s </Badge>
          </div>
          <div class="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span class="font-medium text-gray-700">Dirección</span>
            <Badge class="text-lg px-3 py-1 bg-green-600"> {{ weather.wind.deg }}° </Badge>
          </div>
        </CardContent>
      </Card>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <!-- Presión -->
      <Card class="shadow-xl border-0">
        <CardHeader class="pb-3">
          <CardTitle class="flex items-center gap-2 text-lg">
            <Gauge class="text-purple-500" :size="24" />
            Presión
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div class="text-center">
            <div class="text-3xl font-bold text-purple-600 mb-1">
              {{ weather.main.pressure }}
            </div>
            <div class="text-gray-600">hPa</div>
          </div>
        </CardContent>
      </Card>

      <!-- Humedad -->
      <Card class="shadow-xl border-0">
        <CardHeader class="pb-3">
          <CardTitle class="flex items-center gap-2 text-lg">
            <Droplets class="text-blue-500" :size="24" />
            Humedad
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div class="text-center">
            <div class="text-3xl font-bold text-blue-600 mb-1">
              {{ weather.main.humidity }}
            </div>
            <div class="text-gray-600">%</div>
          </div>
        </CardContent>
      </Card>

      <!-- Visibilidad -->
      <Card class="shadow-xl border-0">
        <CardHeader class="pb-3">
          <CardTitle class="flex items-center gap-2 text-lg">
            <Eye class="text-orange-500" :size="24" />
            Visibilidad
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div class="text-center">
            <div class="text-3xl font-bold text-orange-600 mb-1">
              {{ (weather.visibility / 1000).toFixed(1) }}
            </div>
            <div class="text-gray-600">km</div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
