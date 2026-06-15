// components/Footer/Footer.js
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p className={styles.verticalSection}>Realizado por:</p>
        <div className={styles.horizontalNames}>
          <span>Guzman Pérez</span>
          <span>Ignacio Viadero</span>
          <span>Jaime Pedrosa</span>
        </div>
        <p className={styles.verticalSection}>© 2025 Plataforma de Subastas</p>
      </div>
    </footer>
  );
}