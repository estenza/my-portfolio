import { homeProjects } from './homeProjects';

const cases = {
  parkly: {
    title: 'Приложение для бронирования парковок',
    description: 'В Паркли я разработал дизайн приложения, в котором можно найти частную парковку в Москве, заранее забронировать место и оплатить его',
    sections: [
      {
        title: 'Поиск и бронирование',
        description: 'На карте можно выбрать парковку, а в окне бронирования — задать время въезда и длительность стоянки. Стоимость пересчитывается сразу',
        image: '/parkly/parkly-1.png',
        alt: 'Карта парковок и экран выбора времени бронирования',
        width: 3392,
        height: 2080,
      },
      {
        title: 'Парковочный билет',
        description: 'После оплаты в приложении появляется билет. В нем есть маршрут к парковке, инструкция и способ открыть шлагбаум',
        image: '/parkly/parkly-2.png',
        alt: 'Карточка парковки и парковочный билет',
        width: 3392,
        height: 2080,
      },
      {
        title: 'Фотоинструкции по въезду',
        description: 'Я оформил подсказки в виде коротких сторис. Фотографии с отметками показывают, где свернуть и как найти нужный въезд',
        image: '/parkly/stories-1.png',
        alt: 'Экраны фотоинструкции с реальными ориентирами',
        width: 1468,
        height: 1057,
      },
    ],
  },
  noomad: {
    title: 'Криптокошелек с виртуальной картой',
  },
  uchi: {
    title: 'Образовательные игры для школьников',
    description: 'В Учи.ру я проектировал интерфейсы браузерных игр для детей. Здесь два курса: про английский язык и визуальное программирование',
    sections: [
      {
        title: 'Английский со зверятами',
        description: 'Дети решают задания по английскому, получают монеты и тратят их на уход за питомцами и покупку аксессуаров. Я работал над интерфейсами заданий и игровой комнаты',
        image: '/englishPet/english-1.png',
        alt: 'Экраны заданий по английскому языку',
        width: 3392,
        height: 2272,
        additionalImage: {
          image: '/englishPet/english-3.png',
          alt: 'Страница покупки курса «Английский со зверятами» для родителей',
          width: 3392,
          height: 1888,
        },
      },
      {
        title: 'Герои программирования',
        description: 'В этой игре дети составляют команды из блоков, чтобы провести героя к порталу. Я спроектировал карту уровней и интерфейс, в котором ребенок собирает программу и запускает ее',
        image: '/programming/programming-2.png',
        alt: 'Игровой уровень с блоками команд',
        width: 3392,
        height: 1885,
        additionalImage: {
          image: '/programming/programming-1.png',
          alt: 'Карта уровней курса «Герои программирования»',
          width: 3392,
          height: 1888,
        },
      },
    ],
  },
  fun: {
    title: 'Концепты интерфейсов',
    brand: 'just for fun',
    icon: '/workplaces/smile.svg',
    description: 'Два концепта: приложение для знакомств поблизости и интерфейс автомобильной мультимедиа',
    sections: [
      {
        title: 'Приложение для знакомств',
        description: 'Радар показывает людей поблизости, которые готовы познакомиться. Интерфейс задуман в стиле системных приложений iOS',
        image: '/concepts/network-app.png',
        alt: 'Концепт приложения для знакомств с радаром',
        width: 1600,
        height: 2108,
      },
      {
        title: 'Автомобильный интерфейс',
        description: 'Концепт объединяет навигацию, ассистенты вождения и быстрый доступ к функциям автомобиля',
        image: '/concepts/hud.png',
        alt: 'Концепт автомобильной мультимедийной системы',
        width: 1600,
        height: 2330,
      },
    ],
  },
};

export const uxUiProjects = homeProjects.filter(({ kind }) => cases[kind]).map((project) => {
  const slug = project.href.slice(1);
  const { title, brand = project.title, icon = project.icon, description, sections } = cases[project.kind];

  return {
    ...project,
    slug,
    title: brand,
    icon,
    pageTitle: project.title || title,
    caseTitle: title,
    description,
    sections,
    label: [brand, title].filter(Boolean).join(' — '),
    href: `/ux-ui/${slug}`,
  };
});
