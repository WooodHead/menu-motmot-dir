import type { BillingCycle } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
  focus: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  persona: string;
  locations: number;
  terminals: number;
  cycle: BillingCycle;
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
  publishedDate: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  {
    "slug": "square-restaurants-vs-lightspeed-restaurant",
    "a": "square-restaurants",
    "b": "lightspeed-restaurant",
    "title": "Square for Restaurants vs Lightspeed Restaurant",
    "focus": "Per-location POS tiers vs KDS add-on fees"
  },
  {
    "slug": "square-restaurants-vs-korona-pos",
    "a": "square-restaurants",
    "b": "korona-pos",
    "title": "Square for Restaurants vs KORONA POS",
    "focus": "Per-location flat rate vs per-terminal pricing"
  },
  {
    "slug": "square-restaurants-vs-poster-pos",
    "a": "square-restaurants",
    "b": "poster-pos",
    "title": "Square for Restaurants vs Poster POS",
    "focus": "US dining POS vs compact cafe & QR menu stack"
  },
  {
    "slug": "square-restaurants-vs-loyverse",
    "a": "square-restaurants",
    "b": "loyverse",
    "title": "Square for Restaurants vs Loyverse",
    "focus": "Built-in Free plan vs modular $25 store add-ons"
  },
  {
    "slug": "lightspeed-restaurant-vs-korona-pos",
    "a": "lightspeed-restaurant",
    "b": "korona-pos",
    "title": "Lightspeed Restaurant vs KORONA POS",
    "focus": "Multi-revenue-center hospitality vs processing agnostic"
  },
  {
    "slug": "lightspeed-restaurant-vs-poster-pos",
    "a": "lightspeed-restaurant",
    "b": "poster-pos",
    "title": "Lightspeed Restaurant vs Poster POS",
    "focus": "Full-service table POS vs lean independent cafe"
  },
  {
    "slug": "korona-pos-vs-poster-pos",
    "a": "korona-pos",
    "b": "poster-pos",
    "title": "KORONA POS vs Poster POS",
    "focus": "Per-terminal scaling vs flat per-location fees"
  },
  {
    "slug": "poster-pos-vs-loyverse",
    "a": "poster-pos",
    "b": "loyverse",
    "title": "Poster POS vs Loyverse",
    "focus": "Annual bundled cafe POS vs free core register"
  },
  {
    "slug": "owner-vs-chownow",
    "a": "owner",
    "b": "chownow",
    "title": "Owner.com vs ChowNow",
    "focus": "Flex + 5% fee vs commission-free direct ordering"
  },
  {
    "slug": "owner-vs-gloriafood",
    "a": "owner",
    "b": "gloriafood",
    "title": "Owner.com vs GloriaFood",
    "focus": "Managed SEO ordering suite vs zero-commission widget"
  },
  {
    "slug": "chownow-vs-gloriafood",
    "a": "chownow",
    "b": "gloriafood",
    "title": "ChowNow vs GloriaFood",
    "focus": "Branded mobile app bundle vs free booking widget"
  },
  {
    "slug": "chownow-vs-bentobox",
    "a": "chownow",
    "b": "bentobox",
    "title": "ChowNow vs BentoBox",
    "focus": "Direct ordering tiers vs Clover hospitality commerce"
  },
  {
    "slug": "owner-vs-deliverect",
    "a": "owner",
    "b": "deliverect",
    "title": "Owner.com vs Deliverect",
    "focus": "All-in-one direct site vs marketplace aggregator"
  },
  {
    "slug": "opentable-vs-eatapp",
    "a": "opentable",
    "b": "eatapp",
    "title": "OpenTable vs Eat App",
    "focus": "Diner network booking vs flat monthly SaaS tiers"
  },
  {
    "slug": "resy-vs-eatapp",
    "a": "resy",
    "b": "eatapp",
    "title": "Resy vs Eat App",
    "focus": "Guest dining platform vs transparent Lite/Core/Pro"
  },
  {
    "slug": "eatapp-vs-tablein",
    "a": "eatapp",
    "b": "tablein",
    "title": "Eat App vs Tablein",
    "focus": "SMS CRM reservations vs independent bistro booking"
  },
  {
    "slug": "square-kds-vs-fresh-kds",
    "a": "square-kds",
    "b": "fresh-kds",
    "title": "Square KDS vs Fresh KDS",
    "focus": "Native Square screen fee vs standalone kitchen display"
  },
  {
    "slug": "square-kds-vs-lightspeed-restaurant",
    "a": "square-kds",
    "b": "lightspeed-restaurant",
    "title": "Square KDS vs Lightspeed Restaurant",
    "focus": "Add-on $30/screen KDS fees across both stacks"
  },
  {
    "slug": "7shifts-vs-homebase",
    "a": "7shifts",
    "b": "homebase",
    "title": "7shifts vs Homebase",
    "focus": "Restaurant tip-pool scheduling vs hourly SMB shifts"
  },
  {
    "slug": "7shifts-vs-deputy",
    "a": "7shifts",
    "b": "deputy",
    "title": "7shifts vs Deputy",
    "focus": "Hospitality labor compliance vs multi-industry rostering"
  },
  {
    "slug": "marginedge-vs-marketman",
    "a": "marginedge",
    "b": "marketman",
    "title": "MarginEdge vs MarketMan",
    "focus": "Invoice-first flat $315/loc vs Starter $249/loc EDI"
  },
  {
    "slug": "marginedge-vs-bluecart",
    "a": "marginedge",
    "b": "bluecart",
    "title": "MarginEdge vs BlueCart",
    "focus": "Full food-cost platform vs beverage & venue ordering"
  },
  {
    "slug": "marginedge-vs-meez",
    "a": "marginedge",
    "b": "meez",
    "title": "MarginEdge vs meez",
    "focus": "Invoice & bill pay vs chef recipe costing studio"
  },
  {
    "slug": "marketman-vs-bluecart",
    "a": "marketman",
    "b": "bluecart",
    "title": "MarketMan vs BlueCart",
    "focus": "Kitchen inventory EDI vs bar & supplier ordering"
  },
  {
    "slug": "marketman-vs-meez",
    "a": "marketman",
    "b": "meez",
    "title": "MarketMan vs meez",
    "focus": "Live AVT inventory vs standalone recipe scaling"
  },
  {
    "slug": "meez-vs-bluecart",
    "a": "meez",
    "b": "bluecart",
    "title": "meez vs BlueCart",
    "focus": "Flat $19-$159 chef plan vs $150+/venue procurement"
  },
  {
    "slug": "tastyigniter-vs-pizzaql",
    "a": "tastyigniter",
    "b": "pizzaql",
    "title": "TastyIgniter vs PizzaQL",
    "focus": "Full PHP ordering stack vs pizza order engine"
  },
  {
    "slug": "ury-rms-vs-orderrestro",
    "a": "ury-rms",
    "b": "orderrestro",
    "title": "URY RMS vs OrderRestro",
    "focus": "ERPNext-backed RMS vs standalone self-hosted POS"
  },
  {
    "slug": "flocafe-vs-flutter-pos-system",
    "a": "flocafe",
    "b": "flutter-pos-system",
    "title": "FloCafe vs Flutter POS System",
    "focus": "Offline-first cafe POS vs mobile Flutter register"
  },
  {
    "slug": "grocy-vs-inventree",
    "a": "grocy",
    "b": "inventree",
    "title": "Grocy vs InvenTree",
    "focus": "Lightweight pantry ledger vs modular stock database"
  }
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  {
    "slug": "solo-coffee-bar-annual",
    "title": "Solo coffee bar (annual)",
    "persona": "1 cafe, 1 counter tablet + 1 barista screen",
    "locations": 1,
    "terminals": 2,
    "cycle": "annual"
  },
  {
    "slug": "solo-coffee-bar-monthly",
    "title": "Solo coffee bar (monthly)",
    "persona": "Month-to-month seasonal kiosk or espresso cart",
    "locations": 1,
    "terminals": 2,
    "cycle": "monthly"
  },
  {
    "slug": "bakery-takeout-annual",
    "title": "Bakery & takeout counter (annual)",
    "persona": "Single storefront with pickup online orders",
    "locations": 1,
    "terminals": 3,
    "cycle": "annual"
  },
  {
    "slug": "independent-bistro-annual",
    "title": "Independent bistro (annual)",
    "persona": "45-seat dining room with bar and kitchen screen",
    "locations": 1,
    "terminals": 4,
    "cycle": "annual"
  },
  {
    "slug": "independent-bistro-monthly",
    "title": "Independent bistro (monthly)",
    "persona": "Flexible monthly term during first launch year",
    "locations": 1,
    "terminals": 4,
    "cycle": "monthly"
  },
  {
    "slug": "food-truck-duo-annual",
    "title": "Food truck pair (annual)",
    "persona": "Two mobile trucks with compact handhelds",
    "locations": 2,
    "terminals": 2,
    "cycle": "annual"
  },
  {
    "slug": "neighborhood-pizza-shop",
    "title": "Pizza & delivery shop (annual)",
    "persona": "Heavy takeout, prep line KDS, phone orders",
    "locations": 1,
    "terminals": 5,
    "cycle": "annual"
  },
  {
    "slug": "craft-cocktail-bar",
    "title": "Craft cocktail bar (annual)",
    "persona": "Bar inventory focus with 3 register stations",
    "locations": 1,
    "terminals": 3,
    "cycle": "annual"
  },
  {
    "slug": "fast-casual-two-unit",
    "title": "Two-unit fast casual (annual)",
    "persona": "Growing counter brand across 2 neighborhoods",
    "locations": 2,
    "terminals": 6,
    "cycle": "annual"
  },
  {
    "slug": "fast-casual-two-unit-mo",
    "title": "Two-unit fast casual (monthly)",
    "persona": "Short-term budget test for 2 counter venues",
    "locations": 2,
    "terminals": 6,
    "cycle": "monthly"
  },
  {
    "slug": "brunch-group-three",
    "title": "Three-unit brunch group (annual)",
    "persona": "High-volume weekend waitlist and shared prep",
    "locations": 3,
    "terminals": 9,
    "cycle": "annual"
  },
  {
    "slug": "burger-chain-four",
    "title": "Four-unit burger group (annual)",
    "persona": "Uniform POS, KDS, and recipe food costing",
    "locations": 4,
    "terminals": 16,
    "cycle": "annual"
  },
  {
    "slug": "regional-bistro-five",
    "title": "Five-unit dining group (annual)",
    "persona": "Multi-site table bookings and central invoices",
    "locations": 5,
    "terminals": 20,
    "cycle": "annual"
  },
  {
    "slug": "regional-bistro-five-mo",
    "title": "Five-unit dining group (monthly)",
    "persona": "Monthly run-rate before annual lock-in",
    "locations": 5,
    "terminals": 20,
    "cycle": "monthly"
  },
  {
    "slug": "ghost-kitchen-hub",
    "title": "Ghost kitchen hub (annual)",
    "persona": "Delivery-only kitchens sharing 8 prep screens",
    "locations": 1,
    "terminals": 8,
    "cycle": "annual"
  },
  {
    "slug": "commissary-plus-three",
    "title": "Commissary + 3 storefronts",
    "persona": "Central prep kitchen supplying 3 retail cafes",
    "locations": 4,
    "terminals": 12,
    "cycle": "annual"
  },
  {
    "slug": "sushi-bar-high-kds",
    "title": "Sushi bar with 6 station screens",
    "persona": "Single high-throughput venue with cold/hot KDS",
    "locations": 1,
    "terminals": 6,
    "cycle": "annual"
  },
  {
    "slug": "franchise-six-unit",
    "title": "Six-unit QSR franchise (annual)",
    "persona": "Standardized terminals and shift scheduling",
    "locations": 6,
    "terminals": 18,
    "cycle": "annual"
  },
  {
    "slug": "taproom-brewery-two",
    "title": "Brewery & taproom duo (annual)",
    "persona": "Patio handhelds plus keg & cellar stock counts",
    "locations": 2,
    "terminals": 8,
    "cycle": "annual"
  },
  {
    "slug": "catering-prep-kitchen",
    "title": "Catering & event kitchen (annual)",
    "persona": "Recipe scaling and supplier ordering focus",
    "locations": 1,
    "terminals": 2,
    "cycle": "annual"
  },
  {
    "slug": "airport-concession-eight",
    "title": "Eight-unit concession group",
    "persona": "High-density registers across terminal gates",
    "locations": 8,
    "terminals": 24,
    "cycle": "annual"
  },
  {
    "slug": "campus-dining-ten",
    "title": "Ten-unit campus food hall",
    "persona": "Ten stalls sharing back-of-house procurement",
    "locations": 10,
    "terminals": 20,
    "cycle": "annual"
  },
  {
    "slug": "scaling-chain-twelve",
    "title": "Twelve-unit scaling chain",
    "persona": "Evaluating per-location vs per-terminal curve",
    "locations": 12,
    "terminals": 36,
    "cycle": "annual"
  },
  {
    "slug": "hotel-fb-group-fifteen",
    "title": "Fifteen-outlet hospitality group",
    "persona": "Multi-venue dining rooms, bars, and room service",
    "locations": 15,
    "terminals": 45,
    "cycle": "annual"
  }
];

export const GUIDES: GuideMeta[] = [
  {
    "slug": "restaurant-pos-per-location-vs-terminal-pricing-2026",
    "titleEn": "Restaurant POS Pricing 2026: Per-Location vs Per-Terminal Cost Math",
    "titleZh": "2026 餐饮收银 POS 定价指南：按门店与按终端费用测算",
    "descEn": "Compare verified 2026 USD cloud POS plans across Square, Lightspeed, KORONA, Poster, and Loyverse with multi-unit break-even tables.",
    "descZh": "横向拆解 Square、Lightspeed、KORONA、Poster 与 Loyverse 等已核实美元方案，并测算多门店拐点。",
    "publishedDate": "2026-12-25"
  },
  {
    "slug": "direct-online-ordering-vs-marketplace-fees-2026",
    "titleEn": "Direct Online Ordering Pricing 2026: Flat Monthly vs Per-Order Fees",
    "titleZh": "2026 自营在线点餐费用指南：固定月费与单笔抽成对比",
    "descEn": "Analyze verified 2026 direct ordering fees from Owner.com, ChowNow, and GloriaFood to estimate commission-free payback thresholds.",
    "descZh": "基于 Owner.com、ChowNow 与 GloriaFood 公开报价，测算摆脱第三方高抽成的订单门槛。",
    "publishedDate": "2026-12-25"
  },
  {
    "slug": "reservations-kds-and-boh-inventory-pricing-2026",
    "titleEn": "Reservations, KDS & BOH Inventory Pricing 2026: Complete Stack Budget",
    "titleZh": "2026 餐位预订、厨房屏与后厨库存成本全栈预算指南",
    "descEn": "Budget Eat App, 7shifts, Square KDS, MarginEdge, MarketMan, meez, and BlueCart side by side without overbuying add-ons.",
    "descZh": "拆解 Eat App、7shifts、Square KDS、MarginEdge、MarketMan、meez 与 BlueCart 的真实定价结构。",
    "publishedDate": "2026-12-25"
  },
  {
    "slug": "open-source-restaurant-pos-ordering-and-inventory-audit-2026",
    "titleEn": "Open-Source Restaurant POS, Ordering & Inventory Audit 2026",
    "titleZh": "2026 开源餐饮收银、点餐与库存项目许可核查报告",
    "descEn": "Audit 18 verified clean-SPDX active repositories alongside 7 excluded NOASSERTION, un-licensed, or archived hospitality repos.",
    "descZh": "全面核查 18 个明确 SPDX 活跃开源仓库，并列出 7 个因许可不明或已归档而被排除的项目。",
    "publishedDate": "2026-12-25"
  }
];
