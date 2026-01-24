# How to Host Your Portfolio on Render

Render.com connects to your GitHub repository to host your website. This means you first need to have your code on GitHub.

## Step 1: Upload to GitHub
**If you haven't uploaded your code to GitHub yet, please follow the steps in `UPLOAD_INSTRUCTIONS.md` first.**
Once your repository (e.g., `radhika-portfolio`) is live on GitHub, proceed to Step 2.

## Step 2: Connect Render to GitHub
1. **Log in**: Go to [dashboard.render.com](https://dashboard.render.com/) and sign in (you can use your GitHub account).
2. **Create New Site**:
   - Click the **"New +"** button.
   - Select **"Static Site"**.
3. **Select Repository**:
   - You will see a list of your GitHub repositories.
   - Click **"Connect"** next to your `radhika-portfolio` repository.
   - *(If you don't see it, ensure you've given Render permission to access your repositories).*

## Step 3: Configure & Deploy
You will see a configuration page. Most defaults are fine, but check these:

- **Name**: You can name it `radhika-portfolio` (this defines your URL, e.g., `radhika-portfolio.onrender.com`).
- **Branch**: `main` (or `master`, whichever you created).
- **Build Command**: Leave this **empty** (since this is a simple HTML/CSS site).
- **Publish Directory**: Enter `.` (a single dot) to indicate the root folder.

Click **"Create Static Site"**.

## Step 4: Go Live!
Render will now build your site. In about 30 seconds to a minute, you will see a green **"Live"** badge and your URL (e.g., `https://radhika-portfolio.onrender.com`).
