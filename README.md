# R24 Interactive Machine Learning Learning Lab

An interactive undergraduate web portal for exploring 12 core Machine Learning laboratory experiments through browser-based visual playgrounds, mathematical explanations, algorithm workflows, pseudocode, curated references, and knowledge checks.   

## Features

- **12 Interactive Experiment Playgrounds** — manipulate sliders, draw digits, drag query points, train a grid-world agent, and inspect live canvas visualizations and metrics directly in the browser.
- **Structured Learning Tabs** — each experiment includes:
  - **Interactive playground**
  - **Theory & mathematics**
  - **Algorithm & steps** (with pseudocode)
  - **Further learning** (datasets & external documentation)
  - **Quiz & viva** (interactive multiple-choice check + viva voce prompts)
- **Progress Tracking** — tracks completed experiments locally in the browser using `localStorage` (`r24InteractiveDone`).
- **Search & Responsive Layout** — filter experiments by title or algorithm, with a collapsible sidebar for smaller screens.

## Included Experiments

| # | Experiment | Algorithm / Topic |
|---|---|---|
| 01 | House Price Prediction | Linear Regression |
| 02 | Height / Weight Prediction | Simple Linear Regression |
| 03 | Handwritten Digit Recognition | KNN Classifier · Decision Tree Classifier · MNIST |
| 04 | Customer Segmentation | K-Means Clustering |
| 05 | Parkinson's Prediction | XGBoost Classifier |
| 06 | Wine Quality Prediction & Regression Model Comparison | Linear Regression · Decision Tree · Random Forest · Gradient Boosting |
| 07 | Email Spam Detection | Naive Bayes |
| 08 | Fraud Detection with Clustering | K-Means · Anomaly Analysis |
| 09 | Fake Restaurant Review Detection | Support Vector Machine · TF-IDF |
| 10 | Path Optimization with Q-Learning | Reinforcement Learning · Q-Learning |
| 11 | Product Recommendation System | Content-Based Filtering · Cosine Similarity |
| 12 | Movie Review Sentiment Analysis | NLP · TF-IDF · Naive Bayes |

> **Note:** Built-in playgrounds use transparent illustrative datasets or simplified teaching models running in the browser. They are intended for conceptual learning and are not a substitute for training models on the full prescribed datasets.

## Tech Stack

- **React 19**
- **Vite 6**
- **HTML5 Canvas** for interactive plots and digit drawing
- **Vanilla CSS** (`src/index.css`)

## Project Structure

```text
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── experiments.js      # Experiment metadata, pseudocode, Q-Learning grid & K-Means sample points
    ├── utils/
    │   └── canvas.js           # Shared canvas axis drawing helper
    └── components/
        ├── Sidebar.jsx
        ├── Topbar.jsx
        ├── Dashboard.jsx
        ├── ExperimentDetail.jsx
        ├── ProgressView.jsx
        └── demos/              # 12 interactive experiment components
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Local Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1: Vercel Dashboard (GitHub)
1. Open [vercel.com/new](https://vercel.com/new) and import this repository.
2. Keep the default **Root Directory** (`./`).
3. Vercel automatically detects `vercel.json` (`framework: "vite"`, build command `npm run build`, output directory `dist`).
4. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npx vercel --prod
```

## Learning Content Attribution

**© Learning content**  
**Dr. N. Sushma Rani**  
Dist. Assistant Professor, Data Engineering Department  
MVGRCE(A)  
Wipro Talent Next Certified Faculty · AWS Academy Educator

- [LinkedIn](https://www.linkedin.com/in/dr-n-sushma-rani-203262288/)
- [ORCID: 0009-0005-2325-7778](https://orcid.org/0009-0005-2325-7778)
