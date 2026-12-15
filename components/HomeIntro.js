import Arrow from '@/components/Arrow';
import Image from 'next/image';
import styles from '@/styles/Home.module.css';

function AnimatedIntro({ introText }) {
  let characterIndex = 0;
  const introGroups = introText
    .replace(/(^| )(Я|в|и|с|к|на|о|у|не|по|до|за) /giu, '$1$2\u00a0')
    .replace(/(\d+) лет/gu, '$1\u00a0лет')
    .split(' ');
  return (
    <h1 className={`${styles.bodyLarge} max-w-[629px]`} aria-label={introText}>
      {introGroups.map((word, wordIndex) => (
        <span key={wordIndex} aria-hidden="true">
          {wordIndex > 0 && ' '}
          <span className={styles.introWord}>
            {Array.from(word).map((character, index) => (
              <span key={index} className={styles.introCharacter} style={{ animationDelay: `${characterIndex++ * 7}ms` }}>
                {character === '→' ? <Arrow size={24} /> : character}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}

export default function HomeIntro({ introText }) {
  return (
    <section className={`${styles.intro} flex w-full flex-col items-start gap-6 px-4 pt-12 pb-20 sm:flex-row sm:items-center sm:gap-8 sm:px-10 md:justify-center`}>
      <div className={`${styles.profileImage} relative shrink-0 overflow-hidden bg-[#E0E0E0]`}>
        <Image
          src="/home-figma/profile-square.jpg"
          alt="Вадим Зарипов"
          width={1143}
          height={1143}
          sizes="300px"
          priority
          className={styles.profilePortrait}
        />
      </div>
      <AnimatedIntro introText={introText} />
    </section>
  );
}
