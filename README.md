# TurnTalk

Learn languages. Speak with confidence.

TurnTalk is a mobile-first language-learning MVP. The current build focuses on a usable dashboard and a beginner learning path; it does not connect to a backend or third-party services.

## Run locally

Requirements: Node.js 18 or newer.

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or serve the build locally with `npm run preview`.

## MVP scope

- Dashboard with the selected language, learning-path progress, and a next-lesson action.
- Learning screen with CEFR A1, A2, and B1 levels and a short interactive lesson.
- Progress screen with completed lessons and per-level progress.
- Responsive navigation for Dashboard, Learn, and Progress.
- Lesson completion and selected level are saved in this browser using local storage.

Progress is device-local demo data. Accounts, cloud sync, chat, subscriptions, payments, and advertising are not implemented.

## Project structure

- `src/App.jsx` — screen navigation, dashboard, learning path, and lesson interaction.
- `src/data/course.js` — editable course and lesson content.
- `src/styles.css` — responsive visual system and components.
- `public/turntalk-logo.jpeg` — supplied logo reference.
