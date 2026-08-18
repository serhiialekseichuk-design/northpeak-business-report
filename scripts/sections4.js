const H = require("./build.js");
const {
  Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  PageBreak, VerticalAlign, ImageRun,
  NAVY, NAVY2, GOLD, GREY, LIGHT_GREY, TEXT, WHITE, TEAL,
  FONT_HEAD, FONT_BODY,
  heading, body, bullet, numbered, cellText, tableCell, kpiCard, calloutBox, statusBadge, sectionDivider,
} = H;
const fs = require("fs");

// ---------- RISKS & RECOMMENDATIONS ----------
function priorityTag(text) {
  const map = { "High": "B0392F", "Medium": "B0842F", "Low": "6B7280" };
  return map[text] || GREY;
}

function risksTable() {
  const widths = [2600, 3000, 1400, 2800];
  const headers = ["Risk", "Business Impact", "Priority", "Recommended Action"];
  const rows = [
    ["Automation rollout delays", "Slower margin expansion; missed FY2027 efficiency targets", "High", "Add dedicated automation PM; re-baseline Q2 milestones"],
    ["Customer concentration in NA", "Revenue exposure to a single region's economic cycle", "Medium", "Accelerate EU/APAC expansion per strategic roadmap"],
    ["Key talent attrition", "Loss of institutional knowledge in delivery teams", "Medium", "Expand retention incentives; formalize succession planning"],
    ["Vendor / tooling dependency", "Automation stack relies on a small number of vendors", "Medium", "Qualify secondary vendors for critical workflow tools"],
    ["Cybersecurity exposure", "Growing data volume increases breach impact", "High", "Complete SOC 2 Type II audit; expand security headcount"],
    ["FX volatility", "Margin compression on European contracts", "Low", "Increase use of forward contracts for major currency pairs"],
  ];
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: NAVY },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: h, font: FONT_BODY, size: 17, color: WHITE, bold: true })] })],
    })),
  });
  const bodyRows = rows.map((r, ri) => new TableRow({
    children: [
      new TableCell({ width:{size:widths[0],type:WidthType.DXA}, shading:{type:ShadingType.CLEAR,fill:ri%2===0?WHITE:"F5F6F9"}, verticalAlign:VerticalAlign.CENTER, margins:{top:90,bottom:90,left:120,right:120}, children:[new Paragraph({children:[new TextRun({text:r[0],font:FONT_BODY,size:17,color:TEXT,bold:true})]})] }),
      new TableCell({ width:{size:widths[1],type:WidthType.DXA}, shading:{type:ShadingType.CLEAR,fill:ri%2===0?WHITE:"F5F6F9"}, verticalAlign:VerticalAlign.CENTER, margins:{top:90,bottom:90,left:120,right:120}, children:[new Paragraph({children:[new TextRun({text:r[1],font:FONT_BODY,size:17,color:TEXT})]})] }),
      new TableCell({ width:{size:widths[2],type:WidthType.DXA}, shading:{type:ShadingType.CLEAR,fill:ri%2===0?WHITE:"F5F6F9"}, verticalAlign:VerticalAlign.CENTER, margins:{top:90,bottom:90,left:120,right:120}, children:[new Paragraph({children:[new TextRun({text:"● ", font:FONT_BODY,size:17,color:priorityTag(r[2]),bold:true}),new TextRun({text:r[2],font:FONT_BODY,size:17,color:TEXT,bold:true})]})] }),
      new TableCell({ width:{size:widths[3],type:WidthType.DXA}, shading:{type:ShadingType.CLEAR,fill:ri%2===0?WHITE:"F5F6F9"}, verticalAlign:VerticalAlign.CENTER, margins:{top:90,bottom:90,left:120,right:120}, children:[new Paragraph({children:[new TextRun({text:r[3],font:FONT_BODY,size:17,color:TEXT})]})] }),
    ],
  }));
  return new Table({
    width: { size: widths.reduce((a,b)=>a+b,0), type: WidthType.DXA },
    columnWidths: widths,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      left: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      right: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: LIGHT_GREY },
      insideVertical: { style: BorderStyle.SINGLE, size: 2, color: LIGHT_GREY },
    },
    rows: [headerRow, ...bodyRows],
  });
}

const risks = [
  heading("Risks & Recommendations", HeadingLevel.HEADING_1, { underline: true }),
  body("The following risks represent the most material considerations for NorthPeak's leadership team heading into FY2027, along with recommended mitigating actions."),
  new Paragraph({ spacing: { before: 140, after: 140 }, children: [] }),
  risksTable(),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- CONCLUSION ----------
const conclusion = [
  heading("Conclusion", HeadingLevel.HEADING_1, { underline: true }),
  body("FY2026 was a year of disciplined, profitable growth for NorthPeak Business Solutions. Revenue and operating profit both grew at double-digit rates, customer retention reached a company record, and the organization's regional footprint diversified meaningfully."),
  body("The five strategic priorities outlined in this report — process automation, data-driven decision making, customer retention, operational efficiency, and international expansion — build directly on FY2026's momentum. Execution risk remains manageable, provided the automation rollout and talent retention plans are resourced on schedule."),
  body("With a clear roadmap, a strengthening balance sheet, and an increasingly diversified customer base, NorthPeak is well positioned to sustain its growth trajectory through FY2027 and beyond."),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- DOCUMENT DESIGN FEATURES (portfolio page) ----------
const designFeatures = [
  new Paragraph({
    spacing: { after: 40 },
    children: [new TextRun({ text: "PORTFOLIO NOTE", font: FONT_BODY, size: 17, color: GOLD, bold: true, characterSpacing: 12 })],
  }),
  new Paragraph({
    spacing: { after: 300 },
    border: { bottom: { color: GOLD, space: 8, style: BorderStyle.SINGLE, size: 8 } },
    children: [new TextRun({ text: "Document Design Features", font: FONT_HEAD, size: 34, color: NAVY, bold: true })],
  }),
  body("This report was built entirely in Microsoft Word to demonstrate professional document design, business reporting, and formatting skills for client work."),
  new Paragraph({ spacing: { before: 200 }, children: [] }),
  ...[
    "Professional Word formatting with a consistent, premium visual system",
    "Automated, clickable Table of Contents generated from heading styles",
    "Custom heading and paragraph styles throughout",
    "Business-grade data tables with header shading and zebra striping",
    "Charts and data visualization embedded as native, print-ready graphics",
    "Custom headers and footers with automatic page numbering",
    "Section management with distinct cover, body, and closing sections",
    "Executive report design patterns: KPI cards, callout boxes, status badges",
    "Fully editable Microsoft Word document — no flattened images or text",
  ].map(t => bullet(t)),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- FINAL / THANK YOU PAGE ----------
const finalImage = fs.readFileSync("cover_panel.png");
const finalPage = [
  new Table({
    width: { size: 9800, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({ height: { value: 6800, rule: "atLeast" }, children: [
      new TableCell({
        width: { size: 9800, type: WidthType.DXA },
        verticalAlign: VerticalAlign.CENTER,
        borders: { top:{style:BorderStyle.NONE},bottom:{style:BorderStyle.NONE},left:{style:BorderStyle.NONE},right:{style:BorderStyle.NONE} },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER, spacing: { after: 200 },
            border: { bottom: { color: GOLD, space: 14, style: BorderStyle.SINGLE, size: 8 } },
            children: [new TextRun({ text: "THANK YOU", font: FONT_HEAD, size: 52, color: NAVY, bold: true, characterSpacing: 12 })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER, spacing: { before: 260, after: 40 },
            children: [new TextRun({ text: "NorthPeak Business Solutions", font: FONT_HEAD, size: 26, color: NAVY, bold: true })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: "2026 Business Performance & Strategic Growth Report", font: FONT_BODY, size: 19, color: GREY, italics: true })],
          }),
        ],
      }),
    ]})],
  }),
];

module.exports = { risks, conclusion, designFeatures, finalPage };
