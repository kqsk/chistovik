## Что нельзя ломать

- API-ключи — только в Windows Credential Manager (service `chistovik`, user `provider:<id>`). Не в store, не в localStorage, не открытым текстом.
- Текст пользователя не логируется на диск — кроме истории (локально, с очисткой).
- Все вызовы LLM — только в Rust. Ключи никогда не попадают в webview; никаких openai/ai SDK на фронтенде.
- Хоткей — только через `tauri-plugin-global-shortcut` (RegisterHotKey). Никаких `WH_KEYBOARD_LL`-хуков — антивирусы ругаются.
- Вставка — через `SendInput` с явным отпусканием модификаторов, не через `tauri-plugin-clipboard-manager` (не умеет delayed-render и восстановление всех форматов буфера).
- Получение текста — не только UIA: обязателен fallback через Ctrl+C.
- Палитра появляется < 100 мс после хоткея: окно создаётся заранее и скрыто. Анимации CSS-only, ≤ 200 мс, с `prefers-reduced-motion`.

## Команды

- `npm run tauri dev` — запуск
- `npm run build` — tsc + vite build
- `npm run lint` — Biome
- `npm test` — Vitest

<!-- GSD:project-start source:PROJECT.md -->
## Проект

**Чистовик (Chistovik)** — лёгкое Windows-приложение: выделил текст (или стоишь в поле ввода) → глобальный хоткей → палитра (исправить, переписать в моём стиле, улучшить, сократить, свой промпт…) → результат вставляется на место исходного. Системный аналог MaxAI / Sider. Open source, GitHub.

**Core value:** выделил → хоткей → через 1–2 секунды на том же месте исправленный текст. Мгновенно, без лишних кликов, в любом приложении.

- **Платформа:** Windows 10/11 x64.
- **Стек:** Tauri 2 (Rust + React 19/TypeScript, Vite, Tailwind 4, Zustand). Переиспользуем код Handy.
- **Производительность:** бинарник ~10 МБ, RAM в простое ~30–50 МБ. «Супербыстро, суперлегко, без лишней херни».
- **Дизайн:** гибрид Apple и Windows 11, ближе к Apple — стекло (Acrylic на палитре, Mica в настройках), мягкие тени, пружинные анимации, крупные скругления; системный акцент и тема Windows.
- **Open source:** MIT, чистая структура, CI, README RU/EN.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Что не использовать

- Electron / WPF / WinUI.
- `tauri-plugin-stronghold` (тяжёлый, UX с паролем).
- Тяжёлые UI-киты (MUI, Mantine, Radix целиком) — максимум headless-кусочки; cmdk-список пишем руками.
- framer-motion / motion в палитре, большой роутер, react-query, Redux.
- Нативные `decorations` и самописные заголовки для палитры: `decorations:false, transparent:true`, стекло — через acrylic. CSS backdrop-blur как «стекло» не работает (WebView2 не размывает рабочий стол).
- `lucide-react/dynamicIconImports` в палитре — только именованные импорты.
<!-- GSD:stack-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD

Правки файлов — через GSD: `/gsd-quick` (мелочи, доки), `/gsd-debug` (баги), `/gsd-execute-phase` (плановая работа). Напрямую — только если пользователь явно попросил.
<!-- GSD:workflow-end -->
