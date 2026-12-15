# Временное размещение на FirstVDS

Сайт экспортируется в статические файлы в `out/`. На VDS нужны nginx и certbot;
Node.js и Docker на сервере не требуются.

1. Собрать сайт локально: `npm ci && npm run build`.
2. На VDS создать каталог: `sudo mkdir -p /var/www/vadimzaripov.ru`.
3. Загрузить содержимое `out/` в этот каталог через `rsync` или `scp`.
4. Установить `deploy/firstvds/nginx.portfolio.conf` как конфигурацию сайта,
   проверить `sudo nginx -t` и перезагрузить nginx.
5. Направить A-записи `vadimzaripov.ru` и `www.vadimzaripov.ru` на IPv4 VDS.
   Если есть AAAA-записи, направить их на работающий IPv6 VDS или удалить.
6. После обновления DNS выпустить сертификат:
   `sudo certbot --nginx -d vadimzaripov.ru -d www.vadimzaripov.ru`.
   Если `www` не используется, убрать его из `server_name` и команды certbot.
7. Проверить оба HTTPS-адреса и автоматическое продление:
   `sudo certbot renew --dry-run`.

Не менять DNS до проверки сайта на новом сервере через локальное разрешение имени
(`curl --resolve vadimzaripov.ru:80:VDS_IP http://vadimzaripov.ru/`).
