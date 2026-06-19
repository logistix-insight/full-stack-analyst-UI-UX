# Logistix: Developer Handoff & Setup Guide
**Author:** Lead Full Stack Engineer (39 Years Experience)  
**Date:** June 19, 2026

This directory holds the engineering implementation foundations for the Logistix logistics orchestrator MVP (focusing on Day 1 & Day 2 scope).

---

## 1. Technical Stack Configuration
*   **Frontend Canvas:** Single Page Application (HTML5, Vanilla ES6 JavaScript, CSS Custom Properties). Zero heavy framework overhead to maximize speed.
*   **Styling Architecture:** Modern responsive Flexbox/Grid layout, premium dark cards, and glassmorphic teal filters (`#0F6E56`).
*   **Backend Handoff Stack:** Laravel (or Node.js Serverless Functions) with MySQL. Mock API logic is detailed in `api/quote.js`.
*   **Third-Party Services:** Termii API (WhatsApp dispatch), Google Maps / Plus Codes (Address resolution).

---

## 2. API Specification: Instant Quote Engine
*   **Endpoint:** `POST /api/quote`
*   **Payload Schema:**
    ```json
    {
      "distance_km": 9.4,
      "weight_kg": 2.5,
      "package_type": "box" // Available options: "document" | "box" | "sac"
    }
    ```
*   **Success Response (200 OK):**
    ```json
    {
      "status": "success",
      "quote": {
        "fare_ngn": 1450,
        "currency": "NGN",
        "breakdown": {
          "base_fare": 600,
          "distance_cost": 750,
          "weight_cost": 125,
          "package_type_multiplier": 1.25
        },
        "comparisons": {
          "gig_equivalent_fare": 1650,
          "absolute_savings": 200,
          "savings_percentage": 12
        }
      }
    }
    ```

---

## 3. How to Launch and Run the Demo
1.  **Frontend Live View:** Double-click or open `full-stack-engineer/app/index.html` in any modern web browser.
2.  **Verify Interactivity:**
    *   Walk through the **3-step low-literacy onboarding slideshow**.
    *   Click the **🎯 Get Coordinates** button to mock-retrieve a GPS Plus Code.
    *   Select different package types (Document, Medium Box, Large Sack) and slide the weight range to recalculate prices instantly.
    *   Click **Confirm Ride & Alert via WhatsApp** to witness the Termii WhatsApp messaging interface simulation.
