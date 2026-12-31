# Pratyusha Rudraraju’s portfolio

Static React and Vite site using Tailwind CSS, Lucide and locally bundled fonts. No API keys or server-side services are needed.

## Local review

Use Node.js 24 and npm. From the repository root run:

```sh
npm ci
npm run dev
```

Open http://localhost:5173/My-Portfolio/ or follow the URL Vite prints. To review the production output, run:

```sh
npm run lint
npm run build
npm test
npm run preview
```

Open http://localhost:4173/My-Portfolio/ on the same machine. For Cloud, forward port 4173 via SSH and use the forwarded address with /My-Portfolio/ appended. Tests inspect the compiled files, so rebuild after changes.

Update work history, skills and projects in src/data.js. The first three jobs correspond to the three project cards in order. Page content and contact links live in src/main.jsx. The hero loads src/portrait.jpg, .jpeg, .png or .webp and displays initials if absent. Keep private documents outside the repository.

## Publish after review

1. Merge the reviewed branch into main. Confirm the email and profile links are suitable for public display.
2. As a repository administrator, select Settings → Pages → Build and deployment → Source → GitHub Actions.
3. Under Actions → Deploy portfolio, choose Run workflow, select main and confirm. Approve the github-pages environment if prompted. Actions must be enabled and permitted to deploy Pages.
4. After the deployment succeeds, open https://prudraraju2001.github.io/My-Portfolio/ and verify navigation, assets and contact links. Repeat the manual workflow for future releases.

The workflow only deploys dist from main on manual dispatch. The case-sensitive base path is set in vite.config.js.
