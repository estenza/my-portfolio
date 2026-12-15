import styles from '@/styles/Home.module.css';

function FactPhotoStack({ reverse = false }) {
  const photos = reverse
    ? ['/home-figma/fact-source-3.png', '/home-figma/fact-source-4.png']
    : ['/home-figma/fact-source-1.png', '/home-figma/fact-source-2.png'];

  return (
    <div className={`${styles.factPhotoStack} ${reverse ? styles.factPhotoStackReverse : ''}`} aria-hidden="true">
      <img className={`${styles.factPhoto} ${styles.factPhotoBack}`} src={photos[0]} alt="" />
      <img className={`${styles.factPhoto} ${styles.factPhotoFront}`} src={photos[1]} alt="" />
    </div>
  );
}

export default function RandomFacts() {
  return (
    <section className={styles.randomFacts} aria-labelledby="facts-title">
      <h2 id="facts-title" className={styles.randomFactsTitle}>Рандомные факты</h2>
      <p className={styles.randomFactsIntro}>С детства люблю творить: рисовал машины и хотел стать автомобильным дизайнером. Сейчас детская мечта переросла в желание поработать над интерфейсом автомобильной бортовой системы</p>
      <div className={styles.randomFactsRow}>
        <FactPhotoStack />
        <p>В прошлом году побывал в Японии и мечтаю съездить туда еще раз, чтобы попасть на слет водителей JDM-машин. И очень хочу свою машину (японскую, конечно же!)</p>
      </div>
      <div className={styles.randomFactsRow}>
        <p>Хожу в английский разговорный клуб, выращиваю комнатные растения, живу с бенгальской 🐆 кошкой. Летом играю в бадминтон и волейбол, а зимой катаю на сноуборде</p>
        <FactPhotoStack reverse />
      </div>
    </section>
  );
}
