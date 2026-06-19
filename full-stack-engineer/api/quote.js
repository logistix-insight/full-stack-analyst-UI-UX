/**
 * Logistix MVP - Serverless Backend Pricing API (Day 2 Mock)
 * Path: /api/quote.js
 * 
 * Secure pricing endpoint to calculate quotes. Implements the Competitive-Anchored 
 * pricing model relative to simulated competitor baseline. Prevents client-side manipulation.
 */

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const { distance_km, weight_kg, package_type } = req.body;

  // Basic request validation
  if (distance_km === undefined || weight_kg === undefined || !package_type) {
    return res.status(400).json({ error: 'Missing required parameters: distance_km, weight_kg, package_type.' });
  }

  const parsedDistance = parseFloat(distance_km);
  const parsedWeight = parseFloat(weight_kg);

  if (isNaN(parsedDistance) || isNaN(parsedWeight) || parsedDistance <= 0 || parsedWeight <= 0) {
    return res.status(422).json({ error: 'Invalid input values. Distance and weight must be positive numeric values.' });
  }

  // --- PRICING ALGORITHM CONFIGURATION ---
  const BASE_FARE = 600.00;
  const PER_KM_RATE = 80.00;
  const PER_KG_RATE = 50.00;
  
  const COEFFICIENTS = {
    document: 1.0,
    box: 1.25,
    sac: 1.5
  };

  const multiplier = COEFFICIENTS[package_type.toLowerCase()] || 1.0;
  
  // Calculate raw Logistix base
  const distanceCost = parsedDistance * PER_KM_RATE;
  const weightCost = parsedWeight * PER_KG_RATE;
  const rawSubtotal = (BASE_FARE + distanceCost + weightCost) * multiplier;

  // --- COMPETITOR BASELINE CALCULATION (GIG LOGISTICS SIMULATION) ---
  const GIG_BASE_FARE = 900.00;
  const GIG_PER_KM_RATE = 100.00;
  const GIG_PER_KG_RATE = 75.00;
  const gigMultiplier = package_type.toLowerCase() !== 'document' ? 1.3 : 1.0;
  
  const gigEquivalent = (GIG_BASE_FARE + (parsedDistance * GIG_PER_KM_RATE) + (parsedWeight * GIG_PER_KG_RATE)) * gigMultiplier;

  // Enforce Competitive Anchor Discount of 12% below GIG
  const discountCeiling = gigEquivalent * 0.88;
  
  let finalFare = rawSubtotal;
  let ceilingAdjusted = false;

  if (rawSubtotal > discountCeiling) {
    finalFare = discountCeiling;
    ceilingAdjusted = true;
  }

  // Operating threshold floor (₦1,000)
  const OPERATIONAL_FLOOR = 1000.00;
  if (finalFare < OPERATIONAL_FLOOR) {
    finalFare = OPERATIONAL_FLOOR;
  }

  // Round dynamically to nearest ₦10 (for cash payment convenience in marketplaces)
  finalFare = Math.round(finalFare / 10) * 10;
  const roundedGigEquivalent = Math.round(gigEquivalent / 10) * 10;
  const absoluteSavings = roundedGigEquivalent - finalFare;
  const savingsPercentage = Math.round((absoluteSavings / roundedGigEquivalent) * 100);

  // Return payload
  return res.status(200).json({
    status: 'success',
    quote: {
      fare_ngn: finalFare,
      currency: 'NGN',
      breakdown: {
        base_fare: BASE_FARE,
        distance_cost: Math.round(distanceCost * multiplier),
        weight_cost: Math.round(weightCost * multiplier),
        package_type_multiplier: multiplier
      },
      comparisons: {
        gig_equivalent_fare: roundedGigEquivalent,
        absolute_savings: absoluteSavings,
        savings_percentage: savingsPercentage,
        discount_ceiling_triggered: ceilingAdjusted
      }
    }
  });
};
