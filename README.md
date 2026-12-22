# Sriharan — Personal Portfolio

A minimalist, white-themed personal portfolio for Sriharan, a first-year B.E. Cybersecurity student at KPR Institute of Engineering and Technology, Coimbatore.

The portfolio highlights cybersecurity learning, photography, videography, creative interests, education, and contact links. It features cinematic motion and responsive layouts.

Live Website- https://quiet-meerkat-286dd4.netlify.app

## Features

- Responsive portfolio layout
- Cinematic page and section animations
- About, interests, skills, gallery, education, and contact sections
- Animated navigation and interactive gallery
- Content configuration in `src/data/portfolioData.ts`

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Run Locally

**Requirements:** Node.js (LTS recommended) and npm.

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   ```
2. Open the project folder:
   ```bash
   cd YOUR-REPOSITORY
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

Open the local URL shown in the terminal.

## Production Build

```bash
npm run build
npm run preview
```

## Personalise the Portfolio

Update `src/data/portfolioData.ts` to change the profile text, skills, gallery entries, and social links.

- Replace the sample profile and gallery image URLs with your own images.
- Add local images inside `public/images/` and reference them with paths such as `/images/my-photo.jpg`.
- Replace the example email and social URLs with your real contact details.

Some gallery images and contact details are placeholders and should be updated before publishing.

## Project Structure

```text
.
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.ts
```

## License

This project is provided for personal and educational use. Add a license file if you want to publish it under a specific open-source license.
