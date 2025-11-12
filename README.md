# Anime Search App – YoPrint React Coding Project

Live demo: **https://riduan-ani-search.netlify.app/**  
GitHub: **https://github.com/ghriduanyasin-oss/Search-Anime**

## What it does
- Search anime by keyword (instant, 250 ms debounce)  
- Paginated results (24 per page) with Prev / Next buttons  
- Click any card → detail page with synopsis, score, poster   
- Fully responsive (mobile → desktop)

## Tech
- React 18 + TypeScript (strict)  
- Redux-Toolkit + RTK Thunk  
- React Router v6  
- MUI v6 components  
- Axios with cancel-token for race-condition handling  
- npm only, port 4000, zero env vars

## Run locally
```bash
npm install
npm run dev        # http://localhost:4000