# Logistix: Design System Specification
**Author:** Lead UI/UX Designer (39 Years Experience)  
**Date:** June 19, 2026  
**Scope:** Day 1 & Day 2 Foundation

Logistix targets high-frequency, low-literacy vendors in bustling marketplaces (like Balogun Market, Lagos). The interface must be visually stunning, feel premium, yet require minimal text reading.

---

## 1. Brand Color System
We avoid generic blues and reds. We use a curated HSL color palette anchored around Teal, representing trust, efficiency, and liquidity.

| Color | HEX | HSL | Usage |
| :--- | :--- | :--- | :--- |
| **Teal Primary (Brand)** | `#0F6E56` | `hsl(165, 76%, 25%)` | Primary CTAs, active states, key icons, header accents |
| **Teal Light (Accent)** | `#D5EAE3` | `hsl(161, 38%, 88%)` | Background badges, secondary card backgrounds |
| **Dark Onyx (Text/Dark)** | `#1A1A1A` | `hsl(0, 0%, 10%)` | Dark mode container bases, high-contrast headings |
| **Soft Background** | `#F8F9FA` | `hsl(210, 17%, 98%)` | Page canvas background |
| **Pure White** | `#FFFFFF` | `hsl(0, 0%, 100%)` | Primary cards, input field canvas |
| **Amber Warning** | `#D97706` | `hsl(35, 92%, 43%)` | Pending state badges |
| **Emerald Success** | `#059669` | `hsl(162, 93%, 30%)` | Accepted states, transaction confirmations |

---

## 2. Typography
We leverage **Inter** (via Google Fonts) for clean rendering on low-density mobile displays.

*   **Header Large (H1):** `font-weight: 700; font-size: 24px; line-height: 32px;` (Used for page/screen titles)
*   **Header Medium (H2):** `font-weight: 600; font-size: 18px; line-height: 24px;` (Used for cards and component headers)
*   **Body Standard:** `font-weight: 400; font-size: 14px; line-height: 20px; color: #4A4A4A;` (Instructions)
*   **Micro/Badge:** `font-weight: 600; font-size: 11px; text-transform: uppercase; tracking: 0.05em;` (Status tags)

---

## 3. UI Tokens & Components

### 3.1. Cards (Glassmorphism / Shadow-Onyx)
*   `background: rgba(255, 255, 255, 0.9);`
*   `border: 1px solid rgba(15, 110, 86, 0.1);`
*   `border-radius: 16px;`
*   `box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);`

### 3.2. Form Inputs (Action-Ready)
*   `border: 2px solid #E2E8F0;`
*   `border-radius: 12px;`
*   `padding: 14px 16px;`
*   `transition: border-color 0.2s ease, box-shadow 0.2s ease;`
*   *Focus State:* `border-color: #0F6E56; box-shadow: 0 0 0 4px rgba(15, 110, 86, 0.15);`

### 3.3. Primary Button (Large, Tap-Friendly)
*   `background: linear-gradient(135deg, #0F6E56, #0A4B3A);`
*   `color: #FFFFFF;`
*   `font-weight: 600;`
*   `font-size: 16px;`
*   `border-radius: 12px;`
*   `padding: 16px;`
*   `text-align: center;`
*   `box-shadow: 0 4px 14px rgba(15, 110, 86, 0.3);`
*   *Hover State:* Scale slightly `transform: translateY(-1px); filter: brightness(1.05);`

---

## 4. Low-Literacy Visual Cues
To build trust at Balogun Market, we incorporate:
1.  **Iconic Package Selection:** Instead of writing "Document", "Carton", or "Sac", users click big, custom-styled cards with illustrations (Envelope, Box, Sack).
2.  **Color-Coded Pricing:** Highlight savings in green with a large bold font.
3.  **WhatsApp Integration Branding:** Using the official green (`#25D366`) next to checkout CTAs to show that delivery is powered by the tools they already use.
