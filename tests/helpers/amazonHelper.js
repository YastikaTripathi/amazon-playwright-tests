async function searchOnAmazon(page, searchQuery) {
  await page.setExtraHTTPHeaders({
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9',
  });

  await page.goto('https://www.amazon.com', {
    waitUntil: 'domcontentloaded',
    timeout: 30000
  });

  await page.waitForTimeout(2000);

  const dismissSelectors = ['#sp-cc-accept', 'input[data-action-type="DISMISS"]'];
  for (const sel of dismissSelectors) {
    try {
      const el = page.locator(sel);
      if (await el.isVisible({ timeout: 2000 })) await el.click();
    } catch { }
  }

  const searchBox = page.locator('#twotabsearchtextbox');
  await searchBox.waitFor({ state: 'visible', timeout: 15000 });
  await searchBox.click();
  await page.waitForTimeout(500);
  await searchBox.type(searchQuery, { delay: 80 });
  await page.waitForTimeout(500);
  await searchBox.press('Enter');

  await page.waitForSelector('[data-component-type="s-search-result"]', {
    timeout: 30000,
  });
}

async function addFirstResultToCart(page) {
  // Click first product link
  const linkSelectors = [
    '[data-component-type="s-search-result"] h2 a',
    '[data-component-type="s-search-result"] a.a-link-normal.s-no-outline',
  ];

  let clicked = false;
  for (const sel of linkSelectors) {
    try {
      const el = page.locator(sel).first();
      if (await el.isVisible({ timeout: 5000 })) {
        await el.click();
        clicked = true;
        break;
      }
    } catch { }
  }

  if (!clicked) throw new Error('Could not find product link');

  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);

  // ── Extract price by reading ALL text from known price containers ──
  let priceText = 'Price not found';

  // Method 1: Get all .a-offscreen elements and find one with a $ sign
  try {
    const allOffscreen = await page.locator('.a-offscreen').allTextContents();
    const found = allOffscreen.find(t => t.includes('$') && /\d/.test(t));
    if (found) priceText = found.trim();
  } catch { }

  // Method 2: Try visible price whole + fraction spans
  if (priceText === 'Price not found') {
    try {
      const whole = await page.locator('.a-price-whole').first().textContent({ timeout: 3000 });
      const fraction = await page.locator('.a-price-fraction').first().textContent({ timeout: 3000 });
      if (whole) priceText = `$${whole.trim()}${fraction ? fraction.trim() : ''}`;
    } catch { }
  }

  // Method 3: corePriceDisplay
  if (priceText === 'Price not found') {
    try {
      const el = page.locator('#corePriceDisplay_desktop_feature_div .a-offscreen').first();
      const t = await el.textContent({ timeout: 3000 });
      if (t && t.includes('$')) priceText = t.trim();
    } catch { }
  }

  // Method 4: apex price
  if (priceText === 'Price not found') {
    try {
      const el = page.locator('.apexPriceToPay .a-offscreen').first();
      const t = await el.textContent({ timeout: 3000 });
      if (t && t.includes('$')) priceText = t.trim();
    } catch { }
  }

  // ── Add to Cart ──
  try {
    const addToCartBtn = page.locator('#add-to-cart-button').first();
    await addToCartBtn.waitFor({ state: 'visible', timeout: 8000 });
    await addToCartBtn.click();
    await page.waitForTimeout(2000);
    console.log('  ✔ Added to cart successfully.');
  } catch {
    console.warn('  ⚠  "Add to Cart" button not found (may be sold by third party).');
  }

  return priceText;
}

module.exports = { searchOnAmazon, addFirstResultToCart };