import { ref } from 'vue'

export function useWeather() {
  const weather = ref(null)
  const loading = ref(false)
  const error = ref('')

  const searchWeather = async (city: string) => {
    if (!city.trim()) return

    loading.value = true
    error.value = ''

    try {
      const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

      if (!API_KEY) {
        throw new Error('API key no configurada')
      }

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city,
        )}&appid=${API_KEY}&units=metric&lang=es`,
      )

      if (!response.ok) {
        const status = response.status
        if (status === 404) {
          throw new Error('Ciudad no encontrada')
        } else if (status === 401) {
          throw new Error('API key inválida')
        } else {
          throw new Error(`Error del servidor: ${status}`)
        }
      }

      const data = await response.json()
      weather.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error al obtener datos meteorológicos'
    } finally {
      loading.value = false
    }
  }

  return { weather, loading, error, searchWeather }
}
