# CPSC 349 Lab 12: Deploying the React Movies Portal with Firebase Hosting

## Overview

So far, we have been running the Movies Portal locally with: `npm run dev`

That is useful for development, but a real frontend application should also be available through a public URL. Lab 12 focuses on deploying the React/Vite Movies Portal to **Firebase Hosting**.

Firebase Hosting is a good fit for this project because we are already using Firebase for authentication and Firestore. It can host the production build of a React/Vite app and provide a public URL such as: `https://your-project-name.web.app`

This workflow matters for your semester project. During the oral presentation, your frontend should be deployed somewhere so your app can be opened and demonstrated through a live URL.

---

## Goals

- Build the React/Vite app for production.
- Deploy the Lab 12 Movies Portal to Firebase Hosting.
- Configure Firebase Hosting to serve the `dist/` folder.
- Confirm React Router works after deployment.
- Practice a deployment workflow that can also be used for the semester project.

---

## Before You Begin

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Confirm the app works locally before deploying.

---

## Environment Variables Reminder

In Lab 11, your app used `.env.local` for local environment variables such as TMDB and Firebase values.

With Firebase Hosting, `.env.local` is used during the build step:

```text
.env.local -> npm run build -> dist/ -> firebase deploy
```

Firebase Hosting does not read `.env.local` at runtime. Vite reads the variables when `npm run build` runs and embeds the needed `VITE_` values into the built frontend files.

Please have your Lab 11 environment variables ready before building:

```text
VITE_TMDB_API_KEY
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

Do not commit `.env.local` to GitHub.

---

## Step 1: Install Firebase CLI

Install the Firebase command line tool:

```bash
npm install -g firebase-tools
```

Then log in:

```bash
firebase login
```

---

## Step 2: Build the React App

Before deploying, run:

```bash
npm run build
```

This creates the production build in:

```text
dist/
```

Firebase Hosting should deploy `dist/`, not `public/`.

---

## Step 3: Initialize Firebase Hosting

Run:

```bash
firebase init hosting
```

Use the screenshots below as a guide.

![Firebase Hosting step 1](public/images/screenshot_firebase_hosting_1.png)

![Firebase Hosting step 2](public/images/screenshot_firebase_hosting_2.png)

![Firebase Hosting step 3](public/images/screenshot_firebase_hosting_3.png)

![Firebase Hosting step 4](public/images/screenshot_firebase_hosting_4.png)

![Firebase Hosting step 5](public/images/screenshot_firebase_hosting_5.png)

Make sure to use `dist` folder as your deployment folder. To have the `dist` folder ready, please do `npm run build`.

![Firebase Hosting step 6](public/images/screenshot_firebase_hosting_6.png)

![Firebase Hosting step 7](public/images/screenshot_firebase_hosting_7.png)

![Firebase Hosting step 8](public/images/screenshot_firebase_hosting_8.png)

Make sure to use your own repository's name instead of the starter repo.

![Firebase Hosting step 9](public/images/screenshot_firebase_hosting_9.png)

![Firebase Hosting step 10](public/images/screenshot_firebase_hosting_10.png)

You can use `firebase deploy --only hosting` to create a URL for the web application.

![Firebase Hosting step 11](public/images/screenshot_firebase_hosting_11.png)

Your unique URL will be available upon successful deployment. 
![Firebase Hosting step 12](public/images/screenshot_firebase_hosting_12.png)

Important answers:

| Firebase CLI Question | Answer |
| --- | --- |
| What do you want to use as your public directory? | `dist` |
| Configure as a single-page app? | `Yes` |
| Set up automatic builds and deploys with GitHub? | `No` for this lab |
| File `dist/index.html` already exists. Overwrite? | `No` |

For a Vite React app, do not accept the default `public` folder as the hosting directory. The `public/` folder contains static source assets. The finished React app is built into `dist/` via `npm run build`.

---

## Step 4: Double-check `firebase.json`

Your [firebase.json](firebase.json) should look like this:

```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

The rewrite is important because this project uses React Router. It tells Firebase Hosting to serve the React app for routes such as:

```text
/login
/collection
/details
```

Then React Router decides which page to display in the browser.

---

## Step 5: Deploy

Run: `firebase deploy --only hosting` After deployment, Firebase will show a live hosting URL.

Example: https://cpsc-349-movie-portal.web.app

Reference video:

<video src="public/images/demo.mp4" controls muted width="700"></video>

If the video does not play in your Markdown viewer, open [public/images/demo.mp4](public/images/demo.mp4) directly.

---

## Student Task

Deploy your own Lab 12 Movies Portal to Firebase Hosting.

Your deployed app should function similarly to Lab 11 including: 

1. Search movies through TMDB and TVMaze
2. Allow login using the authentication work from Lab 11
3. Show the logged-in user's collection and visualizations
4. Refresh correctly on routes such as `/login` and `/collection`

---

## Submission Checklist

- Lab 12 deployed to Firebase Hosting.
- Firebase Hosting URL submitted.
- `firebase.json` uses `"public": "dist"`.
- `firebase.json` includes the React Router rewrite to `/index.html`.
- TMDB search works on the deployed app.
- Login works on the deployed app.
- My Collection page works on the deployed app.
- React Router routes refresh correctly on Firebase Hosting.

**- Note: your final project frontend must also be deployed online for the oral presentation.**
