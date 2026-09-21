import Link from "next/link";
import { FaCompass, FaHome } from "react-icons/fa";

import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <main className={styles.page} aria-labelledby="not-found-title">
      <section className={styles.content}>
        <div className={styles.signal}>
          <FaCompass aria-hidden="true" />
          Señal perdida
        </div>

        <p className={styles.code} aria-hidden="true">
          4<span>0</span>4
        </p>

        <h1 id="not-found-title" className={styles.title}>
          Esta página no existe
        </h1>
        <p className={styles.description}>
          La ruta que buscas no está disponible en SyroxPvP. Regresa al inicio y continúa la partida.
        </p>

        <Link href="/" className={styles.homeLink}>
          <FaHome aria-hidden="true" />
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}