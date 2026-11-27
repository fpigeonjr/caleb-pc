# Caleb's PC — AM4 Upgrade & Bazzite Linux Migration Planner

Interactive Astro + Tailwind CSS static upgrade dashboard (Catppuccin Mocha theme) hosted on GitHub Pages (`https://fpigeonjr.github.io/caleb-pc`).

## Audited Baseline Hardware (Nov 2026)
- **CPU:** AMD Ryzen 5 2600 (6C/12T, Zen+, AM4) → **Priority #1 Upgrade**
- **GPU:** Gigabyte AMD Radeon RX 6700 XT (12GB GDDR6) → **Keep (Gold-standard Linux/Bazzite GPU)**
- **Motherboard:** Gigabyte B450M DS3H V2 (mATX, AM4, 4 RAM slots, 1× PCIe 3.0 M.2)
- **BIOS:** Version **F1 (Aug 16, 2020)** → **Must flash to F67/F68+ BEFORE removing Ryzen 5 2600**
- **RAM:** 16GB (2×8GB) DDR4-3200 CL16 (XMP active, 2 open slots)
- **Storage:** Toshiba 512GB NVMe SSD (~95 GiB free) → **Priority #2 Upgrade (Clean Bazzite wipe onto 1TB/2TB NVMe)**
- **Display:** BenQ EW3270U (32" 4K @ 60Hz, HDR, FreeSync — use DisplayPort)
- **Peripherals & Network:** Keychron Q1 (`3434:0100`), Razer Basilisk V2, Corsair VOID PRO Wireless, Realtek RTL8168 GbE, Realtek ALC887 audio
- **OS Migration Plan:** Clean wipe from EoS Windows 10 Pro → **Bazzite Linux (Desktop KDE Plasma · AMD GPU)**

## Upgrade Tier Presets (Black Friday Nov 27, 2026)
*(Preset dollar totals in the UI are computed dynamically from [`src/data/upgradeData.ts`](./src/data/upgradeData.ts).)*

1. **Bazzite Ready (~$293 pre-tax):** Ryzen 7 5700X ($152.99) + Assassin X 120 SE ($19.99) + 1TB Online TLC NVMe ($119.99) · Keep 16GB DDR4 & BenQ 4K/60
2. **AM4 Clean-Wipe (~$318 pre-tax, Default):** Adds USB-C NVMe Enclosure & 32GB USB Stick ($24.99) so the old 512GB Toshiba stays untouched as an external backup drive
3. **AM4 2TB + 32GB (~$503 pre-tax):** Steps up to TeamGroup MP44L 2TB ($249.99) + optional +16GB DDR4 Deal Target ($54.99 — verify live pricing)
4. **AM4 + 1440p/165Hz (~$506 pre-tax):** Combines 5700X with live Micro Center Austin deals (ASUS TUF VG27AQE5A 27" QHD 165Hz $149.99, Inland TN320 1TB $149.99, Assassin X 120R $32.99, DP 1.4 + USB $19.99)
5. **AM5 mATX Jump (~$583 pre-tax):** Micro Center Austin Bundle `5007384` (Ryzen 5 7500X3D pre-installed + ASRock B850M-C mATX + 16GB DDR5-6000 for $399.99) + Assassin X 120R + Inland TN320 1TB

*(Ryzen 7 5700X3D is also included in the CPU slot as a deal-hunt tracker — late-2026 street prices sit around $300–$340+, so only grab it under ~$280; above $300 the AM5 bundle wins.)*

## Features
- **Interactive Upgrade Configurator:** Supports `$0 Keep Existing` slots (promoting to a store channel automatically if you enter a non-zero custom price like thermal paste) plus automatic AM5 DDR5 guardrails.
- **Live Deal Price Overrides & Editable Budget Goal:** Type live Black Friday prices into any part box (saved in `localStorage`) to recalculate pre-tax, TX 8.25% out-the-door totals, and $/TB storage math instantly.
- **Shareable Plan URLs:** Copies an authoritative plan snapshot URL encoding part picks, custom prices, store splits, budget goal, and tax rate.
- **Online vs. Micro Center Austin Split:** Separate checklists for shipped online orders and optional Austin pickups.
- **Bazzite Compatibility Matrix & 5-Phase Migration Checklist:** Covers BIOS F1 → F68 Q-Flash, AM4 & AM5 hardware paths, ReBAR/XMP/EXPO setup, OpenRazer (`ujust install-openrazer`), Keychron Q1 VIA udev rule (`/etc/udev/rules.d/99-keychron.rules`), and Corsair VOID PRO (`brew install headsetcontrol`).

## Local Development

```bash
npm install
npm run dev
```

## Updating Baseline Prices
Edit [`src/data/upgradeData.ts`](./src/data/upgradeData.ts) (and bump `STORAGE_KEY` in [`src/scripts/planner.ts`](./src/scripts/planner.ts) if defaults change) and push to `main` — GitHub Actions automatically rebuilds and publishes to GitHub Pages.

## Deploying to GitHub Pages
1. Create the `caleb-pc` repository on GitHub and push `main`:
   ```bash
   git remote add origin git@github.com:fpigeonjr/caleb-pc.git
   git push -u origin main
   ```
2. In GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) deploys automatically to `https://fpigeonjr.github.io/caleb-pc`.
