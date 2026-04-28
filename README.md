# 🛒 Amazon Automated Tests — Playwright

Automated test suite that searches Amazon for **iPhone** and **Samsung Galaxy**, adds each to the cart, and prints the product price to the console.  
Both tests run **in parallel** using Playwright's worker model.

---

## 📁 Project Structure
amazon-playwright-tests/
├── tests/
│   ├── helpers/
│   │   └── amazonHelper.js         # Shared page-interaction utilities
│   ├── tc1_iphone.spec.js          # Test Case 1 — iPhone
│   └── tc2_galaxy.spec.js          # Test Case 2 — Samsung Galaxy
├── playwright.config.js             # Local parallel execution config
├── playwright.lambdatest.config.js  # LambdaTest Cloud config (Bonus)
├── package.json
└── README.md

---

## ⚙️ Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 18.x |
| npm | ≥ 9.x |

---

## 🚀 Setup & Run Locally

### 1 — Install dependencies
```bash
npm install
npx playwright install chromium
```

### 2 — Run both tests in parallel (headless)
```bash
npm test
```

### 3 — Run with visible browser
```bash
npm run test:headed
```

### 4 — View HTML report
```bash
npm run test:report
```

---

## 🔀 Parallel Execution

Configured in `playwright.config.js`:
```js
fullyParallel: true,
workers: 2,
```
Both test files run **simultaneously**, each in its own browser context.

---

## ☁️ Running on LambdaTest Cloud (Bonus)

### 1 — Sign up at [LambdaTest](https://www.lambdatest.com)

### 2 — Get your credentials
Go to: https://accounts.lambdatest.com/security/username-accesskey  
Copy your **Username** and **Access Key**

### 3 — Add credentials to `playwright.lambdatest.config.js`
```js
user: 'YOUR_LT_USERNAME',
accessKey: 'YOUR_LT_ACCESSKEY',
```

### 4 — Run on LambdaTest Cloud
```bash
npx playwright test --config=playwright.lambdatest.config.js
```

### 5 — View results on LambdaTest Dashboard
Go to: https://automation.lambdatest.com/build

---

## 📋 Expected Console Output
💰 iPhone Price: $799.00
💰 Samsung Galaxy Price: $870.00
2 passed (37.3s)

---

## 🧰 Tech Stack

- [Playwright](https://playwright.dev/) — browser automation
- [Node.js](https://nodejs.org/) — runtime
- [Chromium](https://www.chromium.org/) — local browser
- [LambdaTest](https://www.lambdatest.com/) — cloud testing platform
