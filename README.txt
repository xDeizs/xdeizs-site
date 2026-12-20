Сайт xDeizs — готов к заливке (статический, без сервера).

Залить: перетащи СОДЕРЖИМОЕ этой папки (или xdeizs-site.zip) на любой хостинг:
- Cloudflare Pages: dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets → Deploy.
- Netlify: app.netlify.com/drop — просто перетащить папку.
- Vercel / GitHub Pages / обычный хостинг: положить файлы в корень сайта.
Домен: в настройках хостинга Custom domain → вписать домен → добавить у регистратора CNAME, который покажет хостинг.
После домена: в index.html строку og:image поменять на полный адрес (https://твойдомен/media/showreel-v11.jpg), чтобы превью в Telegram/соцсетях было с картинкой.
Внешнее: шрифт Geist (Google Fonts) и плавный скролл Lenis (unpkg) — без них сайт тоже работает.
