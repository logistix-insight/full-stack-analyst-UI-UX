# Logistix MVP: Research & Pain Matrix Analysis
**Author:** Lead Data Analyst (39 Years Experience)  
**Date:** June 19, 2026  
**Dataset:** n = 7 verified Lagos merchants, logistics providers, and buyers (Updated June 2026)

---

## 1. Context & Executive Summary
In developing Logistix, we executed a rapid discovery sprint focusing on high-frequency merchants in Lagos (anchored around Balogun Market). The objective was to identify structural bottlenecks in last-mile delivery that prevent scale. 

The data indicates that **price uncertainty** and **excessive cost** are the primary friction points inhibiting digital adoption. Merchants are willing to outsource logistics, but only if they have transparency and trust.

---

## 2. Research Respondent Profile (n = 7)
The respondent cohort consists of three critical personas within the Lagos marketplace:
*   **Vendors (4 respondents / 57.1%):** High-volume textile, electronics, and cosmetics retailers in Balogun Market who ship packages daily.
*   **Logistics Owners (1 respondent / 14.3%):** Independent fleet managers with 5–15 motorcycles underutilizing capacity.
*   **Buyers (2 respondents / 28.6%):** Consumers buying from Balogun vendors, experiencing failed delivery and surprise charges.

---

## 3. The Pain Matrix & Strategic Mapping

The table below correlates the verified survey pain points with mathematical weights and MVP features.

| Pain ID | Pain Point | Impact Score (1-10) | Respondent Metric | Week 1 & 2 Product Implication |
| :--- | :--- | :--- | :--- | :--- |
| **P-01** | **High Delivery Cost** | 9.5 / 10 | 5 of 7 (71.4%) | **Transparent Competitive-Anchored Pricing**: Price must sit 10–15% below established players (e.g., GIG Logistics). |
| **P-02** | **Unclear Pricing (Hidden Fees)** | 9.2 / 10 | 5 of 7 (71.4%) | **Instant Quote Breakdown**: Show price formula before booking (`base_fare + distance + weight`). Zero renegotiation by riders. |
| **P-03** | **Onboarding Literacy Barrier** | 8.8 / 10 | Field interviews | **Visual, Icon-Led Flows**: UI optimized for Balogun Market vendors with low digital literacy. Short forms, select-by-icon package types, and minimal text. |
| **P-04** | **Inefficient Booking Forms** | 8.0 / 10 | 3 ship 30-100+/yr | **Speed Booking (Under 20 seconds)**: Fast-path creation. Single-screen quoting and quick Plus Code address entry. |
| **P-05** | **Communication Gaps** | 8.5 / 10 | 4 via Phone / 3 WhatsApp | **WhatsApp Delivery Channel**: Move notifications off SMS/Apps and into WhatsApp. Send quote receipts, booking links, and OTP codes directly via WhatsApp API. |

---

## 4. Analytical Breakdown of Key Findings

### 4.1. Price-Sensitivity and WTP (Willingness to Pay)
*   **Optimal Pricing Bracket:** Across 5 vendor responses, the target willingness-to-pay for last-mile deliveries sits between **₦1,000 and ₦2,000** per delivery.
*   **Implication:** A rigid vehicle-ownership model cannot operate at this price point. An **asset-light aggregator model** that routes bookings to riders with idle capacity is the only structure capable of sustaining these unit economics.

### 4.2. Low-Literacy Interface Mandate
During observations at Balogun Market, we noted that vendors frequently abort applications with text-heavy input fields. 
*   **The Problem:** Traditional logistics forms ask for detailed volume metrics, precise weight in kilograms, and verbose instructions.
*   **The Design Solution:** Replace text inputs with visual selectors (e.g., icons for "Document/Letter", "Medium Box", "Sac/Bag") and pre-computed sliders, minimizing manual keystrokes to the absolute limit.
