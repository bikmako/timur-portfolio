# Тимур — портфолио разработчика

[Открыть портфолио](https://bikmako.github.io/timur-portfolio/)

Исходники на React, TypeScript, Vite и Framer Motion находятся в `source/`. Готовая статическая сборка публикуется из корня ветки `main` через GitHub Pages.

## Разработка

Нужен Node.js 22.12+ или совместимая более новая версия.

```sh
cd source
npm ci
npm run dev
```

Кейсы и контакты редактируются в `source/src/projects.ts`, стили — в `source/src/styles.css`.

## Обновление сайта

Из корня репозитория выполните:

```sh
npm --prefix source ci
SITE_URL=https://bikmako.github.io/timur-portfolio/ npm --prefix source run build
cp -R source/dist/. .
```

Отправьте изменения в ветку `main`, включая обновлённый `index.html` и файлы из `assets/` и `media/`. GitHub Pages пересоберёт сайт автоматически. Старые файлы в `assets/`, на которые больше не ссылается сборка, можно удалить.

Скриншоты сделаны в [PhoneBooks](https://bikmako.github.io/phonebooks/) и опубликованном демо [«Профи Драйв»](https://bikmako.github.io/profi-drive-demo/). Остальные превью подписаны как иллюстрации или обложки.
