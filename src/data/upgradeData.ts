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
  budgetTarget: 500,
  defaultTaxRate: 0.0825, // TX 8.25% sales tax
  lastVerified: '2026-11-28',
  marketContext: 'All Parts Secured (Nov 27–28, 2026) — Newegg CPU/Cooler + Micro Center Austin Pickup',
  migrationPlan: 'Clean Wipe → Bazzite Linux (KDE Plasma Desktop, AMD GPU)',
  currentRigSummary: 'Ryzen 5 2600 · RX 6700 XT 12GB · B450M DS3H V2 (BIOS F1) · 16GB DDR4 · 512GB NVMe · EVGA 750 GQ',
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
    component: 'PSU',
    detected: 'EVGA 750 GQ (750W 80+ Gold)',
    status: 'Keep — Confirmed',
    tone: 'green',
    summary: 'Verified from box! Solid 750W Gold semi-modular unit with massive headroom for any AM4 CPU and future GPUs.',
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
        name: 'AMD Ryzen 7 5700X (8C/16T, Zen 3, 65W — Ordered Newegg w/ BFF23 + FREE Cooler)',
        shortName: 'Ryzen 7 5700X + Cooler',
        price: 159.0,
        defaultChannel: 'online',
        badge: 'Secured (Dec 4 ETA)',
        specs: [
          'ORDERED Nov 27 on Newegg: $189 − $30 promo BFF23 = $159.00 ($172.12 OTD, Free Shipping, arrives Dec 4)',
          'Includes FREE Rosewill RWGCM2-51D 120mm 5-heatpipe digital air cooler ($39.99 value, thermal paste included)',
          '8 Cores / 16 Threads · 32 MB L3 · 65W TDP — ideal match for B450M DS3H V2 budget VRMs',
          '+45% to +70% gaming uplift over Ryzen 5 2600 + much faster Proton shader compiles on Bazzite',
        ],
        notes:
          'Hands-down the best verified AM4 deal on Black Friday 2026: runs cool and quiet on Caleb’s B450M DS3H V2, unlocks the RX 6700 XT immediately, and throws in a free 5-heatpipe 120mm cooler.',
        watchOut:
          'MANDATORY: Update Gigabyte B450M DS3H V2 BIOS from F1 (2020) to F67/F68+ BEFORE pulling out the Ryzen 5 2600, or the PC will not boot! Remember to apply promo code BFF23 at Newegg checkout.',
        linuxTag: 'Zen 3 + ReBAR native',
        links: [
          {
            label: 'Newegg 5700X (BFF23)',
            url: 'https://www.newegg.com/amd-ryzen-7-5000-series-ryzen-7-5700x-vermeer-socket-am4-desktop-cpu-processor/p/N82E16819113735',
            channel: 'online',
          },
          {
            label: 'Amazon 5700X ($152.99)',
            url: 'https://www.amazon.com/dp/B09VCHQHZ6',
            channel: 'online',
          },
        ],
      },
      {
        id: 'ryzen-7-5800xt',
        name: 'AMD Ryzen 7 5800XT (8C/16T, 105W TDP — MC Austin $199.99 / Online)',
        shortName: 'Ryzen 7 5800XT',
        price: 199.99,
        defaultChannel: 'microcenter',
        badge: '20 In Stock (MC)',
        specs: [
          'Live-verified Nov 27 at Micro Center Austin: $199.99 (20 in stock, heatsink NOT included on MC SKU)',
          'Higher boost clocks (up to 4.8 GHz) but draws noticeably more VRM current (105W TDP) than the 65W 5700X',
          'Costs ~$41 more than Newegg’s $159 5700X + free cooler AND requires a 1.5-hour round trip + separate cooler',
          'Requires Gigabyte BIOS F60 or newer (flash to latest F67/F68+)',
        ],
        notes:
          'Closest in-stock AM4 CPU if you decide to drive to Micro Center Austin, though Newegg’s $159 5700X + free cooler is cheaper, ships free, and runs gentler on B450M VRMs.',
        watchOut:
          'Ensure solid case airflow over the B450M DS3H V2 VRMs and add a tower cooler (Micro Center’s $199.99 SKU does not include a heatsink).',
        linuxTag: 'Zen 3 + ReBAR native',
        links: [
          {
            label: 'MC 5800XT ($199.99)',
            url: 'https://www.microcenter.com/product/713395/amd-ryzen-7-5800xt-vermeer-am4-380ghz-8-core-boxed-processor-heatsink-not-included',
            channel: 'microcenter',
          },
          {
            label: 'Amazon 5800XT',
            url: 'https://www.amazon.com/s?k=AMD+Ryzen+7+5800XT',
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
          'Flash BIOS to F67/F68+ first and pair with a decent tower cooler (Assassin X 120 SE or Peerless Assassin 120 SE) — Caleb’s EVGA 750 GQ already has plenty of power headroom.',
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
    subtitle: 'Newegg’s $159 5700X includes a FREE 5-heatpipe 120mm cooler — or grab the $17.90 Assassin X 120 SE on Amazon',
    icon: 'FAN',
    defaultOptionId: 'keep-existing-cooler',
    options: [
      {
        id: 'keep-existing-cooler',
        name: 'FREE Rosewill RWGCM2-51D 120mm Digital Air Cooler (Secured w/ Newegg 5700X)',
        shortName: 'Rosewill 120mm ($0)',
        price: 0,
        defaultChannel: 'online',
        badge: 'Secured (FREE)',
        specs: [
          'ORDERED FREE ($39.99 value) with the Newegg Ryzen 7 5700X bundle — arrives Dec 4',
          '5 copper heatpipes · 220W TDP rated · 120mm PWM fan · 158mm tall · thermal paste included in box',
          'AM4 & AM5 compatible — massive quiet cooling upgrade over the stock Ryzen 5 2600 Wraith Stealth',
          'PWM cooling works 100% natively on Bazzite (leave internal USB header unplugged if you skip the top readout)',
        ],
        notes:
          'Secured at $0 with the Newegg 5700X! Verify ≥159mm case cooler height clearance; if Caleb’s case is unusually slim, the 148mm Thermalright Assassin X 120 SE ($17.90 on Amazon) is the backup.',
        watchOut:
          'Peel the protective plastic film off the cold plate before mounting, and double-check 158mm case height clearance!',
        linuxTag: 'AM4/AM5 PWM native',
        links: [
          {
            label: 'Newegg Free Cooler Spec',
            url: 'https://www.newegg.com/rosewill-rwgcm2-51d-120mm-amd-socket-am4-amd-socket-am5-intel-lga-1150-intel-lga-1151-intel-lga-1155-intel-lga-1200-intel-lga-1700-intel-lga-1851/p/N82E16835200145',
            channel: 'online',
          },
        ],
      },
      {
        id: 'assassin-x-120-se',
        name: 'Thermalright Assassin X 120 Refined SE (Single-Tower 120mm PWM — Amazon)',
        shortName: 'Assassin X 120 SE',
        price: 17.9,
        defaultChannel: 'online',
        badge: 'Best Backup ($18)',
        specs: [
          'Live-verified Nov 27 on Amazon: $17.90 (Thermalright Direct 2, Prime Two-Day delivery, includes TF4 paste)',
          '4× 6mm heatpipes · 148mm height (fits nearly every mATX case easily)',
          'Effortlessly cools the 65W Ryzen 7 5700X or 7500X3D under quiet fan curves',
          'Zero RAM clearance overhang on B450M DS3H V2’s 4 DIMM slots',
        ],
        notes:
          'Best standalone budget cooler if buying the CPU on Amazon ($152.99) or if Newegg’s free Rosewill cooler bundle runs out.',
        watchOut:
          'Keep the motherboard’s stock AM4 rear metal backplate in place when mounting, and peel the clear plastic film off the cold plate!',
        linuxTag: 'AM4/AM5 PWM native',
        links: [
          {
            label: 'Amazon AX120 SE ($17.90)',
            url: 'https://www.amazon.com/dp/B09LHBFPJ6',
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
        badge: '3 Left (MC)',
        specs: [
          'Live-verified Nov 27: down to 3 in stock at Micro Center Austin ($32.99, reg $44.99)',
          '151mm tall black single-tower with digital top display + AM4/AM5 brackets',
          'Same-day pickup if making an Austin trip (otherwise skip and save $15–$33 online)',
          'PWM cooling works natively; top readout uses an open-source Linux helper',
        ],
        notes:
          'Only needed if buying everything in-store at Micro Center Austin — online beats it handily.',
        watchOut:
          'Peel the protective plastic film off the base! Measure your case cooler height clearance (needs ≥152mm).',
        linuxTag: 'AM4/AM5 PWM native',
        links: [
          {
            label: 'MC AX120R ($32.99)',
            url: 'https://www.microcenter.com/product/704481/thermalright-assassin-x-120r-digital-cpu-air-cooler-black',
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
    ],
  },
  {
    id: 'ssd',
    title: 'Primary NVMe SSD (Clean Bazzite Install)',
    subtitle: 'B450M DS3H V2 has only 1× M.2 slot — Inland TN320 1TB 3D TLC secured at Micro Center Austin!',
    icon: 'SSD',
    defaultOptionId: 'inland-tn320-1tb-mc',
    options: [
      {
        id: 'wd-sn580-1tb-online',
        name: 'KLEVV CRAS C910 1TB PCIe Gen 4.0 x4 3D TLC NVMe (Amazon · Heatsink Included)',
        shortName: 'KLEVV C910 1TB TLC',
        price: 149.99,
        capacityTb: 1,
        defaultChannel: 'online',
        badge: 'Best Online 1TB',
        specs: [
          'Live-verified Nov 27 on Amazon: $149.99 (90-day low, Official KLEVV Store / Ships from Amazon, Prime Dec 1)',
          'True 3D TLC NAND · 5000/4800 MB/s · 700 TBW · detachable slim 1mm aluminum heatsink (SK hynix sister brand)',
          'Matches Micro Center Austin’s $149.99 Inland TN320 with zero drive and beats Newegg’s $164.99 MP44L by $15',
          'Doubles current 512GB capacity (~931 GiB usable → ~900 GiB free after Bazzite!) and carries over to AM5',
        ],
        notes:
          'Late-2026 NAND inflation pushed 1TB TLC drives to $150–$180+ online (and WD SN5100/SanDisk 5100 switched to QLC). The KLEVV CRAS C910 at $149.99 is the best live-verified TLC deal with Prime shipping.',
        watchOut:
          'Avoid the $159.99 SanDisk Optimus 5100 & $178 WD SN5100 (confirmed QLC). B450M only has 1 M.2 slot — keep the old 512GB Toshiba untouched in a USB enclosure!',
        linuxTag: 'NVMe Gen 4 + 3D TLC',
        links: [
          {
            label: 'Amazon KLEVV C910 ($149.99)',
            url: 'https://www.amazon.com/dp/B0CBSSC21F',
            channel: 'online',
          },
          {
            label: 'Amazon MP44L ($164.99)',
            url: 'https://www.amazon.com/dp/B0B9Y3DB2K',
            channel: 'online',
          },
          {
            label: 'Newegg MP44L ($164.99)',
            url: 'https://www.newegg.com/team-group-1tb-mp44l-nvme-1-4/p/N82E16820331919',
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
        badge: 'Secured (MC Austin)',
        specs: [
          'SECURED Nov 28 at Micro Center Austin ($149.99, Aisle 70)',
          'True 3D TLC NAND — natively matches the B450M DS3H V2’s PCIe 3.0 x4 M.2 slot',
          'Doubles current storage (~931 GiB usable → ~900 GiB free after clean Bazzite install!)',
          'Avoids the slower QLC Inland QN450 ($169.99) and saves $200 vs 2TB shelf floors',
        ],
        notes:
          'Reliable in-store Austin pick with full 3D TLC endurance. Skip the $169.99 QLC Inland QN450 right next to it on the shelf.',
        linuxTag: 'NVMe + TLC native',
        links: [
          {
            label: 'MC Inland TN320 ($149.99)',
            url: 'https://www.microcenter.com/product/661862/inland-tn320-1tb-ssd-nvme-pcie-gen-30x4-m2-2280-3d-nand-tlc-internal-solid-state-drive',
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
          'Watch live $/TB math in Tab 3 — if 2TB jumps above $260 while 1TB TLC is $150, 1TB wins on upfront budget (and you still have 4× SATA III ports for a cheap game drive later).',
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
          'Included as the late-2026 flagship 2TB reference price ($349.99). Unless you specifically want flagship DRAM endurance, the ~$150 1TB TLC or ~$250 MP44L 2TB makes much more sense.',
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
    title: 'Gaming Monitor Upgrade (High-Refresh 1440p IPS)',
    subtitle: 'Acer Nitro MGB270U 27" 1440p 144Hz IPS secured at Micro Center Austin ($109.99) — pair w/ BenQ 4K!',
    icon: 'DISP',
    defaultOptionId: 'acer-nitro-1440p-mc',
    options: [
      {
        id: 'acer-nitro-1440p-mc',
        name: 'Acer Nitro MGB270U P2biipx 27" 1440p 144Hz IPS (MC Austin · SKU 111120)',
        shortName: 'Acer Nitro 1440p 144Hz',
        price: 109.99,
        defaultChannel: 'microcenter',
        badge: 'Secured ($110 MC)',
        specs: [
          'SECURED Nov 28 at Micro Center Austin: $109.99 brand new (Reg $149.99, Save $40, 3-yr warranty)',
          '27" 2560×1440 WQHD · 144Hz · IPS · 99% sRGB · 250 nits · AMD FreeSync · 75×75 VESA',
          'Ports: 2× HDMI 2.1 + 1× DisplayPort 1.4 (HDMI cable included in box; supports 144Hz over DP or HDMI)',
          'Sweet-spot 1440p match for the RX 6700 XT 12GB — keep BenQ 32" 4K/60Hz as 2nd display!',
        ],
        notes:
          'Unbeatable $109.99 brand-new 27" 1440p 144Hz IPS steal from Micro Center Austin — keeps the entire build under $450 pre-tax while unlocking smooth high-refresh 1440p gaming on the RX 6700 XT.',
        watchOut:
          'Box ships with an HDMI cable — for best AMD Linux VRR/FreeSync support on Bazzite Wayland, connect via DisplayPort 1.4 into the RX 6700 XT if you have a DP cable (otherwise HDMI works at 144Hz too). Set 144Hz + Adaptive Sync = Automatic in KDE Display Settings.',
        linuxTag: '1440p 144Hz FreeSync',
        links: [
          {
            label: 'MC Acer MGB270U ($109.99)',
            url: 'https://www.microcenter.com/product/717766/acer-nitro-mgb270u-p2biipx-27-2k-wqhd-(2560-x-1440)-144hz-gaming-monitor',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'online-1440p-180hz',
        name: 'AOC Q27G41ZE 27" 1440p 240Hz Native / 260Hz OC IPS (Amazon · Comparison)',
        shortName: 'AOC 1440p 240Hz IPS',
        price: 135.99,
        defaultChannel: 'online',
        badge: 'Online Alt ($136)',
        specs: [
          'Amazon Black Friday reference: $135.99 (Ships & Sold by Amazon.com, List $159.99)',
          '27" 2560×1440 QHD · 240Hz Native (260Hz OC) · 0.3ms · IPS · Adaptive-Sync / FreeSync · 3-yr warranty',
          'No built-in speakers; $26 more than the $109.99 Acer Nitro picked up in Austin',
        ],
        notes:
          'Strong online alternative if not making a Micro Center trip.',
        linuxTag: '1440p 240Hz FreeSync',
        links: [
          {
            label: 'Amazon AOC 240Hz ($135.99)',
            url: 'https://www.amazon.com/dp/B0FF5HXGJK',
            channel: 'online',
          },
        ],
      },
      {
        id: 'asus-tuf-1440p-amazon',
        name: 'ASUS TUF Gaming VG27AQ3A 27" 1440p 180Hz Fast IPS (Amazon · Comparison)',
        shortName: 'ASUS TUF 180Hz (Amazon)',
        price: 168.99,
        defaultChannel: 'online',
        badge: 'Online Alt ($169)',
        specs: [
          'Amazon Black Friday reference: $168.99 (Ships & Sold by Amazon.com)',
          '27" 2560×1440 QHD · 180Hz · 1ms Fast IPS · FreeSync Premium + ELMB Sync · Built-in speakers',
          'DisplayPort cable included in box; $59 more than the $109.99 Acer Nitro picked up in Austin',
        ],
        notes:
          'Higher-priced online alternative with speakers and bundled DisplayPort cable.',
        linuxTag: '1440p 180Hz FreeSync',
        links: [
          {
            label: 'Amazon VG27AQ3A ($168.99)',
            url: 'https://www.amazon.com/dp/B0BZR9TMBJ',
            channel: 'online',
          },
        ],
      },
      {
        id: 'keep-benq-4k60',
        name: 'Keep BenQ EW3270U (32" 4K 3840×2160 @ 60Hz, HDR, FreeSync)',
        shortName: 'Keep BenQ 4K/60 ($0)',
        price: 0,
        defaultChannel: 'keep',
        badge: '2nd Screen ($0)',
        specs: [
          'Crisp 32" 4K panel — now ideal as Caleb’s secondary display for Discord, browser, and media!',
          'Connect via DisplayPort (not HDMI!) for reliable VRR / FreeSync & 10-bit Wayland color',
          'Try 125%–150% fractional scaling in KDE Plasma Wayland for sharp desktop text',
        ],
        notes:
          'Zero-dollar reference if skipping a gaming display; with the Acer Nitro 1440p/144Hz secured, run both in dual-screen!',
        linuxTag: 'Wayland DisplayPort VRR',
        links: [],
      },
    ],
  },
  {
    id: 'extras',
    title: 'Migration Extras (Old NVMe Enclosure / USB Stick)',
    subtitle: 'Inland USB-C NVMe Enclosure + 32GB USB 3.1 secured at Micro Center Austin — EVGA 750 GQ already confirmed!',
    icon: 'UTIL',
    defaultOptionId: 'dp-cable-usb-mc',
    options: [
      {
        id: 'dp-cable-usb-mc',
        name: 'Inland USB-C NVMe Enclosure ($19.99) + Micro Center 32GB USB 3.1 ($7.99)',
        shortName: 'Inland Enclosure + USB (MC)',
        price: 27.98,
        defaultChannel: 'microcenter',
        badge: 'Secured (MC Austin)',
        specs: [
          'SECURED Nov 28 at Micro Center Austin: Inland tool-free USB-C NVMe enclosure ($19.99, SKU 364190)',
          'Micro Center 32GB SuperSpeed USB 3.1 flash drive ($7.99, SKU 482091) for Gigabyte Q-Flash BIOS F68 + Bazzite ISO',
          'Recycles Caleb’s old 512GB Toshiba NVMe untouched into an external USB-C drive for zero-risk Windows file recovery',
        ],
        notes:
          'Picked up in-store at Austin! Pull the old 512GB Toshiba untouched, clean-install Bazzite on the new 1TB Inland TN320, and mount the old drive via USB whenever you need files.',
        linuxTag: 'Plug-and-play NTFS read',
        links: [
          {
            label: 'MC Enclosure ($19.99)',
            url: 'https://www.microcenter.com/product/645808/inland-usb-c-to-pcie-nvme-ssd-tool-free-enclosure',
            channel: 'microcenter',
          },
          {
            label: 'MC 32GB USB ($7.99)',
            url: 'https://www.microcenter.com/product/658458/micro-center-32gb-superspeed-usb-31-(gen-1)-flash-drive',
            channel: 'microcenter',
          },
        ],
      },
      {
        id: 'nvme-enclosure-usb',
        name: 'UGREEN 10Gbps USB-C NVMe Enclosure ($16.14) + Silicon Power 32GB USB 3.2 ($8.97)',
        shortName: 'UGREEN Enclosure + USB',
        price: 25.11,
        defaultChannel: 'online',
        badge: 'Online Alt ($25)',
        specs: [
          'Amazon alternative: UGREEN RTL9210 10Gbps tool-free enclosure ($16.14, includes USB-C & USB-A cables)',
          'Silicon Power Blaze B30 32GB USB 3.2 Gen 1 ($8.97)',
          'Same clean-wipe workflow if ordering online instead of picking up at Micro Center',
        ],
        notes:
          'Online comparison option for the same NVMe enclosure + USB clean-wipe workflow.',
        linuxTag: 'Plug-and-play NTFS read',
        links: [
          {
            label: 'Amazon UGREEN ($16.14)',
            url: 'https://www.amazon.com/dp/B09T97Z7DM',
            channel: 'online',
          },
          {
            label: 'Amazon 32GB USB ($8.97)',
            url: 'https://www.amazon.com/dp/B0HQ4CKWJF',
            channel: 'online',
          },
        ],
      },
      {
        id: 'msi-a750gl-psu-mc',
        name: 'MSI MAG A750GL PCIE5 750W 80+ Gold Modular PSU (MC Austin · SKU 596676)',
        shortName: 'MSI 750W Gold PSU (MC)',
        price: 69.99,
        defaultChannel: 'microcenter',
        badge: 'Not Needed (Spare)',
        specs: [
          'Verified LIVE Nov 27 at Micro Center Austin: $69.99 Black Friday Deal (25+ in stock, reg $109.99)',
          '750W 80+ Gold · Fully Modular · ATX 3.1 · Compact 140mm depth',
          'NOT needed for this upgrade — Caleb’s EVGA 750 GQ (750W 80+ Gold) is already confirmed!',
          'Only keep on radar if the EVGA unit ever gets noisy or you want a fresh ATX 3.1 spare',
        ],
        notes:
          'Caleb’s confirmed EVGA 750 GQ (750W 80+ Gold) already has plenty of headroom for a Ryzen 7 5700X + RX 6700 XT (and future GPUs) — save the $70!',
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
          'EVGA 750 GQ (750W 80+ Gold) is confirmed — zero PSU upgrade required',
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
    id: 'caleb-final-build',
    name: '✓ Secured Build',
    tagline: '5700X + Free Cooler + Inland 1TB + Acer 1440p/144Hz',
    budgetHint: 500,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'keep-existing-cooler',
      ssd: 'inland-tn320-1tb-mc',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'acer-nitro-1440p-mc',
      extras: 'dp-cable-usb-mc',
    },
  },
  {
    id: 'bazzite-ready',
    name: '2. No-Monitor Min',
    tagline: '5700X + Free Cooler + 1TB · Keep BenQ 4K/60',
    budgetHint: 325,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'keep-existing-cooler',
      ssd: 'inland-tn320-1tb-mc',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'keep-benq-4k60',
      extras: 'no-extras',
    },
  },
  {
    id: 'am4-online-1440p',
    name: '3. All-Online 240Hz',
    tagline: 'Newegg + Amazon · KLEVV 1TB + AOC 240Hz',
    budgetHint: 500,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'keep-existing-cooler',
      ssd: 'wd-sn580-1tb-online',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'online-1440p-180hz',
      extras: 'nvme-enclosure-usb',
    },
  },
  {
    id: 'am4-asus-1440p',
    name: '4. All-Online ASUS',
    tagline: 'Newegg + Amazon · ASUS VG27AQ3A 180Hz',
    budgetHint: 525,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'keep-existing-cooler',
      ssd: 'wd-sn580-1tb-online',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'asus-tuf-1440p-amazon',
      extras: 'nvme-enclosure-usb',
    },
  },
  {
    id: 'am5-matx-jump',
    name: '5. AM5 mATX Ref',
    tagline: 'MC Austin 7500X3D + B850M + 16GB DDR5 + 1TB',
    budgetHint: 600,
    selections: {
      cpu: 'mc-7500x3d-am5-matx',
      cooler: 'assassin-x-120-se',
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
    hardware: 'Acer Nitro MGB270U (27" 1440p/144Hz) + BenQ EW3270U (32" 4K/60Hz)',
    category: 'Dual Display · FreeSync & Wayland',
    verdict: 'Great (Use DP 1.4)',
    tone: 'teal',
    details:
      'KDE Plasma Wayland handles mixed-DPI, mixed-refresh dual displays (144Hz primary + 60Hz secondary) cleanly on AMD GPUs with per-monitor scaling and FreeSync/VRR.',
    setupTip: 'Wire both into the RX 6700 XT — use DisplayPort 1.4 for seamless AMD Linux VRR/FreeSync (note: the Acer Nitro ships with an HDMI cable in the box, which also supports 144Hz if no spare DP cable is handy).',
  },
];

export const AUSTIN_SYNERGY_STOPS: AustinSynergyStop[] = [
  {
    id: 'austin-monitor',
    aisle: 'Monitors · SKU 111120 ✓',
    title: 'Acer Nitro MGB270U 27" 1440p 144Hz IPS ($109.99 — Secured!)',
    highlightPick: 'Picked up Nov 28 at Micro Center Austin · -$40 off reg $149.99',
    notes: [
      'Brand-new 27" 1440p 144Hz IPS for $109.99 — sweet-spot match for Caleb’s RX 6700 XT and kept the entire build under $450 pre-tax!',
      'Keep the 32" BenQ 4K/60Hz as a secondary display for Discord/browser/media alongside the Acer 1440p/144Hz primary.',
    ],
    skipNote: 'Box includes an HDMI cable — use a DisplayPort 1.4 cable on the RX 6700 XT if available for best AMD Linux VRR/FreeSync.',
  },
  {
    id: 'austin-platform',
    aisle: 'BYOPC · Bundle 5007384',
    title: 'AM5 7500X3D mATX Bundle ($399.99 — Skipped)',
    highlightPick: 'Stuck with AM4! Saved ~$241 by grabbing the $159 Newegg 5700X + free cooler',
    notes: [
      'Kept Caleb’s Gigabyte B450M DS3H V2 + 16GB DDR4-3200 — massive cost savings while unlocking the RX 6700 XT.',
      'Skipped paying $134.99–$349.99 in-store for inflated standalone DDR4 (Bazzite runs very lean on 16GB!).',
    ],
    skipNote: 'Remember to flash Gigabyte B450M DS3H V2 BIOS from F1 → F67/F68+ BEFORE pulling out the Ryzen 5 2600!',
  },
  {
    id: 'austin-ssd-cooler',
    aisle: 'Aisle 70 · SKU 529776 ✓',
    title: 'Inland TN320 1TB 3D TLC NVMe ($149.99 — Secured!)',
    highlightPick: 'Picked up Nov 28 at Micro Center Austin · True 3D TLC NAND',
    notes: [
      'Natively matches the B450M DS3H V2’s PCIe 3.0 x4 M.2 slot with ~900 GiB free after clean Bazzite install.',
      'No PSU or cooler purchase needed in-store — EVGA 750 GQ (750W Gold) is confirmed and Newegg included a free Rosewill 120mm cooler!',
    ],
    skipNote: 'Cleanly dodged the slower $169.99 QLC Inland QN450 right next to it on the shelf.',
  },
  {
    id: 'austin-checkout',
    aisle: 'Aisle 68 & Checkout ✓',
    title: 'Migration Extras ($27.98 — Secured!)',
    highlightPick: 'Inland USB-C NVMe Enclosure ($19.99, SKU 364190) + MC 32GB USB 3.1 ($7.99, SKU 482091)',
    notes: [
      'Use the 32GB USB 3.1 stick first for Gigabyte Q-Flash BIOS F68 (FAT32), then flash the Bazzite KDE Plasma ISO onto it.',
      'Pop the untouched 512GB Toshiba NVMe into the Inland USB-C enclosure after swapping drives for zero-stress Windows file recovery.',
    ],
    skipNote: 'Keep the Windows 10 drive intact inside the USB enclosure for a couple weeks until Caleb confirms everything works great on Bazzite.',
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
        text: 'Pop the PC side panel to confirm ≥159mm case cooler clearance for the arriving Rosewill RWGCM2-51D (EVGA 750 GQ 750W Gold PSU is confirmed!)',
        tip: 'The free Newegg Rosewill 120mm cooler is 158mm tall and includes thermal paste in the box. If Caleb’s case is extra slim, grab the 148mm Thermalright Assassin X 120 SE ($17.90 on Amazon).',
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
        text: 'Drop in the Ryzen 7 5700X (skip if AM5 7500X3D is pre-installed), PEEL the clear plastic film off the new cooler’s cold plate, apply pea-sized paste, and mount',
        tip: 'Keep the stock AM4 rear backplate on for B450M (or use the AM5 standoffs for B850M-C). Plug the PWM fan into CPU_FAN.',
      },
      {
        id: 'swap-nvme',
        text: 'Unscrew the 512GB Toshiba NVMe from the M.2 slot and install the new Inland TN320 1TB NVMe SSD',
        tip: 'Pop the untouched 512GB Toshiba straight into the Inland USB-C NVMe enclosure so you can read any Windows files/saves from Bazzite later.',
      },
      {
        id: 'optional-ram-dp',
        text: 'Connect the new Acer Nitro MGB270U (1440p/144Hz primary) and BenQ EW3270U (4K/60Hz secondary) directly into the RX 6700 XT',
        tip: 'Use DisplayPort 1.4 where available for rock-solid AMD Linux FreeSync/VRR (the Acer box includes an HDMI cable if you need it for one of the screens).',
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
        text: 'Open KDE System Settings → Display & Monitor: set Acer Nitro MGB270U to 2560×1440 @ 144Hz (Primary) + Adaptive Sync = Automatic, and BenQ 4K @ 60Hz (Secondary)',
        tip: 'On the 32" 4K BenQ, try 125%–150% fractional scaling in KDE Wayland for razor-sharp text alongside 100% on the 27" 1440p Acer.',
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
