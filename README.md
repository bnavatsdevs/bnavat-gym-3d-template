# IRON & VOLT — Luxury Gym & Performance Fitness Club Master 3D Template (`bnavat-gym-3d-template`)

Engineered by **BNAVAT** (`bnavatdevs@gmail.com` | `https://bnavat.vercel.app/`) as a zero-build, modular Vanilla ES Module + Three.js r169 web template for performance gyms, strength clubs, CrossFit boxes, and personal training studios.

## 3-Step Client Rebrand & Vercel Deployment SOP

### Step 1: Customize Everything in `config.js`
Open `config.js` and update the single configuration export for your client's gym or studio:
- **Brand & Routing:** `clubName`, `watermarkText`, `whatsappNumber` (digits with country code, e.g. `"918126452110"`), `phoneDisplay`, `phoneHref`, `email`, `address`, `hours`, and `googleMapsUrl`.
- **Theme Tokens:** `obsidianBg` (`#0B0C0E`), `warmConcreteBg` (`#F4F3EF`), `voltAccent` (`#FF5A1F`), and `steelAccent` (`#E8EAED`).
- **Coach, Metrics & 3D Hotspots:** `coach`, `metrics`, `cameraPresets`, and `hotspots` (`01. Olympic Strength Zone`, `02. Conditioning & Turf`, `03. Recovery & Sauna`).
- **Programs, Memberships, Reviews & FAQ:** `programCategories`, `programs`, `memberships` (`₹` pricing), `reviews`, and `faqs`.

### Step 2: Preview Locally & Push to GitHub (`bnavatdevs`)
No `npm install` or build step is required. Serve the project folder with any static server (e.g., `npx serve .` or VS Code Live Server), verify the 3D scene, camera presets, raycasted hotspots, filters, and WhatsApp links, then commit and push to your GitHub repository under `bnavatdevs`.

### Step 3: Deploy on Vercel (Zero-Build Edge)
1. Import the GitHub repository into **Vercel**.
2. Leave **Build Command** empty and **Output Directory** as root (`.`).
3. Deploy — `vercel.json` automatically configures edge headers and caching for static assets and `config.js`.
# bnavat-gym-3d-template
