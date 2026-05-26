/* ============================================================
   SYNENT NEXUS — CALCULATOR JAVASCRIPT
   calculator.js: Editorial Cost Estimator Calculations
   ============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('budget-calculator');
    const resultPrice = document.getElementById('result-price');
    const resultBreakdown = document.getElementById('result-breakdown');
    const toggleBreakdownBtn = document.getElementById('toggle-breakdown');
    const startProjectBtn = document.getElementById('calc-start-btn');

    if (!form || !resultPrice || !resultBreakdown) return;

    let state = {
      service: { name: 'Web Development', val: 'web', basePrice: 8000 },
      scale: { name: 'Small', val: 'small', multiplier: 1.0 },
      timeline: { name: 'Standard Speed', val: 'standard', addon: 0 },
      addons: [],
      total: 8000
    };

    function recalculate() {
      // 1. Service Type
      const activeService = form.querySelector('input[name="service"]:checked');
      const serviceName = activeService.closest('.calc-option-face').querySelector('strong').textContent;
      const serviceBase = parseFloat(activeService.getAttribute('data-price')) || 0;
      state.service = { name: serviceName, val: activeService.value, basePrice: serviceBase };

      // 2. Project Scale
      const activeScale = form.querySelector('input[name="scale"]:checked');
      const scaleName = activeScale.closest('.calc-option-face').querySelector('strong').textContent;
      const scaleMultiplier = parseFloat(activeScale.getAttribute('data-multiplier')) || 1.0;
      state.scale = { name: scaleName, val: activeScale.value, multiplier: scaleMultiplier };

      // 3. Timeline
      const activeTimeline = form.querySelector('input[name="timeline"]:checked');
      const timelineName = activeTimeline.closest('.calc-option-face').querySelector('strong').textContent;
      const timelineAddon = parseFloat(activeTimeline.getAttribute('data-addon')) || 0;
      state.timeline = { name: timelineName, val: activeTimeline.value, addon: timelineAddon };

      // 4. Optional Modules
      state.addons = [];
      let addonsSum = 0;
      const checkedAddons = form.querySelectorAll('input[name="addon"]:checked');
      checkedAddons.forEach(addon => {
        const addonName = addon.closest('.calc-option-face').querySelector('strong').textContent;
        const addonPrice = parseFloat(addon.getAttribute('data-price')) || 0;
        addonsSum += addonPrice;
        state.addons.push({ name: addonName, val: addon.value, price: addonPrice });
      });

      // Total pricing computation
      const scaledSub = serviceBase * scaleMultiplier;
      const total = scaledSub + timelineAddon + addonsSum;
      state.total = total;

      // Price counting animations
      runPriceCounter(total);

      // Render breakdowns
      renderBreakdownSummary(scaledSub, serviceBase, scaleMultiplier, timelineAddon, state.addons);
    }

    // Incremental pricing animations
    let lastCalculatedPrice = 8000;
    let animationFrame = null;
    function runPriceCounter(targetPrice) {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      const startValue = lastCalculatedPrice;
      const delta = targetPrice - startValue;
      const duration = 400; // ms
      const startTime = performance.now();

      function frameUpdate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // cubic ease out
        const current = startValue + delta * eased;
        lastCalculatedPrice = current;
        resultPrice.textContent = `$${Math.round(current).toLocaleString()}`;

        if (progress < 1) {
          animationFrame = requestAnimationFrame(frameUpdate);
        } else {
          resultPrice.textContent = `$${targetPrice.toLocaleString()}`;
          lastCalculatedPrice = targetPrice;
        }
      }
      animationFrame = requestAnimationFrame(frameUpdate);
    }

    function renderBreakdownSummary(scaledSub, serviceBase, multiplier, timelineAddon, addons) {
      let html = '';

      // Base Service
      html += `
        <div class="calc-line-item">
          <span>${state.service.name} (Base)</span>
          <span>$${serviceBase.toLocaleString()}</span>
        </div>
      `;

      // Scale multiplier (if not 1.0)
      if (multiplier !== 1.0) {
        html += `
          <div class="calc-line-item">
            <span>Scale Factor (${state.scale.name})</span>
            <span>× ${multiplier}</span>
          </div>
          <div class="calc-line-item" style="border-bottom: 1px dashed var(--text-main); padding-bottom: 8px; margin-bottom: 8px;">
            <span>Scaled subtotal</span>
            <span>$${Math.round(scaledSub).toLocaleString()}</span>
          </div>
        `;
      }

      // Timeline Speed
      if (timelineAddon > 0) {
        html += `
          <div class="calc-line-item">
            <span>Timeline (${state.timeline.name})</span>
            <span>+$${timelineAddon.toLocaleString()}</span>
          </div>
        `;
      }

      // Addons
      if (addons.length > 0) {
        addons.forEach(addon => {
          html += `
            <div class="calc-line-item">
              <span>Add-on: ${addon.name}</span>
              <span>+$${addon.price.toLocaleString()}</span>
            </div>
          `;
        });
      }

      resultBreakdown.innerHTML = html;
    }

    // Toggle itemized breakdown displays
    if (toggleBreakdownBtn) {
      toggleBreakdownBtn.addEventListener('click', () => {
        const isVisible = resultBreakdown.classList.toggle('visible');
        toggleBreakdownBtn.textContent = isVisible ? 'Hide Breakdown ▲' : 'Show Breakdown ▼';
      });
    }

    // Cache to localStorage
    if (startProjectBtn) {
      startProjectBtn.addEventListener('click', () => {
        localStorage.setItem('sn-calculator-project', JSON.stringify(state));
      });
    }

    // Listeners
    form.addEventListener('change', recalculate);

    // Initial setup
    recalculate();
  });
})();

// perf(calculator): optimize pricing counting animations frame updates
