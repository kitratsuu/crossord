import { CalendarDays, Layers, Monitor, Play, Workflow, Zap } from "lucide-react";

export type Project = {
    slug: string;
    icon: typeof Monitor;
    label: string;
    title: string;
    categories: string[];
    problem: string;
    built: string[];
    tech: string[];
    outcome: string;
    offer: string;
    services: { label: string; href: string }[];
    /** Public link to the finished site, when it can be shown. */
    liveUrl?: string;
    /** Screenshot shown on the Our Work card. Files live in /public/work. */
    cover?: Screenshot;
    /** Projects with a case study get their own page at /work/[slug]. */
    caseStudy?: CaseStudy;
};

export type Screenshot = { src: string; alt: string; caption?: string };

export type CaseStudy = {
    client: string;
    industry: string;
    location: string;
    year: string;
    platform: string;
    summary: string;
    /** Short summary (under 160 characters) for search results and link previews. */
    metaDescription?: string;
    goals: string[];
    approach: { title: string; text: string }[];
    features: string[];
    gallery: Screenshot[];
    before?: Screenshot;
    deliverables: string[];
    note?: string;
};

// Name a client, or show their logo or screenshots, only with their permission.
// Earlier office projects stay anonymous ("Delivered by our team").
export const projects: Project[] = [
    {
        slug: "salim-ayub-contracting",
        icon: Layers,
        label: "Client project",
        title: "Salim Ayub Civil & Steel Contracting — Dubai",
        categories: ["Web Development", "Business Website"],
        problem:
            "A Dubai steel fabrication and exhibition-stand contractor needed a professional website that shows the range of its work, ranks for its services in Dubai, and turns visitors into quote requests.",
        built: [
            "A 7-page business site with a bold, brand-led design",
            "A filterable portfolio of 35 real projects across 5 categories",
            "A detailed quote request form, plus WhatsApp, click-to-call and a location map",
            "SEO-ready pages for each service, on the client's own domain",
        ],
        tech: ["Wix (custom-coded)", "Wix Forms", "SEO", "Custom domain"],
        outcome:
            "The company now has one place to send every prospect: its services, its finished work and a quick way to ask for a quote, live at salimayubcontracting.com.",
        offer: "Websites for contractors, fabricators and service businesses that need to show their work and win quote requests.",
        services: [
            { label: "Web Development", href: "/services/web-development" },
            { label: "UI/UX Design", href: "/services/ui-ux-design" },
        ],
        liveUrl: "https://www.salimayubcontracting.com/",
        cover: {
            src: "/work/salim-home.webp",
            alt: "Homepage of the Salim Ayub Civil and Steel Contracting website",
        },
        caseStudy: {
            client: "Salim Ayub Civil and Steel Contracting L.L.C.",
            industry: "Steel fabrication, exhibition stands & contracting",
            location: "Al Quoz, Dubai, UAE",
            year: "2026",
            platform: "Wix (custom-coded, Premium plan, custom domain)",
            metaDescription:
                "Case study: a 7-page website for a Dubai steel fabrication contractor, with a 35-project portfolio, quote form and WhatsApp enquiries.",
            summary:
                "Salim Ayub builds steel structures, exhibition stands, kiosks, art installations and interiors from its own workshop in Al Quoz. We designed and built a website that puts that work front and centre and makes it easy for a prospect to ask for a quote.",
            goals: [
                "Show the full range of services — from steel sheds and mezzanine floors to exhibition stands and festive installations — without overwhelming visitors.",
                "Prove the quality of the work with real project photos, organised so a visitor can find work like theirs.",
                "Turn visits into enquiries: a fast, detailed quote request and instant WhatsApp contact.",
                "Be found on Google for services in Dubai and look like an established, licensed company.",
            ],
            approach: [
                {
                    title: "Brand-led design",
                    text: "A confident layout in the company's red, black and gold, with large photography and short, direct headlines such as \"Steel & metal fabrication in Dubai, built to stand out\".",
                },
                {
                    title: "Work first",
                    text: "A projects page with 35 real jobs and filters for Exhibition & Event Stands, Installations & Sculptures, Steel & Metal Works, Villas & Structures and Interiors & Fit-outs.",
                },
                {
                    title: "Every page leads to a quote",
                    text: "\"Get a quote\" sits in the main menu, every page ends with a call to action, and a floating WhatsApp button is always one tap away.",
                },
                {
                    title: "Built for search",
                    text: "Clear page titles and descriptions for each service and location, with one page per topic so Google can match the right page to each search.",
                },
            ],
            features: [
                "7 pages: Home, About, Services, Projects, Gallery, Contact and Get a quote",
                "13 service areas, each with its own section",
                "Filterable portfolio of 35 projects in 5 categories",
                "Quote form asking what needs building, where and when",
                "Floating WhatsApp button, click-to-call and email links",
                "Embedded map of the Al Quoz workshop",
                "Trust signals: trade licence and Dubai Chamber membership",
                "Fully responsive on phones and tablets",
            ],
            gallery: [
                {
                    src: "/work/salim-home.webp",
                    alt: "Homepage hero of the Salim Ayub website",
                    caption: "Homepage: a clear promise, two calls to action and featured work straight away.",
                },
                {
                    src: "/work/salim-projects.webp",
                    alt: "Filterable projects page of the Salim Ayub website",
                    caption: "Projects: 35 real jobs, filtered by category.",
                },
                {
                    src: "/work/salim-quote.webp",
                    alt: "Quote request page of the Salim Ayub website",
                    caption: "Get a quote: the form, plus phone, WhatsApp, email and a map in one place.",
                },
            ],
            deliverables: [
                "Website design and development",
                "Copywriting and page structure",
                "Portfolio set-up from the client's project photos",
                "Quote form and contact channels",
                "On-page SEO",
                "Launch on the client's custom domain",
            ],
        },
    },
    {
        slug: "pv-enterprises-wholesale-store",
        icon: Zap,
        label: "Client project",
        title: "P&V Enterprises — B2B wholesale ordering store",
        categories: ["E-Commerce", "Web Development"],
        problem:
            "A wholesale snacks distributor supplying kirana stores, supermarkets and cafés needed a way for shop owners to browse 179 products across 8 brands and order online — instead of relying on phone calls and WhatsApp messages for every order.",
        built: [
            "A wholesale catalog of 179 products from 8 brands, in 8 categories",
            "Search plus filters by category, brand, pack size and price",
            "Product pages with pack sizes, quantities and a cart with secure Wix checkout",
            "A bulk-quote form for large orders, standing orders and new accounts",
        ],
        tech: ["Wix Headless", "Wix Stores", "Wix Checkout", "Wix Forms"],
        outcome:
            "Shop owners can find any product in seconds and place an order at any time, while large and repeat buyers have a clear path to a bulk quote.",
        offer: "Online ordering stores for distributors, wholesalers and B2B suppliers.",
        services: [
            { label: "E-Commerce", href: "/services/ecommerce-development" },
            { label: "Web Development", href: "/services/web-development" },
        ],
        liveUrl: "https://headless-yjvniqerkel-tarun6385-1409.wix-site-host.com/",
        cover: {
            src: "/work/pv-home.webp",
            alt: "Homepage of the P&V Enterprises wholesale store",
        },
        caseStudy: {
            client: "P&V Enterprises",
            industry: "FMCG wholesale — snacks and packaged food",
            location: "India",
            year: "2026",
            platform: "Wix Headless with Wix Stores and Checkout",
            metaDescription:
                "Case study: a B2B wholesale ordering store for P&V Enterprises, with 179 products from 8 brands, search, filters and bulk quotes.",
            summary:
                "P&V Enterprises distributes snacks, namkeen, biscuits, noodles, sauces and more from brands like McVitie's, Cornitos, Too Yumm!, Master Chow, Nongshim and Real Thai to retail shops across its area. We built a wholesale ordering store that lets shop owners browse the full range and order online.",
            goals: [
                "Put the whole range — 179 products from 8 brands — online in a way that's quick to browse on a phone.",
                "Let retailers order standard packs themselves, any time, without calling.",
                "Capture larger and repeat orders through a simple bulk-quote request.",
                "Look like a trusted, established distributor that new shops want to buy from.",
            ],
            approach: [
                {
                    title: "Built around how shop owners buy",
                    text: "Retailers think in brands and categories, so the homepage leads with both: 8 brand tiles with product counts and 8 categories from Instant Food to Nuts & Dry Fruits, plus search right in the header.",
                },
                {
                    title: "A catalog that's fast to filter",
                    text: "The wholesale catalog filters by category, brand, pack size and price, with sorting, so a shop can find exactly what it restocks in a few taps.",
                },
                {
                    title: "Two ways to order",
                    text: "Standard packs go straight into the cart and through secure Wix checkout. Bigger orders get a \"Request a bulk quote\" prompt on every product page, leading to a short form about the shop and what it needs.",
                },
                {
                    title: "Headless for speed and control",
                    text: "Built on Wix Headless: a fully custom front end with Wix Stores, Checkout and Forms handling products, payments and enquiries behind the scenes.",
                },
            ],
            features: [
                "Homepage with brand and category shortcuts and a 4-step \"How it works\" guide",
                "Wholesale catalog of 179 products with search, filters and sorting",
                "Product pages with pack sizes, quantity selector and add to cart",
                "Cart and secure checkout powered by Wix",
                "Bulk-quote form: business type, products of interest and quantities",
                "Mega-menu of 8 categories and site-wide product search",
                "Responsive design for ordering from a phone",
            ],
            gallery: [
                {
                    src: "/work/pv-home.webp",
                    alt: "Hero of the P&V Enterprises homepage",
                    caption: "Homepage: who it's for, the brands on offer and two clear next steps.",
                },
                {
                    src: "/work/pv-categories.webp",
                    alt: "Brand and category shortcuts on the P&V Enterprises homepage",
                    caption: "Shop by brand or by category, with product counts.",
                },
                {
                    src: "/work/pv-catalog.webp",
                    alt: "Wholesale catalog with filters",
                    caption: "The wholesale catalog: 179 products, filterable by category, brand, pack size and price.",
                },
                {
                    src: "/work/pv-product.webp",
                    alt: "Product page with pack size, quantity and bulk quote prompt",
                    caption: "Product page: pack size, quantity, add to cart — and a bulk quote for larger orders.",
                },
                {
                    src: "/work/pv-enquiry.webp",
                    alt: "Bulk quote request form",
                    caption: "Bulk quote form for large orders, new accounts and questions.",
                },
            ],
            deliverables: [
                "Store design and development",
                "Product catalog set-up: 179 products, 8 brands, 8 categories",
                "Cart and checkout set-up",
                "Bulk enquiry form",
                "On-page SEO",
            ],
        },
    },
    {
        slug: "screen-sharing-broadcast",
        icon: Monitor,
        label: "Own product",
        title: "Local screen-sharing & multi-broadcast system",
        categories: ["Custom Software", "Real-time"],
        problem:
            "Teams running internal calls needed to share screens and broadcast to several rooms or people at once on the local network — without cloud meeting tools, their seat limits or a dependence on internet bandwidth.",
        built: [
            "Low-latency screen sharing over the local network",
            "Multi-broadcast: one presenter streaming to many viewers at the same time",
            "Call management to start sessions, choose the presenter and see who's connected",
            "Runs entirely on-premise, so data never leaves the building",
        ],
        tech: ["Real-time streaming", "Local network", "On-premise"],
        outcome:
            "Smooth, private screen sharing that keeps working when the internet is slow or down, with no per-seat meeting subscriptions.",
        offer: "Internal communication tools, live dashboards, video and streaming features, and on-premise software.",
        services: [{ label: "Custom Software", href: "/services/custom-software" }],
    },
    {
        slug: "hotel-booking-wix",
        icon: CalendarDays,
        label: "Delivered by our team",
        title: "Direct hotel booking system on Wix",
        categories: ["Web Development", "Custom Software"],
        problem:
            "A hospitality business wanted guests to book rooms directly on its own website instead of paying commission to booking portals — but Wix's built-in booking tools didn't fit how it sold rooms.",
        built: [
            "Live availability by room type and date, so a room can't be double-booked",
            "A booking flow from date search to confirmation",
            "Automatic confirmation emails to the guest and the property",
            "An admin view where staff manage bookings without touching code",
        ],
        tech: ["Wix", "Velo (custom code)", "Wix Data"],
        outcome:
            "The business kept its existing Wix site and editing workflow, gained booking logic off-the-shelf apps couldn't handle, and keeps the commission it used to pay portals.",
        offer: "Direct-booking systems for hotels, homestays, clinics, salons or any business that sells time slots.",
        services: [
            { label: "Web Development", href: "/services/web-development" },
            { label: "Custom Software", href: "/services/custom-software" },
        ],
    },
    {
        slug: "lumaprints-order-automation",
        icon: Workflow,
        label: "Delivered by our team",
        title: "Automatic print-on-demand ordering with Lumaprints",
        categories: ["Automation & Integrations", "E-Commerce"],
        problem:
            "An online art-print store sold canvases and prints fulfilled by Lumaprints, a print-on-demand lab. Every order had to be re-entered by hand — slow, error-prone and delayed whenever no one was at the desk.",
        built: [
            "New paid orders are picked up from the store automatically",
            "Each product and size is mapped to the matching Lumaprints product and artwork",
            "Orders and shipping details are submitted through the Lumaprints API",
            "Unmatched or failed orders are flagged for review instead of silently dropping",
        ],
        tech: ["Lumaprints API", "Webhooks", "E-commerce integration"],
        outcome:
            "Orders go to production within minutes, around the clock, with no copy-paste mistakes in addresses or sizes.",
        offer: "Connecting your store to suppliers, print labs, warehouses, CRMs or accounting tools so orders and data move on their own.",
        services: [
            { label: "API Development & Integration", href: "/services/api-development" },
            { label: "E-Commerce", href: "/services/ecommerce-development" },
        ],
    },
    {
        slug: "course-selling-platform",
        icon: Play,
        label: "Delivered by our team",
        title: "Online course-selling platform",
        categories: ["Web Development", "E-Commerce"],
        problem:
            "An educator wanted to sell courses from their own website instead of giving a large cut to course marketplaces, and needed to add new courses without calling a developer each time.",
        built: [
            "An owner dashboard to upload course content, organise lessons and set prices",
            "A course catalogue with online checkout",
            "Student accounts where paid content unlocks only for buyers",
        ],
        tech: ["Course management", "Online payments", "Student accounts"],
        outcome:
            "The owner keeps full control of pricing, students and revenue, and can launch a new course the same day it's recorded.",
        offer: "Course platforms, membership sites and paid-content portals for trainers, coaches and institutes.",
        services: [
            { label: "Web Development", href: "/services/web-development" },
            { label: "E-Commerce", href: "/services/ecommerce-development" },
        ],
    },
];
