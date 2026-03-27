# Image Background Remover - Next.js App

A simple Next.js application for removing image backgrounds, deployed on Cloudflare Pages with Cloudflare Tunnel access.

## Features
- Upload images and automatically remove backgrounds  
- Clean, responsive UI with Tailwind CSS
- Optimized for performance with Next.js 16

## Deployment
This app is configured for deployment to Cloudflare Pages:
- Build command: `npm run build`
- Output directory: `.next`
- Framework: Next.js

## Local Development
```bash
npm install
npm run dev
```

## Cloudflare Tunnel Setup
To access this app via Cloudflare Tunnel:
1. Install `cloudflared` CLI
2. Authenticate with your Cloudflare account  
3. Create a tunnel pointing to `localhost:3000`
4. Configure DNS records in Cloudflare dashboard

Visit the deployed site at: [DEPLOYED_URL_PLACEHOLDER]