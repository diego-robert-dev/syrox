"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

import styles from "./Home.module.css";
import { FaCopy, FaShoppingCart, FaDiscord, FaGlobeAmericas, FaGem, FaSkull, FaTrophy, FaGhost, FaCheckCircle } from "react-icons/fa";

export default function Home() {
  const [showToast, setShowToast] = useState(false);
  const [toastClosing, setToastClosing] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (timelineRef.current) {
        const { top, height } = timelineRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // Start filling when the top of the timeline is halfway down the screen
        const scrollStart = windowHeight / 2;
        const scrolled = scrollStart - top;
        let progress = (scrolled / height) * 100;
        progress = Math.max(0, Math.min(100, progress));
        setScrollProgress(progress / 100);
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyIP = () => {
    navigator.clipboard.writeText("syroxpvp.net");
    setShowToast(true);
    setToastClosing(false);
    setTimeout(() => {
      setToastClosing(true);
      setTimeout(() => setShowToast(false), 300); // Wait for exit animation
    }, 3000);
  };

  return (
    <div className={styles.homePage}>
      <header className={styles.hero}>
        <div className={styles.logoContainer}>
          <img src="/logo_syrox.png" alt="Syrox PvP Logo" className={styles.logoImage} />
        </div>
        
        <p className={styles.subtitle}>
          El servidor exclusivo de <strong>Destruye el Nexus</strong>
        </p>

        <div className={styles.buttonGroup}>
          <button onClick={copyIP} className={styles.mainBtn}>
            <div className={styles.mainBtnIcon}>
              <FaCopy size={20} />
            </div>
            <div className={styles.mainBtnText}>
              <small>Copiar IP:</small>
              <span>syroxpvp.net</span>
            </div>
          </button>

          <a href="https://discord.gg/GUsTEzwkuH" target="_blank" rel="noopener noreferrer" className={styles.discordBtn}>
            <FaDiscord size={18} />
            Unirse a Discord
          </a>
        </div>

        <div className={styles.serverInfo}>
          <div className={styles.infoItem}>
            <span style={{color: 'var(--accent-magenta)'}}>■</span> 1.8.x - 1.20.x
          </div>
        </div>
      </header>

      <section className={styles.aboutSection}>
        <div className={styles.aboutContent}>
          <span className={styles.aboutTag}>La Guerra Comienza Aquí</span>
          <h2 className={styles.aboutTitle}>
            ¿Qué es <span>SyroxPvP?</span>
          </h2>
          <p className={styles.aboutDesc}>
            SyroxPvP es la red competitiva líder de Destruye el Nexus en español. Recolecta recursos, fortifica tu base y coordina asedios épicos junto a tu equipo para destruir el corazón enemigo. Explora y domina en una comunidad activa.
          </p>
          <div className={styles.aboutButtons}>
            <button onClick={copyIP} className={styles.mainBtn} style={{borderRadius: "8px", padding: "12px 24px", alignItems: "center", gap: "8px"}}>
              <FaCopy size={18} /> COPIAR IP
            </button>
            <a href="https://discord.gg/GUsTEzwkuH" target="_blank" rel="noopener noreferrer" className={styles.discordBtn} style={{borderRadius: "8px", padding: "12px 24px"}}>
              <FaDiscord size={18} /> DISCORD
            </a>
          </div>
        </div>

        <div className={styles.aboutJoin}>
          <div className={styles.joinBox}>
            <div className={styles.joinBadge}>JAVA + BEDROCK</div>
            <h3 className={styles.joinTitle}>¿CÓMO ENTRAR?</h3>
            
            <div className={styles.ipBox}>
              <span className={styles.ipLabel}>Servidor Java</span>
              <span className={styles.ipAddress}>syroxpvp.net</span>
            </div>

            <div className={styles.ipBox}>
              <span className={styles.ipLabel}>Servidor Bedrock</span>
              <span className={styles.ipAddress}>syroxpvp.net</span>
              <span className={styles.ipPort}>PUERTO 19132</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.howToPlay}>
        <div className={styles.sectionBadge}>
          <FaGhost /> MODALIDAD PRINCIPAL
        </div>
        <h2 className={styles.sectionTitle}>
          ¿Cómo se juega <span>Destruye el Nexus</span>?
        </h2>
        <p className={styles.sectionDesc}>
          Cuatro equipos compitiendo por fortificar su base, controlar los recursos del mapa y asediar el corazón enemigo hasta que sólo uno quede en pie.
        </p>

        <div className={styles.timeline} ref={timelineRef}>
          <div className={styles.timelineLine}>
            <div className={styles.timelineProgress} style={{ transform: `scaleY(${scrollProgress})` }}></div>
          </div>

          <div className={`${styles.timelineItem} ${styles.left}`} style={{"--item-color": "#00ffd5"} as React.CSSProperties}>
            <div className={styles.timelineContent}>
              <h3 className={styles.timelineTitle}>FASE I — PREPARACIÓN</h3>
              <p className={styles.timelineDesc}>
                Al comienzo de la partida los equipos tienen que prepararse.
              </p>
              <ul className={styles.timelineList}>
                <li>Conseguir minerales</li>
                <li>Crear armas</li>
                <li>Conseguir armadura</li>
                <li>Encantar objetos</li>
                <li>Organizar la estrategia</li>
              </ul>
              <p className={styles.timelineDesc}>
                Esta fase es ideal para conseguir una buena base de recursos antes de comenzar los ataques.
              </p>
            </div>
            <div className={styles.timelineNode}>
              <FaGlobeAmericas />
            </div>
            <div className={styles.timelineEmpty}></div>
          </div>

          <div className={`${styles.timelineItem} ${styles.right}`} style={{"--item-color": "#ef4444"} as React.CSSProperties}>
            <div className={styles.timelineEmpty}></div>
            <div className={styles.timelineNode}>
              <FaSkull />
            </div>
            <div className={styles.timelineContent}>
              <h3 className={styles.timelineTitle}>FASE II — ATAQUES</h3>
              <p className={styles.timelineDesc}>
                Los Nexus ya pueden ser atacados.<br />
                <strong style={{color: "var(--accent-magenta)"}}>Fuerza I</strong>
              </p>
              <p className={styles.timelineDesc}>
                A partir de este momento comienza una etapa mucho más agresiva y los equipos pueden intentar entrar en las bases enemigas.
              </p>
            </div>
          </div>

          <div className={`${styles.timelineItem} ${styles.left}`} style={{"--item-color": "#38bdf8"} as React.CSSProperties}>
            <div className={styles.timelineContent}>
              <h3 className={styles.timelineTitle}>FASE III — CENTRO</h3>
              <p className={styles.timelineDesc}>
                El centro del mapa comienza a ser importante porque aparecen los <strong style={{color: "var(--item-color)"}}>diamantes</strong>.<br />
                <strong style={{color: "var(--accent-magenta)"}}>Fuerza II</strong>
              </p>
              <p className={styles.timelineDesc}>
                Esto hace que el centro se convierta en una zona muy disputada.
              </p>
            </div>
            <div className={styles.timelineNode}>
              <FaGem />
            </div>
            <div className={styles.timelineEmpty}></div>
          </div>

          <div className={`${styles.timelineItem} ${styles.right}`} style={{"--item-color": "#f97316"} as React.CSSProperties}>
            <div className={styles.timelineEmpty}></div>
            <div className={styles.timelineNode}>
              <FaGhost />
            </div>
            <div className={styles.timelineContent}>
              <h3 className={styles.timelineTitle}>FASE IV — BOSSES</h3>
              <p className={styles.timelineDesc}>
                Aparecen los jefes Bosses.
              </p>
              <p className={styles.timelineDesc}>
                Estos pueden proporcionar recompensas especiales y equipamiento muy poderoso.
              </p>
            </div>
          </div>

          <div className={`${styles.timelineItem} ${styles.left}`} style={{"--item-color": "#a855f7"} as React.CSSProperties}>
            <div className={styles.timelineContent}>
              <h3 className={styles.timelineTitle}>FASE V — DAÑO AUMENTADO</h3>
              <p className={styles.timelineDesc}>
                Los Nexus comienzan a recibir el doble de daño, haciendo que los ataques sean mucho más peligrosos y decisivos.
              </p>
            </div>
            <div className={styles.timelineNode}>
              <FaTrophy />
            </div>
            <div className={styles.timelineEmpty}></div>
          </div>

          <div className={`${styles.victoryNode} ${scrollProgress > 0.9 ? styles.active : ''}`}>
            <div className={styles.victoryIconWrapper}>
              <FaTrophy />
            </div>
            <span className={styles.victoryText}>VICTORIA</span>
          </div>
        </div>
      </section>

      <section className={styles.modesSection}>
        <div className={styles.modesHeader}>
          <div className={styles.modesHeaderLeft}>
            <div className={styles.modesKicker}>Elige tu Estilo de Juego</div>
            <h2 className={styles.modesTitle}>¿QUÉ MODALIDAD <span>PREFIERES?</span></h2>
          </div>
          <div className={styles.modesHeaderRight}>
            <p className={styles.modesDesc}>
              SyroxPvP ofrece dos formas distintas de experimentar Destruye el Nexus. Ya sea que prefieras la estrategia a largo plazo o la acción frenética, tenemos un lugar para ti.
            </p>
          </div>
        </div>

        <div className={styles.modesGrid}>
          <div className={`${styles.modeCard} ${styles.classic}`}>
            <div className={styles.modeCardBackground} style={{ backgroundImage: 'url(/mode_classic.jpg)' }}></div>
            <div className={styles.modeCardOverlay}></div>
            <div className={styles.modeNumber}>01</div>
            <div className={styles.modeCardContent}>
              <h3 className={styles.modeCardTitle}>Clásico</h3>
              <p className={styles.modeCardDesc}>
                La experiencia original. Fases completas de 10 minutos que permiten recolectar recursos estratégicamente, armar defensas complejas y coordinar asedios a gran escala con tu equipo.
              </p>
            </div>
          </div>

          <div className={`${styles.modeCard} ${styles.fast}`}>
            <div className={styles.modeCardBackground} style={{ backgroundImage: 'url(/mode_fast.jpg)' }}></div>
            <div className={styles.modeCardOverlay}></div>
            <div className={styles.modeNumber}>02</div>
            <div className={styles.modeCardContent}>
              <h3 className={styles.modeCardTitle}>Fast (Rápido)</h3>
              <p className={styles.modeCardDesc}>
                Acción directa y frenética. Cada fase dura la mitad de los minutos y todos los minerales recolectados se entregan cocinados automáticamente. Ideal para partidas intensas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {showToast && (
        <div className={`${styles.toast} ${toastClosing ? styles.toastClosing : ''}`}>
          <FaCheckCircle className={styles.toastIcon} />
          <span className={styles.toastText}>¡IP <strong>syroxpvp.net</strong> copiada al portapapeles!</span>
        </div>
      )}
    </div>
  );
}
