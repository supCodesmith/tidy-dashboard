
import { LayoutDashboard } from 'lucide-react'
import './EmptyState.css'

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <LayoutDashboard size={25} strokeWidth={1.6} />
      </div>

      <h2>No cards added</h2>

      <p>
        Your dashboard is ready. Add your first card above.
      </p>
    </div>
  )
}

export default EmptyState
