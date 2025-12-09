# Shopping Cart Application

A responsive shopping cart application for purchasing fruits.

## Features

- Click on fruit images to add items to cart
- Enter quantity when prompted
- View total price
- Remove items from cart
- Responsive design for mobile and desktop

## Deployment on Render

This is a pure static site (HTML/CSS/JS). On Render:

1. Go to Render Dashboard → "New +" → **"Static Site"** (NOT Web Service)
2. Connect your GitHub repository: `taph1/Shopping_Cart`
3. Configure:
   - **Name**: shopping-cart (or any name)
   - **Branch**: main
   - **Build Command**: **LEAVE COMPLETELY EMPTY** (delete any default text)
   - **Publish Directory**: `.` (just a dot/period)
   - **Start Command**: **LEAVE COMPLETELY EMPTY**
4. Click "Create Static Site"

**Critical**: 
- Use "Static Site" service type, NOT "Web Service"
- Build Command must be completely empty (no npm install, no build scripts)
- This project has no build process - it's pure static files

## Local Development

Run a local server:

```bash
python3 -m http.server 8000
```

Or with Node.js:

```bash
npm install
npm start
```

Then open http://localhost:8000 in your browser.

