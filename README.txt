AIMLOCK FF - SERVER-SIDE KEY SYSTEM (Netlify)

DEPLOY
1. Upload this ZIP to a GitHub repository and connect the repository to Netlify, OR deploy using Netlify CLI. Netlify's drag-and-drop static deploy does not reliably build Functions/dependencies.
2. In Netlify: Site configuration > Environment variables, add:
   ADMIN_PASSWORD = (your chosen admin password)
   ADMIN_TOKEN_SECRET = (a long random secret, at least 32 characters)
3. Trigger a fresh deploy after setting variables.
4. Open /admin.html to create keys. Customers enter keys on /.

IMPORTANT
- Admin password is configured as an environment variable; it is not embedded in the page source.
- Keys are stored centrally in Netlify Blobs and can be validated across devices.
- Do not reuse a short password. Use a long unique ADMIN_PASSWORD and keep ADMIN_TOKEN_SECRET private.
- This provides server-side key validation, but you still must configure/deploy the Netlify Functions and environment variables.
- Website switches are UI-only and do not modify Free Fire aiming.
