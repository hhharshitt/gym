# ⚡ Iron Pulse Gym - Premium Web Application

A cutting-edge, premium fitness web application built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Featuring a fully custom real-time dynamic Content Management System (CMS) with high-end micro-interactions, responsive design, and production-grade security controls.

---

## 🔐 Security Architecture

This application utilizes a decoupled configuration architecture to protect sensitive credentials from public exposure on GitHub:
* **Secrets Isolation**: All administrator authorization controls and keys are managed via environment variables.
* **Git Exclusions**: Clean `.gitignore` rules prevent local environment settings (`.env`, `.env.local`, `.env.*.local`) from entering git staging.
* **Input Sanitization**: Native XSS and text injection filters process all incoming contact form and CMS data before transmission.

---

## 🛠️ Environment Variables Configuration

To run the application, copy the template `.env.example` file and create your custom `.env`:

```bash
cp .env.example .env
```

Define the following environment variables:

| Variable | Description | Recommended Value |
| :--- | :--- | :--- |
| `VITE_ADMIN_PASSWORD` | Secure password for the admin toolbar/dashboard panel. | `your_secure_password` |
| `VITE_ENV` | Mode of operation ('development' or 'production'). | `production` |

---

## 🚀 Production Deployment Procedures

### 🔺 1. Deploying on Vercel
Vercel is the recommended hosting platform for zero-config static React applications:
1. Push your repository to a private GitHub/GitLab repository.
2. Go to [Vercel Dashboard](https://vercel.com/) and click **Add New Project**.
3. Select your repository.
4. In the **Environment Variables** section, add your production secret:
   * **Key**: `VITE_ADMIN_PASSWORD`
   * **Value**: *[Your chosen secure password]*
5. Click **Deploy**. Vercel will automatically trigger production builds on every push to your main branch.

### 🌐 2. Deploying on Netlify
Netlify offers secure, performant CDN-based static hosting:
1. Create a new site on Netlify from your Git repository.
2. Under **Site Settings** > **Environment variables**, click **Add a variable**.
3. Set `VITE_ADMIN_PASSWORD` to your secure admin password.
4. Set `VITE_ENV` to `production`.
5. Trigger a deployment. Netlify will build the production assets using `npm run build` and publish it securely.

### 🐙 3. Deploying on GitHub Pages
GitHub Pages serves static sites directly from a repository branch. To deploy:
1. Make sure to define `VITE_ADMIN_PASSWORD` in your build environment.
2. Install the GH Pages runner:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add deployment scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run `npm run deploy` to build and push the production asset bundle securely.

---

## 💻 Local Development Setup

Follow these commands to install dependencies and run the application locally:

```bash
# 1. Install workspace dependencies
npm install

# 2. Run the secure development server
npm run dev
```

The dev server will run on [http://localhost:5173/](http://localhost:5173/) (or the next available port).
