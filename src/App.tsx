import { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react';
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Cpu,
  ExternalLink,
  Globe2,
  Headphones,
  Heart,
  Languages,
  Laptop,
  Monitor,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Store,
  TableProperties,
  Watch,
  X,
} from 'lucide-react';
import './App.css';
import { categoryLabels, products, regions } from './data/catalog';
import type { Category, Language, Product, Region, RegionCode, SellerType } from './types';

type View = 'welcome' | 'region' | 'catalog';

const categoryIcons: Record<Category, ComponentType<LucideProps>> = {
  computer: Laptop,
  phone: Smartphone,
  headphones: Headphones,
  watch: Watch,
};

type BudgetRange = {
  min: number;
  max: number;
};

const regionBudgetDefaults: Record<RegionCode, BudgetRange> = {
  CN: { min: 0, max: 30000 },
  US: { min: 0, max: 3500 },
  GB: { min: 0, max: 3500 },
  FR: { min: 0, max: 4000 },
  DE: { min: 0, max: 4000 },
};

const regionBudgetMax: Record<RegionCode, number> = {
  CN: 30000,
  US: 3500,
  GB: 3500,
  FR: 4000,
  DE: 4000,
};

const copy = {
  zh: {
    brand: '数码选购助手',
    navRegions: '地区',
    navProducts: '产品',
    navData: '示例数据',
    heroTitle: '用更清晰的方式，找到值得买的电子产品。',
    heroSubtitle: '按国家、品类、预算和参数筛选电脑、手机、耳机和手表。第一版先跑通选购路径，后续可接入实时价格与库存。',
    start: '开始选购',
    browse: '查看目录',
    heroStatA: '5 个重点地区',
    heroStatB: '4 类数码产品',
    heroStatC: '多渠道购买入口',
    heroCardTitle: '今日筛选概览',
    heroCardText: '地区可售性、预算和关键参数会同步影响结果。',
    selectRegion: '选择购买地区',
    selectRegionSub: '选择后，货币、渠道和产品可售状态会立即更新。',
    currentRegion: '当前地区',
    availableChannels: '可用渠道',
    enterCatalog: '进入目录',
    regionPending: '未选择',
    catalog: '产品目录',
    switchRegion: '切换地区',
    searchPlaceholder: '搜索 iPhone、华为、小米、MacBook、Sony...',
    category: '品类',
    budget: '价格区间',
    budgetMin: '最低价',
    budgetMax: '最高价',
    showing: '正在展示',
    items: '款产品',
    regionalSale: '地区在售',
    warranty: '本地保修',
    details: '查看详情',
    noResult: '没有符合条件的产品',
    noResultHint: '可以调整价格区间、切换品类，或选择其他地区。',
    keyStrengths: '核心优势',
    specs: '详细参数',
    buyFrom: '购买来源',
    inStock: '有库存',
    limited: '需确认库存',
    officialWarranty: '本地/官方保修',
    sellerType: {
      official: '官方',
      carrier: '运营商',
      retailer: '零售商',
      marketplace: '平台',
    },
    sampleNotice: '当前为本地示例数据，购买前请以跳转渠道页面为准。',
    saved: '收藏',
    savedOnly: '只看收藏',
    savedItems: '已收藏',
    compare: '对比',
    compareTray: '对比清单',
    addCompare: '加入对比',
    removeCompare: '移出对比',
    compareHint: '最多选择 3 款同类产品进行参数横向对比。',
    compareEmpty: '从列表中加入产品后，这里会显示对比清单。',
    compareReady: '参数对比',
    clearCompare: '清空',
    priceFrom: '最低价格',
    notAvailable: '无',
  },
  en: {
    brand: 'Digital Buying Assistant',
    navRegions: 'Regions',
    navProducts: 'Products',
    navData: 'Sample data',
    heroTitle: 'Find electronics worth buying with calmer, clearer filters.',
    heroSubtitle: 'Screen computers, phones, headphones, and watches by country, category, budget, and specs. The first version completes the product flow and can later connect live prices and stock.',
    start: 'Start shopping',
    browse: 'View catalog',
    heroStatA: '5 focus regions',
    heroStatB: '4 device categories',
    heroStatC: 'Multi-source buying links',
    heroCardTitle: 'Today’s screening view',
    heroCardText: 'Regional availability, budget, and key specs shape every result.',
    selectRegion: 'Select purchase region',
    selectRegionSub: 'Currency, channels, and sale availability update after selection.',
    currentRegion: 'Current region',
    availableChannels: 'Available channels',
    enterCatalog: 'Open catalog',
    regionPending: 'Not selected',
    catalog: 'Product catalog',
    switchRegion: 'Switch region',
    searchPlaceholder: 'Search iPhone, Huawei, Xiaomi, MacBook, Sony...',
    category: 'Category',
    budget: 'Price range',
    budgetMin: 'Min price',
    budgetMax: 'Max price',
    showing: 'Showing',
    items: 'products',
    regionalSale: 'Sold locally',
    warranty: 'Local warranty',
    details: 'Details',
    noResult: 'No matching products',
    noResultHint: 'Adjust the price range, change category, or choose another region.',
    keyStrengths: 'Key strengths',
    specs: 'Full specs',
    buyFrom: 'Buying sources',
    inStock: 'In stock',
    limited: 'Check stock',
    officialWarranty: 'Local/official warranty',
    sellerType: {
      official: 'Official',
      carrier: 'Carrier',
      retailer: 'Retailer',
      marketplace: 'Marketplace',
    },
    sampleNotice: 'This is local sample data. Confirm final price and stock on the linked seller page.',
    saved: 'Saved',
    savedOnly: 'Saved only',
    savedItems: 'Saved',
    compare: 'Compare',
    compareTray: 'Compare list',
    addCompare: 'Add to compare',
    removeCompare: 'Remove',
    compareHint: 'Choose up to 3 products in the same category for a side-by-side spec view.',
    compareEmpty: 'Add products from the list to build a comparison.',
    compareReady: 'Spec comparison',
    clearCompare: 'Clear',
    priceFrom: 'Lowest price',
    notAvailable: 'N/A',
  },
} satisfies Record<Language, Record<string, unknown>>;

function formatPrice(region: Region, value: number) {
  return new Intl.NumberFormat(region.locale, {
    style: 'currency',
    currency: region.currency,
    maximumFractionDigits: 0,
  }).format(value);
}

function getRegionalLinks(product: Product, regionCode: RegionCode) {
  return product.links.filter((link) => link.region === regionCode);
}

function getLowestPrice(product: Product, region: Region) {
  const prices = getRegionalLinks(product, region.code).map((link) => link.price);
  return prices.length ? Math.min(...prices) : Number.POSITIVE_INFINITY;
}

function getFlatSpecs(product: Product, language: Language) {
  return product.specs.flatMap((group) =>
    group.items.map((item) => ({
      label: item.label[language],
      value: item.value[language],
    })),
  );
}

function getSpecValue(product: Product, label: string, language: Language) {
  return getFlatSpecs(product, language).find((item) => item.label === label)?.value;
}

function App() {
  const [language, setLanguage] = useState<Language>('zh');
  const [view, setView] = useState<View>('welcome');
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>('computer');
  const [budgetRange, setBudgetRange] = useState<BudgetRange>(regionBudgetDefaults.CN);
  const [query, setQuery] = useState('');
  const [activeProductId, setActiveProductId] = useState(products[0].id);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const t = copy[language];

  const filteredProducts = useMemo(() => {
    if (!selectedRegion) {
      return [];
    }

    const loweredQuery = query.trim().toLowerCase();
    return products
      .filter((product) => product.category === selectedCategory)
      .filter((product) => getRegionalLinks(product, selectedRegion.code).length > 0)
      .filter((product) => {
        const lowestPrice = getLowestPrice(product, selectedRegion);
        return lowestPrice >= budgetRange.min && lowestPrice <= budgetRange.max;
      })
      .filter((product) => !showFavoritesOnly || favoriteIds.includes(product.id))
      .filter((product) => {
        if (!loweredQuery) {
          return true;
        }

        return [
          product.name,
          product.brand,
          product.tagline[language],
          product.summary[language],
        ].some((value) => value.toLowerCase().includes(loweredQuery));
      })
      .sort((a, b) => getLowestPrice(a, selectedRegion) - getLowestPrice(b, selectedRegion));
  }, [budgetRange.max, budgetRange.min, favoriteIds, language, query, selectedCategory, selectedRegion, showFavoritesOnly]);

  const activeProduct = useMemo(() => {
    return filteredProducts.find((product) => product.id === activeProductId) ?? filteredProducts[0] ?? null;
  }, [activeProductId, filteredProducts]);

  const favoriteProducts = useMemo(() => {
    return products.filter((product) => favoriteIds.includes(product.id));
  }, [favoriteIds]);

  const compareProducts = useMemo(() => {
    if (!selectedRegion) {
      return [];
    }

    return compareIds
      .map((id) => products.find((product) => product.id === id))
      .filter((product): product is Product => Boolean(product))
      .filter((product) => product.category === selectedCategory)
      .filter((product) => getRegionalLinks(product, selectedRegion.code).length > 0);
  }, [compareIds, selectedCategory, selectedRegion]);

  const compareRows = useMemo(() => {
    const rows = new Set<string>();
    compareProducts.forEach((product) => {
      getFlatSpecs(product, language).slice(0, 8).forEach((item) => rows.add(item.label));
    });

    return Array.from(rows).slice(0, 8);
  }, [compareProducts, language]);

  function chooseRegion(nextRegion: Region) {
    setSelectedRegion(nextRegion);
    setBudgetRange(regionBudgetDefaults[nextRegion.code]);
    setView('catalog');
    setActiveProductId(products.find((product) => product.links.some((link) => link.region === nextRegion.code))?.id ?? products[0].id);
  }

  function chooseCategory(category: Category) {
    setSelectedCategory(category);
    setActiveProductId('');
    setCompareIds([]);
  }

  function toggleFavorite(productId: string) {
    setFavoriteIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }

  function toggleCompare(product: Product) {
    setCompareIds((current) => {
      if (current.includes(product.id)) {
        return current.filter((id) => id !== product.id);
      }

      const sameCategoryIds = current.filter((id) => products.find((item) => item.id === id)?.category === product.category);
      return [...sameCategoryIds, product.id].slice(-3);
    });
  }

  function updateBudgetMin(nextMin: number) {
    setBudgetRange((current) => ({
      min: Math.min(nextMin, current.max),
      max: current.max,
    }));
  }

  function updateBudgetMax(nextMax: number) {
    setBudgetRange((current) => ({
      min: current.min,
      max: Math.max(nextMax, current.min),
    }));
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand-button" onClick={() => setView('welcome')} aria-label={String(t.brand)}>
          <span className="brand-mark">
            <Sparkles size={16} />
          </span>
          <span>{String(t.brand)}</span>
        </button>

        <nav className="nav-links" aria-label="Primary">
          <button onClick={() => setView('region')}>{String(t.navRegions)}</button>
          <button onClick={() => selectedRegion ? setView('catalog') : setView('region')}>{String(t.navProducts)}</button>
          <span>{String(t.navData)}</span>
        </nav>

        <button className="language-toggle" onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}>
          <Languages size={16} />
          <span>{language === 'zh' ? 'EN' : '中文'}</span>
        </button>
      </header>

      {view === 'welcome' && (
        <section className="welcome-view">
          <div className="hero-copy">
            <p className="eyebrow">{String(t.brand)}</p>
            <h1>{String(t.heroTitle)}</h1>
            <p className="hero-subtitle">{String(t.heroSubtitle)}</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => setView('region')}>
                <span>{String(t.start)}</span>
                <ArrowRight size={18} />
              </button>
              <button className="secondary-button" onClick={() => selectedRegion ? setView('catalog') : setView('region')}>
                {String(t.browse)}
              </button>
            </div>
            <div className="hero-stats">
              <span>{String(t.heroStatA)}</span>
              <span>{String(t.heroStatB)}</span>
              <span>{String(t.heroStatC)}</span>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="device-stage">
              <div className="laptop-render">
                <div className="laptop-screen">
                  <div className="screen-header" />
                  <div className="screen-row wide" />
                  <div className="screen-row" />
                  <div className="screen-grid">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
                <div className="laptop-base" />
              </div>
              <div className="phone-render">
                <div className="phone-speaker" />
                <div className="phone-dot" />
                <div className="phone-lines">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="watch-render">
                <div className="watch-face">
                  <span />
                  <strong>98</strong>
                </div>
              </div>
            </div>
            <div className="hero-floating-card">
              <div>
                <p>{String(t.heroCardTitle)}</p>
                <span>{String(t.heroCardText)}</span>
              </div>
              <CheckCircle2 size={26} />
            </div>
          </div>
        </section>
      )}

      {view === 'region' && (
        <section className="region-view">
          <div className="section-heading">
            <p className="eyebrow">{String(t.currentRegion)}: {selectedRegion?.name[language] ?? String(t.regionPending)}</p>
            <h2>{String(t.selectRegion)}</h2>
            <span>{String(t.selectRegionSub)}</span>
          </div>

          <div className="region-grid">
            {regions.map((item) => (
              <button
                className={`region-card ${selectedRegion?.code === item.code ? 'is-selected' : ''}`}
                key={item.code}
                onClick={() => chooseRegion(item)}
              >
                <span className="region-icon">
                  <Globe2 size={22} />
                </span>
                <strong>{item.name[language]}</strong>
                <small>{item.currency}</small>
                <div className="channel-list">
                  {item.channels.slice(0, 4).map((channel) => (
                    <span key={channel}>{channel}</span>
                  ))}
                </div>
                <span className="region-enter">
                  {String(t.enterCatalog)}
                  <ChevronRight size={16} />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {view === 'catalog' && selectedRegion && (
        <section className="catalog-view">
          <aside className="filter-panel">
            <div className="region-status">
              <span className="status-label">{String(t.currentRegion)}</span>
              <strong>{selectedRegion.name[language]}</strong>
              <button onClick={() => setView('region')}>
                <Globe2 size={16} />
                {String(t.switchRegion)}
              </button>
            </div>

            <div className="search-box">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={String(t.searchPlaceholder)}
              />
            </div>

            <div className="decision-panel">
              <div className="decision-row">
                <span>
                  <Heart size={16} />
                  {String(t.savedItems)}
                </span>
                <strong>{favoriteProducts.length}</strong>
              </div>
              <button
                className={`decision-toggle ${showFavoritesOnly ? 'is-active' : ''}`}
                onClick={() => setShowFavoritesOnly((current) => !current)}
              >
                <Heart size={15} />
                {String(t.savedOnly)}
              </button>
              <div className="compare-tray">
                <div>
                  <span>
                    <TableProperties size={16} />
                    {String(t.compareTray)}
                  </span>
                  {compareProducts.length > 0 && (
                    <button onClick={() => setCompareIds([])}>{String(t.clearCompare)}</button>
                  )}
                </div>
                {compareProducts.length === 0 ? (
                  <small>{String(t.compareEmpty)}</small>
                ) : (
                  compareProducts.map((product) => (
                    <button className="compare-pill" key={product.id} onClick={() => toggleCompare(product)}>
                      <span>{product.name}</span>
                      <X size={13} />
                    </button>
                  ))
                )}
              </div>
              <p>{String(t.compareHint)}</p>
            </div>

            <div className="filter-group">
              <div className="filter-title">
                <SlidersHorizontal size={17} />
                <span>{String(t.category)}</span>
              </div>
              <div className="category-list">
                {(Object.keys(categoryLabels) as Category[]).map((category) => {
                  const Icon = categoryIcons[category];
                  return (
                    <button
                      className={selectedCategory === category ? 'is-active' : ''}
                      key={category}
                      onClick={() => chooseCategory(category)}
                    >
                      <Icon size={18} />
                      <span>{categoryLabels[category][language]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-title">
                <CircleDollarSign size={17} />
                <span>{String(t.budget)}</span>
              </div>
              <div className="budget-range-values">
                <span>
                  <small>{String(t.budgetMin)}</small>
                  <strong>{formatPrice(selectedRegion, budgetRange.min)}</strong>
                </span>
                <span>
                  <small>{String(t.budgetMax)}</small>
                  <strong>{formatPrice(selectedRegion, budgetRange.max)}</strong>
                </span>
              </div>
              <div className="budget-range-controls">
                <label>
                  <span>{String(t.budgetMin)}</span>
                  <input
                    className="budget-slider"
                    type="range"
                    min={0}
                    max={regionBudgetMax[selectedRegion.code]}
                    step={selectedRegion.currency === 'CNY' ? 500 : 50}
                    value={budgetRange.min}
                    onChange={(event) => updateBudgetMin(Number(event.target.value))}
                  />
                </label>
                <label>
                  <span>{String(t.budgetMax)}</span>
                  <input
                    className="budget-slider"
                    type="range"
                    min={0}
                    max={regionBudgetMax[selectedRegion.code]}
                    step={selectedRegion.currency === 'CNY' ? 500 : 50}
                    value={budgetRange.max}
                    onChange={(event) => updateBudgetMax(Number(event.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="channel-panel">
              <span>{String(t.availableChannels)}</span>
              <div>
                {selectedRegion.channels.map((channel) => (
                  <small key={channel}>{channel}</small>
                ))}
              </div>
            </div>
          </aside>

          <div className="product-area">
            <div className="catalog-heading">
              <div>
                <p className="eyebrow">{String(t.catalog)}</p>
                <h2>{categoryLabels[selectedCategory][language]}</h2>
              </div>
              <span>{String(t.showing)} {filteredProducts.length} {String(t.items)}</span>
            </div>

            {compareProducts.length > 1 && (
              <div className="compare-board">
                <div className="compare-board-header">
                  <span>
                    <TableProperties size={17} />
                    {String(t.compareReady)}
                  </span>
                  <button onClick={() => setCompareIds([])}>{String(t.clearCompare)}</button>
                </div>
                <div
                  className="compare-table"
                  style={{ gridTemplateColumns: `150px repeat(${compareProducts.length}, minmax(160px, 1fr))` }}
                >
                  <strong>{String(t.priceFrom)}</strong>
                  {compareProducts.map((product) => (
                    <strong key={product.id}>{product.name}</strong>
                  ))}
                  <span>{String(t.priceFrom)}</span>
                  {compareProducts.map((product) => (
                    <em key={`${product.id}-price`}>{formatPrice(selectedRegion, getLowestPrice(product, selectedRegion))}</em>
                  ))}
                  {compareRows.map((label) => (
                    <div className="compare-row" key={label}>
                      <span key={`${label}-label`}>{label}</span>
                      {compareProducts.map((product) => (
                        <em key={`${product.id}-${label}`}>
                          {getSpecValue(product, label, language) ?? String(t.notAvailable)}
                        </em>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <Monitor size={36} />
                <h3>{String(t.noResult)}</h3>
                <p>{String(t.noResultHint)}</p>
              </div>
            ) : (
              <div className="product-list">
                {filteredProducts.map((product) => {
                  const linksForRegion = getRegionalLinks(product, selectedRegion.code);
                  const lowestPrice = getLowestPrice(product, selectedRegion);
                  return (
                    <article
                      className={`product-card ${activeProduct?.id === product.id ? 'is-active' : ''}`}
                      key={product.id}
                    >
                      <button className="product-main" onClick={() => setActiveProductId(product.id)}>
                        <span className={`product-visual ${product.imageTone}`}>
                          {product.category === 'computer' && <Laptop size={42} />}
                          {product.category === 'phone' && <Smartphone size={42} />}
                          {product.category === 'headphones' && <Headphones size={42} />}
                          {product.category === 'watch' && <Watch size={42} />}
                        </span>
                        <span className="product-copy">
                          <span className="product-brand">{product.brand}</span>
                          <strong>{product.name}</strong>
                          <small>{product.summary[language]}</small>
                          <span className="product-badges">
                            <em><Store size={13} />{linksForRegion.length}</em>
                            <em><ShieldCheck size={13} />{String(t.warranty)}</em>
                          </span>
                        </span>
                        <span className="product-price">{formatPrice(selectedRegion, lowestPrice)}</span>
                      </button>
                      <div className="product-actions">
                        <button
                          className={favoriteIds.includes(product.id) ? 'is-selected' : ''}
                          onClick={() => toggleFavorite(product.id)}
                          title={String(t.saved)}
                        >
                          <Heart size={16} />
                        </button>
                        <button
                          className={compareIds.includes(product.id) ? 'is-selected' : ''}
                          onClick={() => toggleCompare(product)}
                          title={String(t.compare)}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="detail-panel">
            {activeProduct ? (
              <>
                <div className="detail-hero">
                  <span className={`detail-visual ${activeProduct.imageTone}`}>
                    {activeProduct.category === 'computer' && <Laptop size={58} />}
                    {activeProduct.category === 'phone' && <Smartphone size={58} />}
                    {activeProduct.category === 'headphones' && <Headphones size={58} />}
                    {activeProduct.category === 'watch' && <Watch size={58} />}
                  </span>
                  <p>{activeProduct.brand}</p>
                  <h2>{activeProduct.name}</h2>
                  <span>{activeProduct.tagline[language]}</span>
                </div>

                <div className="detail-actions">
                  <button
                    className={favoriteIds.includes(activeProduct.id) ? 'is-selected' : ''}
                    onClick={() => toggleFavorite(activeProduct.id)}
                  >
                    <Heart size={16} />
                    {String(t.saved)}
                  </button>
                  <button
                    className={compareIds.includes(activeProduct.id) ? 'is-selected' : ''}
                    onClick={() => toggleCompare(activeProduct)}
                  >
                    <TableProperties size={16} />
                    {compareIds.includes(activeProduct.id) ? String(t.removeCompare) : String(t.addCompare)}
                  </button>
                </div>

                <div className="detail-section">
                  <h3>{String(t.keyStrengths)}</h3>
                  <div className="strength-list">
                    {activeProduct.strengths[language].map((strength) => (
                      <span key={strength}>
                        <CheckCircle2 size={15} />
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="detail-section">
                  <h3>{String(t.specs)}</h3>
                  {activeProduct.specs.map((group) => (
                    <div className="spec-group" key={group.title[language]}>
                      <strong>{group.title[language]}</strong>
                      {group.items.map((item) => (
                        <div className="spec-row" key={item.label[language]}>
                          <span>{item.label[language]}</span>
                          <em>{item.value[language]}</em>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="detail-section">
                  <h3>{String(t.buyFrom)}</h3>
                  <div className="buy-list">
                    {getRegionalLinks(activeProduct, selectedRegion.code).map((link) => (
                      <a href={link.url} target="_blank" rel="noreferrer" key={`${link.region}-${link.seller}`}>
                        <span>
                          <strong>{link.seller}</strong>
                          <small>{(t.sellerType as Record<SellerType, string>)[link.type]} · {link.inStock ? String(t.inStock) : String(t.limited)}</small>
                        </span>
                        <em>{formatPrice(selectedRegion, link.price)}</em>
                        <ExternalLink size={15} />
                      </a>
                    ))}
                  </div>
                </div>

                <p className="sample-notice">
                  <BatteryCharging size={15} />
                  {String(t.sampleNotice)}
                </p>
              </>
            ) : (
              <div className="empty-state compact">
                <Cpu size={32} />
                <p>{String(t.noResultHint)}</p>
              </div>
            )}
          </aside>
        </section>
      )}
    </main>
  );
}

export default App;
