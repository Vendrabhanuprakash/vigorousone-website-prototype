# VigorousONE — Swiss Architectural Website Transformation Prototype

> **Disclaimer:** This is an independent, unofficial demonstration prototype redesigning [https://vigorousone.com/](https://vigorousone.com/). It is not affiliated with, endorsed by, or authorized by VigorousONE, and it does not modify the original live site or transmit/store customer data.

---

## 1. Visual Identity & Architectural Approach

Built around a crisp, light-first **Swiss Architectural Grid** system pairing **Archivo** display typography, **DM Sans** body prose, and **IBM Plex Mono** tabular figures with a disciplined **Architectural White (`#FFFFFF`)**, **Cool Alabaster (`#F6F8FA`)**, **Carbon Ink (`#0B0F14`)**, **Executive Cobalt (`#0052CC`)**, and **Mineral Teal (`#0F766E`)** palette:

1. **Interactive Split-Architecture Hero (`src/components/HeroSection.tsx`)**
   - Combines sharp editorial typography with a live **Engagement Architecture Comparator** (`VigorousONE Model` vs. `Multi-Vendor Path`) overlaid with documentary photography and an anchored full-width Carbon Ink metrics bar (`50+`, `12`, `8+`, `95%`).
2. **About & Elimination Ledger (`src/components/AboutSection.tsx`)**
   - Pairs collaborative editorial photography and an explicit "What We Eliminate vs. What You Receive" contrast ledger with a 4-row capabilities directory (`01`–`04`).
3. **Asymmetric Services Bento & Blueprint Workbench (`src/components/ServiceExplorer.tsx` + `src/components/ServiceVisuals.tsx`)**
   - 2+3 Bento selector matrix linked to crisp paper technical schematics (cross-geography matrix, milestone execution ledger, layered modernization stack, co-creation flow, and governance ledger).
4. **Carbon Ink Delivery Stepper & How We Solve (`src/components/ApproachJourneySection.tsx`)**
   - Interactive 5-stage horizontal stepper (`Understand → Curate → Strategize → Deliver → Outcome`) with keyboard navigation, deliverable dossier, and the 3-column *How We Solve* ledger.
5. **Interactive Stakeholder Matrix (`src/components/EcosystemSection.tsx`)**
   - Structured 5-role participant selector (`Enterprise Clients`, `Industry Leaders & Experts`, `Solution Partners`, `Startups & Innovators`, `Strategic Advisors`) displaying each role's interaction specification.
6. **Broadsheet Insights & Careers Directory (`InsightsSection.tsx`, `CareersSection.tsx`)**
   - Category-filtered editorial broadsheet with dynamic 1-item full-width layout and Reader Modal, plus filterable Careers directory preserving all 9 original internships and verified `hr@vigorousone.com` links.
7. **4-Step Demonstration Challenge Wizard (`ChallengeWizardModal.tsx`) & Conversation Modal (`ConversationModal.tsx`)**
   - Validated multi-step intake preview operating strictly in browser memory with explicit zero-transmission disclosures.

---

## 2. Preserved Original Content Fidelity

Every original heading, sentence, statistic, service, workflow step, ecosystem participant, insight card, career listing, navigation link, copyright notice, and contact email is preserved verbatim in `src/data/vigorousOneContent.ts`.

---

## 3. Local Development & Render Deployment

```bash
npm install
npm run dev       # Development server on port 3000
npm run build     # Production static bundle in dist/
npm run lint      # TypeScript verification (tsc --noEmit)
```

For Render Static Site deployment, set **Build Command** to `npm install && npm run build` and **Publish Directory** to `dist`.
