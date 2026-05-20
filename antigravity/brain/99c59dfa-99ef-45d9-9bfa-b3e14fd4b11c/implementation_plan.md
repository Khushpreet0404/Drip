# Implementation Plan - DRIP Premium Marketing Website

Create a modern, visually stunning marketing and branding website for a healthy functional beverage brand called **DRIP**, packaged in premium aluminium bottles.

## User Review Required

> [!IMPORTANT]
> The site will be built using **React (Vite)**, **Tailwind CSS**, and **Framer Motion** for premium interactive animations. 
> Since there is currently no active workspace, we will create the project inside `C:\Users\raysk\.gemini\antigravity\scratch\drip-beverage-site` and recommend that you open it as your workspace.
>
> **Asset Strategy**: 
> - We will generate several high-quality assets (such as the premium aluminium bottle render and lifestyle backgrounds) using the `generate_image` tool.
> - We will use Lucide React icons for crisp, modern, eco-friendly visual elements.

## Proposed Changes

We will initialize and construct a standard Vite React project setup:

### Build & Dependencies

#### [NEW] [package.json](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/package.json)
Configure project dependencies:
- `react`, `react-dom`
- `framer-motion` (for high-fidelity scroll & hover animations)
- `lucide-react` (for clean, minimal outline icons)
- `tailwindcss`, `postcss`, `autoprefixer` (styling engine)

#### [NEW] [tailwind.config.js](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/tailwind.config.js)
Define a custom luxury design system with:
- **Colors**: Matte silver/aluminium tones (`#e2e8f0`, `#cbd5e1`), charcoal dark themes (`#0b0f19`, `#161f30`), fresh botanical green (`#10b981`, `#059669`), and clean hydration blue (`#06b6d4`, `#0891b2`).
- **Typography**: Sleek geometric sans-serif (e.g., Space Grotesk, Outfit, or Inter) for bold futuristic layouts.
- **Glassmorphism classes**: Custom backdrops, borders, and blurs.

---

### Core Structure & Pages

#### [NEW] [index.html](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/index.html)
Set page titles, SEO meta tags, Google Fonts, and the root wrapper.

#### [NEW] [src/index.css](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/index.css)
Inject Tailwind layers, global scroll behaviors (smooth scrolling), custom gradients, and floating keyframe animations.

#### [NEW] [src/App.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/App.jsx)
The main layout orchestrator holding the sticky navigation, interactive sections, and footer.

---

### Interactive Components

#### [NEW] [src/components/Navbar.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/Navbar.jsx)
A luxury sticky navbar with glassmorphism, brand logo, and smooth scrolling anchor links. Includes a responsive mobile drawer menu.

#### [NEW] [src/components/Hero.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/Hero.jsx)
A cinematic introductory screen containing:
- Huge typographic hook: "HYDRATION, REIMAGINED."
- Subheading detailing pure electrolytes, zero plastic, and premium infinitely recyclable aluminium.
- Two action-driving CTA buttons.
- A floating premium 3D-feel aluminium bottle that reacts to cursor hover and scrolls dynamically.

#### [NEW] [src/components/Mission.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/Mission.jsx)
A minimalist, narrative grid focusing on plastic waste reduction. Includes animated counting statistics (e.g., "15M+ Plastic Bottles Saved") that trigger once scrolled into view.

#### [NEW] [src/components/Products.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/Products.jsx)
Interactive product catalog containing 4 premium card configurations (Pure Hydration, Lime Mint, Wild Berry, Citrus Zing). Users can click cards to flip or expand ingredients lists, benefits, and flavour profiles.

#### [NEW] [src/components/WhyAluminium.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/WhyAluminium.jsx)
An infographic-style comparative section highlighting:
- 100% Infinitely Recyclable
- Chills Faster (Thermal Efficiency)
- Airtight Protection (Taste Preservation)
- Premium Reusability

#### [NEW] [src/components/Wellness.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/Wellness.jsx)
A visually rich lifestyle segment showcasing DRIP in various scenarios: Gym, Work/Office, Travel, and Active Outdoors. Employs a premium multi-column layout with smooth visual hover overlays.

#### [NEW] [src/components/SocialProof.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/SocialProof.jsx)
A modern client-side slider displaying influencer reviews, testimonials, and a gorgeous social grid representing user stories.

#### [NEW] [src/components/Partner.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/Partner.jsx)
An elegant, modern contact/wholesale inquiry form for gyms, wellness studios, and retail partners. Employs interactive floating field styling and smooth validation responses.

#### [NEW] [src/components/Footer.jsx](file:///C:/Users/raysk/.gemini/antigravity/scratch/drip-beverage-site/src/components/Footer.jsx)
A high-end footer containing brand statement, categorized site-links, interactive newsletter signup, and environmental claims.

## Verification Plan

### Automated Tests
- Build verification: Run `npm run build` to confirm zero syntax errors, lint issues, or packaging faults.
- Accessibility & SEO audit check.

### Manual Verification
- Render the site in the browser.
- Verify smooth responsive scaling across desktop, tablet, and mobile views.
- Test scroll trigger animations, contact form interactions, and interactive card expansion features.
