const H = require("./build.js");
const {
  Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  PageBreak, ImageRun, TableOfContents, VerticalAlign,
  NAVY, NAVY2, GOLD, GREY, LIGHT_GREY, TEXT, WHITE, TEAL,
  FONT_HEAD, FONT_BODY,
  heading, body, bullet, numbered, cellText, tableCell, kpiCard, calloutBox, statusBadge, sectionDivider,
} = H;

// ---------- TOC PAGE ----------
const tocPage = [
  new Paragraph({
    spacing: { after: 40 },
    children: [new TextRun({ text: "TABLE OF CONTENTS", font: FONT_BODY, size: 19, color: GOLD, bold: true, characterSpacing: 14 })],
  }),
  new Paragraph({
    spacing: { after: 300 },
    border: { bottom: { color: GOLD, space: 8, style: BorderStyle.SINGLE, size: 8 } },
    children: [new TextRun({ text: "Contents", font: FONT_HEAD, size: 40, color: NAVY, bold: true })],
  }),
  new TableOfContents("Contents", {
    hyperlink: true,
    headingStyleRange: "1-2",
  }),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- EXECUTIVE SUMMARY ----------
const execSummary = [
  heading("Executive Summary", HeadingLevel.HEADING_1, { underline: true }),
  body("Fiscal year 2026 marked a period of sustained, disciplined growth for NorthPeak Business Solutions. Revenue climbed to $8.4M on the strength of expanded regional coverage, improved customer retention, and continued investment in process automation. Operating profit grew faster than revenue, reflecting tighter cost discipline and a maturing operating model."),
  body("The organization enters 2027 with a healthier margin profile, a more diversified customer base, and a clear set of strategic priorities designed to compound this momentum over the next three fiscal years."),
  new Paragraph({ spacing: { before: 120, after: 160 }, children: [
    new TextRun({ text: "Key Performance Indicators — FY2026", font: FONT_HEAD, size: 24, color: NAVY, bold: true }),
  ]}),
  new Table({
    width: { size: 9800, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({ children: [
        kpiCard("Revenue", "$8.4M", "▲ +18.6% YoY", NAVY),
        kpiCard("Operating Profit", "$1.72M", "▲ +17.8% YoY", TEAL),
        kpiCard("Customer Retention", "91%", "▲ +3 pts YoY", NAVY),
        kpiCard("Customer Growth", "+24%", "New accounts added", GOLD),
      ]}),
    ],
  }),
  new Paragraph({ spacing: { before: 260 }, children: [] }),
  calloutBox("Key Insight", "Revenue growth was broad-based across all regions, but Europe and Asia-Pacific together contributed over 45% of net new revenue — validating the international expansion thesis set out in the 2025 strategic plan."),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- COMPANY OVERVIEW ----------
const companyOverview = [
  heading("Company Overview", HeadingLevel.HEADING_1, { underline: true }),
  new Table({
    width: { size: 9800, type: WidthType.DXA },
    columnWidths: [5800, 4000],
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({ children: [
        new TableCell({
          width: { size: 5800, type: WidthType.DXA },
          margins: { right: 300 },
          borders: { top:{style:BorderStyle.NONE},bottom:{style:BorderStyle.NONE},left:{style:BorderStyle.NONE},right:{style:BorderStyle.NONE} },
          children: [
            body("NorthPeak Business Solutions is a mid-market professional services and business technology firm that helps growing companies modernize operations, streamline reporting, and scale customer-facing functions. Founded on the principle that operational clarity drives commercial performance, NorthPeak partners with clients across retail, logistics, and professional services sectors."),
            body("Over the past three fiscal years, the company has transitioned from a regional consultancy into a multi-market operator with a growing base of enterprise accounts, while preserving the close, advisory relationship that has defined its client work since inception."),
          ],
        }),
        new TableCell({
          width: { size: 4000, type: WidthType.DXA },
          shading: { type: ShadingType.CLEAR, fill: "F5F6F9" },
          margins: { top: 200, bottom: 200, left: 240, right: 240 },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
            left: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
            right: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
          },
          children: [
            new Paragraph({ spacing: { after: 120 }, children: [
              new TextRun({ text: "KEY FACTS", font: FONT_BODY, size: 16, color: GOLD, bold: true, characterSpacing: 10 }),
            ]}),
            ...keyFactRow("Founded", "2016"),
            ...keyFactRow("Headquarters", "Zurich, Switzerland"),
            ...keyFactRow("Employees", "142"),
            ...keyFactRow("Markets Served", "5 regions"),
            ...keyFactRow("Active Clients", "216"),
            ...keyFactRow("Industry Focus", "Retail, Logistics, Professional Services"),
          ],
        }),
      ]}),
    ],
  }),
  new Paragraph({ children: [new PageBreak()] }),
];

function keyFactRow(label, value) {
  return [
    new Paragraph({
      spacing: { after: 10 },
      children: [new TextRun({ text: label, font: FONT_BODY, size: 16, color: GREY, bold: true })],
    }),
    new Paragraph({
      spacing: { after: 130 },
      children: [new TextRun({ text: value, font: FONT_BODY, size: 20, color: NAVY, bold: true })],
    }),
  ];
}

module.exports = { tocPage, execSummary, companyOverview };
