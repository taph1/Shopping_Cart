# Shopping Cart Application

A responsive shopping cart application for purchasing fruits.

## Features

- Click on fruit images to add items to cart
- Enter quantity when prompted
- View total price
- Remove items from cart
- Responsive design for mobile and desktop

## Deployment on Render

This is a static site. On Render:

1. Select "Static Site" as the service type
2. Build Command: Leave empty or use `npm install` (optional)
3. Publish Directory: `.` (current directory)
4. Start Command: Leave empty (for static sites)

Alternatively, if using Web Service:
- Build Command: `npm install`
- Start Command: `npm start`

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

