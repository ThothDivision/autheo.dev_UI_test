# autheo.dev DevHub — UI

**Green Lightning Theme** | Local-first Serverless Dashboard

🟢⚡ Complete standalone Next.js UI with the new green lightning developer theme.

## 🎨 Theme Highlights

- **Light Mode:** Sage green backgrounds (#f7fef4), deep green text (#1a3d1a), pure white cards
- **Dark Mode:** Deep green-black (#0a0e0a), bright neon green accents (#6DF55E) ⚡
- **Interactive Elements:** Green scrollbars, links, button states
- **Focus:** Automating developer workflows, simplicity, speed

## Quick Start

### Local Development (Your Machine)

```bash
git clone https://github.com/SolutionsAsService/autheo.dev_UI_test.git
cd autheo.dev_UI_test

npm install
npm run dev
```

Visit **`http://localhost:3000`** → See the green lightning theme live! 🟢⚡

## Deploy to Vercel (30 seconds)

### Option 1: Vercel CLI (Fastest)

```bash
npm i -g vercel
vercel
```

Then visit the URL Vercel gives you.

### Option 2: GitHub → Vercel (No Terminal)

1. Go to https://vercel.com/new
2. Click **Import from GitHub**
3. Select `autheo.dev_UI_test`
4. Click **Deploy**
5. Get live preview in ~2 minutes ✨

## File Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout + green theme branding
│   ├── globals.css         # 🟢 Green HSL color tokens (light + dark)
│   ├── page.tsx            # Home page
│   └── ...                 # Other pages
├── components/
│   ├── logo.tsx            # autheo.dev branding
│   ├── clerk-appearance.ts # Green auth UI config
│   └── ...                 # Other components
├── lib/                    # Utilities
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind + green colors
├── next.config.mjs
├── package.json
├── vercel.json             # Vercel deployment config
└── README.md
```

## ✅ What's Included

✅ Next.js 16 with TypeScript  
✅ Tailwind CSS with green theme  
✅ Green HSL color tokens (auto light/dark)  
✅ Clerk auth UI (green styled)  
✅ Tremor charts (green themed)  
✅ Vercel deployment config  
✅ Dark mode auto-detection  
✅ Fully responsive  

## Color System

All colors use semantic HSL tokens defined in `app/globals.css`:

**Light Mode:**
- Background: `hsl(120 50% 97%)` — Sage green
- Text: `hsl(120 40% 18%)` — Deep green
- Accent: `hsl(120 75% 42%)` — Vibrant green

**Dark Mode:**
- Background: `hsl(120 40% 6%)` — Deep green-black
- Text: `hsl(120 40% 94%)` — Bright green
- Accent: `hsl(120 90% 48%)` — Neon green lightning ⚡

### Customize Colors

Edit `app/globals.css` to change the green:

```css
:root {
  --accent: 120 75% 42%;  /* Change hue: 0=red, 240=blue */
}
```

## Tech Stack

| Tool | Version | Purpose |
|------|---------|----------|
| **Next.js** | 16.2 | React framework |
| **TypeScript** | 5.5 | Type safety |
| **Tailwind CSS** | 3.4 | Utility styling |
| **Tremor** | 3.18 | Charts & UI |
| **Clerk** | 6.39 | Auth (optional) |
| **Geist** | 1.7 | Font family |
| **Lucide** | 0.424 | Icons |

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

**Optional:**
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key_here
NEXT_PUBLIC_HIVE_ADMIN=http://your-backend:8786
```

## Deployment Checklist

- [ ] Run locally: `npm run dev`
- [ ] Build locally: `npm run build`
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Share live URL! 🎉

## Need Help?

- **Localhost 404s?** Make sure `npm install` finished
- **Vercel build fails?** Check Node version (16.17+)
- **Green theme not showing?** Clear browser cache
- **API errors?** Set backend URL in `.env.local`

## License

Open BSL — See parent repo

---

**Made by SolutionsAsService** | *Automating developer workflows* 🟢⚡
