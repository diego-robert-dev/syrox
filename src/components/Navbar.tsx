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

  const handleNavClick = (href: string, event: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);

    if (pathname === href) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const links = [
    { href: "/", label: "Inicio" },
    { href: "https://tienda.syroxpvp.net", label: "Tienda", isStore: true },
    { href: "/estadisticas", label: "Estadísticas" },
  ];

  return (
    <div className={styles.navContainer}>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          <img src="/logo_syrox.png" alt="Syrox Mini Logo" className={styles.miniLogo} />
        </Link>

        <div className={`${styles.navMenu} ${isOpen ? styles.active : ""}`}>
          <div className={styles.links}>
            {links.map((link) => link.isStore ? (
              <Link
                key={link.href}
                href={link.href}
                className={styles.storeBtn}
                aria-label="Visitar tienda"
                onClick={() => setIsOpen(false)}
              >
                <FaShoppingCart size={14} />
                {link.label}
              </Link>
            ) : (
              <Link 
                key={link.href} 
                href={link.href}
                className={`${styles.link} ${pathname === link.href ? styles.active : ""}`}
                onClick={(event) => handleNavClick(link.href, event)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.actions}>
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
