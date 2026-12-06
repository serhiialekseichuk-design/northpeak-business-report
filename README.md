# NorthPeak Business Performance Report · BusinessFlow

NorthPeak is a fictional company used to demonstrate automated business reporting. The 14-page sample combines an executive summary, financial and operating results, a strategic roadmap and an updateable table of contents.

- [Editable Word report](output/NorthPeak_Business_Performance_Report_2026.docx)
- [PDF preview](output/NorthPeak_Business_Performance_Report_2026.pdf)

## Preview

![NorthPeak report cover](screenshots/cover.jpg)

[Executive summary](screenshots/executive-summary.jpg) · [Financial performance](screenshots/financial-performance.jpg) · [Strategic roadmap](screenshots/roadmap.jpg)

## Build the Word report

Run the commands from the repository root. The sample was checked with Node.js 24, Python 3.14, NumPy 2.5.1, Matplotlib 3.11.1 and `docx` 9.6.1.

```bash
python -m pip install numpy==2.5.1 matplotlib==3.11.1
npm install --no-save docx@9.6.1
python scripts/make_charts.py
python scripts/make_cover.py
node scripts/assemble.js
```

The Python scripts create three charts and the cover artwork. The JavaScript entry point writes `NorthPeak_Business_Performance_Report_2026.docx` in the repository root.

Open the generated document in Microsoft Word and update the table of contents. Use **File → Save As → PDF** to make a PDF copy.

## Adapt the sample

Change the chart values in `scripts/make_charts.py` and keep the matching figures in the Word sections consistent. The layout and styles are in `scripts/build.js`, `scripts/index.js` and `scripts/assemble.js`.
