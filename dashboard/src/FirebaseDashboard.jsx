import Dashboard from './Dashboard'
import { useSensors } from './hooks/useSensors'

export default function FirebaseDashboard() {
  return <Dashboard {...useSensors()} />
}
