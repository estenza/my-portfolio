import ShowcaseCase from '@/components/ShowcaseCase';

const sections = [
  {
    title: 'Приложение для нетворкинга',
    year: '2026',
    description: 'Начинал проектировать интерфейс приложения для знакомств и нетворка. Интерфейс поиска людей рядом задумывался как радар, который показывал готовых к общению пользователей в радиусе 100м. Заказчик хотел, чтобы интерфейс выглядел и ощущался как системное приложение iOS, для этого старался максимально следовать Human Interface Guidelines и использовать UI-kit для iOS',
    image: '/concepts/network-app.png',
    alt: 'Концепт мобильного приложения для нетворкинга',
    width: 1600,
    height: 1600,
  },
  {
    title: 'HUD для автомобиля',
    year: '2026',
    description: 'Концепт интерфейса для автомобильной мультимедийной системы: навигация, ассистенты вождения и быстрый доступ к функциям автомобиля на одном экране',
    image: '/concepts/hud.png',
    alt: 'Концепт автомобильного интерфейса HUD',
    width: 1600,
    height: 1600,
  },
];

export default function ConceptsPage() {
  return (
    <ShowcaseCase
      title="Концепты и прототипы"
      icon="/workplaces/smile.svg"
      description="Всякая UX/UI красота, которая не дошла до реализации или не дотягивает для оформления в кейсы"
      metaDescription="Концепты и прототипы Вадима Зарипова."
      sections={sections}
      navigation={{ previous: '/parkly' }}
    />
  );
}
