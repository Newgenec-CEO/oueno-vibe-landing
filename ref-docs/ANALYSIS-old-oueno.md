# Анализ приложения oueno-landing

> Дата анализа: 24 июня 2026  
> Версия проекта: 1.0.0

## Обзор

**oueno-landing** — одностраничный лендинг креативной digital-студии **oueno** (Creative Digital Performance). Сайт позиционирует студию на стыке motion design, VFX и AI-генеративного контента.

Основной слоган: *Motion Art × Magic flow × AI vibe*.

Приложение построено как современный SPA-подобный лендинг на **Next.js 16** с акцентом на анимации, киберпанк-эстетику и плавный скролл.

---

## Технологический стек

| Категория | Технологии | Версии |
|-----------|------------|--------|
| Фреймворк | Next.js (App Router) | ^16.1.4 |
| UI | React, React DOM | ^18.3.1 |
| Язык | TypeScript | ^5.5.3 |
| Стили | Tailwind CSS, PostCSS, Autoprefixer | ^3.4.7 |
| Анимации | Framer Motion, GSAP | ^12.0.0, ^3.12.5 |
| Скролл | Lenis | ^1.1.9 |
| 3D / WebGL (заготовки) | Three.js, @react-three/fiber, @react-three/drei, postprocessing | ^0.169.0 |
| Утилиты | clsx | ^2.1.1 |
| Линтинг | ESLint, eslint-config-next | ^8.57.0 |

---

## Структура проекта

```
oueno-landing/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Корневой layout, метаданные, шрифты
│   ├── page.tsx                  # Главная страница (активная)
│   ├── page-simple.tsx           # Резервная упрощённая версия
│   └── globals.css               # Глобальные стили, grain overlay, утилиты
│
├── components/
│   ├── sections/                 # Секции лендинга
│   │   ├── HeroSimple.tsx        # Hero (CSS + GSAP + Framer Motion)
│   │   ├── FloatingKeywordsSimple.tsx
│   │   ├── SelectedWorks.tsx
│   │   ├── AboutTeam.tsx
│   │   ├── Manifest.tsx
│   │   ├── TechStackSimple.tsx
│   │   ├── FinalCTA.tsx
│   │   ├── Hero.tsx              # WebGL-версия (не используется)
│   │   ├── FloatingKeywords.tsx  # 3D-версия (не используется)
│   │   └── TechStack.tsx         # 3D neural graph (не используется)
│   │
│   ├── effects/                  # Визуальные эффекты (Three.js / WebGL)
│   │   ├── LiquidBackground.tsx
│   │   ├── ParticleSwarm.tsx
│   │   ├── LiquidShader.tsx
│   │   └── GlitchShader.tsx
│   │
│   ├── ClientProviders.tsx       # Обёртка клиентских провайдеров
│   ├── SmoothScroll.tsx          # Плавный скролл (Lenis)
│   └── MagneticCursor.tsx        # Кастомный магнитный курсор
│
├── lib/
│   └── utils.ts                  # cn(), debounce(), throttle()
│
├── public/                       # Статические файлы (изображения, шрифты)
│
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── STRUCTURE.md                  # Документация структуры (частично устарела)
└── ANALYSIS.md                   # Этот файл
```

### Алиасы путей

В `tsconfig.json` настроен алиас `@/*` → корень проекта. Импорты вида `@/components/...` используются повсеместно.

---

## Архитектура приложения

### Точка входа

**`app/layout.tsx`** — серверный компонент:

- Подключает шрифт Inter (как `--font-grotesk`)
- Задаёт SEO-метаданные (`title`, `description`, `keywords`)
- Оборачивает контент в `ClientProviders`
- Устанавливает тёмную тему: `bg-cyber-black`, `text-white`

**`app/page.tsx`** — клиентский компонент (`'use client'`), собирает все секции лендинга в единый `<main>`.

### Клиентские провайдеры

**`components/ClientProviders.tsx`** оборачивает всё приложение в:

1. **SmoothScroll** — Lenis с duration 1.2, вертикальная ориентация, `requestAnimationFrame`-цикл
2. **MagneticCursor** — кастомный курсор с магнитным эффектом

### Двухуровневая система компонентов

Проект содержит **две версии** ключевых секций:

| Упрощённая (активная) | Полная (отключена) | Причина отключения |
|-----------------------|--------------------|--------------------|
| `HeroSimple` | `Hero` | SSR-проблемы с Three.js |
| `FloatingKeywordsSimple` | `FloatingKeywords` | SSR-проблемы с 3D |
| `TechStackSimple` | `TechStack` | SSR-проблемы с 3D neural graph |

WebGL-компоненты в `components/effects/` подготовлены, но не подключены к главной странице.

---

## Секции лендинга

Порядок секций на главной странице:

```
HeroSimple → FloatingKeywordsSimple → SelectedWorks → AboutTeam → Manifest → TechStackSimple → FinalCTA
```

### 1. HeroSimple

- Полноэкранная hero-секция с логотипом **OUENO**
- Подзаголовки: *motion art*, *magic flow*, *ai vibe*
- Кнопка **Enter the flow** — плавный скролл к следующей секции
- Анимации: GSAP (дрожание букв), Framer Motion (parallax при скролле)
- CSS-градиентный фон

### 2. FloatingKeywordsSimple

- Сетка из 8 ключевых фраз студии
- Анимации появления при скролле
- Цветовая схема с неоновыми акцентами

### 3. SelectedWorks

- Портфолио из 5 проектов (мокапы):
  - NEURAL RAVE, VOID RITUAL, LIQUID DREAMS, GLITCH MANIFEST, AI SUMMONING
- Горизонтальный скролл
- Hover-эффекты, базовая структура модальных окон
- Данные: title, category, description, year, tags, color

### 4. AboutTeam

- 4 роли команды: Creative Director, Motion Alchemist, AI Ritualist, Shader Magician
- 4 ценности студии: Performance First, Impossible Feelings, Cyber Ritual, AI Native
- Scroll-triggered анимации через Framer Motion

### 5. Manifest

- Крупная типографика с манифестом студии
- Typewriter-эффект для подзаголовка
- Glow-эффекты

### 6. TechStackSimple

- Сетка из 13 технологий
- Hover-эффекты с индивидуальными цветами
- Анимации появления

### 7. FinalCTA

- Призыв: *Want to summon something unreal?*
- Email-ссылка для связи
- Glitch-эффект на логотипе

---

## Дизайн-система

### Цветовая палитра (Tailwind)

| Токен | HEX | Назначение |
|-------|-----|------------|
| `cyber-black` | `#000000` | Основной фон |
| `cyber-dark` | `#0a0a0a` | Вторичный фон |
| `electric-cyan` | `#00f0ff` | Основной акцент |
| `violent-magenta` | `#ff00aa` | Вторичный акцент |
| `acid-green` | `#aaff00` | Третичный акцент |
| `deep-purple` | `#6b00ff` | Дополнительный акцент |

### Типографика

- Основной шрифт: **Inter** (через `next/font/google`, CSS-переменная `--font-grotesk`)
- Зарезервирован: `--font-experimental` (monospace) — пока не подключён

### Визуальные эффекты (globals.css)

- **Grain overlay** — SVG noise-фильтр поверх всей страницы (`body::before`, z-index 9999)
- **Chromatic aberration** — RGB-смещение текста
- Кастомные keyframes: `glitch`, `pulse-cyan`, `pulse-magenta`, `liquid`

---

## Утилиты (`lib/utils.ts`)

| Функция | Назначение |
|---------|------------|
| `cn(...inputs)` | Объединение CSS-классов через clsx |
| `debounce(func, wait)` | Отложенный вызов функции |
| `throttle(func, limit)` | Ограничение частоты вызова |

---

## Скрипты и запуск

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

### Запуск в разработке

```bash
npm run dev
```

**Известная проблема (Windows):** стандартный `npm run dev` использует Turbopack по умолчанию в Next.js 16 и может падать с ошибкой:

```
Error [TurbopackInternalError]: Отказано в доступе. (os error 5)
```

**Рабочий обходной путь:**

```bash
npx next dev --webpack
```

Рекомендуется изменить скрипт `dev` в `package.json`:

```json
"dev": "next dev --webpack"
```

### Сборка и продакшен

```bash
npm run build
npm run start
```

После успешной сборки в проекте присутствует папка `.next/` с артефактами.

### Предупреждение о lockfiles

Next.js обнаруживает несколько `package-lock.json` (в проекте и в `C:\Users\Vyacheslav\`). Для устранения предупреждения можно задать `outputFileTracingRoot` или `turbopack.root` в `next.config.js`.

---

## Конфигурация

### next.config.js

- `reactStrictMode: true`
- Пустой блок `turbopack: {}` (заготовка)

### tsconfig.json

- Target: ES2020
- Strict mode включён
- JSX: `react-jsx`
- Module resolution: `bundler`

---

## Текущее состояние

### Реализовано и работает

- [x] Все 7 секций лендинга (упрощённые версии)
- [x] Плавный скролл (Lenis)
- [x] Магнитный курсор
- [x] Grain overlay и киберпанк-стилистика
- [x] Анимации (Framer Motion + GSAP)
- [x] SEO-метаданные в layout
- [x] Адаптивная вёрстка (Tailwind)

### Подготовлено, но не активно

- [ ] Three.js / WebGL эффекты (`Hero`, `TechStack`, `FloatingKeywords`)
- [ ] Шейдеры (`LiquidShader`, `GlitchShader`)
- [ ] Particle swarm, liquid background
- [ ] Реальный контент (изображения, видео проектов)
- [ ] Шрифт `--font-experimental`

### Возможные улучшения

1. **Контент** — реальные кейсы, медиа, описания проектов
2. **3D-эффекты** — решить SSR-проблемы (dynamic import с `ssr: false`)
3. **Дополнительные секции** — Process, Testimonials, Contact-форма
4. **Оптимизация** — lazy loading, SEO (Open Graph), аналитика
5. **Dev-окружение** — зафиксировать webpack в скрипте `dev`
6. **Деплой** — Vercel / статический экспорт

---

## Зависимости между компонентами

```
app/layout.tsx
  └── ClientProviders
        ├── SmoothScroll (Lenis)
        ├── MagneticCursor
        └── app/page.tsx
              ├── HeroSimple          (GSAP + Framer Motion)
              ├── FloatingKeywordsSimple (Framer Motion)
              ├── SelectedWorks       (Framer Motion, горизонтальный скролл)
              ├── AboutTeam           (Framer Motion, scroll transforms)
              ├── Manifest            (typewriter, glow)
              ├── TechStackSimple     (Framer Motion, hover)
              └── FinalCTA            (glitch-эффект)
```

---

## Выводы

**oueno-landing** — зрелый по дизайну и анимациям лендинг с чёткой модульной архитектурой. Активная версия использует CSS + Framer Motion + GSAP без тяжёлого 3D, что обеспечивает стабильную работу. WebGL-компоненты подготовлены как следующий этап развития.

Проект готов к наполнению реальным контентом и деплою. Основной технический долг — интеграция Three.js-секций и стабилизация dev-сервера на Windows.