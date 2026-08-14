anything below that is physically impossible and should be
     rejected with a clear message rather than silently showing
     a nonsense result. */
  if (celsius < -273.15) {
    showError('⚠️ That temperature is below absolute zero (-273.15°C) — not physically possible.');
    return;
  }

  // From Celsius, calculate the other two units
  const fahrenheit = (celsius * 9 / 5) + 32;
  const kelvin = celsius + 273.15;

  // Display all three results, rounded to 2 decimal places so
  // the numbers look clean instead of long floating-point
  // decimals like 24.999999999999996.
  // Small themed emoji per unit (❄️ cool, 🔥 warm, ⚛️ scientific/
  // Kelvin) purely for visual polish — doesn't affect the logic.
  resultC.innerHTML = ❄️ Celsius: <strong>${celsius.toFixed(2)} °C</strong>;
  resultF.innerHTML = 🔥 Fahrenheit: <strong>${fahrenheit.toFixed(2)} °F</strong>;
  resultK.innerHTML = ⚛️ Kelvin: <strong>${kelvin.toFixed(2)} K</strong>;

  resultBox.style.display = 'block';
}

/* ============================================================
   STEP 4 — WIRE UP THE EVENTS
============================================================ */
convertBtn.addEventListener('click', handleConvert);

// Bonus UX touch: also allow pressing "Enter" inside the input
// field to trigger a conversion, instead of forcing the user
// to click the button every time.
tempInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    handleConvert();
  }
});