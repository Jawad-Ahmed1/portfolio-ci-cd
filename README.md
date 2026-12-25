# Jawad Ahmed Javed — Personal Portfolio Website

A modern personal portfolio website built with **React**, **Tailwind CSS**, and **Vite** for **Jawad Ahmed Javed** (AI/ML Engineer & Generative AI Specialist).

## 🚀 Key Highlights & Features

- **Dark, High-Tech Theme**: Elegant obsidian & slate palette (`#070a10`) with emerald (`#10b981`) and cyan (`#06b6d4`) neural accents.
- **Hero Section**:
  - Live animated cluster daemon telemetry preview.
  - Quick action buttons (Projects, Resume/CV, Contact).
  - Direct links to LinkedIn, GitHub, Email, and Phone.
  - Dynamic metrics ribbon.
- **Projects Showcase**:
  - **ComputeTorrent** (P2P Volunteer Computing Network for Distributed LLM Inference — Final Year Project).
  - **IntelliDocs** (Enterprise AI Knowledge Hub & RAG with FAISS and LangChain).
  - **Credit Card Fraud Detection** (Deep Neural Network Classifier in PyTorch for severe 99.8% : 0.2% class imbalance).
- **Interactive AI Architecture Lab**:
  - Live Prompt Slicer & Distributed Node Allocator simulator for ComputeTorrent (WS-RR, CC-BP algorithms, VeriLLM-inspired Merkle verification receipts).
  - FAISS Vector Similarity Search & Citation Grounding simulator for IntelliDocs.
  - Decision Threshold & Focal Loss interactive tuner for Fraud Detection.
- **Technical Proficiencies Matrix**:
  - Generative AI & LLMs, RAG & Vector Search, Machine Learning & Deep Learning, Full-Stack React Engineering, Databases & DevOps.
  - Live production code snippet viewer with one-click copy.
- **Experience & Credentials**:
  - React Developer Intern at Anene Enterprise LLC (July 2025 – November 2025).
  - BS Computer Science (7th Semester, Riphah International University, Lahore).
  - Verified Certifications (DataCamp Deep Learning with PyTorch, AWS Academy Cloud Foundations, Anene Enterprise LLC).
- **Interactive Resume Modal**:
  - Full CV view matching official document.
  - One-click print / PDF export support (`window.print()`).
  - Copy plaintext resume to clipboard.
- **Functional Contact Form**:
  - Input validation, email/phone one-click copy with toast notifications, direct mailto fallback, and LinkedIn integration.

## 💻 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```
The optimized bundle is output to the `dist/` directory.

## 🔄 CI/CD Pipeline (GitHub Actions & GitHub Pages)

![Portfolio pipeline](https://github.com/Jawad-Ahmed1/portfolio-ci-cd/actions/workflows/pages.yml/badge.svg)

- **Repository URL:** https://github.com/Jawad-Ahmed1/portfolio-ci-cd
- **Public Website URL:** https://jawad-ahmed1.github.io/portfolio-ci-cd/
- **Workflow File:** `.github/workflows/pages.yml`
- **AI Usage Log:** [AI-USAGE.md](./AI-USAGE.md)

### Local Verification Commands
```bash
npm ci
npm run check
npm run build
npm test
```

### How the Pipeline Works
- **CI triggers:** Runs on every `push` to `main`, every `pull_request` targeting `main`, and manual `workflow_dispatch`.
- **Checks performed:** Dependency install (`npm ci`), JS syntax check (`npm run check`), Vite production build (`npm run build`), and smoke tests (`npm test` validating metadata, required section IDs in React components, and built asset paths with `/portfolio-ci-cd/` base).
- **CD gate:** Only successful runs on `main` upload `dist/` as a Pages artifact and run the `deploy` job. Pull request runs validate code without publishing a preview site.
- **Check limitations:** Smoke tests verify metadata, section IDs, and local asset references in HTML; they do not perform full accessibility audits, E2E browser testing, or runtime JS error checks.
