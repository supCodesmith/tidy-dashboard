
import { Settings } from 'lucide-react'
import './Header.css'

function Header({ onOpenSettings }) {
  return (
    <header className="dashboard-header">
      <h1>My Dashboard</h1>

      <button
        className="settings-button"
        onClick={onOpenSettings}
        aria-label="Open settings"
        title="Settings"
      >
        <Settings size={20} strokeWidth={1.8} />
      </button>
    </header>
  )
}

export default Header
