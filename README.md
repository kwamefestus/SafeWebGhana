Name : Boafo Festus Ofosu
Course Title : FOUNDATIONS OF MULTIMEDIA AND WEB DESIGN?
Course Code : IT 245 
Lecture Nme : MR EBENEZER AKAGLO

# SafeWeb Ghana - Digital Safety &amp; Smart Internet Use

**Subject Area:** IT245 Foundations of Multimedia and Web Design
**Target Audience:** University students in Ghana
**Purpose:** Educate users on safe internet habits with clear sections, examples, and multimedia.

## Project Overview

SafeWeb Ghana is an informational portal designed to tackle cyber threats relevant to Ghan

# SafeWeb Ghana - Digital Safety & Smart Internet Use

**Subject Area:** IT245 Foundations of Multimedia and Web Design
**Target Audience:** University students in Ghana
**Purpose:** Educate users on safe internet habits with clear sections, examples, and multimedia.

## 🚀 How to Run Locally

1. **Install Dependencies:**
   Make sure you have [Node.js](https://nodejs.org/) installed, then run:

   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:9002](http://localhost:9002) in your browser.

---

## 🌎 How to Deploy to GitHub Pages (The Easy Way)

This project is pre-configured for **static export**, meaning it generates a standalone `/out` folder that can be hosted for free on GitHub Pages.

### Step 1: Push your code to GitHub

1. Create a new repository on GitHub (e.g., `safeweb-ghana`).
2. Run these commands in your project terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### Step 2: Configure GitHub Pages to use GitHub Actions

1. Go to your repository on GitHub.com.
2. Click **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. GitHub will suggest a "Next.js" workflow. Click **Configure**.
5. Click **Commit changes...** (the default file is perfect).

### Step 3: Automatic Deployment

GitHub will now automatically:

- Install your dependencies.
- Run `npm run build` (creating the `/out` folder).
- Deploy the site to the web.

Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/` within a few minutes!

---

## 🛠️ Key Technical Features

- **Next.js 15 (App Router):** High performance and modern routing.
- **Static Export:** No server required for hosting.
- **Tailwind CSS & ShadCN UI:** Professional, responsive design.
- **Multimedia Support:** Integrated video and audio players with autoplay logic.
- **Lucide Icons:** Consistent iconography.
  aian students. It features guidebooks on internet basics, privacy on social media, and a multimedia gallery for active learning.

### Pages &amp; Features

- **Home:** Hero section, Overview cards, and a JS-powered "Tip of the Day".
- **About:** Mission statement, objectives, and a comprehensive Site Map.
- **Basics:** Information on strong passwords, 2FA, and phishing with tagged infographics.
- **Privacy:** Social media settings, checklist, FAQ accordion, and an embedded educational video.
- **Multimedia:** Local audio and video placeholders for safety reminders.
- **Contact:** Functional UI for user inquiries with client-side validation.

## Multimedia Assets

This project expects the following local assets (to be added by the user):

- `/public/assets/media/safety-reminder.mp3`: A short audio summary of safety tips.
- `/public/assets/media/safety-demo.mp4`: A demonstration video for safe browsing.

## How to Run Locally

1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone this repository.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:9002](http://localhost:9002) in your browser.

## How to Deploy on GitHub Pages

1. Since this is a Next.js project, update `next.config.ts` to include `output: 'export'`.
2. Run the build command:
   ```bash
   npm run build
   ```
3. This will generate a `out` folder.
4. Push the content of the `out` folder to your GitHub repository's `gh-pages` branch.
5. In GitHub settings, enable Pages and select the branch containing your static files.
