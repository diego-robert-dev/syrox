"use client";
import styles from "./Stats.module.css";
import { useState } from "react";
import { FaSearch, FaCopy, FaTrophy, FaArrowRight, FaChartBar, FaCheckCircle } from "react-icons/fa";

export default function Estadisticas() {
  const [showToast, setShowToast] = useState(false);
  const [toastClosing, setToastClosing] = useState(false);

  const copyProfile = () => {
    navigator.clipboard.writeText("play.syroxpvp.com/perfil/xKevPvP");
    setShowToast(true);
    setToastClosing(false);
    setTimeout(() => {
      setToastClosing(true);
      setTimeout(() => setShowToast(false), 300);
    }, 3000);
  };
  return (
    <div className={styles.statsPage}>
      <div className={styles.pageBackground}>
        <img src="/stats-bg.jpg" alt="" />
        <div className={styles.bgOverlay} />
      </div>
      <header className={styles.header}>
        <div className={styles.kicker}>Annihilation Database</div>
        <h1 className={styles.title}>Estadísticas de <span>Jugadores</span></h1>
        <p className={styles.desc}>
          Consulta métricas individuales, rendimiento en combate y ranking global en tiempo real.
        </p>
      </header>

      <div className={styles.searchSection}>
        <div className={styles.searchBox}>
          <div style={{ padding: '0 12px', display: 'flex', alignItems: 'center', color: 'var(--text-muted)' }}>
            <FaSearch />
          </div>
          <input 
            type="text" 
            placeholder="Buscar jugador..." 
            className={styles.searchInput}
            defaultValue="xKevPvP"
          />
          <button className={styles.searchBtn}>
            Buscar <FaArrowRight size={12}/>
          </button>
        </div>
        <div className={styles.suggestions}>
          SUGERENCIAS: <span>xKevPvP</span> • <span>NexusGod_99</span> • <span>ViperStriker</span>
        </div>
      </div>

      <div className={styles.profileCard}>
        <div className={styles.profileHeader}>
          <div className={styles.profileInfo}>
            <div className={styles.avatar}>
              <div className={styles.avatarInner}>
                <img src="https://minotar.net/helm/xKevPvP/64.png" alt="xKevPvP" />
              </div>
            </div>
            <div>
              <div className={styles.playerName}>
                xKevPvP <span className={styles.tagSyrox}>[SYROX]</span> <span className={styles.tagVortex}>[VORTEX]</span>
              </div>
              <div className={styles.playerMeta}>
                Nivel <span>84</span> • ELO: <span>2,490</span> <span style={{color: '#a8a29e'}}>MM (Master)</span> • <span style={{color: 'var(--accent-cyan)'}}>En Partida</span>
              </div>
            </div>
          </div>
          <button onClick={copyProfile} className={styles.copyProfileBtn}>
            <FaCopy /> Copiar Perfil
          </button>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statBox} style={{"--item-color": "#fdba74"} as React.CSSProperties}>
            <div className={styles.statTitle}>Victorias</div>
            <div className={styles.statValue}>612</div>
          </div>
          <div className={styles.statBox} style={{"--item-color": "#f87171"} as React.CSSProperties}>
            <div className={styles.statTitle}>Asesinatos</div>
            <div className={styles.statValue}>14,820</div>
          </div>
          <div className={styles.statBox} style={{"--item-color": "#d8b4fe"} as React.CSSProperties}>
            <div className={styles.statTitle}>Picadas a Nexo</div>
            <div className={styles.statValue}>12,450</div>
          </div>
          <div className={styles.statBox} style={{"--item-color": "#ec4899"} as React.CSSProperties}>
            <div className={styles.statTitle}>Nexos Destruidos</div>
            <div className={styles.statValue}>184</div>
          </div>
          <div className={styles.statBox} style={{"--item-color": "#6ee7b7"} as React.CSSProperties}>
            <div className={styles.statTitle}>Partidas Jugadas</div>
            <div className={styles.statValue}>890</div>
          </div>
          <div className={styles.statBox} style={{"--item-color": "#38bdf8"} as React.CSSProperties}>
            <div className={styles.statTitle}>Minerales Destruidos</div>
            <div className={styles.statValue}>54,230</div>
          </div>
          <div className={styles.statBox} style={{"--item-color": "#fcd34d"} as React.CSSProperties}>
            <div className={styles.statTitle}>Monedas</div>
            <div className={styles.statValue}>32,500</div>
          </div>
        </div>
      </div>

      <div className={styles.rankingSection}>
        <div className={styles.tableCard}>
          <div className={styles.rankingHeader}>
            <h2 className={styles.rankingTitle}>
              <FaChartBar /> TOP 5 JUGADORES DE LA TEMPORADA
            </h2>
            <span className={styles.updateTime}>ACTUALIZADO HACE 5M</span>
          </div>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Pos.</th>
                <th>Jugador</th>
                <th>Nexos Rotos</th>
                <th>Kills</th>
                <th>Win Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.pos1}>#1</td>
                <td>NexusGod_99 <span className={styles.tagSyrox}>[SYROX]</span></td>
                <td>210</td>
                <td>18,940</td>
                <td className={styles.winRate}>73.4%</td>
              </tr>
              <tr>
                <td className={styles.pos2}>#2</td>
                <td>ViperStriker <span className={styles.tagOnyx}>[ONYX]</span></td>
                <td>198</td>
                <td>16,210</td>
                <td className={styles.winRate}>70.1%</td>
              </tr>
              <tr className={styles.highlightRow}>
                <td className={styles.pos3}>#3</td>
                <td>xKevPvP <span className={styles.tagSyrox}>[SYROX]</span> <span style={{fontSize: '0.8rem', marginLeft: '4px', color: 'var(--text-secondary)'}}>(TÚ)</span></td>
                <td>184</td>
                <td>14,820</td>
                <td className={styles.winRate}>68.7%</td>
              </tr>
              <tr>
                <td>#4</td>
                <td>ProMiner_99 <span className={styles.tagVip}>[VIP]</span></td>
                <td>162</td>
                <td>13,400</td>
                <td className={styles.winRate}>65.2%</td>
              </tr>
              <tr>
                <td>#5</td>
                <td>DarkAcrobat <span className={styles.tagOnyx}>[ONYX]</span></td>
                <td>155</td>
                <td>12,980</td>
                <td className={styles.winRate}>64.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {showToast && (
        <div className={`${styles.toast} ${toastClosing ? styles.toastClosing : ''}`}>
          <FaCheckCircle className={styles.toastIcon} />
          <span className={styles.toastText}>¡Perfil de <strong>xKevPvP</strong> copiado al portapapeles!</span>
        </div>
      )}
    </div>
  );
}
