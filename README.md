# TKD Generator

A sleek black and neon purple AI image generator website.

## Files

- `public/index.html` - website page
- `public/style.css` - design
- `public/script.js` - frontend image generation request
- `server.js` - secure backend API
- `.env.example` - place your NVIDIA API key here

## Run locally

1. Install Node.js
2. Open terminal in this folder
3. Run:

```bash
npm install
```

4. Create `.env` file:

```bash
NVIDIA_API_KEY=your_nvidia_api_key_here
```

5. Start website:

```bash
npm start
```

6. Open:

```text
http://localhost:3000
```

## Deploy on Render

1. Create GitHub repository
2. Upload all project files
3. Go to Render
4. Create New Web Service
5. Connect your GitHub repo
6. Build command:

```bash
npm install
```

7. Start command:

```bash
npm start
```

8. Add environment variable:

```text
NVIDIA_API_KEY = your_nvidia_api_key_here
```

9. Deploy.

## Google Search

After your website is live, submit the website URL to Google Search Console.
