# Deployment Guide: TaskFlow on Vercel

This application is optimized for Vercel deployment using `@astrojs/vercel` adapter in `server` mode (SSR).

## Prerequisites
- A [GitHub](https://github.com/) account
- A [Vercel](https://vercel.com/) account

## Step-by-Step Deployment

### 1. Push Code to GitHub
First, ensure your project is committed and pushed to a GitHub repository.
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/taskflow.git
git push -u origin main
```

### 2. Connect to Vercel
1. Log in to your Vercel Dashboard.
2. Click **"Add New..."** button and select **"Project"**.
3. Select **"Import"** next to your `taskflow` repository.

### 3. Configure Project
Vercel should automatically detect the settings:
- **Framework Preset**: `Astro`
- **Root Directory**: `./`
- **Build Command**: `astro build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

**Environment Variables:**
Currently, the app does not require any environment variables. However, if you add Supabase later, add them here:
- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`

### 4. Deploy
Click **"Deploy"**. Vercel will build the application.
- Look for the "Congratulations!" screen.
- Click the preview image to visit your live site.

## Verification
- Usage of `server` output in `astro.config.mjs` allows for API routes and dynamic rendering.
- `standlone: false` is default for Vercel, which is correct (serverless functions).

## Future Database Integration (Supabase)
To connect a real database:
1. Create a Supabase project.
2. Get your URL and Anon Key.
3. Add them to Vercel Environment Variables.
4. Update `src/store/taskStore.ts` to fetch/save to Supabase instead of LocalStorage.

## Troubleshooting

### Build Failures
- **Node Version**: Ensure Vercel is set to use Node.js 20.x or newer. This project requires Node.js 20+.
- **Clean Install**: If dependencies fail, try redeploying with "Redeploy with Cache cleared".

### Runtime Errors
- Check Vercel Function logs.
- Ensure all environment variables are correctly set in Vercel project settings.

