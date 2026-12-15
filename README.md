# Vadim Zaripov Portfolio

Static Next.js portfolio prepared for hosting on Beget.

## Local Development

```bash
npm install
npm run dev
```

Local URL: http://localhost:3001

## Static Build

```bash
npm run build
```

Next.js exports the static site to `out/`.

## Deploy To Beget

1. Run `npm run build`.
2. Open the `out/` folder.
3. Upload the contents of `out/` to the site root on Beget, usually `public_html/`.
4. Make sure hidden files are uploaded too, especially `out/.htaccess`.

The site is static: no Node.js server or Next.js API routes are required on Beget.

# Яндекс Метрика

Для `vadimzaripov.ru` подключён счётчик [115102450](https://metrika.yandex.ru/). При необходимости ID можно переопределить переменной `NEXT_PUBLIC_YANDEX_METRIKA_ID` перед сборкой.

Для локальной конфигурации можно использовать `.env.local`. Просмотры на localhost и в режиме разработки не отправляются. Для переопределения ID в GitHub Actions добавь `NEXT_PUBLIC_YANDEX_METRIKA_ID` в **Settings → Secrets and variables → Actions → Variables**. Для Docker передай переменную окружения при выполнении `docker compose … up -d --build`.

Интеграция отправляет просмотры при загрузке и переходах между страницами Next.js. Вебвизор, карта кликов и отслеживание ссылок отключены. После публикации проверь поступление данных в интерфейсе Метрики.
