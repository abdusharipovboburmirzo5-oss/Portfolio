# My Portfolio

This is a Next.js portfolio app ready for deployment to Vercel.

## Local setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Git setup

1. Install Git on your computer if it is not already installed.
2. Initialize the repository and add files:

```bash
git init
git add .
git commit -m "Initial portfolio commit"
```

3. Add your GitHub remote and push:

```bash
git remote add origin https://github.com/abdusharipovboburmirzo5-oss/Portfolio.git
git branch -M main
git push -u origin main
```

> If `git` is not recognized, install it from https://git-scm.com/download/win and then rerun these commands.

## Deploy to Vercel

1. Go to https://vercel.com and log in.
2. Click **New Project** and import this repository.
3. Vercel should automatically detect Next.js.
4. Set the build command to `npm run build` and the output directory to `.next` if needed.
5. Deploy.

## Notes

- Admin panel is available at `/admin`.
- Saved portfolio edits are stored locally in browser `localStorage`.
- If Git is not installed in this environment, install it locally and then run the commands above.
