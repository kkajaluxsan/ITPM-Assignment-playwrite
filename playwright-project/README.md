# IT3040 ITPM - Assignment 1 Option 2
## Playwright Automated Testing for PixelsSuite.com

### Project Overview

This project contains an automated test for the **Image Resizing** feature on [PixelsSuite.com](https://www.pixelssuite.com/). The test validates that the **preview functionality** works correctly when a valid PNG image is uploaded to the image resize tool.

### Feature Tested

| Feature | Test Type | Test Case ID |
|---------|-----------|-------------|
| Image Resizing - Preview | Positive (Functional) | Pos_Auto_001 |

### Test Scenario

**Pos_Auto_001: Upload valid PNG and verify preview displays on Image Resize page**

| Attribute | Detail |
|-----------|--------|
| **Input** | Valid PNG image file (800×600 pixels) |
| **Expected Output** | Image preview displays in the browser with resize dimension inputs visible |
| **Assumption** | PNG file is accepted by the system and preview renders within 10 seconds |

---

## Prerequisites

Before running the test, ensure the following are installed on your system:

- **Node.js** (version 16 or later) — [Download](https://nodejs.org/)
- **npm** (comes bundled with Node.js)
- **Git** (for cloning the repository) — [Download](https://git-scm.com/)

### Verify Installation

```bash
node --version    # Should output v16.x.x or later
npm --version     # Should output 8.x.x or later
```

---

## Setup Instructions

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd <repository-folder>
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

This downloads the Chromium browser binary required for testing.

---

## Running the Tests

### Run All Tests (Headless Mode)

```bash
npm test
```

### Run Tests in Headed Mode (See the Browser)

```bash
npm run test:headed
```

### Run Tests in Debug Mode (Step Through)

```bash
npm run test:debug
```

### View HTML Test Report

```bash
npm run report
```

---

## Project Structure

```
playwright-project/
├── tests/
│   └── image-resize-preview.spec.js   # Automated test script
├── test-data/
│   └── test-image.png                 # Test PNG image (800×600)
├── screenshots/                        # Screenshots captured during test runs
│   └── Pos_Auto_001_image_resize_preview.png
├── execution_results.csv               # CSV file with test execution results
├── playwright.config.js                # Playwright configuration
├── package.json                        # Node.js project configuration
├── .gitignore                          # Git ignore rules
└── README.md                           # This file
```

---

## Output Files

### execution_results.csv

After running the test, results are automatically saved to `execution_results.csv` with the following columns:

| Column | Description |
|--------|-------------|
| Test Case ID | Unique test identifier (e.g., Pos_Auto_001) |
| Feature Tested | The feature under test (Image Resizing) |
| Test Date | Date of test execution (YYYY-MM-DD) |
| Test Time | Time of test execution (HH:MM:SS) |
| Status | Pass or Fail |
| Screenshot Path | Relative path to the captured screenshot |
| Notes | Additional observations and details |

### Screenshots

Screenshots are automatically captured in the `screenshots/` directory, both on test pass and failure.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm install` fails | Ensure Node.js v16+ is installed. Try clearing npm cache: `npm cache clean --force` |
| Browser not found | Run `npx playwright install` to download browser binaries |
| Test times out | Check internet connection; pixelssuite.com must be accessible |
| File upload fails | Verify `test-data/test-image.png` exists and is a valid PNG file |

---

## Technology Stack

- **Runtime:** Node.js
- **Test Framework:** Playwright Test
- **Browser:** Chromium (headless by default)
- **Language:** JavaScript

---

## Author

IT3040 ITPM - Assignment 1 Option 2
