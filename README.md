# NorthPeak Business Performance Report

## Project Overview

NorthPeak is a fictional business used to demonstrate automated reporting. The project turns sample financial, customer and operating figures into an editable report for a management or operations team.

[Download the editable Word report](output/NorthPeak_Business_Performance_Report_2026.docx) · [Open the PDF preview](output/NorthPeak_Business_Performance_Report_2026.pdf)

## Technologies

Python with Matplotlib and NumPy generates the charts and cover artwork. Node.js with the `docx` library assembles the Word report. The published PDF was exported with Microsoft Word after updating the table of contents.

## Inputs and Outputs

- [The Python chart script](scripts/make_charts.py) uses fictional revenue, regional sales and customer metrics. The report's figures, narrative and tables are in the [Word sections](scripts/).
- The generator writes an editable DOCX with headings, a table of contents, **19 Word table elements** and **4 embedded images**. The table count includes tables used for layout.
- The provided Word layout and PDF each span **14 A4 pages** in the checked Microsoft Word rendering. The PDF preserves the layout for sharing.

## Business Value

The generator provides a repeatable starting point for assembling management reports. The editable DOCX lets a team revise figures, narrative and tables before exporting a delivery copy.

## How to Run

Use Python 3.12 or later and Node.js 24 (the major version used in verification). Run these commands from the repository root. Use a Python virtual environment for the Python dependencies.

```bash
python -m pip install -r requirements.txt
npm ci
python scripts/make_charts.py
python scripts/make_cover.py
npm run build:word
```

Open `NorthPeak_Business_Performance_Report_2026.docx` in Word. On the contents page, select **Update Table → Update entire table**. Export a PDF using **File → Save As → PDF**. The supplied example files in `output/` are ready to open.

## Screenshots

![Cover page of the NorthPeak sample report](screenshots/cover.jpg)

[Executive summary](screenshots/executive-summary.jpg) · [Financial performance](screenshots/financial-performance.jpg) · [Strategic roadmap](screenshots/roadmap.jpg)

## Limitations

The report uses fictional sample inputs embedded in the source files. When adapting the demonstration, update the chart inputs and the matching Word tables and narrative together. Word fields and pagination depend on the renderer and available fonts.
