# Austin Githinji — Portfolio

Cybersecurity-focused portfolio for Austin Githinji, an Information Technology graduate based in Kenya. The site highlights ethical hacking training, security and IT experience, and selected software projects.

## Stack

- Astro with static output
- React islands and Tailwind CSS
- MDX content support
- GitHub Pages deployment through GitHub Actions

## Local development

Requires Node.js 22 or later and pnpm.

```sh
pnpm install
pnpm dev
```

Create a production build with `pnpm build`. GitHub Actions builds and deploys the `dist/` directory when changes are pushed to `main`.

## Portfolio content

Update `src/data/resume.tsx` for profile, experience, education, skills, projects, and contact links. Update `src/data/config.ts` for site metadata, domain, and theme settings.

The site URL is `https://acridsoul.github.io`.
