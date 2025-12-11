// Shared helpers for the assignment runner widgets.

/**
 * Convert a comma separated string into an array.
 * If numbersOnly is true, convert to numbers and drop NaN entries.
 * If autoType is true, try to coerce to numbers when possible.
 */
function parseList(raw, { numbersOnly = false, autoType = false } = {}) {
  if (!raw.trim()) return [];
  const items = raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (numbersOnly) {
    return items
      .map((item) => Number(item))
      .filter((value) => !Number.isNaN(value));
  }

  if (autoType) {
    return items.map((item) => {
      const maybeNumber = Number(item);
      return Number.isNaN(maybeNumber) ? item : maybeNumber;
    });
  }

  return items;
}

/**
 * Attach a form handler that runs the provided solve function.
 */
function attachRunner({ formId, inputSelector, onRun }) {
  const form = document.getElementById(formId);
  const input = form?.querySelector(inputSelector);
  const output = form?.querySelector(".result");

  if (!form || !input || !output) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value;
    const result = onRun(value);
    output.textContent = Array.isArray(result) ? JSON.stringify(result) : String(result);
  });
}

// Show build information for debugging (visible in console only).
console.info("Practice assignments loaded – offline ready.");

