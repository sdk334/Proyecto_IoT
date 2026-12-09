import { lazy, Suspense } from 'react'
import { useDemoSensors } from './hooks/useDemoSensors'

import Dashboard from './Dashboard'

const demo = import.meta.env.VITE_DEMO === 'true'
const FirebaseDashboard = demo ? null : lazy(() => import('./FirebaseDashboard'))

function DemoDashboard() {
  return <Dashboard {...useDemoSensors()} demo />
}

export default function App() {
  if (demo) return <DemoDashboard />
  return <Suspense fallback={<p>Cargando panel…</p>}><FirebaseDashboard /></Suspense>
}
