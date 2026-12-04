# Kai-Shodan

Sitio web del club deportivo y academia Kai-Shodan, Jiyukan Villarrica, JKA Chile.

## Stack

- Vue 3.5
- Vite 8
- Vue Router 5
- Pinia 4
- Tailwind CSS 4

## Requisitos

- Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`
- npm

## Instalación

```sh
npm install
```

## Desarrollo

```sh
npm run dev
```

## Pruebas

```sh
npm run test
npm run test:watch
```

## Build y preview

```sh
npm run build
npm run preview
```

## Lint y formato

```sh
npm run lint
npm run format
```

## Estilos

Tailwind CSS 4 se configura desde `src/assets/main.css` con el enfoque CSS-first. Los tokens de color del club están definidos en el bloque `@theme`; el proyecto no usa `tailwind.config.js`.

## Despliegue

Firebase Hosting publica el contenido de `dist/` con reescrituras de SPA. Los workflows de GitHub Actions ejecutan las pruebas y el build antes de desplegar.
