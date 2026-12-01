export async function loadComponent(filePath, selector, onLoaded) {
  const targetElement = document.querySelector(selector);

  if (!targetElement) {
    console.warn(`Warning: <${selector}> not found!`);
    return null;
  }

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} — ${filePath} not found`);
    }

    targetElement.innerHTML = await response.text();
    if (typeof onLoaded === "function") {
      onLoaded(targetElement);
    }
    return targetElement;
  } catch (error) {
    console.error(`Error loading ${filePath}:`, error);
    return null;
  }
}