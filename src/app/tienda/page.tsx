"use client";

import styles from "./Tienda.module.css";
import { FaBolt, FaGlobeAmericas, FaShieldAlt, FaHeadset, FaCheckCircle, FaStar, FaGem, FaShoppingCart } from "react-icons/fa";
import { useState } from "react";

export default function Tienda() {
  const [ign, setIgn] = useState("");
  const [verified, setVerified] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (ign.trim().length > 0) {
      setVerified(true);
    }
  };

  return (
    <div className={styles.storePage}>
      <div className={styles.glowBackground}></div>
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.badge}>
          <FaBolt /> TIENDA OFICIAL SYROX • TEMPORADA 2025
        </div>
        <h1 className={styles.heroTitle}>
          Mejora tu experiencia en <span>Syrox PvP</span>
        </h1>
        <p className={styles.heroDesc}>
          Adquiere rangos permanentes, pases de temporada, cosméticos y llaves místicas para dominar Destruye el Nexus. Entrega automatizada en menos de 60 segundos.
        </p>
        <div className={styles.heroTags}>
          <div className={styles.tag}><span style={{color: "var(--accent-cyan)"}}>•</span> Versiones 1.8.x — 1.20.x</div>
          <div className={styles.tag}><FaGlobeAmericas color="var(--accent-magenta)" /> Nodos Ultrarrápidos LATAM & US</div>
          <div className={styles.tag}><FaShieldAlt color="var(--accent-cyan)" /> Garantía de Activación Inmediata</div>
        </div>
      </section>

      {/* Verify Section */}
      <section className={styles.verifySection}>
        <div className={styles.verifyCard}>
          <div className={styles.verifyInfo}>
            <div className={styles.avatar}>
              <img src={verified ? `https://minotar.net/helm/${ign}/60.png` : "https://minotar.net/helm/Steve/60.png"} alt="Player Avatar" />
            </div>
            <div className={styles.verifyText}>
              <h3>Vincular Nickname de Minecraft</h3>
              <p>Ingresa tu usuario exactamente como aparece en el juego para recibir tus ítems.</p>
            </div>
          </div>
          
          <form className={styles.verifyForm} onSubmit={handleVerify}>
            <div className={styles.inputWrapper}>
              <input 
                type="text" 
                placeholder="Ej: xKevPvP" 
                value={ign}
                onChange={(e) => setIgn(e.target.value)}
              />
            </div>
            <button type="submit" className={styles.submitBtn}>
              Validar <FaBolt size={14} />
            </button>
          </form>
        </div>
      </section>

      {/* Tabs */}
      <section className={styles.tabs}>
        <button className={`${styles.tab} ${styles.tabActive}`}>TODOS</button>
        <button className={styles.tab}>RANGOS PERMANENTES</button>
        <button className={styles.tab}>PASES DE TEMPORADA</button>
        <button className={styles.tab}>KITS TÁCTICOS</button>
        <button className={styles.tab}>LLAVES & COFRES</button>
        <button className={styles.tab}>MONEDAS & GEMAS</button>
      </section>

      {/* Products - Ranks */}
      <section className={styles.productsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span>MEMBRESÍAS GLOBALES</span>
            <h2>Rangos Permanentes</h2>
          </div>
        </div>
        
        <div className={styles.ranksGrid}>
          {/* VIP */}
          <div className={styles.rankCard}>
            <div className={styles.rankBadge} style={{color: "#fff", background: "rgba(255,255,255,0.1)"}}>[VIP]</div>
            <h3 style={{fontSize: "1.5rem", marginBottom: "0.5rem"}}>Rango VIP</h3>
            <p style={{color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem"}}>El rango introductorio indispensable para jugadores constantes de Nexus.</p>
            
            <div className={styles.rankPrice}>
              $4.99 <span>USD</span>
            </div>
            
            <div className={styles.perksList}>
              <div className={styles.perkItem}><FaCheckCircle /> Prefijo [VIP] en chat y tabulador</div>
              <div className={styles.perkItem}><FaCheckCircle /> 3 Kits semanales de minería acelerada</div>
              <div className={styles.perkItem}><FaCheckCircle /> Entrada prioritaria cuando el servidor esté lleno</div>
              <div className={styles.perkItem}><FaCheckCircle /> 1.2x multiplicador de EXP en batalla</div>
            </div>
            
            <button className={styles.buyBtn}><FaShoppingCart /> Comprar Ahora</button>
          </div>

          {/* ONYX */}
          <div className={styles.rankCard}>
            <div className={styles.rankBadge} style={{color: "var(--accent-cyan)", background: "rgba(0,255,213,0.1)"}}>[ONYX]</div>
            <h3 style={{fontSize: "1.5rem", marginBottom: "0.5rem", color: "var(--accent-cyan)"}}>Rango Onyx</h3>
            <p style={{color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem"}}>Diseñado para combatientes agresivos y asaltantes tácticos de Nexus.</p>
            
            <div className={styles.rankPrice}>
              $11.99 <span>USD</span>
            </div>
            
            <div className={styles.perksList}>
              <div className={styles.perkItem}><FaCheckCircle color="var(--accent-cyan)" /> Prefijo dinámico cian [ONYX]</div>
              <div className={styles.perkItem}><FaCheckCircle color="var(--accent-cyan)" /> Todos los Kits de Asalto desbloqueados</div>
              <div className={styles.perkItem}><FaCheckCircle color="var(--accent-cyan)" /> 1.5x monedas y experiencia de maestría</div>
              <div className={styles.perkItem}><FaCheckCircle color="var(--accent-cyan)" /> 3x Llaves Legendarias para la Fase IV</div>
            </div>
            
            <button className={styles.buyBtn} style={{background: "rgba(0,255,213,0.1)", color: "var(--accent-cyan)", borderColor: "rgba(0,255,213,0.2)"}}><FaShoppingCart /> Comprar Ahora</button>
          </div>

          {/* SYROX */}
          <div className={`${styles.rankCard} ${styles.rankCardSyrox}`}>
            <div className={styles.rankBadge} style={{color: "var(--accent-magenta)", background: "rgba(196,0,255,0.2)"}}>[SYROX] (Más Elegido)</div>
            <h3 style={{fontSize: "1.5rem", marginBottom: "0.5rem", color: "var(--accent-magenta)"}}>Rango Syrox</h3>
            <p style={{color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem"}}>El rango insignia del servidor con beneficios competitivos y cosméticos exclusivos.</p>
            
            <div className={styles.rankPrice} style={{color: "var(--accent-magenta)"}}>
              $24.99 <span style={{color: "var(--text-secondary)"}}>USD</span>
            </div>
            
            <div className={styles.perksList}>
              <div className={styles.perkItem}><FaStar /> Prefijo insignia fucsia brillante [SYROX]</div>
              <div className={styles.perkItem}><FaStar /> Selección prioritaria de equipo en Nexus</div>
              <div className={styles.perkItem}><FaStar /> Multiplicador 2.0x de ELO y estadísticas</div>
              <div className={styles.perkItem}><FaStar /> Set de cosméticos Nexus: Alas y aura</div>
              <div className={styles.perkItem}><FaStar /> 5x Llaves Cósmicas mensuales</div>
            </div>
            
            <button className={`${styles.buyBtn} ${styles.buyBtnSyrox}`}><FaShoppingCart /> Comprar Ahora</button>
          </div>

          {/* VORTEX */}
          <div className={styles.rankCard}>
            <div className={styles.rankBadge} style={{color: "#ffaa00", background: "rgba(255,170,0,0.1)"}}>[VORTEX] (Supremo)</div>
            <h3 style={{fontSize: "1.5rem", marginBottom: "0.5rem", color: "#ffaa00"}}>Rango Vortex</h3>
            <p style={{color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem"}}>El nivel supremo para líderes de clanes competitivos y creadores de contenido.</p>
            
            <div className={styles.rankPrice}>
              $39.99 <span>USD</span>
            </div>
            
            <div className={styles.perksList}>
              <div className={styles.perkItem}><FaGem color="#ffaa00" /> Prefijo holográfico legendario [VORTEX]</div>
              <div className={styles.perkItem}><FaGem color="#ffaa00" /> Acceso VIP a salas de torneos cerrados</div>
              <div className={styles.perkItem}><FaGem color="#ffaa00" /> Todos los kits actuales y futuros nivel máximo</div>
              <div className={styles.perkItem}><FaGem color="#ffaa00" /> Creación ilimitada de Clanes sin costo</div>
              <div className={styles.perkItem}><FaGem color="#ffaa00" /> 10x Cajas Míticas + 5,000 Gemas Nexus</div>
            </div>
            
            <button className={styles.buyBtn} style={{background: "rgba(255,170,0,0.1)", color: "#ffaa00", borderColor: "rgba(255,170,0,0.2)"}}><FaShoppingCart /> Comprar Ahora</button>
          </div>
        </div>
      </section>

      {/* Items Section */}
      <section className={styles.productsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span>ITEMS & CONSUMIBLES</span>
            <h2>Recursos Rápidos & Cajas Místicas</h2>
          </div>
          <a href="#" className={styles.sectionLink}>Ver catálogo completo &rarr;</a>
        </div>
        
        <div className={styles.itemsGrid}>
          {/* Llaves */}
          <div className={styles.itemCard}>
            <div className={styles.itemImage}>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAAmID5KZ1o6FiEnK_UzV4Qrj7eVEMCTjHyXMhTT3SC4yauSj1FC73EAGHeGlqnUASbG_cF3mLLPVhnH0Nz97UyVchpD--Zmt8TpeHUkOKbcbhESFoQ96Vu_5-xdWQzvvdhCuhdlMyrmA1sXbD2zHU-RphHYczRkUvfJamYGiDX9FelmfU5RoSXXkIlQyC4lLSQnCc0O-Vs-9hU4ZPDzQNqMAaGy7CfCvGvAooGBY_VJY3a8q5rmGu" alt="Llaves de Ares" />
            </div>
            <div className={styles.itemInfo}>
              <h3>Pack 5x Llaves de Ares</h3>
              <div className={styles.itemPrice}>$3.49 <span>USD</span></div>
              <p className={styles.itemDesc}>Desbloquea el cofre de botín ancestral durante la aparición de los Jefes Ares y Hades. Garantiza armadura de diamante encantada.</p>
              <button className={styles.buyBtn}><FaShoppingCart /> Añadir al Carrito</button>
            </div>
          </div>

          {/* Pase de Batalla */}
          <div className={styles.itemCard}>
            <div className={styles.itemImage}>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9TP3lNlZSCoQcVLiWDUnS_sXh03kLSU0nXYe5UyeRosAzdGrA2HSe1Dh0Wkx-BnhAg16UGBSLk8T_CSF43_XJa8K72A1y6dKNdBox-BCReDxr3l1FbRj3JPfriQXD_LEQMPDUOLr-shHSpt0-N01qTHlyah607zl3bKFmYxPP8kfR404cEfRtAmnjaI3GyAj3o3xXErXNaSvyhi8xmq9VsU18kRYPVf4HTdFlXeXYa3tutUBlpO6U" alt="Pase de Batalla" />
            </div>
            <div className={styles.itemInfo}>
              <h3>Pase de Batalla Épico</h3>
              <div className={styles.itemPrice}>$7.99 <span>USD</span></div>
              <p className={styles.itemDesc}>50 niveles desbloqueables con skins de picos rúnicos, animaciones de victoria al romper Nexus y títulos especiales para la temporada.</p>
              <button className={styles.buyBtn}><FaShoppingCart /> Añadir al Carrito</button>
            </div>
          </div>

          {/* Gemas */}
          <div className={styles.itemCard}>
            <div className={styles.itemImage}>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4wN2DLGr0izh2H3eT10G6sRSRdbjyMAoeqSSZbrSn9XmT3UFJA9j3VphXmQx7VmVXAjOsQf7BtUnlA9iuY1aW5pcolNkf1L6NtK00viGXN4kO0MpnwzyAIpmWQcgjPIoGG80fB3baioyAoEy6ylffy3b61Faqqq7ry5LOCG9Mbbc6qB9SMExeMUgNu5Iu9rD1TYcv3Jo9LyHzZkinTbCaWXVbWvRlYE4eZRHddpEgPAqcHG7kWsy_" alt="Gemas" />
            </div>
            <div className={styles.itemInfo}>
              <h3>Bolsa de 2,500 Gemas</h3>
              <div className={styles.itemPrice}>$9.99 <span>USD</span></div>
              <p className={styles.itemDesc}>Canjeables al instante en el lobby por efectos de muerte con rayos de colores, mascotas de combate, disfraces y tags personalizados.</p>
              <button className={styles.buyBtn}><FaShoppingCart /> Añadir al Carrito</button>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker Section */}
      <section className={styles.tickerSection}>
        <div className={styles.tickerCard}>
          <div className={styles.tickerInfo}>
            <div className={styles.tickerIcon}><FaShoppingCart /></div>
            <div className={styles.tickerText}>
              <small>ÚLTIMA COMPRA REALIZADA</small>
              <p><strong>NexusGod_99</strong> acaba de adquirir <span style={{color: "var(--accent-magenta)"}}>Rango SYROX Permanente</span></p>
            </div>
          </div>
          <div className={styles.tickerTime}>
            <div className={styles.pulse}></div>
            Hace 3 minutos
          </div>
        </div>
      </section>

      {/* Guarantees Section */}
      <section className={styles.guarantees}>
        <div className={styles.guaranteeCard}>
          <div className={styles.guaranteeIcon}><FaBolt /></div>
          <div>
            <h4>Entrega Instantánea</h4>
            <p>Nuestros sistemas sincronizan con la red BungeeCord en menos de 60 segundos tras el pago.</p>
          </div>
        </div>
        <div className={styles.guaranteeCard}>
          <div className={styles.guaranteeIcon}><FaShieldAlt /></div>
          <div>
            <h4>Pagos 100% Seguros</h4>
            <p>Cifrado SSL bancario de 256 bits a través de pasarelas internacionales certificadas.</p>
          </div>
        </div>
        <div className={styles.guaranteeCard}>
          <div className={styles.guaranteeIcon}><FaHeadset /></div>
          <div>
            <h4>Soporte 24/7</h4>
            <p>Equipo de soporte dedicado listo para atender dudas o tickets de facturación las 24 horas.</p>
          </div>
        </div>
      </section>

      <div className={styles.legalNote}>
        Los pagos son finales y procesados según las políticas de Tebex y SyroxPvP. Si tienes problemas ingresa a nuestro canal de soporte.
      </div>

    </div>
  );
}
