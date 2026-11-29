import {
  CHECKLIST_PHASES,
  DEFAULT_SSD_REFS,
  KEEP_RAM_OPTION_ID,
  PART_SLOTS,
  UPGRADE_META,
  UPGRADE_PRESETS,
  type BuyChannel,
  type PartOption,
  type PartSlot,
  type SlotId,
} from '../data/upgradeData';

type TabId = 'configurator' | 'shopping' | 'bazzite' | 'checklist';

const TAB_ORDER: TabId[] = ['configurator', 'shopping', 'bazzite', 'checklist'];

interface PlannerState {
  selections: Record<SlotId, string>;
  priceOverrides: Record<string, number>;
  channelOverrides: Partial<Record<SlotId, Exclude<BuyChannel, 'keep'>>>;
  budgetTarget: number;
  taxRate: number; // percentage, e.g. 8.25
  cartChecked: Partial<Record<SlotId, boolean>>;
  checklistChecked: Record<string, boolean>;
  activeTab: TabId;
}

const STORAGE_KEY = 'caleb-pc-planner-v4';

const defaultSelections = (): Record<SlotId, string> => {
  const result = {} as Record<SlotId, string>;
  for (const slot of PART_SLOTS) {
    result[slot.id] = slot.defaultOptionId;
  }
  return result;
};

const defaultTaxPercent = (): number => Number((UPGRADE_META.defaultTaxRate * 100).toFixed(2));

const defaultState = (): PlannerState => ({
  selections: defaultSelections(),
  priceOverrides: {},
  channelOverrides: {},
  budgetTarget: UPGRADE_META.budgetTarget,
  taxRate: defaultTaxPercent(),
  cartChecked: {
    cpu: true,
    cooler: true,
    ssd: true,
    monitor: true,
    extras: true,
  },
  checklistChecked: {},
  activeTab: 'configurator',
});

const fmtMoney = (n: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

const fmtSignedMoney = (n: number): string => (n >= 0 ? `+${fmtMoney(n)}` : fmtMoney(n));

const escapeHtml = (str: string): string =>
  str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const isPlainObject = (val: unknown): val is Record<string, unknown> =>
  Boolean(val) && typeof val === 'object' && !Array.isArray(val);

const isTabId = (val: string | null | undefined): val is TabId =>
  val === 'configurator' || val === 'shopping' || val === 'bazzite' || val === 'checklist';

const isStoreChannel = (val: string | null | undefined): val is Exclude<BuyChannel, 'keep'> =>
  val === 'online' || val === 'microcenter';

function getSlot(slotId: SlotId): PartSlot {
  const found = PART_SLOTS.find((s) => s.id === slotId);
  if (!found) throw new Error(`Unknown slot: ${slotId}`);
  return found;
}

function getOption(slotId: SlotId, optionId: string): PartOption {
  const slot = getSlot(slotId);
  return slot.options.find((o) => o.id === optionId) ?? slot.options[0];
}

function isKnownOptionId(optionId: string): boolean {
  return PART_SLOTS.some((slot) => slot.options.some((opt) => opt.id === optionId));
}

function loadState(): PlannerState {
  const base = defaultState();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PlannerState>;
      if (isPlainObject(parsed.selections)) {
        for (const slot of PART_SLOTS) {
          const candidate = parsed.selections[slot.id];
          if (typeof candidate === 'string' && slot.options.some((o) => o.id === candidate)) {
            base.selections[slot.id] = candidate;
          }
        }
      }
      if (isPlainObject(parsed.priceOverrides)) {
        for (const [optId, price] of Object.entries(parsed.priceOverrides)) {
          if (isKnownOptionId(optId) && typeof price === 'number' && Number.isFinite(price) && price >= 0 && price <= 10000) {
            base.priceOverrides[optId] = price;
          }
        }
      }
      if (isPlainObject(parsed.channelOverrides)) {
        for (const slot of PART_SLOTS) {
          const ch = parsed.channelOverrides[slot.id];
          if (typeof ch === 'string' && isStoreChannel(ch)) {
            base.channelOverrides[slot.id] = ch;
          }
        }
      }
      if (typeof parsed.budgetTarget === 'number' && Number.isFinite(parsed.budgetTarget) && parsed.budgetTarget >= 50 && parsed.budgetTarget <= 5000) {
        base.budgetTarget = parsed.budgetTarget;
      }
      if (typeof parsed.taxRate === 'number' && Number.isFinite(parsed.taxRate)) {
        base.taxRate = Math.max(0, Math.min(20, parsed.taxRate));
      }
      if (isPlainObject(parsed.cartChecked)) {
        for (const slot of PART_SLOTS) {
          const v = parsed.cartChecked[slot.id];
          if (typeof v === 'boolean') base.cartChecked[slot.id] = v;
        }
      }
      if (isPlainObject(parsed.checklistChecked)) {
        for (const [k, v] of Object.entries(parsed.checklistChecked)) {
          if (typeof v === 'boolean') base.checklistChecked[k] = v;
        }
      }
      if (typeof parsed.activeTab === 'string' && isTabId(parsed.activeTab)) {
        base.activeTab = parsed.activeTab;
      }
    }
  } catch {
    // Ignore corrupt localStorage and fall back to defaults
  }

  // Hydrate shared plan query params (?s=slot:opt&p=opt:123.45&c=slot:ch&b=400&t=8.25&tab=shopping)
  // When ?s= is present, treat the URL as an authoritative shared snapshot for plan fields so
  // stale localStorage overrides do not silently corrupt the shared build.
  try {
    const params = new URLSearchParams(window.location.search);
    const sParam = params.get('s');
    if (sParam) {
      base.selections = defaultSelections();
      base.priceOverrides = {};
      base.channelOverrides = {};
      base.budgetTarget = UPGRADE_META.budgetTarget;
      base.taxRate = defaultTaxPercent();

      for (const pair of sParam.split(',')) {
        const [k, v] = pair.split(':');
        const slot = PART_SLOTS.find((item) => item.id === k);
        if (slot && v && slot.options.some((o) => o.id === v)) {
          base.selections[slot.id] = v;
        }
      }
    }
    const pParam = params.get('p');
    if (pParam) {
      for (const pair of pParam.split(',')) {
        const [optId, rawPrice] = pair.split(':');
        const num = Number(rawPrice);
        if (optId && isKnownOptionId(optId) && Number.isFinite(num) && num >= 0 && num <= 10000) {
          base.priceOverrides[optId] = num;
        }
      }
    }
    const cParam = params.get('c');
    if (cParam) {
      for (const pair of cParam.split(',')) {
        const [k, v] = pair.split(':');
        const slot = PART_SLOTS.find((item) => item.id === k);
        if (slot && isStoreChannel(v)) {
          base.channelOverrides[slot.id] = v;
        }
      }
    }
    const bParam = params.get('b');
    if (bParam !== null && bParam.trim() !== '') {
      const parsedBudget = Number(bParam);
      if (Number.isFinite(parsedBudget) && parsedBudget >= 50 && parsedBudget <= 5000) {
        base.budgetTarget = parsedBudget;
      }
    }
    const tParam = params.get('t');
    if (tParam !== null && tParam.trim() !== '') {
      const parsedTax = Number(tParam);
      if (Number.isFinite(parsedTax) && parsedTax >= 0 && parsedTax <= 20) {
        base.taxRate = parsedTax;
      }
    }
    const tabParam = params.get('tab');
    if (isTabId(tabParam)) {
      base.activeTab = tabParam;
    }
  } catch {
    // Ignore malformed query params
  }

  return base;
}

export function initPlanner(): void {
  const state = loadState();
  let shareResetTimer: ReturnType<typeof setTimeout> | null = null;

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  };

  const getEffectivePrice = (option: PartOption): number => {
    const override = state.priceOverrides[option.id];
    return typeof override === 'number' && Number.isFinite(override) ? override : option.price;
  };

  const getEffectiveChannel = (slotId: SlotId, option: PartOption): BuyChannel => {
    const price = getEffectivePrice(option);
    if (option.defaultChannel === 'keep') {
      if (price === 0) return 'keep';
      // Non-zero custom price on a "keep" option (e.g. $6.99 thermal paste) routes to a store channel
      return state.channelOverrides[slotId] ?? 'online';
    }
    return state.channelOverrides[slotId] ?? option.defaultChannel;
  };

  const switchTab = (tabId: TabId, focusTab = false) => {
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll<HTMLButtonElement>('[data-tab-btn]').forEach((btn) => {
      const isSelected = btn.dataset.tabBtn === tabId;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected && focusTab) {
        btn.focus();
      }
    });

    document.querySelectorAll<HTMLElement>('[data-tab-panel]').forEach((panel) => {
      const isMatch = panel.dataset.tabPanel === tabId;
      panel.classList.toggle('hidden', !isMatch);
    });
  };

  const renderSlotDetails = (slot: PartSlot) => {
    const selectedOption = getOption(slot.id, state.selections[slot.id]);
    const effectivePrice = getEffectivePrice(selectedOption);
    const isOverridden = typeof state.priceOverrides[selectedOption.id] === 'number';
    const effectiveChannel = getEffectiveChannel(slot.id, selectedOption);
    const isKeep = effectiveChannel === 'keep';

    // Highlight option pills
    document
      .querySelectorAll<HTMLButtonElement>(`[data-option-btn][data-slot="${slot.id}"]`)
      .forEach((btn) => {
        const optId = btn.dataset.optionId ?? '';
        const opt = getOption(slot.id, optId);
        const optPrice = getEffectivePrice(opt);
        const isActive = optId === selectedOption.id;

        btn.setAttribute('aria-pressed', String(isActive));
        btn.className = isActive
          ? 'text-left rounded-xl border px-3 py-2.5 transition-all cursor-pointer bg-ctp-surface0/90 border-ctp-blue/65 ring-1 ring-ctp-blue/30 shadow-sm'
          : 'text-left rounded-xl border px-3 py-2.5 transition-all cursor-pointer bg-ctp-mantle/70 border-ctp-surface0 hover:border-ctp-surface2 hover:bg-ctp-surface0/40';

        const priceLabel = btn.querySelector<HTMLElement>('[data-pill-price]');
        if (priceLabel) {
          priceLabel.textContent = optPrice === 0 && opt.defaultChannel === 'keep' ? '$0.00 (Keep)' : fmtMoney(optPrice);
        }
      });

    // Update price input without clobbering active typing
    const priceInput = document.querySelector<HTMLInputElement>(`[data-price-input="${slot.id}"]`);
    if (priceInput && document.activeElement !== priceInput) {
      priceInput.value = effectivePrice.toFixed(2);
    }

    const resetBtn = document.querySelector<HTMLButtonElement>(`[data-price-reset="${slot.id}"]`);
    if (resetBtn) {
      resetBtn.classList.toggle('hidden', !isOverridden);
    }

    const overrideTag = document.querySelector<HTMLElement>(`[data-price-tag="${slot.id}"]`);
    if (overrideTag) {
      if (isOverridden) {
        const diff = effectivePrice - selectedOption.price;
        overrideTag.textContent = `Custom (${fmtSignedMoney(diff)} vs baseline)`;
        overrideTag.className = 'mt-0.5 text-[11px] font-medium text-ctp-peach';
      } else if (isKeep) {
        overrideTag.textContent = 'Keeping existing hardware';
        overrideTag.className = 'mt-0.5 text-[11px] text-ctp-teal';
      } else {
        overrideTag.textContent = 'Nov 2026 baseline';
        overrideTag.className = 'mt-0.5 text-[11px] text-ctp-overlay2';
      }
    }

    // Update channel toggle buttons (dim only when effective channel is Keep at $0)
    const channelGroup = document.querySelector<HTMLElement>(`[data-channel-group="${slot.id}"]`);
    if (channelGroup) {
      channelGroup.classList.toggle('opacity-45', isKeep);
    }

    document
      .querySelectorAll<HTMLButtonElement>(`[data-channel-btn="${slot.id}"]`)
      .forEach((btn) => {
        const isSelected = !isKeep && btn.dataset.channel === effectiveChannel;
        btn.disabled = isKeep;
        btn.setAttribute('aria-pressed', String(isSelected));
        if (isKeep) {
          btn.className =
            'rounded-lg px-2.5 py-1 text-xs font-medium border border-ctp-surface0 bg-ctp-mantle/50 text-ctp-overlay1 cursor-not-allowed';
        } else if (btn.dataset.channel === 'microcenter') {
          btn.className = isSelected
            ? 'rounded-lg px-2.5 py-1 text-xs font-semibold border transition cursor-pointer bg-ctp-blue/20 border-ctp-blue/60 text-ctp-blue'
            : 'rounded-lg px-2.5 py-1 text-xs font-medium border transition cursor-pointer bg-ctp-mantle/60 border-ctp-surface1 text-ctp-subtext0 hover:text-ctp-text';
        } else {
          btn.className = isSelected
            ? 'rounded-lg px-2.5 py-1 text-xs font-semibold border transition cursor-pointer bg-ctp-mauve/20 border-ctp-mauve/60 text-ctp-mauve'
            : 'rounded-lg px-2.5 py-1 text-xs font-medium border transition cursor-pointer bg-ctp-mantle/60 border-ctp-surface1 text-ctp-subtext0 hover:text-ctp-text';
        }
      });

    // Update details body
    const detailsEl = document.querySelector<HTMLElement>(`[data-slot-details="${slot.id}"]`);
    if (detailsEl) {
      const specsHtml = selectedOption.specs
        .map(
          (spec) =>
            `<li class="flex items-start gap-2 text-xs text-ctp-subtext1"><span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-ctp-teal"></span><span>${escapeHtml(spec)}</span></li>`
        )
        .join('');

      const linksHtml = selectedOption.links
        .map((link) => {
          const pillTone =
            link.channel === 'microcenter'
              ? 'border-ctp-blue/40 bg-ctp-blue/10 text-ctp-blue hover:bg-ctp-blue/20'
              : link.channel === 'online'
                ? 'border-ctp-mauve/40 bg-ctp-mauve/10 text-ctp-mauve hover:bg-ctp-mauve/20'
                : 'border-ctp-surface2 bg-ctp-surface0/60 text-ctp-subtext1 hover:bg-ctp-surface1';
          return `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${pillTone}"><span>${escapeHtml(link.label)}</span><span aria-hidden="true">↗</span></a>`;
        })
        .join('');

      const watchOutHtml = selectedOption.watchOut
        ? `<div class="mt-3 rounded-lg border border-ctp-yellow/30 bg-ctp-yellow/10 px-3 py-2 text-xs text-ctp-yellow/95"><strong class="font-semibold">Watch out:</strong> ${escapeHtml(selectedOption.watchOut)}</div>`
        : '';

      const selectedCpu = getOption('cpu', state.selections.cpu);
      const am5ConflictHtml =
        slot.id === 'ram' && selectedCpu.includesDdr5 && selectedOption.id !== KEEP_RAM_OPTION_ID
          ? `<div class="mt-3 rounded-lg border border-ctp-red/45 bg-ctp-red/15 px-3 py-2 text-xs text-ctp-red"><strong class="font-semibold">DDR4/AM5 mismatch:</strong> You selected an AM5 bundle above that already includes DDR5 and does NOT accept DDR4! Switch this slot back to <em>Keep 16GB ($0)</em>.</div>`
          : '';

      const linksSection =
        selectedOption.links.length > 0
          ? `<div class="mt-3 flex flex-wrap items-center gap-2"><span class="text-[11px] uppercase tracking-wider text-ctp-overlay2">Check live price:</span>${linksHtml}</div>`
          : '';

      detailsEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="text-sm font-semibold text-ctp-text">${escapeHtml(selectedOption.name)}</h4>
          <span class="rounded-full border border-ctp-green/35 bg-ctp-green/10 px-2.5 py-0.5 text-[11px] font-medium text-ctp-green">${escapeHtml(selectedOption.linuxTag)}</span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-ctp-subtext0">${escapeHtml(selectedOption.notes)}</p>
        <ul class="mt-2.5 grid gap-1.5 sm:grid-cols-2">${specsHtml}</ul>
        ${am5ConflictHtml}
        ${watchOutHtml}
        ${linksSection}
      `;
    }
  };

  const renderHudAndTotals = () => {
    let subtotal = 0;
    let mcTotal = 0;
    let mcCount = 0;
    let onlineTotal = 0;
    let onlineCount = 0;
    let keepCount = 0;
    let activeOverrides = 0;

    for (const slot of PART_SLOTS) {
      const opt = getOption(slot.id, state.selections[slot.id]);
      const price = getEffectivePrice(opt);
      const channel = getEffectiveChannel(slot.id, opt);

      subtotal += price;
      if (channel === 'keep') {
        keepCount += 1;
      } else if (channel === 'microcenter') {
        mcTotal += price;
        mcCount += 1;
      } else {
        onlineTotal += price;
        onlineCount += 1;
      }

      if (typeof state.priceOverrides[opt.id] === 'number') {
        activeOverrides += 1;
      }
    }

    const taxRateDecimal = state.taxRate / 100;
    const taxAmount = subtotal * taxRateDecimal;
    const outTheDoor = subtotal + taxAmount;
    const delta = subtotal - state.budgetTarget;
    const pct = Math.min(100, Math.max(0, (subtotal / Math.max(1, state.budgetTarget)) * 100));

    const elSubtotal = document.getElementById('hud-subtotal');
    const elDelta = document.getElementById('hud-budget-badge');
    const elBar = document.getElementById('hud-progress-bar');
    const elTax = document.getElementById('hud-tax-amount');
    const elOtd = document.getElementById('hud-otd-total');
    const elMc = document.getElementById('hud-mc-total');
    const elOnline = document.getElementById('hud-online-total');
    const elKeep = document.getElementById('hud-keep-count');
    const elOverrides = document.getElementById('hud-override-count');

    if (elSubtotal) elSubtotal.textContent = fmtMoney(subtotal);
    if (elTax) elTax.textContent = fmtMoney(taxAmount);
    if (elOtd) elOtd.textContent = fmtMoney(outTheDoor);
    if (elMc) elMc.textContent = `${fmtMoney(mcTotal)} (${mcCount})`;
    if (elOnline) elOnline.textContent = `${fmtMoney(onlineTotal)} (${onlineCount})`;
    if (elKeep) elKeep.textContent = `${keepCount} kept ($0)`;

    const targetLabel = fmtMoney(state.budgetTarget).replace(/\.00$/, '');
    if (elDelta) {
      if (delta <= 0) {
        elDelta.textContent = `${fmtMoney(Math.abs(delta))} under ${targetLabel} goal`;
        elDelta.className =
          'inline-flex items-center rounded-full border border-ctp-green/40 bg-ctp-green/15 px-2.5 py-0.5 text-xs font-semibold text-ctp-green';
      } else if (delta <= 100) {
        elDelta.textContent = `${fmtMoney(delta)} over ${targetLabel} goal`;
        elDelta.className =
          'inline-flex items-center rounded-full border border-ctp-peach/45 bg-ctp-peach/15 px-2.5 py-0.5 text-xs font-semibold text-ctp-peach';
      } else {
        elDelta.textContent = `${fmtMoney(delta)} over ${targetLabel} goal`;
        elDelta.className =
          'inline-flex items-center rounded-full border border-ctp-red/45 bg-ctp-red/15 px-2.5 py-0.5 text-xs font-semibold text-ctp-red';
      }
    }

    if (elBar) {
      elBar.style.width = `${pct}%`;
      elBar.className =
        delta <= 0
          ? 'h-full rounded-full bg-gradient-to-r from-ctp-blue to-ctp-green transition-all duration-300'
          : delta <= 100
            ? 'h-full rounded-full bg-gradient-to-r from-ctp-yellow to-ctp-peach transition-all duration-300'
            : 'h-full rounded-full bg-gradient-to-r from-ctp-peach to-ctp-red transition-all duration-300';
    }

    if (elOverrides) {
      elOverrides.classList.toggle('hidden', activeOverrides === 0);
      elOverrides.textContent = `${activeOverrides} custom price${activeOverrides === 1 ? '' : 's'}`;
    }

    // Highlight matching preset if exact match
    document.querySelectorAll<HTMLButtonElement>('[data-preset-btn]').forEach((btn) => {
      const preset = UPGRADE_PRESETS.find((p) => p.id === btn.dataset.presetBtn);
      if (!preset) return;
      const isMatch = PART_SLOTS.every((s) => state.selections[s.id] === preset.selections[s.id]);
      btn.setAttribute('aria-pressed', String(isMatch));
      btn.className = isMatch
        ? 'rounded-xl border border-ctp-blue/65 bg-ctp-blue/15 px-3 py-1.5 text-left transition cursor-pointer'
        : 'rounded-xl border border-ctp-surface1 bg-ctp-mantle/80 px-3 py-1.5 text-left hover:border-ctp-surface2 hover:bg-ctp-surface0/60 transition cursor-pointer';
    });
  };

  const renderShoppingPlan = () => {
    const mcListEl = document.getElementById('shopping-mc-list');
    const onlineListEl = document.getElementById('shopping-online-list');
    const keepListEl = document.getElementById('shopping-keep-list');
    const mcSubEl = document.getElementById('shopping-mc-subtotal');
    const onlineSubEl = document.getElementById('shopping-online-subtotal');
    const cartSummaryEl = document.getElementById('shopping-cart-summary');

    if (!mcListEl || !onlineListEl) return;

    const mcItems: Array<{ slot: PartSlot; option: PartOption; price: number; custom: boolean }> = [];
    const onlineItems: Array<{ slot: PartSlot; option: PartOption; price: number; custom: boolean }> = [];
    const keepItems: Array<{ slot: PartSlot; option: PartOption }> = [];

    let buyCount = 0;
    let checkedCount = 0;

    for (const slot of PART_SLOTS) {
      const option = getOption(slot.id, state.selections[slot.id]);
      const price = getEffectivePrice(option);
      const custom = typeof state.priceOverrides[option.id] === 'number';
      const channel = getEffectiveChannel(slot.id, option);

      if (channel === 'keep') {
        keepItems.push({ slot, option });
      } else {
        buyCount += 1;
        if (state.cartChecked[slot.id]) checkedCount += 1;
        if (channel === 'microcenter') {
          mcItems.push({ slot, option, price, custom });
        } else {
          onlineItems.push({ slot, option, price, custom });
        }
      }
    }

    const renderRow = (item: { slot: PartSlot; option: PartOption; price: number; custom: boolean }) => {
      const checked = Boolean(state.cartChecked[item.slot.id]);
      const firstLink = item.option.links[0];
      const inputId = `cart-check-${item.slot.id}`;
      return `
        <div class="flex items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
          checked
            ? 'border-ctp-green/40 bg-ctp-green/5 opacity-80'
            : 'border-ctp-surface0 bg-ctp-mantle/70 hover:border-ctp-surface2'
        }">
          <div class="flex items-start gap-3">
            <input
              id="${inputId}"
              type="checkbox"
              data-cart-check="${item.slot.id}"
              ${checked ? 'checked' : ''}
              class="mt-1 h-4 w-4 rounded border-ctp-surface2 bg-ctp-base accent-ctp-green cursor-pointer"
            />
            <div>
              <label for="${inputId}" class="block cursor-pointer">
                <span class="block text-[11px] font-semibold uppercase tracking-wider text-ctp-overlay2">${escapeHtml(item.slot.title)}</span>
                <span class="block text-sm font-medium ${checked ? 'line-through text-ctp-subtext0' : 'text-ctp-text'}">${escapeHtml(item.option.name)}</span>
              </label>
              <div class="mt-1 flex flex-wrap items-center gap-2 text-xs">
                ${
                  item.custom
                    ? '<span class="rounded bg-ctp-peach/15 px-1.5 py-0.5 text-[11px] font-medium text-ctp-peach">Custom price</span>'
                    : '<span class="text-ctp-overlay1">Baseline estimate</span>'
                }
                ${
                  firstLink
                    ? `<a href="${escapeHtml(firstLink.url)}" target="_blank" rel="noopener noreferrer" class="text-ctp-blue hover:underline">${escapeHtml(firstLink.label)} ↗</a>`
                    : ''
                }
              </div>
            </div>
          </div>
          <div class="shrink-0 text-right font-mono text-sm font-semibold text-ctp-text">
            ${fmtMoney(item.price)}
          </div>
        </div>
      `;
    };

    onlineListEl.innerHTML =
      onlineItems.length > 0
        ? onlineItems.map(renderRow).join('')
        : '<div class="rounded-xl border border-dashed border-ctp-surface1 p-4 text-xs text-ctp-subtext0">No items assigned to Online right now. Toggle any part in the Configurator tab to order it online.</div>';

    mcListEl.innerHTML =
      mcItems.length > 0
        ? mcItems.map(renderRow).join('')
        : '<div class="rounded-xl border border-dashed border-ctp-surface1 p-4 text-xs text-ctp-subtext0">Zero Austin store trips needed for this configuration! Switch a part to MC Austin (like the $149.99 1440p monitor or $399.99 AM5 bundle) if planning a trip.</div>';

    if (keepListEl) {
      keepListEl.innerHTML =
        keepItems.length > 0
          ? keepItems
              .map(
                ({ slot, option }) =>
                  `<span class="inline-flex items-center gap-1.5 rounded-lg border border-ctp-teal/35 bg-ctp-teal/10 px-2.5 py-1 text-xs text-ctp-teal"><strong>${escapeHtml(slot.icon)}:</strong> ${escapeHtml(option.shortName)}</span>`
              )
              .join('')
          : '<span class="text-xs text-ctp-subtext0">Upgrading every slot in this plan!</span>';
    }

    const mcSum = mcItems.reduce((acc, i) => acc + i.price, 0);
    const onlineSum = onlineItems.reduce((acc, i) => acc + i.price, 0);

    if (mcSubEl) mcSubEl.textContent = `${fmtMoney(mcSum)} pre-tax · ${fmtMoney(mcSum * (1 + state.taxRate / 100))} w/ tax`;
    if (onlineSubEl)
      onlineSubEl.textContent = `${fmtMoney(onlineSum)} pre-tax · ${fmtMoney(onlineSum * (1 + state.taxRate / 100))} w/ tax`;
    if (cartSummaryEl) cartSummaryEl.textContent = `${checkedCount} of ${buyCount} active upgrade${buyCount === 1 ? '' : 's'} checked off`;

    document.querySelectorAll<HTMLInputElement>('[data-cart-check]').forEach((input) => {
      input.addEventListener('change', () => {
        const slotId = input.dataset.cartCheck as SlotId;
        state.cartChecked[slotId] = input.checked;
        saveState();
        renderShoppingPlan();
      });
    });
  };

  const renderStorageComparison = () => {
    const selectedSsd = getOption('ssd', state.selections.ssd);

    const oneTbRef = selectedSsd.capacityTb === 1 ? selectedSsd : getOption('ssd', DEFAULT_SSD_REFS.online1Tb);
    const twoTbRef = selectedSsd.capacityTb === 2 ? selectedSsd : getOption('ssd', DEFAULT_SSD_REFS.online2Tb);

    const online1 = getOption('ssd', DEFAULT_SSD_REFS.online1Tb);
    const mc1 = getOption('ssd', DEFAULT_SSD_REFS.mc1Tb);
    const online2 = getOption('ssd', DEFAULT_SSD_REFS.online2Tb);

    const oneTbRefPrice = getEffectivePrice(oneTbRef);
    const twoTbRefPrice = getEffectivePrice(twoTbRef);
    const delta = twoTbRefPrice - oneTbRefPrice;
    const perTb1 = oneTbRefPrice;
    const perTb2 = twoTbRefPrice / 2;
    const pctSavedPerTb = perTb1 > 0 ? Math.round(((perTb1 - perTb2) / perTb1) * 100) : 0;

    const el1OnlinePrice = document.getElementById('ssd-1tb-online-price');
    const el1OnlinePerTb = document.getElementById('ssd-1tb-online-pertb');
    const el1McPrice = document.getElementById('ssd-1tb-mc-price');
    const el2Price = document.getElementById('ssd-2tb-price');
    const el2PerTb = document.getElementById('ssd-2tb-pertb');
    const elDelta = document.getElementById('ssd-delta-amount');
    const elDeltaLabel = document.getElementById('ssd-delta-label');
    const elVerdict = document.getElementById('ssd-verdict-box');
    const elAfterLabel = document.getElementById('ssd-after-label');
    const elAfterFree = document.getElementById('ssd-after-free');
    const elAfterBar = document.getElementById('ssd-after-bar');

    const p1Online = getEffectivePrice(online1);
    const p1Mc = getEffectivePrice(mc1);
    const p2Online = getEffectivePrice(online2);
    const mpPct = p1Online > 0 ? Math.round(((p1Online - p2Online / 2) / p1Online) * 100) : 0;

    if (el1OnlinePrice) el1OnlinePrice.textContent = fmtMoney(p1Online);
    if (el1OnlinePerTb) el1OnlinePerTb.textContent = `${fmtMoney(p1Online)} / TB · Online TLC`;
    if (el1McPrice) el1McPrice.textContent = fmtMoney(p1Mc);
    if (el2Price) el2Price.textContent = fmtMoney(p2Online);
    if (el2PerTb)
      el2PerTb.textContent = `${fmtMoney(p2Online / 2)} / TB (${mpPct > 0 ? `${mpPct}% cheaper/TB` : 'no /TB savings'})`;
    if (elDeltaLabel) elDeltaLabel.textContent = `${oneTbRef.shortName} → ${twoTbRef.shortName}:`;
    if (elDelta) elDelta.textContent = fmtSignedMoney(delta);

    if (elVerdict) {
      if (delta <= 95) {
        const diffCopy = delta <= 0 ? `${fmtMoney(Math.abs(delta))} cheaper than 1TB` : `${fmtSignedMoney(delta)} jump`;
        elVerdict.className = 'mt-4 rounded-xl border border-ctp-green/40 bg-ctp-green/10 p-4 text-sm text-ctp-green';
        elVerdict.innerHTML = `<strong class="font-semibold">Verdict: Grab 2TB! (${diffCopy})</strong> Since the B450M DS3H V2 only has ONE M.2 slot, stepping up from ${escapeHtml(oneTbRef.shortName)} to ${escapeHtml(twoTbRef.shortName)}${pctSavedPerTb > 0 ? ` cuts $/TB by ${pctSavedPerTb}% and` : ''} avoids ever having to swap your primary Bazzite drive later.`;
      } else if (perTb2 <= perTb1) {
        elVerdict.className = 'mt-4 rounded-xl border border-ctp-yellow/40 bg-ctp-yellow/10 p-4 text-sm text-ctp-yellow';
        elVerdict.innerHTML = `<strong class="font-semibold">Verdict: Toss-Up (${fmtSignedMoney(delta)}) — 2TB Wins on $/TB (${fmtMoney(perTb2)}/TB vs ${fmtMoney(perTb1)}/TB).</strong> 1TB already doubles Caleb’s 512GB drive on a tighter budget, while 2TB avoids ever swapping the board’s single M.2 slot later.`;
      } else {
        elVerdict.className = 'mt-4 rounded-xl border border-ctp-blue/40 bg-ctp-blue/10 p-4 text-sm text-ctp-blue';
        elVerdict.innerHTML = `<strong class="font-semibold">Verdict: Stick with 1TB Right Now! (${fmtSignedMoney(delta)} jump)</strong> At ${fmtMoney(perTb2)}/TB vs ${fmtMoney(perTb1)}/TB, ${escapeHtml(twoTbRef.shortName)} costs MORE per TB than ${escapeHtml(oneTbRef.shortName)}. Grab 1TB now for a clean Bazzite wipe and keep 4× SATA III ports open until storage prices cool off.`;
      }
    }

    // Update "After Clean Wipe" capacity bar dynamically for 1TB vs 2TB
    const isTwoTb = selectedSsd.capacityTb === 2;
    if (elAfterLabel) {
      elAfterLabel.textContent = isTwoTb
        ? 'After Clean Wipe: 2TB NVMe (Bazzite)'
        : 'After Clean Wipe: 1TB NVMe (Bazzite)';
    }
    if (elAfterFree) {
      elAfterFree.textContent = isTwoTb ? '~1.83 TiB free for Steam!' : '~900 GiB free for Steam!';
    }
    if (elAfterBar) {
      elAfterBar.style.width = isTwoTb ? '1.8%' : '3.5%';
    }

    document.querySelectorAll<HTMLButtonElement>('[data-quick-ssd]').forEach((btn) => {
      const isSelected = state.selections.ssd === btn.dataset.quickSsd;
      btn.textContent = isSelected ? 'Selected in Plan ✓' : `Select ${btn.dataset.quickSsdLabel ?? ''}`;
      btn.className = isSelected
        ? 'mt-3 w-full rounded-lg border border-ctp-green/50 bg-ctp-green/15 px-3 py-1.5 text-xs font-semibold text-ctp-green cursor-pointer'
        : 'mt-3 w-full rounded-lg border border-ctp-surface2 bg-ctp-surface0 px-3 py-1.5 text-xs font-semibold text-ctp-text hover:border-ctp-blue/60 hover:text-ctp-blue transition cursor-pointer';
    });
  };

  const renderChecklistProgress = () => {
    const allIds = CHECKLIST_PHASES.flatMap((phase) => phase.items.map((item) => item.id));
    const completed = allIds.filter((id) => state.checklistChecked[id]).length;
    const pct = allIds.length > 0 ? Math.round((completed / allIds.length) * 100) : 0;

    const textEl = document.getElementById('checklist-progress-text');
    const barEl = document.getElementById('checklist-progress-bar');

    if (textEl) textEl.textContent = `${completed} / ${allIds.length} steps complete (${pct}%)`;
    if (barEl) barEl.style.width = `${pct}%`;

    document.querySelectorAll<HTMLInputElement>('[data-checklist-item]').forEach((cb) => {
      const id = cb.dataset.checklistItem ?? '';
      cb.checked = Boolean(state.checklistChecked[id]);
      const wrapper = cb.closest<HTMLElement>('[data-checklist-row]');
      if (wrapper) {
        wrapper.classList.toggle('opacity-65', cb.checked);
      }
    });
  };

  const renderAll = () => {
    for (const slot of PART_SLOTS) {
      renderSlotDetails(slot);
    }
    renderHudAndTotals();
    renderShoppingPlan();
    renderStorageComparison();
    renderChecklistProgress();
    switchTab(state.activeTab);
  };

  // --- Wire Static Event Listeners ---

  document.querySelectorAll<HTMLButtonElement>('[data-tab-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tabBtn as TabId;
      switchTab(tab);
    });

    btn.addEventListener('keydown', (e) => {
      const currentIdx = TAB_ORDER.indexOf(btn.dataset.tabBtn as TabId);
      if (currentIdx === -1) return;

      let nextIdx: number | null = null;
      if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % TAB_ORDER.length;
      else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = TAB_ORDER.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        switchTab(TAB_ORDER[nextIdx], true);
      }
    });
  });

  // Editable budget goal input
  const budgetInput = document.getElementById('hud-budget-target') as HTMLInputElement | null;
  if (budgetInput) {
    budgetInput.value = state.budgetTarget.toString();
    budgetInput.addEventListener('input', () => {
      const raw = budgetInput.value.trim();
      if (raw === '') return;
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 50 && parsed <= 5000) {
        state.budgetTarget = parsed;
        saveState();
        renderHudAndTotals();
      }
    });
    budgetInput.addEventListener('blur', () => {
      budgetInput.value = state.budgetTarget.toString();
    });
  }

  // Preset quick-buttons (clears stale channel overrides so preset store splits are accurate)
  document.querySelectorAll<HTMLButtonElement>('[data-preset-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = UPGRADE_PRESETS.find((p) => p.id === btn.dataset.presetBtn);
      if (!preset) return;
      state.selections = { ...preset.selections };
      state.channelOverrides = {};
      state.budgetTarget = preset.budgetHint;
      if (budgetInput) budgetInput.value = state.budgetTarget.toString();
      saveState();
      renderAll();
    });
  });

  // Option selection pills (clears slot channel override + smart AM5 DDR5 guard)
  document.querySelectorAll<HTMLButtonElement>('[data-option-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slotId = btn.dataset.slot as SlotId;
      const optionId = btn.dataset.optionId ?? '';
      if (!slotId || !optionId) return;
      state.selections[slotId] = optionId;
      delete state.channelOverrides[slotId];

      if (slotId === 'cpu' && getOption('cpu', optionId).includesDdr5) {
        state.selections.ram = KEEP_RAM_OPTION_ID;
        delete state.channelOverrides.ram;
      }
      saveState();
      renderSlotDetails(getSlot(slotId));
      if (slotId === 'cpu') {
        renderSlotDetails(getSlot('ram'));
      }
      renderHudAndTotals();
      renderShoppingPlan();
      renderStorageComparison();
    });
  });

  // Live inline price inputs
  document.querySelectorAll<HTMLInputElement>('[data-price-input]').forEach((input) => {
    input.addEventListener('input', () => {
      const slotId = input.dataset.priceInput as SlotId;
      const raw = input.value.trim();
      if (raw === '') return;

      const val = Number(raw);
      if (!Number.isFinite(val) || val < 0 || val > 10000) return;

      const selectedOption = getOption(slotId, state.selections[slotId]);
      if (Math.abs(val - selectedOption.price) < 0.005) {
        delete state.priceOverrides[selectedOption.id];
      } else {
        state.priceOverrides[selectedOption.id] = val;
      }
      saveState();
      renderSlotDetails(getSlot(slotId));
      renderHudAndTotals();
      renderShoppingPlan();
      renderStorageComparison();
    });

    input.addEventListener('blur', () => {
      const slotId = input.dataset.priceInput as SlotId;
      const selectedOption = getOption(slotId, state.selections[slotId]);
      input.value = getEffectivePrice(selectedOption).toFixed(2);
    });
  });

  // Reset single part price
  document.querySelectorAll<HTMLButtonElement>('[data-price-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slotId = btn.dataset.priceReset as SlotId;
      const selectedOption = getOption(slotId, state.selections[slotId]);
      delete state.priceOverrides[selectedOption.id];
      saveState();
      renderSlotDetails(getSlot(slotId));
      renderHudAndTotals();
      renderShoppingPlan();
      renderStorageComparison();
    });
  });

  // Channel toggles (Online vs Micro Center Austin)
  document.querySelectorAll<HTMLButtonElement>('[data-channel-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slotId = btn.dataset.channelBtn as SlotId;
      const channel = btn.dataset.channel;
      if (!slotId || !isStoreChannel(channel) || btn.disabled) return;
      state.channelOverrides[slotId] = channel;
      saveState();
      renderSlotDetails(getSlot(slotId));
      renderHudAndTotals();
      renderShoppingPlan();
    });
  });

  // Tax rate input
  const taxInput = document.getElementById('hud-tax-rate') as HTMLInputElement | null;
  if (taxInput) {
    taxInput.value = state.taxRate.toString();
    taxInput.addEventListener('input', () => {
      const raw = taxInput.value.trim();
      if (raw === '') return;
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 20) {
        state.taxRate = parsed;
        saveState();
        renderHudAndTotals();
        renderShoppingPlan();
      }
    });
    taxInput.addEventListener('blur', () => {
      taxInput.value = state.taxRate.toString();
    });
  }

  // Quick SSD buttons on Bazzite & Storage tab
  document.querySelectorAll<HTMLButtonElement>('[data-quick-ssd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const optId = btn.dataset.quickSsd;
      if (!optId) return;
      state.selections.ssd = optId;
      delete state.channelOverrides.ssd;
      saveState();
      renderSlotDetails(getSlot('ssd'));
      renderHudAndTotals();
      renderShoppingPlan();
      renderStorageComparison();
    });
  });

  // Checklist items
  document.querySelectorAll<HTMLInputElement>('[data-checklist-item]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.checklistItem ?? '';
      state.checklistChecked[id] = cb.checked;
      saveState();
      renderChecklistProgress();
    });
  });

  document.getElementById('reset-checklist-btn')?.addEventListener('click', () => {
    state.checklistChecked = {};
    saveState();
    renderChecklistProgress();
  });

  // Share plan URL button (safe against rapid double-clicks)
  const shareBtn = document.getElementById('share-build-btn');
  shareBtn?.addEventListener('click', async () => {
    const sPairs = PART_SLOTS.map((slot) => `${slot.id}:${state.selections[slot.id]}`).join(',');
    const pPairs = Object.entries(state.priceOverrides)
      .map(([optId, price]) => `${optId}:${price.toFixed(2)}`)
      .join(',');
    const cPairs = PART_SLOTS.filter((slot) => {
      const opt = getOption(slot.id, state.selections[slot.id]);
      const eff = getEffectiveChannel(slot.id, opt);
      return eff !== 'keep' && eff !== opt.defaultChannel;
    })
      .map((slot) => `${slot.id}:${getEffectiveChannel(slot.id, getOption(slot.id, state.selections[slot.id]))}`)
      .join(',');

    const url = new URL(window.location.href);
    url.searchParams.set('s', sPairs);

    if (pPairs) url.searchParams.set('p', pPairs);
    else url.searchParams.delete('p');

    if (cPairs) url.searchParams.set('c', cPairs);
    else url.searchParams.delete('c');

    if (state.budgetTarget !== UPGRADE_META.budgetTarget) {
      url.searchParams.set('b', state.budgetTarget.toString());
    } else {
      url.searchParams.delete('b');
    }

    if (Math.abs(state.taxRate - defaultTaxPercent()) >= 0.005) {
      url.searchParams.set('t', state.taxRate.toString());
    } else {
      url.searchParams.delete('t');
    }

    url.searchParams.set('tab', state.activeTab);

    if (shareResetTimer) clearTimeout(shareResetTimer);

    try {
      await navigator.clipboard.writeText(url.toString());
      shareBtn.textContent = 'Copied Link ✓';
    } catch {
      window.history.replaceState({}, '', url.toString());
      shareBtn.textContent = 'URL Updated ✓';
    }

    shareResetTimer = setTimeout(() => {
      shareBtn.textContent = 'Share Plan';
      shareResetTimer = null;
    }, 2000);
  });

  // Reset all button
  document.getElementById('reset-all-btn')?.addEventListener('click', () => {
    state.selections = defaultSelections();
    state.priceOverrides = {};
    state.channelOverrides = {};
    state.budgetTarget = UPGRADE_META.budgetTarget;
    state.cartChecked = {};
    state.taxRate = defaultTaxPercent();
    if (taxInput) taxInput.value = state.taxRate.toString();
    if (budgetInput) budgetInput.value = state.budgetTarget.toString();
    window.history.replaceState({}, '', window.location.pathname);
    saveState();
    renderAll();
  });

  renderAll();
}
