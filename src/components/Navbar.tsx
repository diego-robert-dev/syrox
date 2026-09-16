"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaDiscord, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/estadisticas", label: "Estadísticas" },
  ];

  return (
    <div className={styles.navContainer}>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          <img src="/logo_syrox.png" alt="Syrox Mini Logo" className={styles.miniLogo} />
          <span>SYROXPVP</span>
        </Link>

        <div className={`${styles.navMenu} ${isOpen ? styles.active : ""}`}>
          <div className={styles.links}>
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`${styles.link} ${pathname === link.href ? styles.active : ""}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.actions}>
            <Link href="/tienda" className={styles.storeBtn} onClick={() => setIsOpen(false)}>
              <FaShoppingCart size={14} />
              Tienda
            </Link>
            <Link href="https://discord.gg/GUsTEzwkuH" target="_blank" rel="noopener noreferrer" className={styles.discordBtn} onClick={() => setIsOpen(false)}>
              <FaDiscord size={18} />
              Discord
            </Link>
          </div>
        </div>

        <button className={styles.hamburger} onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
    </div>
  );
}
