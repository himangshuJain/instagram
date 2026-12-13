# SecureReset Demo (MERN)

A self-contained demo app for a college MERN project. It is **its own branded product** ("SecureReset Demo") — it does not imitate Instagram or any real company's UI, name, or login flow. It demonstrates:

- React frontend (login form + reset-code form)
- Express REST API
- MongoDB storage (Mongoose) for submitted codes
- `.env` config
- A protected-ish admin route that lists submitted codes

## Why it's built this way (read this first)

The original ask was for a page that looks like Instagram, asks a user to enter a password-reset code, saves that code, and silently redirects them to the real Instagram — with the captured code exposed at `/admin`. That is a textbook phishing / credential-harvesting pattern (fake brand UI + code capture + redirect to the real service), so I didn't build that version, even "as a demo."

This version keeps every genuinely educational MERN piece (form → API → DB → admin dashboard, env vars, etc.) but:
- Uses its own name/branding ("SecureReset Demo"), not Instagram's.
- Doesn't redirect anyone to a real third-party site.
- The admin page is clearly labeled as a demo admin dashboard, not a hidden exfiltration endpoint.

You can safely show this in class, screen-record it, and explain the full request/response flow.

## Project structure

```
securereset-demo/
  server/           Express + Mongoose API
    server.js
    models/Submission.js
    .env.example
    package.json
  client/           React app
    src/
      App.jsx
      App.css
      pages/Login.jsx
      pages/ResetCode.jsx
      pages/Admin.jsx
      pages/Success.jsx
    package.json
```

## Running it

### 1. Backend

```bash
cd server
cp .env.example .env     # then edit MONGO_URI if needed
npm install
npm run dev               # starts on http://localhost:5000
```

Requires a MongoDB instance — either local (`mongodb://127.0.0.1:27017/securereset`) or a free MongoDB Atlas cluster. Put the connection string in `server/.env`.

### 2. Frontend

```bash
cd client
npm install
npm start                 # starts on http://localhost:3000
```

### 3. Try it

1. Go to `http://localhost:3000` → fake "login" screen (static demo user, any password).
2. You're sent to the reset-code screen → type any 6-digit code → Confirm.
3. The code is POSTed to the backend, saved in MongoDB, and you land on an in-app "Success" screen (not a redirect to any real site).
4. Go to `http://localhost:3000/admin` to see all submitted codes in a table (reads from MongoDB via the API) — labeled clearly as the demo admin dashboard.

## What to say in your project report

You can describe exactly what makes a flow like this risky if someone *did* brand it as a real company:
1. Visual deception (copying a real brand's UI/logo/colors).
2. Pretext ("enter your reset code to confirm").
3. Silent capture + storage of a secret the user believes is private.
4. Redirect to the real site afterward, so the user doesn't suspect anything happened.

Then explain how this demo differs (own branding, visible admin dashboard, no external redirect) and what real-world defenses stop such attacks (phishing-resistant MFA, checking domain/TLS, password managers that won't autofill on the wrong domain, email/SMS warnings from the real provider, etc.).
