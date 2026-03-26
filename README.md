# Image Background Remover (Cloudflare + Remove.bg)

A lightweight, serverless background removal tool using:
- **Frontend**: Static HTML/JS on Cloudflare Pages
- **Backend**: Cloudflare Worker proxy to Remove.bg API
- **No storage**: Images processed in memory only

## Setup

1. Set `REMOVE_BG_API_KEY` in Cloudflare Worker environment
2. Deploy worker and frontend via Wrangler or Cloudflare dashboard