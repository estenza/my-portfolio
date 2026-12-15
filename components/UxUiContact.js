import styles from '@/styles/UxUi.module.css';

export default function UxUiContact() {
  return (
    <section id="contact" className={styles.contact}>
      <h2>Обсудим ваш проект</h2>
      <div className={styles.contactLinks}>
        <a
          href="https://t.me/estenza"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contactButton}
        >
          Написать в Telegram
        </a>
        <a href="mailto:estenza@gmail.com" className={styles.textLink}>estenza@gmail.com</a>
      </div>
    </section>
  );
}
