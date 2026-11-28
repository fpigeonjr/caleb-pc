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
  lastVerified: '2026-11-27',
  marketContext: 'Black Friday 2026 — Live-Verified 100% Online (Newegg + Amazon) · Zero Drive',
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
        name: 'AMD Ryzen 7 5700X (8C/16T, Zen 3, 65W — Newegg w/ BFF23 + FREE Cooler)',
        shortName: 'Ryzen 7 5700X + Cooler',
        price: 159.0,
        defaultChannel: 'online',
        badge: 'Free Cooler (BFF23)',
        specs: [
          'Live-verified Newegg BF deal: $189 − $30 promo code BFF23 = $159.00 (Sold & Shipped by Newegg, Free Shipping)',
          'Includes FREE Rosewill RWGCM2-51D 120mm 5-heatpipe digital air cooler ($39.99 value — saves ~$18 vs buying separately!)',
          '8 Cores / 16 Threads · 32 MB L3 · 65W TDP — ideal match for B450M DS3H V2 budget VRMs',
          'Backup Amazon link: $152.99 (Sold by Amazon, no cooler, low stock) — Micro Center Austin does NOT carry the 5700X',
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
        name: 'FREE Rosewill RWGCM2-51D 120mm Digital Air Cooler (Included w/ Newegg 5700X)',
        shortName: 'Free Newegg Cooler ($0)',
        price: 0,
        defaultChannel: 'online',
        badge: 'FREE w/ 5700X',
        specs: [
          'Bundled FREE ($39.99 value) when ordering the Ryzen 7 5700X from Newegg with promo code BFF23',
          '5 copper heatpipes · 120mm PWM fan · AM4 & AM5 compatible — massive upgrade over the stock Wraith Stealth',
          'Saves $17.90 vs buying a separate Amazon cooler (or $32.99 vs Micro Center Austin)',
          'Also works as a $0 slot if reusing an existing aftermarket AM4 tower cooler',
        ],
        notes:
          'Default $0 pick paired with Newegg’s Ryzen 7 5700X bundle! If you buy the 5700X from Amazon instead (or if Newegg’s free gift expires), switch to the $17.90 Assassin X 120 SE.',
        watchOut:
          'Peel the protective plastic film off the cold plate before mounting, and check your case cooler height clearance!',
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
    subtitle: 'B450M DS3H V2 has only 1× M.2 slot — swap out the cramped 512GB Toshiba for 1TB or 2TB',
    icon: 'SSD',
    defaultOptionId: 'wd-sn580-1tb-online',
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
        badge: '25+ In Stock (MC)',
        specs: [
          'Live-verified Nov 27: 25+ in stock at Micro Center Austin ($149.99, reg $399.99)',
          '3D TLC NAND — matches the B450M DS3H V2’s PCIe 3.0 x4 slot natively',
          'Same price as Amazon’s KLEVV CRAS C910 — only worth it if already making an Austin pickup trip',
          'Saves $200 vs Austin’s $349.99 2TB shelf floor (Crucial P510 SKU 843102)',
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
    subtitle: 'BenQ EW3270U is 4K/60Hz — a $136–$169 27" 1440p high-refresh IPS monitor transforms RX 6700 XT feel!',
    icon: 'DISP',
    defaultOptionId: 'online-1440p-180hz',
    options: [
      {
        id: 'online-1440p-180hz',
        name: 'AOC Q27G41ZE 27" 1440p 240Hz Native / 260Hz OC IPS (Amazon · Ships Free)',
        shortName: 'AOC 1440p 240Hz IPS',
        price: 135.99,
        defaultChannel: 'online',
        badge: '365-Day Low ($136)',
        specs: [
          'Live-verified Nov 27 on Amazon: $135.99 (Ships & Sold by Amazon.com, Prime Two-Day Sun Nov 29, List $159.99)',
          '27" 2560×1440 QHD · 240Hz Native (260Hz OC) · 0.3ms · IPS · Adaptive-Sync / FreeSync · 3-yr warranty',
          'Beats Micro Center Austin’s $149.99 monitor by $14 AND skips the 1.5-hour round-trip drive!',
          'No built-in speakers (Caleb uses Corsair VOID PRO headset); keep BenQ 32" 4K as 2nd display via dual DP',
        ],
        notes:
          'Killer 100% online Black Friday value — absurd 240Hz/260Hz IPS smoothness for $135.99 shipped straight to your door. Backup with built-in speakers: Acer Nitro KG271U 180Hz IPS at $134.99.',
        watchOut:
          'Verify whether a DisplayPort cable is in the box on arrival (reviews are split — keep a spare DP 1.4 cable handy or pick the ASUS VG27AQ3A below for a guaranteed DP cable).',
        linuxTag: '1440p 240Hz FreeSync',
        links: [
          {
            label: 'Amazon AOC 240Hz ($135.99)',
            url: 'https://www.amazon.com/dp/B0FF5HXGJK',
            channel: 'online',
          },
          {
            label: 'Amazon Acer 180Hz ($134.99)',
            url: 'https://www.amazon.com/dp/B0D8LH2VSP',
            channel: 'online',
          },
        ],
      },
      {
        id: 'asus-tuf-1440p-amazon',
        name: 'ASUS TUF Gaming VG27AQ3A 27" 1440p 180Hz Fast IPS (Amazon · DP Cable + Speakers)',
        shortName: 'ASUS TUF 180Hz (Amazon)',
        price: 168.99,
        defaultChannel: 'online',
        badge: 'DP Cable Included',
        specs: [
          'Live-verified Nov 27 on Amazon: $168.99 (Black Friday Deal, Ships & Sold by Amazon.com, Prime Wed Dec 2)',
          '27" 2560×1440 QHD · 180Hz · 1ms Fast IPS · FreeSync Premium + ELMB Sync · Built-in speakers · 3-yr warranty',
          'DisplayPort cable EXPLICITLY confirmed in official Package Contents (zero extra cable hunting!)',
          'Zero 1.5-hour drive to Austin; keep BenQ 32" 4K as a secondary monitor via dual DisplayPort',
        ],
        notes:
          'Top zero-hassle plug-and-play online monitor if you want ASUS TUF build quality, built-in speakers, and a guaranteed DisplayPort cable right in the box.',
        watchOut:
          'Set refresh rate to 180Hz + Adaptive Sync = Automatic in Bazzite KDE Plasma Display Settings.',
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
        id: 'asus-tuf-1440p-mc',
        name: 'ASUS TUF Gaming VG27AQE5A 27" QHD 1440p 165Hz (MC Austin · SKU 098384)',
        shortName: 'ASUS TUF 165Hz (MC)',
        price: 149.99,
        defaultChannel: 'microcenter',
        badge: '25+ In Stock (MC)',
        specs: [
          'Live-verified Nov 27 at Micro Center Austin: $149.99 (down from $179.99, 25+ in stock, also shippable)',
          '27" 2560×1440 QHD · 165Hz · 0.3ms IPS · FreeSync · DisplayPort 1.4 cable included in box',
          'Heads-up: all 4 eligible ASUS ROG "Free Gift" items are sold out / not carried for Austin store pickup',
          'Skip the 1.5-hour drive unless already going to Micro Center — Amazon’s $135.99 AOC 240Hz is cheaper!',
        ],
        notes:
          'Solid in-store backup if you make an Austin trip, though Amazon’s $135.99 AOC 240Hz and $168.99 ASUS VG27AQ3A save the 1.5-hour round-trip drive.',
        watchOut:
          'Set refresh rate to 165Hz + Adaptive Sync = Automatic in KDE Plasma Display Settings.',
        linuxTag: '1440p 165Hz FreeSync',
        links: [
          {
            label: 'MC VG27AQE5A ($149.99)',
            url: 'https://www.microcenter.com/product/716717/asus-tuf-gaming-vg27aqe5a-27-2k-qhd-(2560-x-1440)-165hz-gaming-monitor',
            channel: 'microcenter',
          },
        ],
      },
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
          'Zero-dollar option if you want to hold off on a high-refresh gaming screen for now.',
        linuxTag: 'Wayland DisplayPort VRR',
        links: [],
      },
    ],
  },
  {
    id: 'extras',
    title: 'Migration Extras (Old NVMe Enclosure / Cables)',
    subtitle: 'Handy add-ons for a stress-free clean Bazzite wipe — EVGA 750 GQ (750W Gold) is already confirmed!',
    icon: 'UTIL',
    defaultOptionId: 'nvme-enclosure-usb',
    options: [
      {
        id: 'nvme-enclosure-usb',
        name: 'UGREEN 10Gbps USB-C NVMe Enclosure ($16.14) + Silicon Power 32GB USB 3.2 ($8.97)',
        shortName: 'UGREEN Enclosure + USB',
        price: 25.11,
        defaultChannel: 'online',
        badge: 'Clean-Wipe Lifesaver',
        specs: [
          'Live-verified Nov 27 on Amazon (Prime Two-Day Sun Nov 29): UGREEN RTL9210 10Gbps tool-free enclosure ($16.14, includes USB-C & USB-A cables)',
          'Silicon Power Blaze B30 32GB USB 3.2 Gen 1 ($8.97, official store, 11 left — backup PNY 32GB $9.56)',
          'Recycles Caleb’s old 512GB Toshiba NVMe untouched into an external USB drive for stress-free Windows file recovery',
          'Handles Gigabyte BIOS F68 (FAT32) + Bazzite KDE Plasma installer ISO cleanly',
        ],
        notes:
          'Smartest $25 insurance policy for a single-M.2-slot clean wipe: remove the old 512GB Toshiba untouched, install Bazzite onto the brand-new 1TB NVMe, and plug the old drive into USB whenever you need files!',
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
          {
            label: 'Newegg KingSpec ($15.99)',
            url: 'https://www.newegg.com/kingspec-m-2-nvme-ssd-enclosure/p/N82E16817951002',
            channel: 'online',
          },
        ],
      },
      {
        id: 'dp-cable-usb-mc',
        name: 'Inland USB-C NVMe Enclosure ($19.99) + Micro Center 32GB USB 3.1 ($7.99)',
        shortName: 'Inland Enclosure + USB (MC)',
        price: 27.98,
        defaultChannel: 'microcenter',
        badge: 'In-Store Austin',
        specs: [
          'Live-verified Nov 27 at Micro Center Austin: Inland tool-free NVMe enclosure ($19.99, 4 in stock)',
          'Micro Center 32GB SuperSpeed USB 3.1 flash drive ($7.99, 25+ in stock) for Q-Flash BIOS + Bazzite ISO',
          'Only needed if buying everything in-store at Austin (Amazon’s UGREEN + SP pair is $2.87 cheaper with Prime!)',
        ],
        notes:
          'Same-day Austin pickup bundle if you decide to make the drive anyway.',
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
    id: 'bazzite-ready',
    name: '1. Bazzite Ready',
    tagline: '5700X + Free Cooler + KLEVV 1TB · Keep BenQ',
    budgetHint: 325,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'keep-existing-cooler',
      ssd: 'wd-sn580-1tb-online',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'keep-benq-4k60',
      extras: 'no-extras',
    },
  },
  {
    id: 'am4-sweet-spot',
    name: '2. AM4 Clean-Wipe',
    tagline: '5700X + Free Cooler + 1TB + Enclosure (Online)',
    budgetHint: 350,
    selections: {
      cpu: 'ryzen-7-5700x',
      cooler: 'keep-existing-cooler',
      ssd: 'wd-sn580-1tb-online',
      ram: KEEP_RAM_OPTION_ID,
      monitor: 'keep-benq-4k60',
      extras: 'nvme-enclosure-usb',
    },
  },
  {
    id: 'am4-online-1440p',
    name: '3. Online + 1440p/240Hz',
    tagline: 'Zero Drive · 5700X + 1TB + AOC 240Hz + Extras',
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
    name: '4. Online + ASUS 180Hz',
    tagline: 'Zero Drive · ASUS VG27AQ3A (DP Cable + Speakers)',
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
    name: '5. AM5 mATX Jump',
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
    highlightPick: '25+ in stock at Austin · -$30 Black Friday Deal (DP cable in box)',
    notes: [
      'Pairs dramatically better with Caleb’s RX 6700 XT than fighting 4K frame budgets on the 60Hz BenQ.',
      'Heads-up: all 4 eligible ASUS ROG "Free Gift" promos are sold out / not carried for Austin pickup — and Amazon’s $135.99 AOC 240Hz IPS beats it with zero drive!',
    ],
    skipNote: 'Skip the 1.5-hour round-trip drive unless buying everything in Austin — Amazon’s $135.99 AOC 240Hz or $168.99 ASUS VG27AQ3A ship free to your door.',
  },
  {
    id: 'austin-platform',
    aisle: 'BYOPC · Bundle 5007384',
    title: 'AM5 7500X3D mATX Bundle ($399.99)',
    highlightPick: 'Bundle 5007384 (25+ in stock): 7500X3D + ASRock B850M-C mATX + 16GB DDR5',
    notes: [
      'Because Caleb’s current board is Micro-ATX, the B850M-C mATX bundle drops straight into his existing case with the CPU already pre-installed.',
      'Note: Austin does NOT carry the AM4 Ryzen 7 5700X (closest in-store AM4 is the $199.99 5800XT without cooler).',
    ],
    skipNote: 'Skip paying $134.99+ in-store for standalone DDR4 (SKU 348201) — keep 16GB on Bazzite or hunt a sub-$60 online deal.',
  },
  {
    id: 'austin-ssd-cooler',
    aisle: 'Aisle 70 (SSDs) & Aisle 66 (Cooling)',
    title: 'Inland TN320 1TB TLC ($149.99) + Assassin X 120R ($32.99)',
    highlightPick: 'Live Nov 27: 25+ TN320 in stock · only 3 Assassin X 120R left',
    notes: [
      'Inland TN320 1TB TLC matches Amazon’s $149.99 KLEVV CRAS C910 Gen 4 TLC — no need to drive just for the SSD.',
      'No PSU purchase needed — Caleb’s EVGA 750 GQ (750W 80+ Gold) is already confirmed!',
    ],
    skipNote: 'Skip the $169.99 Inland QN450 (slower QLC for $20 more) and skip $349.99 regular 2TB shelf prices.',
  },
  {
    id: 'austin-checkout',
    aisle: 'Checkout & Cables · Small Extras',
    title: 'Zero-Friction Migration Extras',
    highlightPick: 'MC 32GB USB 3.1 ($7.99, 25+ in stock) + Inland NVMe Enclosure ($19.99, 4 in stock)',
    notes: [
      'Micro Center 32GB SuperSpeed USB 3.1 ($7.99) handles both Gigabyte Q-Flash BIOS F68 (FAT32) and the Bazzite KDE Plasma ISO.',
      'Inland tool-free USB-C NVMe enclosure ($19.99) lets you pull Windows files off the old 512GB Toshiba later (Amazon’s UGREEN $16.14 + SP 32GB $8.97 saves ~$3 with Prime).',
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
        text: 'Pop the PC side panel to check existing case CPU cooler height clearance (EVGA 750 GQ 750W Gold PSU is already confirmed!)',
        tip: 'Verify ~155–160mm cooler height clearance for the bundled Rosewill 120mm tower cooler (or ≥149mm for the Thermalright Assassin X 120 SE).',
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
        text: 'Open KDE System Settings → Display & Monitor: confirm native resolution, refresh rate (60Hz, 180Hz, or 240Hz), Adaptive Sync (Automatic), and HDR if desired',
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
