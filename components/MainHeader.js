import Link from 'next/link';
import CopyEmailLink from './CopyEmailLink';
import ProgressiveHeaderBlur from './ProgressiveHeaderBlur';
import styles from '@/styles/Home.module.css';
import uxUiStyles from '@/styles/UxUi.module.css';

const navigation = [
  { label: 'Telegram', href: 'https://t.me/estenza', external: true },
  { label: 'Email' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/вадим-зарипов-40448317a', external: true },
  { label: 'CV', href: '/cv/Vadim-Zaripov-CV.pdf', external: true },
];

export default function MainHeader({ fullBleed = false, homeHref = '/', homeLabel = 'Vadim Zaripov', projectContact = false }) {
  const links = projectContact ? navigation.filter(({ label }) => label === 'Telegram') : navigation;

  return (
    <header className={`${styles.mainHeader} ${fullBleed ? styles.mainHeaderFullBleed : 'w-full'} site-header h-[72px]`}>
      <ProgressiveHeaderBlur />
      <div className={`${styles.mainHeaderInner} mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-5 sm:px-10`}>
        <Link href={homeHref} className={styles.bodyNarrow}>{homeLabel}</Link>
        <nav aria-label="Контакты" className={`${styles.bodyNarrow} flex items-center ${projectContact ? 'gap-3 sm:gap-6' : 'gap-8 sm:gap-10'}`}>
          {links.map((item) => item.label === 'Email' ? (
            <CopyEmailLink key={item.label} className="hidden transition-colors focus:outline-none sm:inline" />
          ) : (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className={`transition-colors focus:outline-none ${item.label === 'Telegram' || item.label === 'CV' ? '' : 'hidden sm:inline'}`}
            >
              {item.label}
            </a>
          ))}
          {projectContact && (
            <a href="#contact" className={`${uxUiStyles.contactButton} ${uxUiStyles.headerContactButton}`}>
              Обсудить проект
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
