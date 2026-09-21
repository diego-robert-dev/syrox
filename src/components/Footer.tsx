import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <div className={styles.brand}>
          SyroxPvP <span>Network Competitiva</span>
        </div>
        <div className={styles.copyright}>
          No afiliado con Mojang Studios ni Microsoft. Todos los derechos reservados.
        </div>
      </div>

      <div className={styles.links}>
        <Link href="/reglas" className={styles.link}>Reglas</Link>
        <Link href="/terminos" className={styles.link}>Términos del Servicio</Link>
        <Link href="/soporte" className={styles.link}>Soporte</Link>
        <span>© 2026 SyroxPvP</span>
      </div>
    </footer>
  );
}
