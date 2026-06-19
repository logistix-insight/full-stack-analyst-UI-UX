/**
 * Logistix MVP - Client State and Interactions (Day 1 & Day 2)
 * Author: Lead Full Stack Engineer (39 Years Experience)
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- STATE VARIABLES ---
  let currentSlide = 1;
  const totalSlides = 3;
  let simulatedDistance = 9.4; // Default km for Balogun to Surulere
  let hasPlusCode = false;

  // --- ELEMENT SELECTORS ---
  // Onboarding
  const onboardingOverlay = document.getElementById('onboarding-overlay');
  const skipBtn = document.getElementById('skip-onboarding');
  const nextSlideBtn = document.getElementById('next-slide-btn');
  const indicators = document.querySelectorAll('.indicator');
  const slides = document.querySelectorAll('.onboarding-slide');
  const resetTourBtn = document.getElementById('reset-onboarding-btn');

  // Form Fields
  const quoteForm = document.getElementById('quote-form');
  const pickupInput = document.getElementById('pickup-address');
  const destInput = document.getElementById('dest-address');
  const packageTypeInput = document.getElementById('package-type');
  const weightInput = document.getElementById('package-weight');
  const weightBadge = document.getElementById('weight-badge');
  const usePlusCodeBtn = document.getElementById('use-plus-code-btn');
  const plusCodeInfo = document.getElementById('plus-code-info');
  const currentPlusCodeEl = document.getElementById('current-plus-code');
  const packageButtons = document.querySelectorAll('.pack-type-btn');

  // Results State Containers
  const emptyState = document.getElementById('results-empty-state');
  const populatedState = document.getElementById('results-populated-state');

  // Results Breakdown Elements
  const finalFareVal = document.getElementById('final-fare-value');
  const gigFareVal = document.getElementById('gig-fare-val');
  const savingsVal = document.getElementById('savings-val');
  const savingsBar = document.getElementById('savings-progress-bar');
  const breakdownDistanceCost = document.getElementById('distance-fare-val');
  const breakdownWeightCost = document.getElementById('weight-fare-val');
  const breakdownMultiplier = document.getElementById('multiplier-fare-val');

  // Booking / WhatsApp Overlay
  const bookNowBtn = document.getElementById('book-now-btn');
  const waOverlay = document.getElementById('notification-overlay');
  const waPickup = document.getElementById('wa-pickup');
  const waDest = document.getElementById('wa-dest');
  const waFare = document.getElementById('wa-fare');
  const closeWaBtn = document.getElementById('close-notification-btn');
  const dismissWaBtn = document.getElementById('notification-dismiss-btn');

  // --- ONBOARDING ENGINE ---
  function goToSlide(slideNum) {
    if (slideNum > totalSlides) {
      // End of Onboarding
      closeOnboarding();
      return;
    }
    
    currentSlide = slideNum;
    
    // Update slides visibility
    slides.forEach(s => {
      s.classList.remove('active');
      if (parseInt(s.dataset.slide) === slideNum) {
        s.classList.add('active');
      }
    });

    // Update indicators
    indicators.forEach(ind => {
      ind.classList.remove('active');
      if (parseInt(ind.dataset.target) === slideNum) {
        ind.classList.add('active');
      }
    });

    // Update button text for last slide
    if (slideNum === totalSlides) {
      nextSlideBtn.textContent = "Get Started ➔";
    } else {
      nextSlideBtn.textContent = "Next ➔";
    }
  }

  function closeOnboarding() {
    onboardingOverlay.classList.add('hidden');
    // Store onboarding state in local storage to prevent repeating
    localStorage.setItem('logistix_onboarded', 'true');
  }

  function openOnboarding() {
    onboardingOverlay.classList.remove('hidden');
    goToSlide(1);
  }

  // Auto-launch onboarding check
  if (!localStorage.getItem('logistix_onboarded')) {
    openOnboarding();
  } else {
    onboardingOverlay.classList.add('hidden');
  }

  // Event Listeners
  nextSlideBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  skipBtn.addEventListener('click', closeOnboarding);
  resetTourBtn.addEventListener('click', openOnboarding);
  indicators.forEach(ind => {
    ind.addEventListener('click', (e) => {
      goToSlide(parseInt(e.target.dataset.target));
    });
  });


  // --- FORM FIELDS & INTERACTIVITY ---
  // Package Selectors
  packageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      packageButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      packageTypeInput.value = btn.dataset.type;
    });
  });

  // Slider update
  weightInput.addEventListener('input', (e) => {
    weightBadge.textContent = `${parseFloat(e.target.value).toFixed(1)} kg`;
  });

  // Plus Code Location Simulation (Balogun Shop coordinates)
  usePlusCodeBtn.addEventListener('click', () => {
    usePlusCodeBtn.textContent = "⚡ Geocoding...";
    usePlusCodeBtn.disabled = true;

    setTimeout(() => {
      const mockupCodes = [
        "FR6G+3H Lagos, Nigeria",
        "FR6G+5J Lagos, Nigeria",
        "FR5F+7C Lagos, Nigeria"
      ];
      const randomCode = mockupCodes[Math.floor(Math.random() * mockupCodes.length)];
      
      pickupInput.value = `Balogun Shop G18 [${randomCode.split(' ')[0]}]`;
      currentPlusCodeEl.textContent = randomCode;
      plusCodeInfo.classList.remove('hidden');
      
      usePlusCodeBtn.textContent = "🎯 Coordinates Set";
      usePlusCodeBtn.disabled = false;
      hasPlusCode = true;
    }, 800);
  });


  // --- DYNAMIC PRICING ALGORITHM ---
  function calculateQuote() {
    const pickup = pickupInput.value.trim();
    const destination = destInput.value.trim();
    const packageType = packageTypeInput.value;
    const weight = parseFloat(weightInput.value);

    // Dynamic distance calculation based on input string (simulated)
    if (destination.toLowerCase().includes('ikeja')) {
      simulatedDistance = 19.8;
    } else if (destination.toLowerCase().includes('lekki')) {
      simulatedDistance = 24.5;
    } else if (destination.toLowerCase().includes('yaba')) {
      simulatedDistance = 6.2;
    } else {
      // Default to Surulere distance
      simulatedDistance = 9.4;
    }

    // Formulas matching pricing_strategy_model.py
    const BASE_FARE = 600.00;
    const PER_KM_RATE = 80.00;
    const PER_KG_RATE = 50.00;
    
    const MULTIPLIERS = {
      document: 1.0,
      box: 1.25,
      sac: 1.5
    };

    const typeMultiplier = MULTIPLIERS[packageType] || 1.0;
    const distanceCost = simulatedDistance * PER_KM_RATE;
    const weightCost = weight * PER_KG_RATE;

    const rawSubtotal = (BASE_FARE + distanceCost + weightCost) * typeMultiplier;

    // GIG Equivalent Simulation
    const gigBase = 900.00;
    const gigPerKm = 100.00;
    const gigPerKg = 75.00;
    const gigMultiplier = packageType !== 'document' ? 1.3 : 1.0;
    const gigRawPrice = (gigBase + (simulatedDistance * gigPerKm) + (weight * gigPerKg)) * gigMultiplier;

    // 12% Discount Anchor Ceiling limits
    const competitiveCeiling = gigRawPrice * 0.88;
    
    let finalFare = rawSubtotal;
    if (rawSubtotal > competitiveCeiling) {
      finalFare = competitiveCeiling;
    }

    // Operating threshold floor (₦1,000)
    const MIN_THRESHOLD = 1000.00;
    if (finalFare < MIN_THRESHOLD) {
      finalFare = MIN_THRESHOLD;
    }

    // Round to nearest ₦10
    finalFare = Math.round(finalFare / 10) * 10;
    const gigFare = Math.round(gigRawPrice / 10) * 10;
    const savings = gigFare - finalFare;
    const savingsPercentage = Math.round((savings / gigFare) * 100);

    // Update UI elements
    finalFareVal.textContent = finalFare.toLocaleString();
    gigFareVal.textContent = `₦${gigFare.toLocaleString()}`;
    savingsVal.textContent = `₦${savings.toLocaleString()} (${savingsPercentage}% Saved)`;
    savingsBar.style.width = `${savingsPercentage}%`;

    // Formula elements breakdown list
    breakdownDistanceCost.textContent = `₦${Math.round(distanceCost * typeMultiplier).toLocaleString()}`;
    breakdownWeightCost.textContent = `₦${Math.round(weightCost * typeMultiplier).toLocaleString()}`;
    breakdownMultiplier.textContent = `x${typeMultiplier.toFixed(2)}`;

    // Transition panels
    emptyState.classList.add('hidden');
    populatedState.classList.remove('hidden');
    
    // Smooth scroll if mobile
    if (window.innerWidth < 900) {
      populatedState.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Form submit trigger
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateQuote();
  });


  // --- WHATSAPP BOOKING CONFIRMATION TRIGGER ---
  bookNowBtn.addEventListener('click', () => {
    // Collect quote details
    const pickup = pickupInput.value;
    const destination = destInput.value;
    const fare = finalFareVal.textContent;

    // Populate simulated WhatsApp Message
    waPickup.textContent = pickup;
    waDest.textContent = destination;
    waFare.textContent = `₦${fare}`;

    // Open WhatsApp Simulated Card overlay
    waOverlay.classList.remove('hidden');
  });

  // Close WhatsApp modal
  function closeWaModal() {
    waOverlay.classList.add('hidden');
  }

  closeWaBtn.addEventListener('click', closeWaModal);
  dismissWaBtn.addEventListener('click', closeWaModal);

});
