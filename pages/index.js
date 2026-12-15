import SiteFooter from '@/components/SiteFooter';
import Head from 'next/head';
import { useEffect } from 'react';
import MainHeader from '@/components/MainHeader';
import HomeIntro from '@/components/HomeIntro';
import HomeProjectCard from '@/components/HomeProjectCard';
import RandomFacts from '@/components/RandomFacts';
import { homeProjects } from '@/data/homeProjects';
import styles from '@/styles/Home.module.css';

function AboutMe() {
  const points = [
    ['Работаю с бизнесом', 'Презентую решения заказчикам, объясняю свою логику и учитываю обратную связь'],
    ['Сопровождаю разработку', 'Готовлю макеты к передаче в разработку, провожу дизайн-ревью и проверяю, чтобы реализация соответствовала макетам'],
    ['Организую командную работу', 'Проводил дейлики, груминги и ретро, следил за порядком в Jira'],
    ['Развиваю дизайн-системы', 'Собираю переиспользуемые компоненты и слежу, чтобы интерфейс оставался единообразным'],
    ['Опираюсь на исследования и метрики', 'Изучаю потребности пользователей, смотрю на продуктовые метрики и учитываю цели бизнеса'],
  ];

  return (
    <section className={styles.aboutMe} aria-label="Обо мне">
      <ul>
        {points.map(([title, description]) => (
          <li key={title}>
            <h3>✦&nbsp;&nbsp;{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const introText = 'Я Вадим Зарипов, продуктовый дизайнер. Более 6 лет преобразую сложные задачи бизнеса в интуитивные пользовательские интерфейсы';

export default function Home() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const sections = document.querySelectorAll(`.${styles.aboutMe}, .${styles.randomFacts}`);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.35) return;
        entry.target.classList.remove(styles.fadePending);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.35 });

    sections.forEach((section) => {
      section.classList.add(styles.fadePending);
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove(styles.fadePending));
    };
  }, []);

  useEffect(() => {
    if (window.location.hash !== '#main-content') return undefined;

    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    const frame = window.requestAnimationFrame(() => window.scrollTo(0, 0));

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <Head>
        <title>Вадим Зарипов — продуктовый дизайнер</title>
        <meta
          name="description"
          content="Портфолио продуктового дизайнера Вадима Зарипова."
        />
      </Head>

      <main className={`${styles.homePage} min-h-screen bg-white text-[#202020]`}>
        <MainHeader />

        <HomeIntro introText={introText} />

        <section id="projects" className={`${styles.projectsGrid} ${styles.projectsEntrance} mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-6 px-4 pb-6 lg:grid-cols-2 xl:px-10`}>
          {homeProjects.filter((project) => !project.hidden).map((project) => (
            <HomeProjectCard key={project.label} project={project} />
          ))}
        </section>

        <AboutMe />

        <RandomFacts />

        <SiteFooter />
      </main>
    </>
  );
}
