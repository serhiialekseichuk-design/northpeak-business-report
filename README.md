# NorthPeak Business Performance Report — Automated Word Report Generation

A fully custom, 14-page corporate business report generated **programmatically** in Microsoft Word (.docx) for a fictional company, *NorthPeak Business Solutions*. Built to demonstrate advanced Word document automation, business reporting, and professional document design skills for freelance client work (Upwork / Fiverr).

Unlike a hand-built Word document, this report is generated entirely from code — headings, tables, charts, KPI cards, and layout are all produced by a Node.js script using the [`docx`](https://www.npmjs.com/package/docx) library, with supporting charts rendered in Python (`matplotlib`). This makes the report **fully reproducible and easy to re-brand**: swap the data, re-run the script, get a new report.

## What this demonstrates

- Programmatic generation of professional Word documents (Node.js + `docx`)
- Business report structure: executive summary, financials, sales, customer analytics, operations, strategy, risk
- Automated Table of Contents driven by Word heading styles
- Custom KPI cards, callout boxes, and status-badge tables
- High-resolution chart embedding, print-ready visualizations
- Consistent headers, footers, automatic page numbering, section breaks
- Editable document structure — text, tables, styles, headings, and layout remain editable; charts are embedded as images

## Preview

| Cover | Executive Summary |
|---|---|
| ![Cover](screenshots/cover.jpg) | ![Executive Summary](screenshots/executive-summary.jpg) |

| Financial Performance | Strategic Roadmap |
|---|---|
| ![Financial Performance](screenshots/financial-performance.jpg) | ![Roadmap](screenshots/roadmap.jpg) |

## Project structure

```
northpeak-business-report/
├── README.md
├── output/
│   └── NorthPeak_Business_Performance_Report_2026.docx   ← final deliverable
├── scripts/
│   ├── make_charts.py       ← generates the data charts (matplotlib)
│   ├── make_cover.py        ← generates the cover accent graphic
│   ├── build.js             ← shared style/component helpers (colors, KPI cards, tables)
│   ├── index.js             ← cover page + header/footer definitions
│   ├── sections1.js         ← TOC, Executive Summary, Company Overview
│   ├── sections2.js         ← Financial, Sales, Customer Analytics
│   ├── sections3.js         ← Operational Performance, Strategic Priorities, Roadmap
│   ├── sections4.js         ← Risks, Conclusion, Design Features, Final page
│   └── assemble.js          ← main entry point — builds the final .docx
└── screenshots/
    ├── cover.jpg
    ├── executive-summary.jpg
    ├── financial-performance.jpg
    └── roadmap.jpg
```

## How to run it yourself

```bash
# 1. Generate the charts and cover graphic
python3 scripts/make_charts.py
python3 scripts/make_cover.py

# 2. Install dependencies
npm install docx

# 3. Build the Word document
node scripts/assemble.js

# → outputs NorthPeak_Business_Performance_Report_2026.docx
```

## Tech stack

- **Node.js** + [`docx`](https://www.npmjs.com/package/docx) — document structure, styles, tables, TOC
- **Python** + `matplotlib` — data visualization / chart generation
- **LibreOffice** (headless) — used only for QA rendering to PDF/JPEG during development

## License / usage

This is a portfolio demonstration project using entirely fictional company data. Feel free to use the code structure as a starting point for your own automated reporting projects.

---

**Author:** Serhii — Data & Document Automation Specialist | Excel, SQL, Power BI & Python.
Available for custom Word/Excel/PDF report automation projects on [Upwork] and [Fiverr].
