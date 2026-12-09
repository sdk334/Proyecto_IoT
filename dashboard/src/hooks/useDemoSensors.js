import { useCallback, useEffect, useState } from 'react'

const sensorsConfig = {
  temperatura: { center: 23, amplitude: 4 },
  humedad: { center: 61, amplitude: 9 },
  nivel_agua: { center: 22, amplitude: 7 },
}
const sampleInterval = 2500
const historyLimit = 20

function takeSample(now, previousHistory = {}) {
  const sensors = {}
  const history = {}
  for (const [name, { center, amplitude }] of Object.entries(sensorsConfig)) {
    const value = center + amplitude * Math.sin(now / 11000 + center)
    sensors[name] = { valor: value, timestamp: new Date(now).toISOString() }
    const point = { time: new Date(now).toLocaleTimeString('es-MX'), value }
    history[name] = [...(previousHistory[name] ?? []), point].slice(-historyLimit)
  }
  return { sensors, history }
}

function initialReadings() {
  const now = Date.now()
  let readings = { history: {} }
  for (let offset = historyLimit - 1; offset >= 0; offset--) {
    readings = takeSample(now - offset * sampleInterval, readings.history)
  }
  return readings
}

export function useDemoSensors() {
  const [readings, setReadings] = useState(initialReadings)
  const [pump, setPump] = useState({ valor: 'OFF' })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now()
      setReadings(previous => takeSample(now, previous.history))
    }, sampleInterval)
    return () => clearInterval(timer)
  }, [])

  const setPumpState = useCallback(async valor => {
    setPump({ valor, timestamp: new Date().toISOString() })
  }, [])

  return { ...readings, pump, connected: false, setPumpState }
}
