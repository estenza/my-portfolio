import Head from 'next/head';
import Image from 'next/image';
import CaseNavigation from '@/components/CaseNavigation';
import CaseSection from '@/components/CaseSection';
import { CaseContainer, CasePage, CaseSurface } from '@/components/CasePage';
import styles from '@/styles/NoomadCase.module.css';

const sections = [
  {
    title: 'Моя роль в проекте',
    paragraphs: [
      'Работал напрямую со стейкхолдером и мобильным разработчиком: предлагал идеи, формировал гипотезы, собирал макеты в Figma, делал интерактивные прототипы и проверял готовые сценарии в TestFlight',
    ],
  },
  {
    title: 'Задача',
    paragraphs: [
      'Совместно со стейкхолдером определить состав MVP и спроектировать для него ключевые сценарии для запуска продукта',
    ],
  },
];

export default function NoomadCase({ next = '/uchi', pageProps, children }) {
  return (
    <>
      <Head>
        <title>Noomad — кейс Вадима Зарипова</title>
        <meta name="description" content="Кейс крипто-банкинга Noomad для цифровых кочевников." />
      </Head>

      <CasePage {...pageProps}>
        <CaseSurface className={styles.case}>
          <CaseContainer className={styles.content}>
            <header className={styles.projectInfo}>
              <div className={styles.brand}>
                <Image src="/workplaces/noomad.svg" alt="" width={56} height={56} priority />
                <h1>Noomad</h1>
              </div>
              <p>Криптокошелек с виртуальной картой</p>
            </header>

            <section className={`${styles.overview} ${styles.overviewSingle}`} aria-label="О продукте">
              <div className={styles.overviewText}>
                <p>Noomad — приложение, в котором пользователь может хранить криптоактивы, выпустить виртуальную карту и оплачивать ей покупки по всему миру</p>
              </div>
            </section>

            {sections.map((section) => (
              <CaseSection key={section.title} title={section.title} className={styles.textSection}>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </CaseSection>
            ))}

          </CaseContainer>
        </CaseSurface>

        <CaseSurface className={styles.hypotheses}>
          <CaseContainer className={styles.hypothesesContent}>
            <CaseSection title="Онбординг и выпуск карты" titleAs="h3" className={`${styles.hypothesisSection} ${styles.onboardingSection}`}>
              <div className={styles.onboardingStage}>
                <div className={styles.onboardingPhone}>
                  <Image
                    src="/noomad/screen-recording.gif"
                    alt="Онбординг и выпуск виртуальной карты в приложении Noomad"
                    width={480}
                    height={1044}
                    unoptimized
                    className={styles.onboardingGif}
                  />
                  <Image
                    src="/noomad/iphone-16-pro.png"
                    alt=""
                    width={551}
                    height={1136}
                    className={styles.onboardingFrame}
                  />
                </div>
              </div>
              <div className={styles.hypothesisText}>
                <p>Спроектировал минималистичный онбординг, который объяснял ценность продукта при первом запуске. За ним следовала короткая регистрация с подтверждением Email и KYC на стороне провайдера Sumsub</p>
              </div>
            </CaseSection>

            <CaseSection title="Карта — главный объект приложения" titleAs="h3" className={styles.hypothesisSection}>
              <Image
                src="/noomad/before-after.png"
                alt="Переход от списка активов к списку последних транзакций"
                width={1600}
                height={1048}
                sizes="(min-width: 960px) 800px, calc(100vw - 64px)"
              />
              <div className={styles.hypothesisText}>
                <p>На главном экране оставили только самое необходимое для повседневного использования: карты, баланс по счету, последние транзакции и основные действия.</p>
              </div>
            </CaseSection>

            <CaseSection className={styles.hypothesisSection}>
              <Image
                src="/noomad/card-details.png"
                alt="Детали карты и сценарии управления"
                width={1600}
                height={1176}
                sizes="(min-width: 960px) 800px, calc(100vw - 64px)"
              />
              <div className={styles.hypothesisText}>
                <p>В настройках карты можно управлять лимитом, поменять пин-код, заморозить или перевыпустить карту</p>
              </div>
            </CaseSection>

            <CaseSection title="Понятные сценарии пополнения и вывода" titleAs="h3" className={styles.hypothesisSection}>
              <Image
                src="/noomad/deposit-withdraw.png"
                alt="Сценарии пополнения и вывода средств"
                width={1600}
                height={976}
                sizes="(min-width: 960px) 800px, calc(100vw - 64px)"
              />
              <div className={styles.hypothesisText}>
                <p>Спроектировал экраны Deposit и Withdraw: выбор сети, ввод адреса, сканирование/показ QR. Дали выбор между тремя самыми популярными сетями с возможностью быстро переключаться между ними</p>
              </div>
            </CaseSection>

            <CaseSection title="Светлая и темная темы" titleAs="h3" className={styles.hypothesisSection}>
              <Image
                src="/noomad/light-dark.png"
                alt="Светлая и темная темы Noomad"
                width={1600}
                height={888}
                sizes="(min-width: 960px) 800px, calc(100vw - 64px)"
              />
              <div className={styles.hypothesisText}>
                <p>Изначально продукт проектировался в темной теме, но я сразу заложил основу и для светлой темы с помощью токенов. После утверждения основных экранов собрал светлую версию и распространил ее на весь интерфейс</p>
              </div>
            </CaseSection>

            <CaseSection title="Адаптировал UI под Liquid Glass" titleAs="h3" className={styles.hypothesisSection}>
              <div className={styles.hypothesisText}>
                <p>После выхода iOS 26 стейкхолдер предложил максимально использовать Liquid Glass — например, сделать стеклянные кнопки на стеклянной же нижней шторке.</p>
                <p>Я изучил системные приложения и гайдлайны iOS: стекло там используют точечно, поверх контента и без наслоения элементов друг на друга. Поэтому предложил применять стекло только там, где оно уместно</p>
              </div>
              <Image
                src="/noomad/liquid-glass.png"
                alt="Адаптация интерфейса под Liquid Glass"
                width={1600}
                height={1064}
                sizes="(min-width: 960px) 800px, calc(100vw - 64px)"
                className={styles.liquidGlassImage}
              />
            </CaseSection>

            <CaseSection title="Что получилось" className={styles.resultSection}>
              <div className={styles.hypothesisText}>
                <p>К моменту остановки проекта у команды были рабочие TestFlight-сборки с основными сценариями:</p>
                <ul className={styles.resultList}>
                  <li>Онбординг и первый запуск</li>
                  <li>Регистрация и KYC</li>
                  <li>Выпуск и управление виртуальной картой</li>
                  <li>Баланс, реквизиты и транзакции</li>
                  <li>Поиск по транзакциям, фильтры и статистика операций</li>
                  <li>Пополнение и вывод средств</li>
                  <li>Настройки, светлая и темная темы</li>
                </ul>
                <p>У проекта не было публичного запуска и, соответственно, метрик. Но работа дошла до работающего предрелизного продукта, который команда использовала для внутренних тестов и демонстрации партнерам и инвесторам</p>
              </div>
            </CaseSection>

            <CaseNavigation next={next} />
          </CaseContainer>
        </CaseSurface>
        {children}
      </CasePage>
    </>
  );
}
