# Shift AI

A modern marketing website for an AI automation and digital transformation company. The project is built with React, Vite, and Tailwind CSS to showcase services, pricing, and contact options for potential clients.

## Features

- Responsive landing page layout
- Service overview for AI consulting and automation
- Pricing plans with selection flow
- Contact form section tied to selected plan
- Clean, modern UI built with React and Tailwind

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- JavaScript

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. In a second terminal, start the API server:
   ```bash
   npm run server
   ```
4. Open the Vite URL (typically `http://localhost:5173`). The contact form posts to `/api/contact`, which Vite proxies to the server on port 3001.

## Production Build

```bash
npm run build
npm start
```

The Express server serves the production build and the API from the same origin. Set `PORT` to change the server port.

## Contact submissions

Submissions are validated by the API and appended to `data/contacts.xlsx`. The workbook and worksheet are created on the first successful submission. Each row contains `Name`, `Email`, `Phone`, `Message`, and `DateTime`. Writes are serialized and saved through a temporary workbook before replacing the current file. Set `CONTACT_DATA_DIR` to use a different server-side storage directory.

To preview the production build using Vite instead:
```bash
npm run preview
```

## Project Structure

```text
shift-ai/
├── src/
│   ├── components/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── config.js
├── server.js
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── package-lock.json
```

## Notes

The contact workbook is server-side application data and should be backed up with other server data.

