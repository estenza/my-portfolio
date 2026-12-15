import Head from 'next/head';
import HomeIntro from '@/components/HomeIntro';
import MainHeader from '@/components/MainHeader';
import HomeProjectCard from '@/components/HomeProjectCard';
import SiteFooter from '@/components/SiteFooter';
import RandomFacts from '@/components/RandomFacts';
import UxUiContact from '@/components/UxUiContact';
import { uxUiProjects } from '@/data/uxUiProjects';
import homeStyles from '@/styles/Home.module.css';

const introText = 'Я Вадим Зарипов, UX/UI-дизайнер. Более семи лет проектирую удобные и креативные сайты, лендинги и приложения';

export default function UxUiHome() {
  return (
    <>
      <Head>
        <title>Вадим Зарипов — UX/UI-дизайнер</title>
        <meta
          name="description"
          content="Вадим Зарипов, UX/UI-дизайнер с опытом более семи лет. Дизайн сайтов, лендингов и приложений"
        />
      </Head>

      <main className={homeStyles.homePage}>
        <MainHeader homeHref="/ux-ui" projectContact />

        <HomeIntro introText={introText} />

        <section
          id="projects"
          aria-label="Избранные работы"
          className={`${homeStyles.projectsGrid} mx-auto grid w-full pb-6`}
        >
          {uxUiProjects.map((project) => (
            <HomeProjectCard key={project.slug} project={project} />
          ))}
        </section>

        <RandomFacts />

        <UxUiContact />
        <SiteFooter />
      </main>
    </>
  );
}
