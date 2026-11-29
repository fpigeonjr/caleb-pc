# Caleb's PC — AM4 Upgrade & Bazzite Linux Migration Planner

Interactive Astro + Tailwind CSS static upgrade dashboard (Catppuccin Mocha theme) hosted on GitHub Pages (`https://fpigeonjr.github.io/caleb-pc`).

## Audited Baseline Hardware (Nov 2026)
- **CPU:** AMD Ryzen 5 2600 (6C/12T, Zen+, AM4) → **Priority #1 Upgrade**
- **GPU:** Gigabyte AMD Radeon RX 6700 XT (12GB GDDR6) → **Keep (Gold-standard Linux/Bazzite GPU)**
- **Motherboard:** Gigabyte B450M DS3H V2 (mATX, AM4, 4 RAM slots, 1× PCIe 3.0 M.2)
- **BIOS:** Version **F1 (Aug 16, 2020)** → **Must flash to F67/F68+ BEFORE removing Ryzen 5 2600**
- **RAM:** 16GB (2×8GB) DDR4-3200 CL16 (XMP active, 2 open slots)
- **PSU:** EVGA 750 GQ (750W 80+ Gold, semi-modular) → **Keep (Plentiful headroom)**
- **Storage:** Toshiba 512GB NVMe SSD (~95 GiB free) → **Priority #2 Upgrade (Clean Bazzite wipe onto 1TB/2TB NVMe)**
- **Display:** BenQ EW3270U (32" 4K @ 60Hz, HDR, FreeSync — use DisplayPort)
- **Peripherals & Network:** Keychron Q1 (`3434:0100`), Razer Basilisk V2, Corsair VOID PRO Wireless, Realtek RTL8168 GbE, Realtek ALC887 audio
- **OS Migration Plan:** Clean wipe from EoS Windows 10 Pro → **Bazzite Linux (Desktop KDE Plasma · AMD GPU)**

## Final Secured Upgrade Build — **$446.96 pre-tax (~$483.83 w/ TX tax)** ✓
*(All parts secured Nov 27–28, 2026! Preset dollar totals in the UI are computed dynamically from [`src/data/upgradeData.ts`](./src/data/upgradeData.ts).)*

- **CPU + Cooler (Ordered — Newegg, arriving Dec 4):** AMD Ryzen 7 5700X w/ `BFF23` (`$159.00`) + **FREE** Rosewill RWGCM2-51D 120mm 5-heatpipe digital air cooler (`$0.00`, `158mm` tall, paste included) — **`$172.12` OTD**
- **Primary SSD (Picked up — Micro Center Austin):** Inland TN320 1TB PCIe 3.0 x4 3D TLC NVMe (`SKU 529776`) — **`$149.99`**
- **Gaming Monitor (Picked up — Micro Center Austin):** Acer Nitro MGB270U P2biipx 27" 1440p 144Hz IPS (`SKU 111120`) — **`$109.99`** *(pair with BenQ 32" 4K/60Hz as 2nd display)*
- **Migration Extras (Picked up — Micro Center Austin):** Inland USB-C Tool-Free NVMe Enclosure (`SKU 364190`, `$19.99`) + Micro Center 32GB USB 3.1 (`SKU 482091`, `$7.99`) — **`$27.98`**
- **Kept Existing ($0):** RX 6700 XT 12GB · B450M DS3H V2 *(flash BIOS F1 → F68+ before CPU swap!)* · 16GB DDR4-3200 · EVGA 750 GQ (750W 80+ Gold) · BenQ EW3270U 32" 4K

### Comparison Presets Included in UI
1. **✓ Secured Build (~$447 pre-tax, Default):** Final Newegg + Micro Center Austin build listed above
2. **No-Monitor Min (~$309 pre-tax):** 5700X + Free Cooler + Inland 1TB · Keep BenQ 4K/60
3. **All-Online 240Hz (~$470 pre-tax):** Newegg + Amazon reference w/ KLEVV C910 1TB + AOC 240Hz IPS
4. **All-Online ASUS (~$503 pre-tax):** Newegg + Amazon reference w/ ASUS TUF VG27AQ3A 180Hz IPS
5. **AM5 mATX Ref (~$568 pre-tax):** Micro Center Austin Bundle `5007384` (Ryzen 5 7500X3D + ASRock B850M-C + 16GB DDR5) + Assassin X 120 SE + Inland TN320 1TB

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
