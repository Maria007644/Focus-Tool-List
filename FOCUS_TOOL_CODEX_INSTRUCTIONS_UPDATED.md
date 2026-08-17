# Focus Tool — подробное ТЗ для Codex

## 1. Цель проекта

Создать современный одностраничный веб‑сайт **Focus Tool** — персональный productivity dashboard, объединяющий:

- удобный To‑Do List;
- Focus Timer / Pomodoro;
- календарь;
- текущие дату и время с секундами;
- профиль пользователя;
- выбор настроения на сегодня;
- поле «О чём я сегодня думаю»;
- систему очков и мягкую геймификацию;
- дневной трекер эффективности;
- приятные мотивирующие уведомления;
- локальное хранение данных через `localStorage`;
- demo‑кнопку полного сброса данных.

Главная идея: пользователь открывает сайт и сразу видит **свой день целиком** — что сделать, над чем сейчас сфокусироваться, сколько уже выполнено и какой прогресс набран.

Сайт должен ощущаться не как «офисная таблица», а как **очень приятное, уютное, визуально цельное productivity‑приложение**, в которое хочется возвращаться.

---

# 2. Важное ограничение по данным

На данном этапе сайт работает **без backend и без авторизации**.

Все пользовательские данные хранить только в:

```js
localStorage
```

Данные должны сохраняться после:
- перезагрузки страницы;
- закрытия браузера;
- повторного открытия сайта.

Не хранить данные только в JS state.

После каждого пользовательского действия, которое меняет данные, синхронизировать состояние с `localStorage`.

---

# 3. Технический стек

Если в существующем проекте уже есть стек — использовать его.

Если проект создаётся с нуля, предпочтительно:

- React;
- Vite;
- JavaScript или TypeScript;
- CSS Modules / обычный CSS / Tailwind — выбрать один подход и не смешивать бессистемно;
- Lucide Icons или другой единый SVG icon set;
- без тяжёлых UI‑фреймворков, если они не нужны.

Для первой версии приложение должно быть полностью клиентским и нормально работать на GitHub Pages / другом статическом хостинге.

Не создавать backend.

---

# 4. Главный принцип интерфейса

Интерфейс должен быть:

- спокойным;
- уютным;
- современным;
- чистым;
- визуально дорогим;
- понятным без инструкции;
- с большим количеством воздуха;
- без визуального шума;
- без кислотных цветов;
- без «корпоративного dashboard» вида;
- без перегруженных таблиц.

## Общий стиль

Ориентир:

**cozy productivity + modern dashboard + soft gamification**

Использовать:

- мягкие скругления;
- карточки;
- небольшие тени;
- полупрозрачные поверхности при необходимости;
- спокойные фоновые оттенки;
- аккуратную типографику;
- приятные hover‑эффекты;
- мягкие появления элементов;
- выразительные, но ненавязчивые иллюстрации из предоставленного asset sheet.

---

# 5. Визуальный референс и готовые Assets

В проект вместе с этой инструкцией будут добавлены:

```text
reference.png
Assets/
```

## 5.1. `reference.png` — главный визуальный источник истины

Файл:

```text
reference.png
```

— это **основной и обязательный визуальный референс для всего интерфейса Focus Tool**.

Перед тем как писать стили и собирать UI, Codex должен **сначала найти и внимательно изучить `reference.png`**.

Нельзя проектировать внешний вид сайта независимо от референса, а затем просто добавить похожие цвета или несколько растений.

Нужно максимально точно перенести **визуальный язык референса** в рабочий интерфейс:

- общую композицию dashboard;
- пропорции колонок и карточек;
- плотность и количество воздуха;
- светлый тёплый фон;
- летнее настроение;
- зелёно‑кремовую палитру;
- тёплые жёлтые и оранжевые акценты;
- характер скруглений;
- мягкие объёмные тени;
- ощущение глубины;
- лёгкий 3D / soft illustrated look;
- стиль progress rings;
- стиль кнопок;
- стиль chips / badges;
- оформление блоков Calendar, Today, Focus Timer, Daily Efficiency и Level;
- характер декоративной зелени;
- расположение иллюстраций;
- аккуратную геймификацию;
- общий эмоциональный эффект.

Цель:

> Рабочий сайт должен выглядеть как интерактивная реализация `reference.png`, а не как стандартный SaaS dashboard, к которому потом добавили несколько зелёных картинок.

### Приоритет визуальных решений

Если эта текстовая инструкция и `reference.png` допускают несколько вариантов дизайна, для **визуального исполнения** приоритет имеет:

```text
1. reference.png
2. существующие файлы из Assets/
3. требования этой инструкции
4. собственные дизайнерские решения Codex
```

При этом функциональные требования этой инструкции имеют приоритет над изображением. Если на `reference.png` какая-либо функция не показана, но она описана в ТЗ, её всё равно нужно реализовать и визуально встроить в тот же стиль.

### Что обязательно проанализировать в `reference.png`

До создания финального CSS Codex должен определить:

1. основные фоновые цвета;
2. primary green;
3. secondary green;
4. cream / warm white surfaces;
5. yellow / orange reward accents;
6. цвет основного текста;
7. цвет secondary text;
8. радиусы карточек;
9. характер и интенсивность shadows;
10. border / inner highlight;
11. размеры основных card groups;
12. визуальную иерархию;
13. стиль больших CTA;
14. стиль вторичных кнопок;
15. оформление task rows;
16. оформление progress bars;
17. оформление circular progress;
18. расположение декоративных растений;
19. уровень визуальной насыщенности;
20. ощущение мягкого объёма.

На основе этого создать CSS design tokens.

Например:

```css
:root {
  --bg: ...;
  --surface: ...;
  --surface-soft: ...;

  --green-700: ...;
  --green-600: ...;
  --green-500: ...;
  --green-100: ...;

  --yellow: ...;
  --orange: ...;

  --text: ...;
  --text-muted: ...;

  --border: ...;

  --radius-sm: ...;
  --radius-md: ...;
  --radius-lg: ...;
  --radius-xl: ...;

  --shadow-sm: ...;
  --shadow-md: ...;
  --shadow-lg: ...;
}
```

Не подбирать случайную новую палитру, если цвета уже очевидны из `reference.png`.

---

## 5.2. Папка `Assets/`

Все иллюстративные элементы уже подготовлены и лежат в:

```text
Assets/
```

Файлы **уже разделены на отдельные изображения и переименованы**.

### Важно

Codex НЕ должен:

- искать старый asset sheet;
- нарезать один большой asset sheet;
- повторно генерировать иллюстрации;
- самостоятельно заменять готовые изображения случайными stock images;
- использовать emoji вместо предоставленных achievement assets;
- заменять персонажа случайным avatar illustration;
- рисовать сложные декоративные растения через CSS, если для них уже есть подходящий asset.

Codex должен:

1. просканировать папку `Assets/`;
2. найти перечисленные ниже файлы;
3. проверить реальные размеры и прозрачность;
4. использовать их в соответствии с назначением;
5. при необходимости оптимизировать отображение через CSS (`object-fit`, `object-position`, responsive sizing);
6. не изменять сами исходные изображения без необходимости.

---

# 5.3. Полный список готовых ассетов

## Pack 1 — Characters

```text
Assets/character_girl_laptop_01.png
Assets/character_girl_focus_01.png
Assets/character_girl_success_01.png
Assets/character_girl_break_01.png
```

### Назначение

#### `character_girl_laptop_01.png`
Основной персонаж для спокойного состояния Focus Tool.

Использовать:
- рядом с Focus Timer;
- в hero‑части focus card;
- в состоянии до запуска таймера.

#### `character_girl_focus_01.png`
Состояние концентрации.

Использовать:
- при активной focus session;
- можно мягко менять изображение при `isRunning === true`.

#### `character_girl_success_01.png`
Состояние успеха.

Использовать:
- milestone / achievement;
- после 3 выполненных задач;
- после заметного прогресса;
- в celebratory toast.

#### `character_girl_break_01.png`
Состояние отдыха.

Использовать:
- Short Break;
- Long Break;
- paused/rest state, если это визуально уместно.

### Важно

Не показывать одновременно несколько крупных персонажей на dashboard.

Основная схема:

```text
Focus idle   → character_girl_laptop_01
Focus active → character_girl_focus_01
Achievement  → character_girl_success_01
Break        → character_girl_break_01
```

---

## Pack 2 — Plants & Greenery

```text
Assets/plant_potted_monstera_01.png
Assets/plant_potted_fern_01.png
Assets/plant_potted_pothos_01.png
Assets/plant_potted_succulent_01.png
Assets/plant_potted_tall_leafy_01.png
Assets/plant_hanging_vine_01.png
Assets/decor_large_leaves_left_01.png
Assets/decor_leaf_branch_right_01.png
```

### Назначение

#### `plant_potted_monstera_01.png`
Средняя / крупная декоративная зелень.

Подходит:
- нижний угол dashboard;
- profile / stats area;
- desktop decorative layer.

#### `plant_potted_fern_01.png`
Более воздушное растение.

Подходит:
- Calendar;
- Today;
- secondary decoration.

#### `plant_potted_pothos_01.png`
Мягкое объёмное растение с ниспадающими листьями.

Подходит:
- profile;
- lower corners;
- card edge composition.

#### `plant_potted_succulent_01.png`
Небольшой компактный asset.

Подходит:
- Focus Tool;
- Calendar;
- маленькие пустые пространства;
- bottom corners.

#### `plant_potted_tall_leafy_01.png`
Вертикальная композиция.

Подходит:
- боковые области desktop;
- крупный декоративный угол;
- пространство рядом со Stats.

#### `plant_hanging_vine_01.png`
Свисающая зелень.

Подходит:
- верхний край Focus card;
- верхний правый/левый угол;
- отдельный decorative layer.

#### `decor_large_leaves_left_01.png`
Крупная зелёная композиция для левой границы интерфейса.

Использовать очень близко к принципу, показанному на `reference.png`.

Можно частично выводить за пределы основного content container.

#### `decor_leaf_branch_right_01.png`
Листья для правого края.

Подходит:
- Daily Efficiency;
- Level;
- right-side edge decoration.

### Важно

Декоративные растения:
- не должны перекрывать controls;
- не должны мешать чтению;
- могут слегка выходить за границы cards;
- могут иметь `pointer-events: none`;
- должны масштабироваться responsive;
- на mobile часть крупных декоративных растений можно скрывать.

---

## Pack 3 — Flowers & Summer Decor

```text
Assets/decor_daisy_cluster_01.png
Assets/decor_summer_flowers_01.png
Assets/decor_leaf_sprig_01.png
Assets/decor_butterfly_01.png
Assets/decor_butterfly_02.png
Assets/decor_lemon_01.png
```

### Назначение

#### `decor_daisy_cluster_01.png`
Ромашки / летняя цветочная группа.

Подходит:
- Calendar bottom;
- achievement;
- empty state;
- небольшие декоративные зоны.

#### `decor_summer_flowers_01.png`
Более яркая летняя композиция.

Использовать точечно:
- congratulations;
- Today;
- около seasonal illustration.

#### `decor_leaf_sprig_01.png`
Универсальная небольшая веточка.

Подходит:
- Efficiency ring;
- badge;
- Level;
- card corner.

#### `decor_butterfly_01.png`
#### `decor_butterfly_02.png`

Небольшие живые акценты.

Использовать очень умеренно:
- Today hero;
- achievement;
- summer background.

Не размещать бабочек по всему интерфейсу.

#### `decor_lemon_01.png`
Летний акцент.

Подходит:
- Focus break;
- thought card;
- small summer decoration.

Не использовать как системную UI‑иконку.

---

## Pack 4 — Background Compositions

```text
Assets/scene_today_summer_landscape_01.png
Assets/scene_calendar_plants_01.png
Assets/scene_focus_window_greenery_01.png
Assets/scene_focus_desk_greenery_01.png
```

### Назначение

#### `scene_today_summer_landscape_01.png`
Главный горизонтальный летний фон для верхней части блока Today.

Использовать:
- как background / decorative image;
- с текстом и UI поверх;
- с хорошим контрастом;
- не растягивать с искажением.

Рекомендуемый подход:

```css
background-size: cover;
background-position: center;
```

или отдельный absolutely positioned `<img>`.

#### `scene_calendar_plants_01.png`
Нижняя декоративная композиция для Calendar.

Календарная сетка должна оставаться HTML/CSS.

Сам asset — только декор.

#### `scene_focus_window_greenery_01.png`
Светлая летняя композиция с окном и зеленью.

Использовать:
- внутри / позади Focus Tool;
- как ambient background;
- при условии, что timer и controls остаются хорошо читаемыми.

#### `scene_focus_desk_greenery_01.png`
Летнее рабочее место.

Использовать:
- как альтернативный / secondary background;
- в Focus Tool;
- в breakpoint/layout, где это выглядит лучше;
- либо как background для break state.

### Важно

Не показывать все четыре scene assets одновременно.

Они нужны для создания глубины и атмосферы, а не для превращения dashboard в collage.

---

## Pack 5 — Achievements

```text
Assets/achievement_trophy_01.png
Assets/achievement_star_01.png
Assets/achievement_leaf_wreath_01.png
Assets/achievement_confetti_01.png
```

### Назначение

#### `achievement_trophy_01.png`
Главный milestone asset.

Использовать:
- после выполнения 3 задач;
- в achievement toast;
- в крупном milestone state.

#### `achievement_star_01.png`
Points / Level / achievement accent.

Подходит:
- level up;
- reward;
- points milestone.

#### `achievement_leaf_wreath_01.png`
Более спокойная награда.

Подходит:
- Level;
- weekly / future achievement;
- profile progress.

#### `achievement_confetti_01.png`
Декоративный celebratory overlay.

Использовать:
- поверх achievement toast;
- кратковременно;
- с `pointer-events: none`;
- не оставлять постоянно на экране.

При `prefers-reduced-motion: reduce` не анимировать confetti.

---

# 5.4. Какие элементы НЕ брать из Assets

Следующие элементы должны быть реализованы через HTML/CSS/SVG icon set:

- кнопки;
- card backgrounds;
- shadows;
- borders;
- calendar grid;
- task rows;
- checkbox;
- tabs;
- chips;
- priority badges;
- focus timer ring;
- efficiency ring;
- progress bars;
- tooltip;
- modal;
- dropdown;
- inputs;
- textarea;
- points badge container;
- date/time;
- responsive layout.

UI‑иконки брать из одного icon set, предпочтительно Lucide:

```text
Play
Pause
RotateCcw
Check
Plus
Trash2
Pencil
MoreHorizontal
CalendarDays
Clock3
UserRound
Settings
Bell
ChevronLeft
ChevronRight
```

Не генерировать для них PNG.

---

# 5.5. Правила использования ассетов

## 1. Не перегружать

Даже несмотря на большое количество готовых файлов, не нужно показать их все одновременно.

В desktop viewport желательно:
- 1 крупный персонаж;
- 1 scene background;
- 2–4 растительных акцента;
- 0–2 мелких летних декора;
- achievement assets только в момент события.

## 2. UI всегда выше декора

Все интерактивные controls должны иметь:
- нормальный contrast;
- чёткую кликабельную область;
- высокий `z-index` относительно decoration.

Decor layers:

```css
pointer-events: none;
user-select: none;
```

где это уместно.

## 3. Не использовать случайную прозрачность

Не делать иллюстрации почти невидимыми только потому, что они декоративные.

Лучше:
- уменьшить размер;
- сместить;
- обрезать через overflow;
- использовать часть композиции.

## 4. Сохранять объём

Референс имеет мягкое 3D‑ощущение.

Поэтому:
- карточки должны иметь мягкие тени;
- CTA могут иметь лёгкий inner highlight;
- progress elements должны ощущаться чуть объёмными;
- illustrated assets не должны конфликтовать с абсолютно плоским Material UI.

Но не превращать сайт в skeuomorphism.

## 5. Responsive

Desktop:
- использовать декоративные assets полноценно.

Tablet:
- уменьшить количество secondary decoration.

Mobile:
- оставить персонажа / 1–2 маленьких декоративных элемента;
- скрыть большие боковые листья, если они занимают полезную площадь.

---

# 5.6. Визуальная цель

Основная формула:

```text
warm cream surfaces
+ fresh summer green
+ sunlight
+ subtle yellow/orange accents
+ soft 3D depth
+ plants
+ one friendly character
+ clean productivity UI
```

Результат должен ощущаться:

- летним;
- светлым;
- свежим;
- уютным;
- мотивирующим;
- живым;
- немного игровым;
- но всё ещё взрослым и функциональным.

Не уходить в:
- детский интерфейс;
- яркий cartoon game;
- generic SaaS;
- холодный corporate dashboard;
- dark mode;
- neon;
- тяжёлый glassmorphism.

---

# 5.7. Проверка визуала перед завершением

Перед завершением задачи Codex должен открыть сайт рядом с:

```text
reference.png
```

и проверить:

- [ ] узнаётся ли композиция референса;
- [ ] совпадает ли общее летнее настроение;
- [ ] достаточно ли зелени;
- [ ] не стало ли зелени слишком много;
- [ ] есть ли мягкая глубина;
- [ ] похожи ли proportions / spacing;
- [ ] Focus Tool является визуальным hero;
- [ ] Today остаётся главным рабочим блоком;
- [ ] Calendar не выглядит отдельным сторонним widget;
- [ ] decorative assets интегрированы, а не просто «наклеены» сверху;
- [ ] все картинки из `Assets/` используются только там, где они улучшают интерфейс;
- [ ] интерфейс остаётся удобным;
- [ ] текст хорошо читается;
- [ ] кнопки не перекрыты;
- [ ] mobile остаётся чистым и функциональным.

Если сайт технически работает, но визуально заметно ушёл от `reference.png`, задача по дизайну **не считается завершённой**.

---

# 6. Layout приложения

Desktop‑версия — основной приоритет.

Рекомендуемая структура:

```text
┌──────────────────────────────────────────────────────────────┐
│ Header                                                       │
│ Logo / Focus Tool | Date + Live Clock | Points | Profile    │
├───────────────┬───────────────────────────┬──────────────────┤
│ Left column   │ Main column               │ Right column     │
│               │                           │                  │
│ Calendar      │ Today / To‑Do             │ Focus Tool       │
│ Profile       │                           │                  │
│ Mood          │ Task list                 │ Daily progress   │
│ Thought       │ Add task                  │ Stats            │
└───────────────┴───────────────────────────┴──────────────────┘
```

Это направление, а не жёсткая сетка.

Если референс предполагает более удачную композицию — адаптировать layout под него.

---

# 7. Header

В верхней части интерфейса разместить:

### Слева
- логотип / название **Focus Tool**;
- маленький аккуратный декоративный asset.

### По центру или ближе к правой части
Сегодняшняя дата.

Формат, например:

```text
Monday, August 17
```

или

```text
17 August 2026
```

Выбрать тот вариант, который лучше подходит дизайну.

### Live Clock

Часы должны обновляться каждую секунду.

Формат:

```text
10:24:37
```

Обязательно показывать секунды.

Использовать время устройства пользователя:

```js
new Date()
```

Не хардкодить timezone.

### Очки

Плашка:

```text
⭐ 340 pts
```

или визуально близкий вариант.

При изменении количества очков значение должно приятно анимироваться.

### Profile button

Круглая кнопка / аватар.

По клику открывается окно профиля.

---

# 8. Профиль пользователя

Профиль должен открываться:

- в modal;
- side panel;
- либо красивом popover.

Выбрать вариант, который лучше соответствует референсу.

## Поля профиля

### Имя

Поле:

```text
Your name
```

Пользователь может ввести или изменить имя.

После сохранения имя использовать в интерфейсе, например:

```text
Good morning, Anna
```

Не требовать регистрацию.

---

# 9. Настроение сегодня

В профиле или отдельной карточке разместить:

```text
How are you feeling today?
```

или русский/английский вариант в зависимости от языка интерфейса.

В демо предпочтительно сделать весь UI на английском, если референс не требует другого.

Предложить 5 настроений:

- Great
- Good
- Okay
- Tired
- Stressed

Каждому настроению — понятная иконка/emoji/asset.

Пример:

```text
😄 Great
🙂 Good
😐 Okay
😴 Tired
😵 Stressed
```

Выбранное настроение:
- визуально выделяется;
- сохраняется в `localStorage`;
- относится к текущей дате.

На следующий день поле должно быть готово к новому выбору, но исторические данные можно сохранить для статистики будущей версии.

---

# 10. Поле «О чём я сегодня думаю»

В профиле или dashboard разместить небольшое textarea:

```text
What’s on my mind today?
```

или:

```text
What am I thinking about today?
```

Рекомендуемый вариант:

**What’s on my mind today?**

Пользователь может записать короткую заметку.

Требования:

- textarea;
- autosave;
- данные сохраняются локально;
- заметка относится к текущей дате;
- max length ориентировочно 280–500 символов;
- отображать небольшой character counter только если это не портит интерфейс.

Autosave можно делать:
- сразу после изменения с debounce 300–500 ms;
- либо при blur.

Не заставлять нажимать отдельную кнопку Save после каждой правки.

---

# 11. To‑Do List — одна из главных частей сайта

To‑Do List должен быть максимально удобным.

## Добавление задачи

Поле:

```text
Add a task...
```

Рядом кнопка:

```text
+
```

или кнопка с понятной иконкой.

Enter также должен добавлять задачу.

Пустую задачу добавлять нельзя.

---

# 12. Структура задачи

Каждая задача содержит:

```ts
{
  id: string,
  title: string,
  completed: boolean,
  createdAt: string,
  completedAt: string | null,
  date: string,
  priority: "low" | "medium" | "high",
  focusMinutes: number
}
```

Можно добавить дополнительные поля, если они реально используются.

---

# 13. Карточка задачи

В каждой task row показать:

- checkbox;
- название;
- priority indicator;
- кнопку запуска Focus session для этой задачи;
- edit;
- delete.

Не выводить 5 огромных кнопок одновременно.

Вторичные действия можно спрятать:
- в `...`;
- либо показывать на hover.

## Иконки

Использовать понятные SVG‑иконки:

- Play — начать focus session;
- Pencil — edit;
- Trash — delete;
- MoreHorizontal — дополнительные действия;
- Check — done.

Не использовать emoji вместо системных UI‑иконок, если это нарушает визуальную цельность.

---

# 14. Приоритет задач

Добавить 3 уровня:

- Low;
- Medium;
- High.

Визуально обозначать небольшим цветным marker / chip.

Приоритет не должен превращать список в радугу.

---

# 15. Завершение задачи

Когда пользователь отмечает задачу выполненной:

1. поставить `completed = true`;
2. записать `completedAt`;
3. начислить очки;
4. обновить дневную статистику;
5. показать небольшую micro‑animation;
6. сохранить состояние в `localStorage`.

Задача не должна мгновенно исчезать — пользователь должен увидеть feedback.

Например:

- checkbox мягко превращается в check;
- текст слегка fade;
- появляется маленький `+10`;
- после этого задача остаётся в секции Completed или опускается вниз.

---

# 16. Отмена выполнения задачи

Если completed task снова сделать active:

- вернуть `completed = false`;
- убрать ранее начисленные за неё очки;
- обновить statistics;
- не допускать бесконечного набивания очков через toggle.

Для этого reward должен быть связан с уникальной задачей.

---

# 17. Удаление задачи

По нажатию Delete не удалять мгновенно.

Показать небольшой confirmation popover:

```text
Delete this task?
Cancel | Delete
```

Для demo можно сделать и Undo toast после удаления.

---

# 18. Фильтры задач

Добавить компактные tabs/chips:

```text
All
Active
Completed
```

Дополнительно можно сделать:

```text
High priority
```

Но не перегружать интерфейс.

---

# 19. Empty State

Если задач нет, не оставлять пустой прямоугольник.

Показать:

- небольшой asset/illustration;
- фразу вроде:

```text
Nothing here yet.
Add one small task to get started.
```

---

# 20. Focus Tool

Focus Tool — вторая ключевая часть приложения.

Не делать его маленьким второстепенным timer widget.

Он должен быть визуально заметным и удобным.

---

# 21. Основной режим Focus Timer

По умолчанию:

```text
25:00
```

Кнопки:

- Start;
- Pause;
- Reset.

После запуска:

```text
Start → Pause
```

Не оставлять одновременно Start и Pause активными.

---

# 22. Presets

Добавить быстрые пресеты:

```text
15 min
25 min
45 min
60 min
```

Опционально:

```text
Custom
```

Если Custom:
- пользователь выбирает минуты;
- разумный диапазон: 1–180 минут.

---

# 23. Focus + Break

Рекомендуемый режим:

```text
Focus
Short Break
Long Break
```

Default:

```text
Focus: 25 min
Short Break: 5 min
Long Break: 15 min
```

Пользователь должен иметь возможность запускать просто Focus без обязательного Pomodoro‑цикла.

Не заставлять автоматически переходить к следующему режиму без понятной настройки.

---

# 24. Привязка Focus Session к задаче

Очень важная функция.

Перед запуском focus session пользователь может выбрать:

```text
What are you focusing on?
```

Dropdown / task picker со всеми active tasks.

Также можно запустить timer непосредственно из task card — тогда задача выбирается автоматически.

Это позволяет считать:

```text
focusMinutes
```

для каждой задачи.

---

# 25. Состояние Focus Timer

Timer должен корректно переживать:

- переключение вкладок;
- background;
- перезагрузку страницы.

НЕ считать секунды только через:

```js
setInterval(() => remaining--)
```

Потому что вкладки браузера throttling'ятся.

Нужно хранить:

```ts
{
  isRunning: true,
  startedAt: timestamp,
  endAt: timestamp,
  durationSeconds: 1500,
  taskId: "...",
  mode: "focus"
}
```

Remaining time вычислять через:

```js
endAt - Date.now()
```

При reload восстанавливать timer из `localStorage`.

---

# 26. Завершённая Focus Session

Сессия считается завершённой только когда timer реально дошёл до 0.

После завершения:

1. записать focus session;
2. начислить очки;
3. увеличить количество focus sessions за день;
4. увеличить focus minutes;
5. обновить efficiency tracker;
6. показать приятное notification;
7. сохранить данные.

Если пользователь нажал Reset до конца:
- награду не давать.

Если Pause:
- сохранить состояние.

---

# 27. История Focus Sessions

Хранить минимум:

```ts
{
  id: string,
  date: "YYYY-MM-DD",
  startedAt: string,
  completedAt: string,
  durationMinutes: number,
  taskId: string | null
}
```

На dashboard достаточно показать:

```text
Focus today
3 sessions
75 min
```

Полную историю можно пока не выводить.

---

# 28. Геймификация

Геймификация должна быть мягкой.

Не делать приложение похожим на мобильную F2P‑игру.

Не использовать:
- агрессивные streak warnings;
- красные punishment‑сообщения;
- «ты потерял серию»;
- минусовые очки за плохой день.

Цель — поощрение прогресса.

---

# 29. Система очков

Рекомендуемая базовая система:

### Task completed

```text
+10 points
```

### High priority task completed

Дополнительный бонус:

```text
+5 points
```

Итого high priority:

```text
15 points
```

### Focus session completed

```text
+1 point за каждые 5 полных минут
```

Минимум:

```text
+3 points
```

Например:

```text
15 min → +3
25 min → +5
45 min → +9
60 min → +12
```

Так пользователь не получает одинаковое количество очков за 15 и 60 минут.

---

# 30. Защита от повторного начисления

Не допускать:

```text
complete → undo → complete → undo
```

для бесконечного набивания points.

Для completed task хранить:

```ts
rewardGranted: boolean
```

или отдельный reward ledger.

Лучший вариант — единый журнал:

```ts
rewards: [
  {
    id: "...",
    type: "task_complete",
    sourceId: "task-id",
    points: 10,
    createdAt: "..."
  }
]
```

Перед начислением проверять, нет ли reward с таким:

```text
type + sourceId
```

При undo задачи соответствующую награду можно удалить.

---

# 31. Levels

Добавить простые уровни, чтобы points имели смысл.

Например:

```text
Level 1 — Starter      0–99
Level 2 — Getting Flow 100–249
Level 3 — Focused      250–499
Level 4 — Momentum     500–899
Level 5 — Deep Focus   900+
```

В UI показать:

```text
Level 3 · Focused
340 / 500 pts
```

и progress bar.

Не создавать 50 уровней.

---

# 32. Daily Efficiency Tracker

На dashboard должна быть карточка:

```text
Today’s efficiency
```

Показатель в процентах:

```text
72%
```

и progress ring / circular progress / elegant bar.

## Формула

Нужна простая и понятная формула.

Предлагаемый вариант:

```text
Task Score = min(completedTasks / 5, 1) × 60

Focus Score = min(focusMinutes / 100, 1) × 40

Efficiency = round(Task Score + Focus Score)
```

Итого максимум:

```text
100%
```

Почему:
- задачи дают 60%;
- focus time даёт 40%;
- не нужно выполнить десятки задач для хорошего результата.

Если пользователь выполнил:
- 3 задачи;
- 50 минут focus;

то:

```text
Task score = 36
Focus score = 20
Efficiency = 56%
```

Значение всегда рассчитывать из фактических данных, а не хранить как отдельную истину.

---

# 33. Дополнительные показатели Today

Рядом с efficiency удобно показать 3 маленьких stats:

```text
Tasks done
3

Focus
75 min

Sessions
3
```

Это лучше воспринимается, чем один абстрактный процент.

---

# 34. Поздравление за 3 задачи

Когда пользователь **впервые за текущий день** выполнил 3 задачи:

показать celebratory notification.

Триггер:

```js
previousCompletedToday < 3 && currentCompletedToday >= 3
```

Notification показывать только один раз в день.

Хранить:

```ts
dailyAchievements: {
  "2026-08-17": {
    threeTasksShown: true
  }
}
```

---

# 35. Визуал congratulations

Не использовать агрессивный fullscreen popup.

Предпочтительно:

- красивый toast/card;
- маленькие particles/sparkles;
- asset character;
- лёгкий scale animation;
- исчезновение через 4–6 секунд;
- пользователь может закрыть вручную.

Пример:

```text
✨ Three tasks done!
You’re building momentum today.
```

---

# 36. 30 случайных поощрений

Каждый раз при достижении отметки 3 completed tasks выбирать случайную фразу.

Использовать массив:

```js
const encouragements = [
  "Three tasks done — you’re on a roll!",
  "Look at that momentum. Keep it going!",
  "Three wins already. Nice work!",
  "You’re making today count.",
  "That’s three things off your mind.",
  "Tiny wins add up — and you’ve got three.",
  "Your future self is going to love this.",
  "Progress looks good on you.",
  "Three tasks down. That deserves a little victory moment.",
  "You showed up, and it’s working.",
  "A productive streak is taking shape.",
  "You’re turning plans into progress.",
  "Three completed tasks — solid work.",
  "One task at a time really does work.",
  "Momentum unlocked.",
  "You’re doing better than your morning to-do list expected.",
  "Three checkmarks. Very satisfying.",
  "Your list is getting lighter.",
  "You came, you focused, you checked things off.",
  "That’s a very respectable collection of checkmarks.",
  "Three tasks finished — keep the good rhythm.",
  "Your productivity meter approves.",
  "You’re officially in get-things-done mode.",
  "Nice! Three tasks are already history.",
  "Today is moving in the right direction.",
  "You just made the day a little easier.",
  "Three tasks completed. No dramatic montage required.",
  "That’s real progress, not just busywork.",
  "Good pace. Keep some energy for yourself too.",
  "Three wins collected. Well played."
];
```

Не показывать две одинаковые фразы подряд, если возможно.

---

# 37. Calendar

Добавить компактный календарь.

Он не должен занимать половину страницы.

Для первой версии:

- текущий месяц;
- предыдущий/следующий месяц;
- highlight сегодняшнего дня;
- день с выполненными задачами может иметь маленькую точку;
- выбранная дата визуально выделяется.

## Поведение

По умолчанию выбран сегодня.

Если пользователь кликает дату:
- To‑Do List показывает задачи выбранного дня;
- можно добавлять задачи на выбранную дату;
- profile mood/thought не обязательно переключать вместе с задачами — mood и thought можно оставить «today only», чтобы UX не путался.

Добавить кнопку:

```text
Today
```

для быстрого возврата к текущему дню.

---

# 38. Задачи на будущие даты

Task должна иметь:

```ts
date: "YYYY-MM-DD"
```

При добавлении:
- если пользователь выбрал дату в календаре — создавать задачу на неё;
- иначе — на сегодня.

В списке показывать заголовок выбранной даты:

```text
Today
Tomorrow
Monday, Aug 24
```

---

# 39. Дата и смена дня

Приложение должно понимать смену календарного дня без обязательного reload.

Раз в минуту или при `visibilitychange` проверить:

```js
getTodayKey()
```

Если дата изменилась:
- обновить Today;
- сбросить daily UI state;
- mood/thought загрузить для новой даты;
- daily achievements начать заново.

---

# 40. Local Storage — рекомендуемая архитектура

Не создавать десятки независимых ключей.

Использовать один versioned root object.

Ключ:

```text
focusTool:v1
```

Пример:

```json
{
  "version": 1,
  "profile": {
    "name": "",
    "avatar": null
  },
  "daily": {
    "2026-08-17": {
      "mood": "good",
      "thought": "Finish the lesson materials",
      "threeTasksShown": false
    }
  },
  "tasks": [],
  "focusSessions": [],
  "rewards": [],
  "timer": {
    "mode": "focus",
    "durationSeconds": 1500,
    "remainingSeconds": 1500,
    "isRunning": false,
    "startedAt": null,
    "endAt": null,
    "taskId": null
  },
  "settings": {
    "focusMinutes": 25,
    "shortBreakMinutes": 5,
    "longBreakMinutes": 15,
    "soundEnabled": true
  }
}
```

---

# 41. Storage helper

Создать отдельный модуль:

```text
storage.js
```

или:

```text
storage.ts
```

Функции:

```js
loadAppState()
saveAppState(state)
resetAppState()
migrateAppState(rawState)
```

Добавить `try/catch`.

Если localStorage повреждён:
- приложение не должно падать;
- восстановить default state;
- можно сделать backup broken value в console только для development.

---

# 42. Версионирование данных

Обязательно поле:

```text
version
```

Сейчас:

```text
1
```

Даже если migrations пока одна.

Это позволит позже менять структуру данных без поломки данных пользователей.

---

# 43. Reset Demo

Поскольку пока это demo, на сайте должна быть кнопка:

```text
Reset demo
```

Лучшее место:
- Settings;
- Profile;
- маленькая secondary button внизу modal.

Не делать её ярко‑красной постоянно.

По нажатию:

```text
Reset all demo data?
This will remove tasks, points, focus history and profile data.
```

Кнопки:

```text
Cancel
Reset
```

Только после подтверждения:

```js
localStorage.removeItem("focusTool:v1")
```

затем восстановить default state.

Не использовать:

```js
localStorage.clear()
```

чтобы случайно не удалить данные других приложений на том же origin.

---

# 44. Demo Seed Data

Для красивой демонстрации можно предусмотреть:

```js
const DEMO_MODE = true;
```

Если localStorage пустой, допустимо создать 2–4 demo tasks.

Например:

```text
Reply to emails
Finish presentation
20 min reading
Plan tomorrow
```

Но пользователь должен легко удалить их.

Если demo content мешает референсу — можно оставить empty state.

---

# 45. Notifications внутри сайта

Использовать собственные toast notifications.

Примеры:

```text
Task completed · +10 pts
Focus session complete · +5 pts
Task deleted
Welcome back, Anna
```

Toast:
- не блокирует интерфейс;
- появляется в одном и том же месте;
- не перекрывает важные кнопки;
- исчезает через 3–5 секунд;
- имеет dismiss.

---

# 46. Browser Notifications

На первой версии НЕ требовать permission на browser notifications при загрузке.

Это раздражает.

Если хочется добавить возможность:
- только через Settings;
- пользователь сам нажимает `Enable notifications`.

Но это optional.

Главные уведомления сделать внутри интерфейса.

---

# 47. Motion Design

Очень важный пункт.

Сайт должен ощущаться живым, но не «скакать».

## Использовать короткие microinteractions

Примерные durations:

```css
--motion-fast: 140ms;
--motion-normal: 220ms;
--motion-slow: 350ms;
```

## Hover

Карточки:

```text
translateY(-1px / -2px)
```

и мягкое изменение тени.

Не делать большие прыжки.

## Button press

```text
scale(0.97–0.99)
```

на короткое время.

## Modal

```text
opacity 0 → 1
transform translateY(8px) scale(.98) → normal
```

## Task complete

- checkbox check animation;
- title opacity;
- `+10 pts` small floating label;
- progress bar smoothly updates.

## Level / progress

Использовать CSS transition для width/transform.

---

# 48. Accessibility motion

Обязательно:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Если есть декоративные particles — отключать их.

---

# 49. Типографика

Использовать максимум 1–2 семейства шрифтов.

Предпочтение:
- современный sans;
- хорошо читаемый;
- дружелюбный, но не детский.

Не использовать 5 разных font weights в одной карточке.

Иерархия:

```text
Page title
Section title
Card title
Body
Secondary
Caption
```

---

# 50. Цветовая система

Финальные цвета определить после анализа `reference.png`. Не придумывать независимую палитру, если визуальный референс уже задаёт её.

До этого использовать CSS variables:

```css
:root {
  --bg: ...;
  --surface: ...;
  --surface-soft: ...;
  --text: ...;
  --text-muted: ...;
  --primary: ...;
  --primary-soft: ...;
  --border: ...;
  --success: ...;
  --danger: ...;
  --shadow: ...;
}
```

Не размазывать hex‑цвета по всему CSS.

---

# 51. Иконки

Все интерфейсные иконки должны быть из одного набора.

Предпочтительно Lucide.

Примеры:

```text
CalendarDays
Clock3
Timer
Play
Pause
RotateCcw
Check
Plus
Trash2
Pencil
MoreHorizontal
UserRound
Sparkles
Trophy
Target
ChevronLeft
ChevronRight
Settings
```

Готовые изображения из `Assets/` использовать для иллюстраций и декоративных элементов, а не вместо системных UI‑иконок.

---

# 52. Кнопки

Сделать систему button variants:

```text
Primary
Secondary
Ghost
Icon
Danger
```

Primary button не должен встречаться 10 раз на одном экране.

На каждом экране должен быть понятен главный action.

Кнопки:
- удобные;
- с hover;
- focus-visible;
- disabled state;
- минимум около 40–44 px по высоте для важных controls.

---

# 53. Tooltips

Для icon‑only buttons обязательны:
- `aria-label`;
- tooltip на hover/focus.

Например:

```html
<button aria-label="Delete task">
```

---

# 54. Keyboard UX

Обязательная база:

- Enter — добавить задачу;
- Space/Enter — toggle checkbox;
- Esc — закрыть modal;
- Tab — нормальный порядок;
- focus ring не убирать;
- все действия доступны без мыши.

---

# 55. Responsive Design

Desktop — приоритет, но сайт не должен ломаться на mobile.

## Desktop

3‑column / asymmetric dashboard.

## Tablet

2 columns.

## Mobile

1 column:

```text
Header
Today
Focus
Tasks
Stats
Calendar
Profile
```

На маленьком экране:
- не делать горизонтальный scroll;
- calendar адаптировать;
- modal превращать в bottom sheet при необходимости;
- task actions не должны вылезать за экран.

---

# 56. Компонентная структура

Пример:

```text
src/
  components/
    Header/
    LiveClock/
    PointsBadge/
    Calendar/
    Todo/
      TodoPanel
      TaskInput
      TaskItem
      TaskFilters
      EmptyTasks
    Focus/
      FocusTimer
      TimerPresets
      TaskPicker
    Profile/
      ProfileModal
      MoodPicker
      DailyThought
    Stats/
      EfficiencyCard
      DailyStats
      LevelProgress
    Feedback/
      Toast
      AchievementToast
      ConfirmDialog
  hooks/
    useLocalStorageState
    useLiveClock
    useFocusTimer
    useDailyStats
  utils/
    date
    storage
    points
    efficiency
  data/
    encouragements
  assets/
```

Не обязательно копировать структуру буквально, но код должен быть логично разделён.

---

# 57. Никакого giant App.jsx

Не складывать в `App.jsx`:
- timer logic;
- calendar logic;
- task CRUD;
- localStorage;
- reward calculation;
- modal;
- notifications.

`App` отвечает за composition.

Логику вынести в hooks/utils.

---

# 58. Derived Data

Следующие значения не хранить независимо, если их можно рассчитать:

```text
completedTasksToday
focusMinutesToday
focusSessionsToday
efficiency
currentLevel
levelProgress
```

Рассчитывать из:
- tasks;
- sessions;
- rewards.

Это уменьшает вероятность рассинхронизации.

---

# 59. Даты

Создать helper:

```js
getLocalDateKey(date = new Date())
```

Формат:

```text
YYYY-MM-DD
```

Важно: не использовать бездумно:

```js
new Date().toISOString().slice(0, 10)
```

для определения локального дня, потому что `toISOString()` работает в UTC и около полуночи может дать другую дату.

Формировать local date key из local year/month/day.

---

# 60. Timer sound

После завершения focus session допустим очень мягкий звук.

Требования:

- не запускать звук при первом load;
- пользователь должен уже взаимодействовать со страницей;
- добавить setting sound on/off;
- не использовать резкий alarm.

Если audio asset отсутствует — сделать функцию так, чтобы звук легко добавить позже.

---

# 61. Статус активной Focus Session

Если timer запущен, визуально показать, что сайт находится в focus mode.

Например:
- focus card получает subtle glow;
- выбранная task highlighted;
- маленький индикатор в header:

```text
● Focusing
```

Не менять весь интерфейс на красный/яркий.

---

# 62. Page title

Во время focus session желательно менять browser tab title:

```text
24:18 · Focus Tool
```

Когда timer не активен:

```text
Focus Tool
```

---

# 63. Полезная UX‑деталь: одна главная задача

Добавить возможность сделать task текущей focus task.

Например:

```text
Focus on this
```

После выбора task отображать её над timer:

```text
Focusing on
Finish presentation
```

Это связывает To‑Do и Focus Tool в один workflow.

---

# 64. Не делать приложение слишком игровым

Геймификация должна усиливать productivity, а не отвлекать.

Поэтому НЕ делать в первой версии:
- виртуальный магазин;
- монеты + кристаллы;
- loot boxes;
- сложные achievements;
- avatar customization;
- leaderboard;
- 10 видов валюты.

Достаточно:

```text
points
level
daily efficiency
milestone notification
```

---

# 65. UX principles, которые нужно соблюдать

## Visibility of system status

После любого действия пользователь видит результат.

Пример:

```text
Task completed → check + points + stats update
```

## Immediate feedback

Клик не должен ощущаться «мертвым».

## Recognition over recall

Использовать понятные кнопки и подписи.

## Progressive disclosure

Редкие действия прятать в меню, а не показывать всё сразу.

---

# 66. Анимации при загрузке страницы

При первом render:

- dashboard не должен вылетать десятком отдельных элементов;
- можно сделать мягкий stagger только основных карточек;
- duration небольшой;
- максимум 300–500 ms для общей композиции.

После этого интерфейс должен быть спокойным.

---

# 67. Skeleton / loading

Backend нет, поэтому fake loading screens не нужны.

Не показывать loader ради loader.

`localStorage` читается моментально.

---

# 68. Error handling

Обработать минимум:

- localStorage недоступен;
- JSON повреждён;
- invalid task data;
- timer с устаревшим `endAt`;
- selected task удалён во время paused timer.

Приложение не должно становиться blank screen.

---

# 69. Refresh во время timer

Пример ожидаемого поведения:

1. пользователь запускает 25:00;
2. через 7 минут обновляет страницу;
3. timer должен показать примерно 18:00;
4. session продолжается;
5. points не начисляются повторно.

---

# 70. Timer завершился, пока вкладка закрыта

Если пользователь вернулся после `endAt`:

- определить, что focus session закончилась;
- создать completed session один раз;
- начислить reward один раз;
- timer показать 00:00 или reset state;
- показать notification при возвращении.

Использовать уникальный session/timer cycle ID для защиты от duplicates.

---

# 71. Доступность

Минимум:

- semantic buttons;
- `aria-label` для icon buttons;
- visible focus;
- labels для inputs;
- достаточный contrast;
- не полагаться только на цвет;
- modal focus trap;
- Esc closes modal;
- `prefers-reduced-motion`;
- headings в логичном порядке.

---

# 72. Contrast

Текст secondary не делать слишком светло‑серым.

Особенно:
- даты;
- task metadata;
- placeholder;
- timer mode.

Красивый дизайн не должен снижать читаемость.

---

# 73. Нежелательные решения

Не делать:

- огромные gradients на каждой карточке;
- glassmorphism поверх всего;
- слишком много blur;
- neon glow;
- бесконечные floating animations;
- bounce на каждом hover;
- emoji вместо всех icons;
- мелкий текст;
- 15 разных карточек с одинаковым visual weight;
- длинную sidebar с ненужной навигацией;
- mobile hamburger menu, если в приложении одна страница.

---

# 74. Acceptance Criteria — To‑Do

Считать To‑Do готовым, если:

- [ ] можно создать task;
- [ ] Enter создаёт task;
- [ ] task сохраняется после reload;
- [ ] можно edit;
- [ ] можно delete;
- [ ] можно complete;
- [ ] undo complete работает;
- [ ] points не дублируются;
- [ ] задачи фильтруются;
- [ ] задачи принадлежат выбранной дате;
- [ ] Calendar меняет date context;
- [ ] task можно привязать к Focus Tool.

---

# 75. Acceptance Criteria — Focus Tool

- [ ] default timer 25 min;
- [ ] presets работают;
- [ ] Start;
- [ ] Pause;
- [ ] Reset;
- [ ] timer корректен в background;
- [ ] timer восстанавливается после reload;
- [ ] session можно связать с task;
- [ ] завершённая session сохраняется;
- [ ] начисляются points;
- [ ] незавершённая session не даёт points;
- [ ] focus minutes обновляются;
- [ ] browser title показывает remaining time.

---

# 76. Acceptance Criteria — Profile

- [ ] имя сохраняется;
- [ ] mood выбирается;
- [ ] mood сохраняется по дате;
- [ ] thought autosave;
- [ ] profile открывается/закрывается;
- [ ] modal доступен с клавиатуры.

---

# 77. Acceptance Criteria — Gamification

- [ ] за task начисляются points;
- [ ] focus session начисляет points;
- [ ] high priority получает bonus;
- [ ] есть level;
- [ ] есть level progress;
- [ ] есть daily efficiency;
- [ ] visible stats обновляются сразу;
- [ ] после третьей задачи появляется congratulations;
- [ ] поздравление не появляется повторно весь день;
- [ ] используется random phrase из набора 30.

---

# 78. Acceptance Criteria — Reset

- [ ] есть Reset demo;
- [ ] требуется confirmation;
- [ ] удаляется только ключ Focus Tool;
- [ ] интерфейс возвращается к default state;
- [ ] после reload reset остаётся в силе.

---

# 79. Acceptance Criteria — Design

- [ ] интерфейс визуально цельный;
- [ ] `reference.png` использован как главный визуальный источник;
- [ ] текущий интерфейс визуально сравнен с `reference.png`;
- [ ] все нужные готовые файлы найдены в `Assets/`;
- [ ] assets используются точечно и функционально;
- [ ] нет попытки повторно нарезать asset sheet;
- [ ] иконки из одного набора;
- [ ] есть smooth microinteractions;
- [ ] hover/focus/pressed states;
- [ ] reduced motion;
- [ ] desktop выглядит как полноценное приложение;
- [ ] mobile не ломается;
- [ ] нет горизонтального scroll.

---

# 80. Рекомендуемый порядок разработки для Codex

Не пытаться делать всё одновременно.

## Phase 1 — Foundation

1. Проанализировать существующие файлы.
2. Найти и открыть `reference.png`, затем просканировать папку `Assets/` и проверить наличие перечисленных в разделе 5 файлов.
3. Запустить проект.
4. Определить stack.
5. Создать app state schema.
6. Реализовать storage layer.
7. Сделать основной layout.

## Phase 2 — To‑Do

1. Add task.
2. Complete.
3. Edit.
4. Delete.
5. Dates.
6. Filters.
7. Priority.
8. localStorage persistence.

## Phase 3 — Focus Tool

1. Timer UI.
2. Accurate timer engine.
3. Pause/reset.
4. presets.
5. task binding.
6. session history.
7. reload recovery.

## Phase 4 — Gamification

1. reward ledger.
2. task rewards.
3. focus rewards.
4. points badge.
5. levels.
6. daily statistics.
7. efficiency.
8. three-task achievement.
9. random encouragement.

## Phase 5 — Profile

1. name;
2. mood;
3. daily thought;
4. modal/panel.

## Phase 6 — Calendar

1. month navigation;
2. selected date;
3. task date filtering;
4. completion indicators.

## Phase 7 — Visual implementation по `reference.png`

Файл `reference.png` и папка `Assets/` должны быть проанализированы **до финальной стилизации**, а не оставлены на самый конец.

На этапе visual polish:

1. ещё раз открыть `reference.png`;
2. сравнить текущий сайт с референсом;
3. проверить palette / spacing / card proportions / shadows / rounded corners;
4. убедиться, что готовые изображения из `Assets/` реально используются;
5. проверить состояние Focus idle / active / break / success;
6. настроить soft 3D depth;
7. улучшить cards и CTA;
8. добавить аккуратные microinteractions;
9. оформить achievement toast через готовые achievement assets;
10. проверить decorative greenery;
11. убрать лишний декор, если интерфейс стал перегруженным;
12. проверить responsive;
13. выполнить визуальную проверку из раздела 5.7.

Не нарезать asset sheet: отдельные файлы уже подготовлены в `Assets/`.

## Phase 8 — QA

Проверить все acceptance criteria вручную.

---

# 81. Definition of Done

Работа считается законченной только если сайт:

1. визуально выглядит как готовый продукт, а не wireframe;
2. To‑Do действительно удобно использовать;
3. Focus Timer корректно работает после reload/background;
4. данные сохраняются;
5. очки нельзя фармить toggle'ом;
6. статистика соответствует фактическим данным;
7. три completed tasks дают celebration один раз за день;
8. профиль сохраняется;
9. календарь реально влияет на To‑Do;
10. Reset demo полностью очищает состояние Focus Tool;
11. `reference.png` действительно использован как визуальная основа, а готовые файлы из `Assets/` интегрированы в интерфейс;
12. нет console errors;
13. нет broken buttons;
14. нет элементов‑заглушек «coming soon» в основном интерфейсе;
15. сайт адаптивный.

---

# 82. Финальная проверка перед завершением задачи

Перед тем как сообщать, что работа выполнена:

1. Запустить dev/build.
2. Проверить console.
3. Выполнить минимум следующий сценарий:

```text
Reset demo
→ ввести имя
→ выбрать mood
→ записать thought
→ создать 3 задачи
→ завершить 2
→ запустить focus session
→ обновить страницу
→ убедиться, что timer восстановился
→ завершить session
→ завершить третью task
→ проверить congratulations
→ проверить points
→ проверить efficiency
→ открыть другую дату
→ добавить task
→ вернуться Today
→ reload
→ проверить сохранение всех данных
```

4. Проверить mobile layout.
5. Проверить keyboard navigation.
6. Проверить `prefers-reduced-motion`.
7. Проверить production build.
8. Открыть `reference.png` рядом с production UI и провести финальное визуальное сравнение по checklist из раздела 5.7.

---

# 83. Дополнительное направление для дизайна

Главный эмоциональный эффект сайта:

> «Я открываю Focus Tool и мне приятно начать день.»

Интерфейс должен помогать начать действие, а не заставлять пользователя сначала настраивать систему.

При конфликте между:
- красивой декоративностью;
- понятностью;

выбирать **понятность**.

При конфликте между:
- количеством функций;
- лёгкостью интерфейса;

выбирать **лёгкость интерфейса**.

При конфликте между:
- игровой механикой;
- реальной продуктивностью;

выбирать **реальную продуктивность**.

---

# 84. Источники и ориентиры, использованные при подготовке ТЗ

Исследованы актуальные подходы и возможности:

- MDN Web Storage API — сохранение client-side данных и особенности `localStorage`;
- W3C/WCAG — `prefers-reduced-motion` и accessibility для motion;
- Material Design 3 — icon buttons, touch/pointer targets и consistency;
- Nielsen Norman Group — microinteractions и visibility of system status;
- Todoist Karma — points/levels/progress за completed tasks;
- Forest — focus timer, focus tracking и мягкая игровая мотивация;
- TickTick — объединение calendar, tasks и Pomodoro;
- Focus To-Do — связь задач с focus sessions.

Важно: использовать эти продукты только как функциональные ориентиры. Не копировать их интерфейсы.
