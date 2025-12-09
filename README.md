# Shopping Cart Application

A responsive shopping cart application for purchasing fruits.

## Features

- Click on fruit images to add items to cart
- Enter quantity when prompted
- View total price
- Remove items from cart
- Responsive design for mobile and desktop

## Deployment on Render

This is a static site. On Render, use **Static Site** deployment:

1. Go to Render Dashboard → "New +" → **"Static Site"**
2. Connect your GitHub repository: `taph1/Shopping_Cart`
3. Configure:
   - **Name**: shopping-cart
   - **Build Command**: Leave **EMPTY** (no build needed)
   - **Publish Directory**: `.` (dot/period - current directory)
   - **Start Command**: Leave **EMPTY** (not needed for static sites)
4. Click "Create Static Site"

**Important**: Make sure Build Command is completely empty. This is a pure static site with no build process.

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

