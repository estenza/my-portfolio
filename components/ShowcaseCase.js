import Head from 'next/head';
import Image from 'next/image';
import CaseNavigation from '@/components/CaseNavigation';
import { CaseContainer, CasePage, CaseSurface } from '@/components/CasePage';
import styles from '@/styles/ConceptsCase.module.css';

function ShowcaseSection({ section, navigation }) {
  const { title, year, description, additionalImage, ...visual } = section;
  const images = additionalImage ? [visual, additionalImage] : [visual];

  return (
    <CaseSurface className={styles.case}>
      <CaseContainer className={`${styles.caseContent} ${navigation ? styles.caseContentWithNavigation : ''}`}>
        <header className={styles.caseHeader}>
          <div className={styles.caseTitle}>
            <h2>{title}</h2>
            {year && <span>{year}</span>}
          </div>
          {description && <p>{description}</p>}
        </header>
        {images.map(({ image, alt, width, height }) => (
          <Image
            key={image}
            src={image}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 960px) 800px, calc(100vw - 32px)"
            className={styles.caseImage}
          />
        ))}
        {navigation && <CaseNavigation {...navigation} />}
      </CaseContainer>
    </CaseSurface>
  );
}

export default function ShowcaseCase({ title, icon, description, metaDescription, sections, navigation, pageProps, children }) {
  return (
    <>
      <Head>
        <title>{`${title} — Вадим Зарипов`}</title>
        <meta name="description" content={metaDescription ?? description} />
      </Head>

      <CasePage {...pageProps}>
        <CaseSurface className={styles.intro}>
          <CaseContainer className={styles.introContent}>
            <div className={styles.brand}>
              {icon && <Image src={icon} alt="" width={56} height={56} />}
              <h1>{title}</h1>
            </div>
            <p>{description}</p>
          </CaseContainer>
        </CaseSurface>

        {sections.map((section, index) => (
          <ShowcaseSection
            key={section.title}
            section={section}
            navigation={index === sections.length - 1 ? navigation : undefined}
          />
        ))}

        {children}
      </CasePage>
    </>
  );
}
