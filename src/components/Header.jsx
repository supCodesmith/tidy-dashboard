
import { Settings } from "lucide-react";
import ElasticMesh from "./ElasticMesh/ElasticMesh";
import "./Header.css";

const themeColors = {
  sunset: "#E58B50",
  aurora: "#8873DE",
  mint: "#579B83",
  midnight: "#647DDA",
};

function Header({ onOpenSettings, theme }) {
  const titleColor = themeColors[theme] || themeColors.sunset;

  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <div className="brand-title-wrap">
          <ElasticMesh
            text="TIDY"
            color={titleColor}
            material="balloon"
            fontWeight={900}
            inflate={1}
            stiffness={0.5}
            wobble={0.6}
            grabRadius={70}
            stretch={0.5}
            press={0.5}
            shadow={0.5}
            intro={true}
          />

          <span className="brand-dot">.</span>
        </div>

        <p className="brand-tagline">
          Make space for what matters.
        </p>
      </div>

      <button
        className="settings-button"
        onClick={onOpenSettings}
        aria-label="Open settings"
        title="Settings"
      >
        <Settings size={20} strokeWidth={1.8} />
      </button>
    </header>
  );
}

export default Header;
