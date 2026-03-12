# Netlify Deployment Guide

Follow these steps to deploy your portfolio to Netlify.

## Step 1: Sign up / Log in to Netlify
1. Go to [Netlify.com](https://www.netlify.com/).
2. Log in using your **GitHub** account (this makes integration easier).

## Step 2: Import Your Project
1. Once logged in, click the **"Add new site"** button.
2. Select **"Import an existing project"**.
3. Choose **GitHub** as your Git provider.
4. Authorize Netlify to access your repositories if prompted.
5. Select your repository: `Eswar70/portfolio`.

## Step 3: Configure Build Settings
Netlify should automatically detect that you are using Vite. Ensure the settings matches these:

*   **Runtime:** Not required (default is fine).
*   **Branch to deploy:** `main`
*   **Build command:** `npm run build`
*   **Publish directory:** `dist`

Click **"Deploy portfolio"**.

## Step 4: Finalizing
1. Netlify will start building your site. This may take a minute.
2. Once the status turns to **"Published"**, you will see a randomly generated URL (e.g., `sparkly-unicorn-12345.netlify.app`).
3. You can change this URL in **Site settings > Domain management > Custom domains > Options > Edit site name**.

## Step 5: Automatic Deploys
Because you linked GitHub, every time you `git push` new changes to your `main` branch, Netlify will automatically rebuild and update your live site!

> [!TIP]
> If you have a custom domain (like `eswarreddy.com`), you can easily connect it in the **Domain management** tab.
