const H = require("./build.js");
const {
  Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  PageBreak, ImageRun, VerticalAlign,
  NAVY, NAVY2, GOLD, GREY, LIGHT_GREY, TEXT, WHITE, TEAL,
  FONT_HEAD, FONT_BODY,
  heading, body, bullet, numbered, cellText, tableCell, kpiCard, calloutBox, statusBadge, sectionDivider,
} = H;
const fs = require("fs");

function dataTable(headers, rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: NAVY },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: h, font: FONT_BODY, size: 18, color: WHITE, bold: true })] })],
    })),
  });
  const bodyRows = rows.map((r, ri) => new TableRow({
    children: r.map((cellVal, ci) => new TableCell({
      width: { size: widths[ci], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: ri % 2 === 0 ? WHITE : "F5F6F9" },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 90, bottom: 90, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: String(cellVal), font: FONT_BODY, size: 18, color: TEXT })] })],
    })),
  }));
  return new Table({
    width: { size: total, type: WidthType.DXA },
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

// ---------- FINANCIAL PERFORMANCE ----------
const financialPerformance = [
  heading("Financial Performance", HeadingLevel.HEADING_1, { underline: true }),
  body("NorthPeak has delivered five consecutive years of double-digit revenue growth, supported by expanding margins as the business scales its delivery model and automates lower-value operational work."),
  dataTable(
    ["Year", "Revenue", "Expenses", "Profit", "Growth"],
    [
      ["2022", "$5.10M", "$4.38M", "$0.72M", "—"],
      ["2023", "$6.00M", "$5.05M", "$0.95M", "+17.6%"],
      ["2024", "$6.90M", "$5.69M", "$1.21M", "+15.0%"],
      ["2025", "$7.40M", "$5.94M", "$1.46M", "+7.2%"],
      ["2026", "$8.40M", "$6.68M", "$1.72M", "+13.5%"],
    ],
    [1650, 2400, 2400, 2200, 1750]
  ),
  new Paragraph({ spacing: { before: 320, after: 140 }, children: [] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new ImageRun({ data: fs.readFileSync("chart_revenue_profit.png"), type: "png", transformation: { width: 560, height: 280 } })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 80, after: 260 },
    children: [new TextRun({ text: "Figure 1 — Revenue and operating profit trend, FY2022–FY2026", font: FONT_BODY, size: 16, color: GREY, italics: true })],
  }),
  calloutBox("Key Insight", "Operating margin expanded from 14.1% in FY2022 to 20.5% in FY2026, driven by automation of manual reporting workflows and a higher mix of recurring enterprise contracts."),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- SALES PERFORMANCE ----------
const salesPerformance = [
  heading("Sales Performance", HeadingLevel.HEADING_1, { underline: true }),
  body("Regional diversification continued to be a core growth driver in FY2026. North America remains the largest market, but Europe and Asia-Pacific posted the fastest year-over-year growth, each expanding client rosters by more than 20%."),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 120 },
    children: [new ImageRun({ data: fs.readFileSync("chart_sales_region.png"), type: "png", transformation: { width: 560, height: 265 } })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { before: 80, after: 300 },
    children: [new TextRun({ text: "Figure 2 — Sales by region, FY2026", font: FONT_BODY, size: 16, color: GREY, italics: true })],
  }),
  new Paragraph({ spacing: { before: 100, after: 140 }, children: [
    new TextRun({ text: "Sales by Product Category", font: FONT_HEAD, size: 24, color: NAVY, bold: true }),
  ]}),
  dataTable(
    ["Category", "Revenue", "Share of Total", "YoY Growth"],
    [
      ["Advisory & Consulting", "$3.36M", "40%", "+11.4%"],
      ["Managed Reporting", "$2.52M", "30%", "+19.8%"],
      ["Automation Solutions", "$1.68M", "20%", "+28.3%"],
      ["Training & Enablement", "$0.84M", "10%", "+9.6%"],
    ],
    [3600, 2200, 2200, 2200]
  ),
  new Paragraph({ spacing: { before: 260 }, children: [] }),
  calloutBox("Best Performing Segment", "Automation Solutions was the fastest-growing product category for the second consecutive year, reflecting strong client demand for reporting and workflow automation — directly aligned with NorthPeak's 2026 strategic priorities."),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- CUSTOMER ANALYTICS ----------
const customerAnalytics = [
  heading("Customer Analytics", HeadingLevel.HEADING_1, { underline: true }),
  body("NorthPeak's customer base grew 24% in FY2026, with retention improving to 91% — the highest level in company history. Growth was driven both by new-logo acquisition and by an expanding footprint of enterprise accounts."),
  new Table({
    width: { size: 9800, type: WidthType.DXA },
    columnWidths: [5400, 4400],
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({ children: [
      new TableCell({
        width: { size: 5400, type: WidthType.DXA },
        borders: { top:{style:BorderStyle.NONE},bottom:{style:BorderStyle.NONE},left:{style:BorderStyle.NONE},right:{style:BorderStyle.NONE} },
        verticalAlign: VerticalAlign.CENTER,
        margins: { right: 200 },
        children: [
          new Paragraph({ spacing: { after: 140 }, children: [
            new TextRun({ text: "Customer Segmentation", font: FONT_HEAD, size: 24, color: NAVY, bold: true }),
          ]}),
          body("Returning customers continue to anchor the revenue base, while enterprise accounts — though smaller in number — now represent a growing share of total contract value, reflecting NorthPeak's move upmarket."),
          new Paragraph({ spacing: { before: 120 }, children: [
            new TextRun({ text: "Customer Satisfaction (CSAT)", font: FONT_HEAD, size: 20, color: NAVY, bold: true }),
          ]}),
          body("4.6 / 5.0 average score across 340 client surveys conducted in FY2026, up from 4.4 in FY2025."),
        ],
      }),
      new TableCell({
        width: { size: 4400, type: WidthType.DXA },
        borders: { top:{style:BorderStyle.NONE},bottom:{style:BorderStyle.NONE},left:{style:BorderStyle.NONE},right:{style:BorderStyle.NONE} },
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new ImageRun({ data: fs.readFileSync("chart_customer_segments.png"), type: "png", transformation: { width: 270, height: 195 } })],
        })],
      }),
    ]})],
  }),
  new Paragraph({ spacing: { before: 280 }, children: [] }),
  calloutBox("Key Insight", "New customer acquisition accelerated in H2 FY2026 following the launch of the Automation Solutions line, while retention gains were concentrated among enterprise accounts on multi-year contracts."),
  new Paragraph({ children: [new PageBreak()] }),
];

module.exports = { financialPerformance, salesPerformance, customerAnalytics, dataTable };
