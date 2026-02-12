# 🎓 GPA Calculator Pro

A modern, precision-focused GPA Calculator built with **React** and **Tailwind CSS**. Designed for accuracy and aesthetics, offering a premium "Compact Glass" user interface.

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![React](https://img.shields.io/badge/React-18-61DAFB.svg?style=flat&logo=react) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-38B2AC.svg?style=flat&logo=tailwind-css)

## ✨ Features

- **🎯 Dual Calculation Modes**:
  - **By Grade**: Classic letter grade selection (A+, A, A-, etc.) mapped to a precise median scale.
  - **By Marks**: Advanced linear derivation formula `GPA = 1.0 + (Marks - 50) * 0.1` for exact score tracking.

- **💎 Compact Glass Design**:
  - Professional "Glassmorphism" aesthetic with frosted backgrounds.
  - Compact layout optimized for information density without clutter.
  - Dynamic gradient summary cards that respond to GPA performance.

- **📱 Fully Responsive**:
  - "Stacked" layout for mobile devices ensures easy data entry on small screens.
  - Adaptive inputs and controls for touch interfaces.

- **⚡ Real-time Computing**:
  - GPA and Total Credits update instantly as you type.

## 🛠️ Tech Stack

- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS v4 (@tailwindcss/vite)
- **Icons**: Heroicons (SVG)
- **Typography**: Inter (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/gpacalculator.git
   cd gpacalculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📐 Grading Scale & Logic

### Marks Mode Formula
For precise marks calculation, we utilize a linear interpolation:
- **Marks ≥ 80**: 4.0 GPA
- **Marks 50 - 79**: `1.0 + (Mark - 50) × 0.1`
  - *Example: 65 Marks = 1.0 + (15 × 0.1) = 2.5 GPA*
- **Marks < 50**: 0.0 GPA

### Grade Mode Scale
| Grade | Points |
|-------|--------|
| A+ / A | 4.00 |
| A- | 3.85 |
| B+ | 3.55 |
| B | 3.15 |
| B- | 2.85 |
| C+ | 2.55 |
| C | 2.15 |
| C- | 1.85 |
| D+ | 1.55 |
| D | 1.15 |
| F | 0.00 |

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---
*Designed with precision for students.*
