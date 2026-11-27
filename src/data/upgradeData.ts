export type BuyChannel = 'online' | 'microcenter' | 'keep';

export type SlotId = 'cpu' | 'cooler' | 'ssd' | 'ram' | 'monitor' | 'extras';

export interface ExternalLink {
  label: string;
  url: string;
  channel: 'online' | 'microcenter' | 'reference';
}

export interface PartOption {
  id: string;
  name: string;
  shortName: string;
  price: number;
  defaultChannel: BuyChannel;
  badge?: string;
  specs: string[];
  notes: string;
  watchOut?: string;
  linuxTag: string;
  links: ExternalLink[];
  capacityTb?: number;
  includesDdr5?: boolean;
}

export interface PartSlot {
  id: SlotId;
  title: string;
  subtitle: string;
  icon: string;
  defaultOptionId: string;
  options: PartOption[];
}

export interface UpgradePreset {
  id: string;
  name: string;
  tagline: string;
  budgetHint: number;
  selections: Record<SlotId, string>;
}

export interface AuditComponent {
  component: string;
  detected: string;
  status: string;
  tone: 'red' | 'yellow' | 'green' | 'blue';
  summary: string;
}

export interface BazziteCompatItem {
  hardware: string;
  category: string;
  verdict: string;
  tone: 'green' | 'teal' | 'yellow';
  details: string;
  setupTip: string;
  command?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  tip?: string;
  command?: string;
}

export interface ChecklistPhase {
  id: string;
  title: string;
  timing: string;
  items: ChecklistItem[];
}

export interface AustinSynergyStop {
  id: string;
  aisle: string;
  title: string;
  highlightPick: string;
  notes: string[];
  skipNote: string;
}

export const KEEP_RAM_OPTION_ID = 'keep-16gb-ddr4';

export const DEFAULT_SSD_REFS = {
  online1Tb: 'wd-sn580-1tb-online',
  mc1Tb: 'inland-tn320-1tb-mc',
  online2Tb: 'mp44l-2tb-online',
} as const;

export const UPGRADE_META = {
  budgetTarget: 350,
  defaultTaxRate: 0.0825, // TX 8.25% sales tax
  lastVerified: '2026-11-27',
  marketContext: 'Black Friday 2026 — Online Deals + Live Micro Center Austin Stock',
  migrationPlan: 'Clean Wipe → Bazzite Linux (KDE Plasma Desktop, AMD GPU)',
  currentRigSummary: 'Ryzen 5 2600 · RX 6700 XT 12GB · B450M DS3H V2 (BIOS F1) · 16GB DDR4 · 512GB NVMe',
};

export const MICRO_CENTER_AUSTIN = {
  name: 'Micro Center — Austin, TX',
  address: '12707 N. Mopac Expy, Austin, TX 78727-4229',
  hoursMonSat: 'Mon–Sat: 10:00 AM – 9:00 PM',
  hoursSun: 'Sun: 11:00 AM – 6:00 PM',
  storeUrl: 'https://www.microcenter.com/site/stores/austin.aspx',
  bundlesUrl: 'https://www.microcenter.com/site/content/bundle-and-save.aspx',
  mapsUrl: 'https://maps.google.com/?q=Micro+Center+12707+N+Mopac+Expy+Austin+TX+78727',
};

export const CURRENT_HARDWARE_AUDIT: AuditComponent[] = [
  {
    component: 'CPU',
    detected: 'AMD Ryzen 5 2600 (6C/12T, Zen+, AM4)',
    status: 'Priority #1 Upgrade',
    tone: 'red',
    summary: '8-year-old CPU holding back the RX 6700 XT, 1% lows, and Proton shader compilation.',
  },
  {
    component: 'BIOS',
    detected: 'Version F1 (Aug 16, 2020)',
    status: 'Flash Before Swap!',
    tone: 'red',
    summary: 'Factory BIOS — must update to F67/F68+ while the 2600 is still installed to boot Ryzen 5000 & unlock ReBAR.',
  },
  {
    component: 'Storage',
    detected: 'Toshiba 512 GB NVMe (~95 GiB free)',
    status: 'Priority #2 Upgrade',
    tone: 'yellow',
    summary: 'Nearly full and the board only has 1× M.2 slot. Replace with a 1TB or 2TB NVMe for clean Bazzite.',
  },
  {
    component: 'GPU',
    detected: 'Gigabyte Radeon RX 6700 XT 12GB',
    status: 'Keep — Linux Gold',
    tone: 'green',
    summary: 'Strong 1440p card (4K w/ FSR) with native open-source amdgpu + Mesa RADV + Gamescope support.',
  },
  {
    component: 'Motherboard',
    detected: 'Gigabyte B450M DS3H V2 (mATX, AM4)',
    status: 'Keep (Flash F68)',
    tone: 'blue',
    summary: '4 RAM slots, 1× PCIe 3.0 M.2, budget VRMs — pairs best with a 65W Zen 3 CPU like the Ryzen 7 5700X.',
  },
  {
    component: 'RAM',
    detected: '16 GB (2×8 GB) DDR4-3200 CL16',
    status: 'Keep or +16 GB',
    tone: 'blue',
    summary: 'Running properly at XMP 3200 MT/s with 2 open slots. Bazzite runs lean on 16GB; 32GB helps heavy multitasking.',
  },
  {
    component: 'Display',
    detected: 'BenQ EW3270U (32" 4K @ 60Hz, FreeSync)',
    status: 'Use DisplayPort',
    tone: 'green',
    summary: 'Sharp 4K/60 display (great via DisplayPort); optional 27" 1440p 165Hz pairs even better with the RX 6700 XT.',
  },
  {
    component: 'Peripherals & OS',
    detected: 'Keychron Q1 · Basilisk V2 · VOID PRO · Win 10 Pro',
    status: 'Bazzite Ready',
    tone: 'green',
    summary: 'All peripherals + Realtek RTL8168 GbE & ALC887 audio work on Bazzite; ideal moment to leave EoS Windows 10.',
  },
];

export const PART_SLOTS: PartSlot[] = [
  {
    id: 'cpu',
    title: 'CPU / Platform Upgrade (Biggest Bottleneck)',
    subtitle: 'Jump from Ryzen 5 2600 (Zen+) to Zen 3 AM4 (+45–70% gaming) — or leap straight to AM5 mATX',
    icon: 'CPU',
    defaultOptionId: 'ryzen-7-5700x',
    options: [
      {
        id: 'ryzen-7-5700x',
        name: 'AMD Ryzen 7 5700X (8C/16T, Zen 3, 65W TDP, AM4)',
        shortName: 'Ryzen 7 5700X (65W)',
        price: 152.99,
        defaultChannel: 'online',
        badge: 'Best Board Match',
        specs: [
          'Amazon Black Friday 2026 deal ~$152.99 (Newegg ~$164.99; reg ~$196)',
          '8 Cores / 16 Threads · 32 MB L3 · 65W TDP — ideal for B450M DS3H V2 budget VRMs',
          '+45% to +70% gaming uplift over Ryzen 5 2600 + much faster Proton shader compiles',
          'No stock cooler in box — pair with a ~$20 Thermalright Assassin X 120 SE',
        ],
        notes:
          'Hands-down the smartest value upgrade for Caleb’s exact motherboard. Runs cool and quiet without stressing the B450M DS3H V2’s entry-level VRMs, unlocking the RX 6700 XT immediately.',
        watchOut:
          'MANDATORY: Update Gigabyte B450M DS3H V2 BIOS from F1 (2020) to F67/F68+ BEFORE pulling out the Ryzen 5 2600, or the PC will not boot!',
        linuxTag: 'Zen 3 + ReBAR native',
        links: [
          {
            label: 'Amazon 5700X',
            url: 'https://www.amazon.com/s?k=AMD+Ryzen+7+5700X',
            channel: 'online',
          },
          {
            label: 'Newegg 5700X',
            url: 'https://www.newegg.com/p/pl?d=Ryzen+7+5700X',
            channel: 'online',
          },
        ],
      },
      {
        id: 'ryzen-7-5800xt',
        name: 'AMD Ryzen 7 5800XT (8C/16T, 105W TDP, Includes Wraith Prism Cooler)',
        shortName: 'Ryzen 7 5800XT (Boxed)',
        price: 239.0,
        defaultChannel: 'online',
        badge: 'Cooler Included',
        specs: [
          'Black Friday street price ~$219–$239 (check Newegg promo codes & Amazon)',
          'Higher boost clocks (up to 4.8 GHz) + includes AMD Wraith Prism RGB cooler in box',
          '105W TDP — draws noticeably more VRM current than the 65W 5700X',
          'Requires Gigabyte BIOS F60 or newer (flash to latest F67/F68+)',
        ],
        notes:
          'Hassle-free boxed alternative if you don’t want to buy a separate cooler. However, the 5700X ($153) + Assassin X 120 SE ($20) costs ~$66 less AND runs cooler on a B450M board.',
        watchOut:
          'Ensure solid case airflow over the B450M DS3H V2 VRMs (a top-down Wraith Prism actually blows air over the VRM area, which helps!).',
        linuxTag: 'Zen 3 + ReBAR native',
        links: [
          {
            label: 'Amazon 5800XT',
            url: 'https://www.amazon.com/s?k=AMD+Ryzen+7+5800XT',
            channel: 'online',
          },
          {
            label: 'Newegg 5800XT',
            url: 'https://www.newegg.com/p/pl?d=Ryzen+7+5800XT',
            channel: 'online',
          },
        ],
      },
      {
        id: 'ryzen-7-5700x3d',
        name: 'AMD Ryzen 7 5700X3D (8C/16T, 96MB 3D V-Cache, AM4 — Deal-Hunt Only)',
        shortName: 'Ryzen 7 5700X3D',
        price: 319.99,
        defaultChannel: 'online',
        badge: 'Buy Only <$280',
        specs: [
          'Dwindling late-2026 stock pushed street prices to ~$300–$340+ (edit box if you find a deal!)',
          '96 MB 3D V-Cache — AM4 gaming king with huge 1% low FPS gains in CPU-heavy games',
          'Rule of thumb: ONLY grab if you spot a Black Friday drop under ~$260–$280',
          'Above $300, save your money toward the $399.99 Micro Center AM5 7500X3D bundle instead',
        ],
        notes:
          'Incredible drop-in AM4 gaming chip, but late-2026 scarcity inflated street prices past the point of good value. Included here so you can plug in a live sub-$280 deal if one pops up.',
        watchOut:
          'Flash BIOS to F67/F68+ first, confirm your PSU is 600W+, and pair with a decent tower cooler (Assassin X 120 SE or Peerless Assassin 120 SE).',
        linuxTag: 'AM4 3D V-Cache',
        links: [
          {
            label: 'Amazon 5700X3D',
            url: 'https://www.amazon.com/s?k=AMD+Ryzen+7+5700X3D',
            channel: 'online',
          },
          {
            label: 'MC 5700X3D Search',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=5700X3D',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'mc-7500x3d-am5-matx',
        name: 'AM5 Jump: Ryzen 5 7500X3D + ASRock B850M-C mATX + 16GB DDR5-6000 (Bundle 5007384)',
        shortName: 'AM5 7500X3D mATX Bundle',
        price: 399.99,
        defaultChannel: 'microcenter',
        badge: '25+ In Stock (MC)',
        includesDdr5: true,
        specs: [
          'Verified 25+ NEW IN STOCK at Micro Center Austin ($399.99, saves $249.98)',
          'ASRock B850M-C is Micro-ATX — drops straight into Caleb’s existing mATX case!',
          'CPU pre-installed on board (zero bent-pin risk) + includes 16GB DDR5-6000',
          'Unlocks PCIe 4.0/5.0, multiple M.2 slots, modern VRMs, and future AM5 CPUs',
        ],
        notes:
          'The killer late-2026 option if Caleb wants to spend ~$550–$600 total: skips buying inflated standalone DDR4 ($210) or a $300+ AM4 X3D chip and puts him on modern AM5 with 3D V-Cache.',
        watchOut:
          'Selecting this bundle automatically resets the DDR4 RAM slot below to $0 (DDR5 is already included!). Install the single DDR5 stick in slot A2 and confirm AM5 mounting hardware on your cooler.',
        linuxTag: 'AM5 3D V-Cache + B850M',
        links: [
          {
            label: 'MC Bundle 5007384',
            url: 'https://www.microcenter.com/product/5007384/amd-ryzen-5-7500x3d,-asrock-b850m-c-am5,-gskill-flare-x5-series-16gb-ddr5-6000,-computer-build-bundle',
            channel: 'microcenter',
          },
          {
            label: 'MC AMD Bundles',
            url: 'https://www.microcenter.com/site/content/bundle-and-save.aspx',
            channel: 'microcenter',
          },
        ],
      },
    ],
  },
  {
    id: 'cooler',
    title: 'CPU Air Cooler (AM4 / AM5)',
    subtitle: 'Ryzen 7 5700X & 5700X3D ship without a cooler — $20–$35 buys whisper-quiet temps',
    icon: 'FAN',
    defaultOptionId: 'assassin-x-120-se',
    options: [
      {
        id: 'assassin-x-120-se',
        name: 'Thermalright Assassin X 120 Refined SE (Single-Tower 120mm PWM)',
        shortName: 'Assassin X 120 SE',
        price: 19.99,
        defaultChannel: 'online',
        badge: 'Best $20 Pick',
        specs: [
          '~$18–$22 on Amazon / Newegg — includes TF4/TF7 thermal paste in the box',
          '4× 6mm heatpipes · 148mm height (fits nearly every mATX case easily)',
          'Effortlessly cools the 65W Ryzen 7 5700X or 7500X3D under quiet fan curves',
          'Zero RAM clearance overhang on B450M DS3H V2’s 4 DIMM slots',
        ],
        notes:
          'Unbeatable value for a 65W Zen 3 upgrade — massively quieter and cooler than the stock Ryzen 5 2600 Wraith Stealth.',
        watchOut:
          'Keep the motherboard’s stock AM4 rear metal backplate in place when mounting, and peel the clear plastic film off the cold plate!',
        linuxTag: 'AM4/AM5 PWM native',
        links: [
          {
            label: 'Amazon Assassin X',
            url: 'https://www.amazon.com/s?k=Thermalright+Assassin+X+120+Refined+SE',
            channel: 'online',
          },
        ],
      },
      {
        id: 'assassin-x-120r-mc',
        name: 'Thermalright Assassin X 120R Digital - Black (MC Austin · SKU 959528)',
        shortName: 'Assassin X 120R (MC)',
        price: 32.99,
        defaultChannel: 'microcenter',
        badge: '7 In Stock (MC)',
        specs: [
          'Verified Nov 27: 7 in stock at Micro Center Austin ($32.99, reg $44.99)',
          '151mm tall black single-tower with digital top display + AM4/AM5 brackets',
          'Same-day pickup if combining with an Austin trip',
          'PWM cooling works natively; top readout uses an open-source Linux helper',
        ],
        notes:
          'Great in-store Austin pickup cooler if you want everything in one run and like the clean matte-black shroud.',
        watchOut:
          'Peel the protective plastic film off the base! Measure your case cooler height clearance (needs ≥152mm).',
        linuxTag: 'AM4/AM5 PWM native',
        links: [
          {
            label: 'MC SKU 959528',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=959528',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'peerless-assassin-online',
        name: 'Thermalright Peerless Assassin 120 SE (Dual-Tower 6-Heatpipe)',
        shortName: 'Peerless Assassin 120 SE',
        price: 34.9,
        defaultChannel: 'online',
        badge: 'Best for 105W+',
        specs: [
          '~$34.90 on Amazon (saves $15 vs Micro Center’s $49.99 SKU 959262)',
          'Dual-tower heatsink + dual 120mm PWM fans — easily tames 5800XT & 5700X3D',
          '155mm height — check existing mATX case clearance before ordering',
          'Includes AM4 & AM5 mounting kits + Thermalright thermal paste',
        ],
        notes:
          'Top recommendation if choosing a hotter 105W CPU or wanting overkill quiet cooling that carries over to any future build.',
        watchOut: '155mm tall — verify your existing case allows at least 156mm CPU cooler clearance.',
        linuxTag: 'AM4/AM5 PWM native',
        links: [
          {
            label: 'Amazon Peerless Assassin',
            url: 'https://www.amazon.com/s?k=Thermalright+Peerless+Assassin+120+SE',
            channel: 'online',
          },
          {
            label: 'MC SKU 959262',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=959262',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'keep-existing-cooler',
        name: 'Keep Existing Cooler (or Use 5800XT Included Wraith Prism)',
        shortName: 'Keep / Boxed Cooler',
        price: 0,
        defaultChannel: 'keep',
        badge: '$0 Reuse',
        specs: [
          'Zero extra spend if Caleb already has an aftermarket AM4 tower cooler',
          'Also valid if buying the boxed Ryzen 7 5800XT (ships with Wraith Prism)',
          'Type ~$6–$8 in the price box if you need a fresh tube of thermal paste (Arctic MX-6)',
        ],
        notes:
          'Check inside the case before ordering — if it’s only the tiny stock Ryzen 2600 Wraith Stealth, spend $20 on the Assassin X 120 SE instead.',
        watchOut:
          'Don’t reuse dried-out 6-year-old paste! Always clean the old cooler base with 90%+ isopropyl alcohol and apply fresh paste.',
        linuxTag: 'Reuse existing',
        links: [
          {
            label: 'Amazon Arctic MX-6',
            url: 'https://www.amazon.com/s?k=Arctic+MX-6+thermal+paste',
            channel: 'online',
          },
        ],
      },
    ],
  },
  {
    id: 'ssd',
    title: 'Primary NVMe SSD (Clean Bazzite Install)',
    subtitle: 'B450M DS3H V2 has only 1× M.2 slot — swap out the cramped 512GB Toshiba for 1TB or 2TB',
    icon: 'SSD',
    defaultOptionId: 'wd-sn580-1tb-online',
    options: [
      {
        id: 'wd-sn580-1tb-online',
        name: '1TB PCIe Gen 4 TLC NVMe Deal Target (WD Blue SN580 / SN5000 / Online)',
        shortName: '1TB TLC NVMe (Online)',
        price: 119.99,
        capacityTb: 1,
        defaultChannel: 'online',
        badge: 'Best Budget 1TB',
        specs: [
          'Target $105–$125 direct-retail 1TB TLC NVMe (WD SN580/SN5000, Lexar, TeamGroup)',
          'Doubles current 512GB capacity (~931 GiB usable → ~900 GiB free after Bazzite!)',
          'PCIe 4.0 drives run cleanly at full PCIe 3.0 x4 speeds on B450M and carry over to AM5',
          'Edit the price box with whatever live Black Friday flash deal you grab',
        ],
        notes:
          'Late-2026 NAND inflation pushed 2TB drives to $250–$350+, making a ~$120 1TB TLC drive the smartest clean-wipe Bazzite upgrade right now.',
        watchOut:
          'Check "Sold and Shipped by Amazon/Newegg" (avoid inflated 3rd-party scalpers). B450M only has 1 M.2 slot — back up Windows files before removing the old 512GB Toshiba!',
        linuxTag: 'NVMe + TLC native',
        links: [
          {
            label: 'Amazon 1TB NVMe',
            url: 'https://www.amazon.com/s?k=1TB+NVMe+SSD+TLC',
            channel: 'online',
          },
          {
            label: 'Newegg 1TB NVMe',
            url: 'https://www.newegg.com/p/pl?d=1TB+NVMe+SSD',
            channel: 'online',
          },
        ],
      },
      {
        id: 'inland-tn320-1tb-mc',
        name: 'Inland TN320 1TB PCIe Gen 3.0 x4 3D TLC NVMe (MC Austin · SKU 529776)',
        shortName: 'Inland TN320 1TB (MC)',
        price: 149.99,
        capacityTb: 1,
        defaultChannel: 'microcenter',
        badge: '25+ In Stock (MC)',
        specs: [
          'Verified Nov 27: 25+ in stock at Micro Center Austin ($149.99, reg $399.99)',
          '3D TLC NAND — matches the B450M DS3H V2’s PCIe 3.0 x4 slot natively',
          'Zero shipping wait if picking up in Austin alongside other deals',
          'Saves $200 vs Austin’s $349.99 2TB shelf floor (Crucial P510 SKU 843102)',
        ],
        notes:
          'Reliable in-store Austin pick with full 3D TLC endurance. Skip the $169.99 QLC Inland QN450 right next to it on the shelf.',
        linuxTag: 'NVMe + TLC native',
        links: [
          {
            label: 'MC SKU 529776',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=529776',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'mp44l-2tb-online',
        name: 'TeamGroup MP44L 2TB PCIe Gen 4.0 x4 TLC NVMe (Online Deal)',
        shortName: 'MP44L 2TB (Online)',
        price: 249.99,
        capacityTb: 2,
        defaultChannel: 'online',
        badge: 'Best 2TB Value',
        specs: [
          'Black Friday 2026 range ~$230–$260 online (vs $349–$420 for Samsung/WD 2TB)',
          'Huge ~1.86 TiB usable — ideal since B450M DS3H V2 only has ONE M.2 slot!',
          'PCIe 4.0 TLC drive that drops into your B450M now and moves straight to AM5 later',
          'Holds Bazzite OS + 15–25 big AAA Steam games with zero juggling',
        ],
        notes:
          'Because Caleb’s B450M board only has a single M.2 slot, stepping up to 2TB now avoids ever having to clone/swap your primary Bazzite drive later — if you catch a flash sale near $230–$250.',
        watchOut:
          'Watch live $/TB math in Tab 3 — if 2TB jumps above $260 while 1TB is $120, 1TB wins on value (and you still have 4× SATA III ports for a cheap game drive later).',
        linuxTag: 'NVMe Gen 4 + TLC',
        links: [
          {
            label: 'Amazon MP44L 2TB',
            url: 'https://www.amazon.com/s?k=TeamGroup+MP44L+2TB+NVMe',
            channel: 'online',
          },
          {
            label: 'Newegg 2TB NVMe',
            url: 'https://www.newegg.com/p/pl?d=2TB+NVMe+SSD',
            channel: 'online',
          },
        ],
      },
      {
        id: 'samsung-990-pro-2tb',
        name: 'Samsung 990 PRO 2TB PCIe Gen 4 NVMe (Flagship DRAM TLC)',
        shortName: 'Samsung 990 Pro 2TB',
        price: 349.99,
        capacityTb: 2,
        defaultChannel: 'online',
        badge: 'Flagship 2TB',
        specs: [
          'Black Friday 2026 markdown ~$349.99 (down from $639 inflated peak; matches MC Crucial P510 2TB)',
          'Top-tier DRAM cache + endurance — built to outlast this rig and the next',
          'Overkill for PCIe 3.0 B450M speeds today, but zero-compromise for future AM5/PCIe 4+',
        ],
        notes:
          'Included as the late-2026 flagship 2TB reference price ($349.99). Unless you specifically want flagship DRAM endurance, the ~$120 1TB or ~$250 MP44L 2TB makes much more sense.',
        watchOut: 'Costs ~$175/TB right now — check Tab 3’s $/TB analyzer before splurging.',
        linuxTag: 'NVMe Flagship TLC',
        links: [
          {
            label: 'Amazon 990 Pro 2TB',
            url: 'https://www.amazon.com/s?k=Samsung+990+PRO+2TB',
            channel: 'online',
          },
          {
            label: 'MC 2TB Floor (843102)',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=843102',
            channel: 'microcenter',
          },
        ],
      },
    ],
  },
  {
    id: 'ram',
    title: 'Memory Upgrade (16GB → 32GB DDR4 Reality Check)',
    subtitle: '2026 "RAMpocalypse" inflated standalone DDR4 kits — keep 16GB on lean Bazzite unless you find a sub-$60 deal!',
    icon: 'RAM',
    defaultOptionId: KEEP_RAM_OPTION_ID,
    options: [
      {
        id: KEEP_RAM_OPTION_ID,
        name: 'Keep Existing 16GB (2×8GB) DDR4-3200 CL16 (or Use AM5 Bundle DDR5)',
        shortName: 'Keep 16GB ($0)',
        price: 0,
        defaultChannel: 'keep',
        badge: 'Smart 2026 Pick',
        specs: [
          'Already running dual-channel DDR4-3200 CL16 with XMP enabled',
          'Bazzite Linux uses far less idle RAM than Windows 10/11 (~1.5–2 GB vs ~5 GB)',
          'Avoids paying inflated Nov 2026 memory prices; 2 open slots remain ready anytime',
          'Automatically selected when choosing the Micro Center AM5 DDR5 bundle',
        ],
        notes:
          'Zero-dollar default that works great on Bazzite! Because Linux is leaner than Windows, 16GB goes noticeably further after migrating — only upgrade if you spot a verified budget 2×8GB deal.',
        linuxTag: 'Dual-Channel XMP 3200',
        links: [],
      },
      {
        id: 'add-16gb-ddr4-online',
        name: 'Add Matching 16GB (2×8GB) DDR4-3200 CL16 → 32GB Total (Deal Target)',
        shortName: '+16GB Deal Target',
        price: 54.99,
        defaultChannel: 'online',
        badge: 'Verify Live Price',
        specs: [
          'Deal-hunt target ~$45–$60 (verify live Amazon/Newegg listings — Nov 2026 kits often spike to $85–$125!)',
          'Fills the 2 open DIMM slots on B450M DS3H V2 for 32GB total RAM',
          'Eliminates stutter in heavy AAA games + Discord + browser tabs simultaneously',
          'Edit the price box with the exact live listing before deciding vs. keeping 16GB',
        ],
        notes:
          'Cheapest path to 32GB IF you catch a genuine sub-$60 2×8GB kit. Check the exact timings on Caleb’s existing sticks (e.g., 16-18-18-38 @ 1.35V) and skip if online prices crept above ~$80.',
        watchOut:
          '4 mixed sticks on B450 occasionally need to drop from 3200 to 3000/2933 MT/s if XMP is unstable — easy 10-second tweak in BIOS F68.',
        linuxTag: '32GB Dual-Channel',
        links: [
          {
            label: 'Amazon 2×8GB DDR4-3200',
            url: 'https://www.amazon.com/s?k=16GB+2x8GB+DDR4+3200+CL16',
            channel: 'online',
          },
          {
            label: 'Newegg 2×8GB DDR4-3200',
            url: 'https://www.newegg.com/p/pl?d=16GB+2x8GB+DDR4+3200+CL16',
            channel: 'online',
          },
        ],
      },
      {
        id: 'mc-ripjaws-16gb-ddr4',
        name: 'G.Skill Ripjaws V 16GB (2×8GB) DDR4-3200 CL16 (MC Austin · SKU 348201)',
        shortName: 'Ripjaws V 16GB (MC)',
        price: 134.99,
        defaultChannel: 'microcenter',
        badge: 'Inflated In-Store',
        specs: [
          'Verified Nov 24–27 at Micro Center Austin ($134.99 shelf price)',
          'Included so you can see how much 2026 RAM inflation hit brick-and-mortar DDR4',
          'Keep existing 16GB or hunt an online deal instead of paying $135 in-store',
        ],
        notes:
          'Reference price from Austin’s actual shelves — skip buying standalone DDR4 at Micro Center unless you catch an Open-Box clearance tag under $55.',
        watchOut: 'Do NOT pay $135 for 16GB DDR4 when keeping 16GB on Bazzite costs $0.',
        linuxTag: 'DDR4-3200 CL16',
        links: [
          {
            label: 'MC SKU 348201',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=348201',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'replace-32gb-ddr4-online',
        name: 'Replace w/ Fresh 32GB (2×16GB) DDR4-3200 CL16 Kit (Online)',
        shortName: '32GB (2×16GB) Kit',
        price: 209.99,
        defaultChannel: 'online',
        badge: 'Wait for Drop',
        specs: [
          'Nov 2026 Black Friday market price ~$200–$249 (TeamGroup / Corsair / Kingston)',
          '2-stick topology is easiest on B450 memory controllers at full 3200–3600 MT/s',
          'Reality check: $210 on legacy DDR4 is over HALF the cost of MC’s $399.99 AM5 bundle!',
        ],
        notes:
          'Only pick this if you spot a surprise flash sale under ~$85 (edit the price box!). At $209.99, either keep 16GB or jump straight to the $399.99 AM5 bundle.',
        watchOut: 'Heavily inflated in Nov 2026 — compare against the AM5 7500X3D mATX preset!',
        linuxTag: '32GB 2-Stick Clean',
        links: [
          {
            label: 'Amazon 32GB DDR4',
            url: 'https://www.amazon.com/s?k=32GB+2x16GB+DDR4+3200+CL16',
            channel: 'online',
          },
          {
            label: 'Newegg 32GB DDR4',
            url: 'https://www.newegg.com/p/pl?d=32GB+2x16GB+DDR4+3200',
            channel: 'online',
          },
        ],
      },
    ],
  },
  {
    id: 'monitor',
    title: 'Display Upgrade (Optional High-Refresh 1440p)',
    subtitle: 'BenQ EW3270U is 4K/60Hz — adding a $150 27" 1440p 165Hz monitor transforms RX 6700 XT feel!',
    icon: 'DISP',
    defaultOptionId: 'keep-benq-4k60',
    options: [
      {
        id: 'keep-benq-4k60',
        name: 'Keep BenQ EW3270U (32" 4K 3840×2160 @ 60Hz, HDR, FreeSync)',
        shortName: 'Keep BenQ 4K/60 ($0)',
        price: 0,
        defaultChannel: 'keep',
        badge: 'Keep Existing',
        specs: [
          'Crisp 32" 4K panel for desktop, coding, media, and RPGs at 60 FPS',
          'Connect via DisplayPort (not HDMI!) for reliable VRR / FreeSync & 10-bit Wayland color',
          'Use AMD FSR Quality/Balanced or 1440p/1080p scaling in heavy AAA games',
        ],
        notes:
          'Zero-dollar default. Works great on Bazzite KDE Plasma over DisplayPort — upgrade only if Caleb wants silky 144–165Hz motion smoothness.',
        linuxTag: 'Wayland DisplayPort VRR',
        links: [],
      },
      {
        id: 'asus-tuf-1440p-mc',
        name: 'ASUS TUF Gaming VG27AQE5A 27" QHD 1440p 165Hz (MC Austin · SKU 098384)',
        shortName: 'ASUS TUF 1440p 165Hz (MC)',
        price: 149.99,
        defaultChannel: 'microcenter',
        badge: '-$30 BF Deal (MC)',
        specs: [
          'Verified LIVE Nov 27 at Micro Center Austin: $149.99 (down from $179.99, 25+ in stock!)',
          '27" 2560×1440 QHD · 165Hz · FreeSync — sweet-spot match for the RX 6700 XT 12GB',
          'Austin listing includes "One Free Gift with Purchase of this Monitor"',
          'Keep the BenQ 32" 4K as a secondary display (or desk work screen) via dual DisplayPort!',
        ],
        notes:
          'Biggest visual feel-upgrade per dollar if making a Micro Center Austin trip anyway — transforms fast-paced games compared to fighting 4K frame budgets at 60Hz.',
        watchOut:
          'Verify a DisplayPort 1.4 cable is included or grab one in-store; set refresh rate to 165Hz + Adaptive Sync = Automatic in KDE Plasma Display Settings.',
        linuxTag: '1440p 165Hz FreeSync',
        links: [
          {
            label: 'MC SKU 098384',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=098384',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'online-1440p-180hz',
        name: '27" 1440p 180Hz Fast IPS FreeSync Monitor (Online Deal Target)',
        shortName: '27" 1440p 180Hz (Online)',
        price: 169.99,
        defaultChannel: 'online',
        badge: 'No Drive Needed',
        specs: [
          'Black Friday online target $150–$180 (MSI G274QPF, AOC Q27G3XMN, Dell G2724D, LG)',
          '1440p Fast IPS + 165–180Hz FreeSync — unlocks full RX 6700 XT high-refresh gaming',
          'Delivered straight to your door — edit price box with exact live deal',
        ],
        notes:
          'Great online alternative if you aren’t making a trip to Austin. Almost every modern 1440p IPS panel works plug-and-play with AMD FreeSync on Bazzite.',
        linuxTag: '1440p 180Hz FreeSync',
        links: [
          {
            label: 'Amazon 27" 1440p 180Hz',
            url: 'https://www.amazon.com/s?k=27+inch+1440p+180hz+IPS+monitor+FreeSync',
            channel: 'online',
          },
        ],
      },
    ],
  },
  {
    id: 'extras',
    title: 'Migration Extras (Old NVMe Enclosure / Cables / PSU)',
    subtitle: 'Handy add-ons for a stress-free clean Bazzite wipe — or check your existing PSU label first!',
    icon: 'UTIL',
    defaultOptionId: 'nvme-enclosure-usb',
    options: [
      {
        id: 'nvme-enclosure-usb',
        name: 'USB-C M.2 NVMe Enclosure (~$17) + 32GB USB Installer Stick (~$8)',
        shortName: 'NVMe Enclosure + USB',
        price: 24.99,
        defaultChannel: 'online',
        badge: 'Clean-Wipe Lifesaver',
        specs: [
          'Recycles Caleb’s old 512GB Toshiba NVMe into a fast external USB-C drive!',
          'Lets you pull any forgotten Windows files/saves AFTER clean-installing Bazzite on the new NVMe',
          'Includes a dedicated 32GB USB flash drive for Gigabyte BIOS F68 + Bazzite KDE ISO',
          'Zero risk of accidentally wiping Windows data before confirming everything works on Linux',
        ],
        notes:
          'Smartest $25 insurance policy for a single-M.2-slot clean wipe: remove the old 512GB Toshiba untouched, install Bazzite onto the brand-new NVMe, and plug the old drive into USB whenever you need files!',
        linuxTag: 'Plug-and-play NTFS read',
        links: [
          {
            label: 'Amazon NVMe Enclosure',
            url: 'https://www.amazon.com/s?k=Sabrent+OR+UGREEN+M.2+NVMe+USB+enclosure',
            channel: 'online',
          },
          {
            label: 'Amazon 32GB USB Drive',
            url: 'https://www.amazon.com/s?k=SanDisk+32GB+USB+3.2+flash+drive',
            channel: 'online',
          },
        ],
      },
      {
        id: 'dp-cable-usb-mc',
        name: 'DisplayPort 1.4 Cable + Inland 32GB USB Flash Drive (MC Austin)',
        shortName: 'DP 1.4 + USB (MC)',
        price: 19.99,
        defaultChannel: 'microcenter',
        badge: 'Checkout Grab',
        specs: [
          'Grab right by the Micro Center checkout / cables aisle',
          'DisplayPort 1.4 ensures full 4K/60 10-bit or 1440p/165Hz VRR on Linux Wayland',
          'Inland 32GB USB (~$5–$7) handles both Gigabyte Q-Flash BIOS and the Bazzite ISO',
        ],
        notes:
          'Quick in-store pickup bundle if Caleb is currently connected over HDMI and needs a DisplayPort cable + USB stick.',
        linuxTag: 'DP 1.4 VRR + HDR',
        links: [
          {
            label: 'MC DisplayPort Cables',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=DisplayPort+1.4+cable',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'msi-a750gl-psu-mc',
        name: 'MSI MAG A750GL PCIE5 750W 80+ Gold Modular PSU (MC Austin · SKU 596676)',
        shortName: 'MSI 750W Gold PSU (MC)',
        price: 69.99,
        defaultChannel: 'microcenter',
        badge: 'BF Deal (If PSU <600W)',
        specs: [
          'Verified LIVE Nov 27 at Micro Center Austin: $69.99 Black Friday Deal (25+ in stock, reg $109.99)',
          '750W 80+ Gold · Fully Modular · ATX 3.1 · Compact 140mm depth (fits mATX cases easily)',
          'Only needed if Caleb’s physical PSU label is under 600W, noisy, or 7+ years old',
          'Huge headroom for future RX 9070 / 9070 XT GPU upgrades',
        ],
        notes:
          'PSU wattage isn’t readable via software — pop the side panel and check the label first! If it’s a solid 600W–750W unit, keep it; if it’s a sketchy 450W–500W unit, this $69.99 deal is a steal.',
        linuxTag: 'No software needed',
        links: [
          {
            label: 'MC SKU 596676',
            url: 'https://www.microcenter.com/search/search_results.aspx?Ntt=596676',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'no-extras',
        name: 'No Extras Needed (Already Have DisplayPort Cable, USB Stick & Backup)',
        shortName: 'No Extras ($0)',
        price: 0,
        defaultChannel: 'keep',
        badge: '$0 Skip',
        specs: [
          'Skip extras if you already own a DisplayPort cable, an 8GB+ USB stick, and external backup storage',
          'Remember to verify your physical PSU wattage label before installing a 105W CPU',
        ],
        notes: 'Keeps every dollar focused strictly on CPU, cooler, and storage.',
        linuxTag: 'Reuse existing',
        links: [],
      },
    ],
  },
];

export const UPGRADE_PRESETS: UpgradePreset[] = [
  {
    id: 'bazzite-ready',
    name: '1. Bazzite Ready',
    tagline: '5700X + Cooler + 1TB · Keep 16GB',
    budgetHint: 325,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'assassin-x-120-se',
      ssd: 'wd-sn580-1tb-online',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'keep-benq-4k60',
      extras: 'no-extras',
    },
  },
  {
    id: 'am4-sweet-spot',
    name: '2. AM4 Clean-Wipe',
    tagline: '5700X + 1TB + NVMe Enclosure · Keep 16GB',
    budgetHint: 350,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'assassin-x-120-se',
      ssd: 'wd-sn580-1tb-online',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'keep-benq-4k60',
      extras: 'nvme-enclosure-usb',
    },
  },
  {
    id: 'am4-2tb-32gb',
    name: '3. AM4 2TB + 32GB',
    tagline: '5700X + 2TB NVMe + +16GB Deal Target',
    budgetHint: 525,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'assassin-x-120-se',
      ssd: 'mp44l-2tb-online',
      ram: 'add-16gb-ddr4-online',
      monitor: 'keep-benq-4k60',
      extras: 'nvme-enclosure-usb',
    },
  },
  {
    id: 'am4-austin-1440p',
    name: '4. AM4 + 1440p/165Hz',
    tagline: '5700X + MC Austin Monitor, SSD & Cooler',
    budgetHint: 550,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'assassin-x-120r-mc',
      ssd: 'inland-tn320-1tb-mc',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'asus-tuf-1440p-mc',
      extras: 'dp-cable-usb-mc',
    },
  },
  {
    id: 'am5-matx-jump',
    name: '5. AM5 mATX Jump',
    tagline: '7500X3D + B850M + 16GB DDR5 + 1TB',
    budgetHint: 600,
    selections: {
      cpu: 'mc-7500x3d-am5-matx',
      cooler: 'assassin-x-120r-mc',
      ssd: 'inland-tn320-1tb-mc',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'keep-benq-4k60',
      extras: 'no-extras',
    },
  },
];

export function getPresetBaselineTotal(preset: UpgradePreset): number {
  let sum = 0;
  for (const slot of PART_SLOTS) {
    const opt = slot.options.find((o) => o.id === preset.selections[slot.id]) ?? slot.options[0];
    sum += opt.price;
  }
  return sum;
}

export const BAZZITE_COMPAT_MATRIX: BazziteCompatItem[] = [
  {
    hardware: 'Gigabyte Radeon RX 6700 XT (12GB)',
    category: 'GPU · All-AMD Gold Standard',
    verdict: 'Native Out of Box',
    tone: 'green',
    details:
      'Uses the built-in open-source amdgpu kernel driver and Mesa RADV Vulkan stack. Zero manual driver installs, zero update breakages, and full support for Gamescope / HDR / VRR.',
    setupTip: 'Enable Above 4G Decoding + Resizable BAR (Smart Access Memory) in BIOS F68 for free extra FPS.',
  },
  {
    hardware: 'Gigabyte B450M DS3H V2 + Ryzen 5000',
    category: 'Platform & Onboard Audio (ALC887)',
    verdict: 'Native (Flash F68)',
    tone: 'green',
    details:
      'CPU, chipset, sensors, and Realtek ALC887 onboard audio work out of the box once updated from the 2020 F1 BIOS to F67/F68+ (AGESA ComboV2 1.2.0.F / 1.2.0.12).',
    setupTip: 'Flash BIOS via Q-Flash while still on Windows 10 BEFORE removing the Ryzen 5 2600.',
  },
  {
    hardware: 'Realtek Gaming GbE (RTL8168)',
    category: 'Wired 1 Gbps Ethernet',
    verdict: 'Native (1 Small Note)',
    tone: 'yellow',
    details:
      'Handled natively by the Linux kernel’s r8169 driver. Works cleanly for nearly all users once BIOS is updated; no Wi-Fi or Bluetooth adapter is installed.',
    setupTip: 'If you ever see rare sleep/wake link drops on Bazzite’s immutable OS, a kernel arg or $12 USB-GbE dongle resolves it instantly.',
  },
  {
    hardware: 'Corsair VOID PRO Wireless',
    category: 'Wireless Gaming Headset',
    verdict: 'Plug-and-Play Audio',
    tone: 'teal',
    details:
      'Audio output and microphone work immediately through PipeWire, and the Linux kernel natively exposes headset battery status in KDE Plasma.',
    setupTip: 'Corsair iCUE doesn’t run on Linux — install HeadsetControl via Bazzite’s pre-installed Homebrew to toggle sidetone, EQ, and idle-off alerts.',
    command: 'brew install headsetcontrol',
  },
  {
    hardware: 'Razer Basilisk V2',
    category: 'Gaming Mouse',
    verdict: 'Great (Built-in ujust)',
    tone: 'green',
    details:
      'Works immediately out of the box. Full DPI stage, lighting, and button customization is built right into Bazzite’s helper recipes.',
    setupTip: 'After installing Bazzite, run the built-in OpenRazer recipe, reboot, and pair with Polychromatic or RazerGenie.',
    command: 'ujust install-openrazer',
  },
  {
    hardware: 'Keychron Q1 (VID 3434 / PID 0100)',
    category: 'QMK / VIA Mechanical Keyboard',
    verdict: 'Great (Native QMK)',
    tone: 'green',
    details:
      'Hardware keymaps and layers work natively anywhere. Only needs a quick one-line udev rule in /etc/udev/rules.d/ (writable on Bazzite) if you want live macro edits at usevia.app.',
    setupTip: 'Add a udev rule matching VID 3434 / PID 0100 (hidraw, TAG+="uaccess"), then reload udev rules so browser VIA works without sudo.',
    command: '/etc/udev/rules.d/99-keychron.rules',
  },
  {
    hardware: 'BenQ EW3270U (32" 4K @ 60Hz)',
    category: 'Display · FreeSync & HDR',
    verdict: 'Great via DisplayPort',
    tone: 'teal',
    details:
      'KDE Plasma Wayland delivers sharp fractional scaling, FreeSync/VRR, and HDR controls on AMD GPUs when wired over DisplayPort.',
    setupTip: 'Always plug DisplayPort directly into the RX 6700 XT (avoid HDMI 2.0 bandwidth/VRR quirks on Linux).',
  },
];

export const AUSTIN_SYNERGY_STOPS: AustinSynergyStop[] = [
  {
    id: 'austin-monitor',
    aisle: 'Monitors · SKU 098384',
    title: 'ASUS TUF VG27AQE5A 27" 1440p 165Hz ($149.99)',
    highlightPick: '25+ in stock at Austin · -$30 Black Friday Deal (plus Free Gift promo)',
    notes: [
      'Pairs dramatically better with Caleb’s RX 6700 XT than fighting 4K frame budgets on the 60Hz BenQ.',
      'Keep the 32" BenQ 4K as a second screen for browser/Discord/media via dual DisplayPort.',
    ],
    skipNote: 'Verify DisplayPort cable included (or grab a $10 DP 1.4 cable in the cables aisle).',
  },
  {
    id: 'austin-platform',
    aisle: 'BYOPC · Bundle 5007384',
    title: 'AM5 7500X3D mATX Bundle ($399.99)',
    highlightPick: 'Bundle 5007384 (25+ in stock): 7500X3D + ASRock B850M-C mATX + 16GB DDR5',
    notes: [
      'Because Caleb’s current board is Micro-ATX, the B850M-C mATX bundle drops straight into his existing case with the CPU already pre-installed.',
      'Beats spending $300–$340+ on a scarce AM4 5700X3D or $210 on standalone DDR4.',
    ],
    skipNote: 'Skip paying $134.99+ in-store for standalone DDR4 (SKU 348201) — keep 16GB on Bazzite or hunt a sub-$60 online deal.',
  },
  {
    id: 'austin-ssd-cooler',
    aisle: 'Aisle 70 (SSDs) & Aisle 66 (Cooling)',
    title: 'Inland TN320 1TB TLC ($149.99) + Assassin X 120R ($32.99)',
    highlightPick: 'Both verified in stock Nov 27 (SKU 529776 & SKU 959528)',
    notes: [
      'Inland TN320 1TB TLC matches B450M’s PCIe 3.0 x4 slot natively with zero shipping wait.',
      'MSI MAG A750GL 750W Gold Modular PSU (SKU 596676) is also $69.99 (25+ in stock) if Caleb’s physical PSU label turns out to be under 600W.',
    ],
    skipNote: 'Skip the $169.99 Inland QN450 (slower QLC for $20 more) and skip $349.99 regular 2TB shelf prices.',
  },
  {
    id: 'austin-checkout',
    aisle: 'Checkout & Cables · Small Extras',
    title: 'Zero-Friction Migration Extras',
    highlightPick: 'Inland 32GB USB flash drive (~$6) + DisplayPort 1.4 cable (~$12)',
    notes: [
      'Grab a cheap 16GB–32GB USB-A stick for flashing Gigabyte BIOS F68 (FAT32) and the Bazzite KDE Plasma installer.',
      'Check Micro Center’s Inland USB-C M.2 NVMe enclosures (~$17) so you can pull Windows files off the old 512GB Toshiba later.',
    ],
    skipNote: 'Payment tip: paying with a Micro Center Insider Credit Card enables remote 30-day price protection via Live Chat (debit/Visa/MC require returning in-store with the physical card).',
  },
];

export const CHECKLIST_PHASES: ChecklistPhase[] = [
  {
    id: 'pre-checks',
    title: '1. Pre-Upgrade Checks & Backups (Still on Windows 10)',
    timing: '20–30 minutes',
    items: [
      {
        id: 'check-psu-cooler',
        text: 'Pop the PC side panel and check your PSU wattage label & existing CPU cooler height/model',
        tip: 'PSU wattage isn’t readable via software. 550W–650W+ is plenty for 5700X + RX 6700 XT; if it’s an older <550W unit, add the $69.99 MSI A750GL PSU.',
      },
      {
        id: 'check-anticheat',
        text: 'Check Caleb’s favorite multiplayer games on ProtonDB and AreWeAntiCheatYet before wiping Windows',
        tip: 'Kernel anti-cheat games (Valorant, Fortnite, Call of Duty, Destiny 2, Rainbow Six Siege, EA/Battlefield) block Linux. Single-player, Valve, and most Steam/Proton titles run great!',
      },
      {
        id: 'backup-data',
        text: 'Back up personal files, browser bookmarks, SSH keys, and non-cloud game saves (or keep the old 512GB Toshiba intact in a USB enclosure)',
        tip: 'Best safety net: remove the old 512GB Toshiba NVMe untouched and clean-install Bazzite onto the brand-new 1TB/2TB NVMe. You can read NTFS files off the old drive in Bazzite via USB anytime.',
      },
      {
        id: 'download-bios-bazzite',
        text: 'Download Gigabyte B450M DS3H V2 latest BIOS (F67/F68+) + Bazzite Desktop KDE Plasma (AMD GPU) ISO',
        tip: 'Put the unzipped Gigabyte BIOS file on a FAT32 USB stick (skip if jumping to the AM5 bundle). Flash the Bazzite ISO onto a second USB stick (or reuse the same stick after the BIOS update) using BalenaEtcher, Rufus, or Ventoy.',
      },
    ],
  },
  {
    id: 'bios-flash',
    title: '2. Mandatory BIOS Update (AM4 Only — BEFORE Removing Ryzen 5 2600!)',
    timing: '15 minutes · Critical',
    items: [
      {
        id: 'check-mobo-rev',
        text: 'Verify exact board model ("B450M DS3H V2" rev 1.x) on the Gigabyte download page before flashing',
        tip: 'Do NOT use non-V2 "B450M DS3H" BIOS files — Gigabyte Q-Flash checks the board ID, and V2 has its own support page. (Skip Phase 2 completely if swapping to the AM5 bundle.)',
      },
      {
        id: 'qflash-f68',
        text: 'Reboot into BIOS (Del) → Q-Flash (F8) → Update from F1 (Aug 2020) to latest F67/F68+ while Ryzen 5 2600 is still installed',
        tip: 'Do not power off during the 2–4 minute flash! Wait until the PC finishes rebooting and confirms the new F67/F68 version in BIOS.',
      },
      {
        id: 'verify-post-bios',
        text: 'Confirm the PC boots cleanly on the new BIOS version, then shut down completely and switch the PSU OFF',
      },
    ],
  },
  {
    id: 'hardware-swap',
    title: '3. Hardware Swap (CPU / Platform, Cooler, NVMe, Optional RAM)',
    timing: '30–45 minutes',
    items: [
      {
        id: 'warm-twist-am4',
        text: 'AM4 stay: remove old cooler gently with a slight twisting motion (never yank straight up!) · AM5 jump: swap the full mATX motherboard',
        tip: 'AM4 CPUs have pins on the chip and old paste acts like glue — running the PC 2–3 minutes beforehand softens it. For the AM5 bundle, remove any unused case standoffs before mounting the ASRock B850M-C.',
      },
      {
        id: 'install-new-cpu-cooler',
        text: 'Drop in the Ryzen 7 5700X (skip if AM5 7500X3D is pre-installed), PEEL the clear plastic film off the Thermalright cold plate, apply pea-sized paste, and mount',
        tip: 'Keep the stock AM4 rear backplate on for B450M (or use the Thermalright AM5 standoffs for B850M-C). Plug the PWM fan into CPU_FAN.',
      },
      {
        id: 'swap-nvme',
        text: 'Unscrew the 512GB Toshiba NVMe from the M.2 slot and install the new 1TB/2TB NVMe SSD',
        tip: 'Store the old 512GB Toshiba safely in its anti-static bag or pop it into the USB-C NVMe enclosure.',
      },
      {
        id: 'optional-ram-dp',
        text: 'Install optional +16GB DDR4 sticks (AM4) or single 16GB DDR5 stick in slot A2 (AM5), and wire the monitor via DisplayPort into the RX 6700 XT',
      },
    ],
  },
  {
    id: 'bios-and-bazzite',
    title: '4. BIOS Tuning & Clean Bazzite Linux Install',
    timing: '25–35 minutes',
    items: [
      {
        id: 'bios-tune',
        text: 'Enter BIOS (Del/F2): verify CPU, RAM, and NVMe; enable XMP (AM4 DDR4) or AMD EXPO (AM5 DDR5), Above 4G Decoding, and Resizable BAR',
        tip: 'First AM5 boot can take 45–90s for DDR5 memory training. On AM4 with 4 mixed sticks, drop to 3000/2933 MT/s if XMP 3200 won’t boot. Disable Fast Boot and CSM (pure UEFI).',
      },
      {
        id: 'boot-bazzite-usb',
        text: 'Boot the Bazzite KDE Plasma (Desktop · AMD GPU) USB installer (Gigabyte: F12 Boot Menu · ASRock AM5: F11 Boot Menu)',
        tip: 'Choose the standard Desktop KDE Plasma image (not -deck unless you want console Big Picture boot). Secure Boot can stay enabled (enroll MOK key if prompted) or be toggled off.',
      },
      {
        id: 'clean-install-bazzite',
        text: 'Select the new 1TB/2TB NVMe as target (Automatic / Clean Disk), create Caleb’s user account, and let Bazzite finish installing',
      },
    ],
  },
  {
    id: 'bazzite-polish',
    title: '5. Post-Install Bazzite Polish (Peripherals & Gaming)',
    timing: '15–20 minutes',
    items: [
      {
        id: 'kde-display-vrr',
        text: 'Open KDE System Settings → Display & Monitor: confirm native resolution, refresh rate (60Hz or 165Hz), Adaptive Sync (Automatic), and HDR if desired',
        tip: 'On the 32" 4K BenQ, try 125%–150% fractional scaling in KDE Wayland for razor-sharp text.',
      },
      {
        id: 'setup-razer',
        text: 'Razer Basilisk V2: install OpenRazer using Bazzite’s built-in recipe, reboot, and configure DPI/RGB in Polychromatic or RazerGenie',
        command: 'ujust install-openrazer',
      },
      {
        id: 'setup-keychron-corsair',
        text: 'Keychron Q1 & Corsair VOID PRO: add a udev rule for 3434:0100 if using usevia.app, and install HeadsetControl via Homebrew for VOID PRO sidetone/battery tweaks',
        tip: 'Both work immediately out of the box — these are optional quality-of-life extras for lighting, VIA macros, and headset sidetone.',
        command: 'brew install headsetcontrol',
      },
      {
        id: 'steam-proton-ready',
        text: 'Sign into Steam (pre-installed on Bazzite), verify Proton Experimental / Hotfix in Settings → Compatibility, and install your first game!',
        tip: 'If you put the old 512GB Toshiba into a USB-C enclosure, plug it in now to copy over any local files or saves.',
      },
    ],
  },
];
