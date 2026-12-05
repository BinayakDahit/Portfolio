# Binayak Dahit's Portfolio

A responsive personal portfolio website for Binayak Dahit, a junior developer and graphic designer based in Nepalgunj, Nepal. The site introduces Binayak, presents his skills, education, and SanoBazar project, and provides contact links.

## Run the website

The live portfolio is deployed on Vercel:

[Open the live portfolio](https://portfolio-gamma-two-dc21y9csdy.vercel.app)

To work on the project locally, use the development link:

**http://localhost:5173**

This local link works while the Vite development server is running on your computer.

### Requirements

- Node.js (LTS recommended)
- npm (included with Node.js)

### Start it on Windows

Open PowerShell or the VS Code terminal and run:

```powershell
cd D:\Portfolio
npm.cmd install
npm.cmd run dev
```

Open **http://localhost:5173** in your browser. Leave the terminal running while you use the site. Press **Ctrl+C** in the terminal to stop it.

In Command Prompt, macOS, or Linux, use `npm` instead of `npm.cmd`.

## Technologies

- **React** builds the page from reusable components.
- **TypeScript** adds types to the JavaScript code.
- **Vite** runs the local development server and creates the production build.
- **Tailwind CSS** styles the components with utility classes.
- **React Router** connects URLs to the portfolio pages.
- **HTML and CSS** provide the document structure and global theme styles.

## Pages and routes

| Page | URL |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Projects | `/projects` |
| Project details | `/projects/sanobazar` |
| Graphics | `/graphics` |
| Skills | `/skills` |
| Education | `/education` |
| Contact | `/contact` |

The home page also includes Projects, Skills, Education, and Contact sections. The navigation links scroll to these sections. Experience is not shown because no experience was provided.

## Features

- Responsive navigation with a mobile menu
- Dark and light themes; the selected theme is saved in browser local storage
- Project cards generated from the project data file
- A detail page for each project
- A graphic design gallery grouped by logos, thumbnails, social media posts, and mockups
- An accessible contact form that opens a pre-filled message in the visitor's email app
- Page titles and meta descriptions
- Keyboard-friendly navigation, visible focus styles, a skip-to-content link, and descriptive profile-photo alternative text
- Shared layout and reusable TypeScript components

## Projects

**SanoBazar** is a clothing and accessories storefront. It includes product category browsing, catalog search and filtering, and a shopping cart with quantity controls. Its source project is built with React, JavaScript, Vite, Tailwind CSS, and React Router.

[View the SanoBazar source code on GitHub](https://github.com/BinayakDahit/SanoBazar)

**Line Follower Robot** is an Arduino-based project with a C++ sketch and hardware diagram.

[View the Line Follower Robot source code on GitHub](https://github.com/BinayakDahit/LineFollowerRobot)

## Graphic design work

The Graphics page groups the supplied artwork into logos, thumbnails, social media posts, and mockups. Edit `src/data/graphics.ts` to update titles and categories; the image files are in `public/graphics/`.

## Update your information

Edit these files to change the portfolio content:

- `src/data/profile.ts` - name, title, location, about text, email, and GitHub username
- `src/data/projects.ts` - projects shown on the home and Projects pages
- `src/data/skills.ts` - listed skills
- `src/data/education.ts` - education entries
- `src/data/graphics.ts` - graphic design gallery titles, categories, and image descriptions
- `src/assets/profile-photo.png` - profile photo used on the home page

Project descriptions and technology tags are stored in `src/data/projects.ts`.

## Project structure

```text
src/
  assets/       Images and other static assets
  components/   Reusable layout and UI components
  data/         Editable portfolio information
  pages/        Page components for each route
  App.tsx       Route definitions
  index.css     Tailwind import and global theme colors
  main.tsx      React entry point and router setup
```

## Build and preview

Create a production build:

```powershell
npm.cmd run build
```

Vite writes the production files to `dist/`. Preview that build locally:

```powershell
npm.cmd run preview
```

Use the local URL printed by Vite to open the preview.

## Repository

GitHub source code: <https://github.com/BinayakDahit/Portfolio>

The production site is deployed on Vercel: [Open the live portfolio](https://portfolio-gamma-two-dc21y9csdy.vercel.app)

## License

The project code and documentation are licensed under the MIT License. See [LICENSE](./LICENSE) for the full text.

The profile photo, graphic design artwork, and other personal images are not covered by the MIT License and are not licensed for reuse.
