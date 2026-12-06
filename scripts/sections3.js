const H = require("./build.js");
const {
  Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  PageBreak, VerticalAlign,
  NAVY, NAVY2, GOLD, GREY, LIGHT_GREY, TEXT, WHITE, TEAL,
  FONT_HEAD, FONT_BODY,
  heading, body, bullet, numbered, cellText, tableCell, kpiCard, calloutBox, statusBadge, sectionDivider,
} = H;
const { dataTable } = require("./sections2.js");

// ---------- OPERATIONAL PERFORMANCE ----------
function statusCell(text, width, fill) {
  const color = H.statusBadge(text);
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill },
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 90, bottom: 90, left: 120, right: 120 },
    children: [new Paragraph({ children: [
      new TextRun({ text: "● ", font: FONT_BODY, size: 18, color, bold: true }),
      new TextRun({ text, font: FONT_BODY, size: 18, color: TEXT, bold: true }),
    ]})],
  });
}

function opTable() {
  const widths = [3000, 1900, 1900, 2400];
  const headers = ["Metric", "Target", "Actual", "Status"];
  const rows = [
    ["Order Processing Time", "< 24 hrs", "19.4 hrs", "Exceeded"],
    ["Customer Response Time", "< 4 hrs", "3.6 hrs", "On Target"],
    ["Delivery Accuracy", "98.5%", "98.9%", "Exceeded"],
    ["Automation Rate", "60%", "54%", "At Risk"],
    ["Data Quality Score", "95%", "96.2%", "On Target"],
  ];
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
    children: [
      new TableCell({ width: { size: widths[0], type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: ri%2===0?WHITE:"F5F6F9" }, verticalAlign: VerticalAlign.CENTER, margins:{top:90,bottom:90,left:120,right:120}, children:[new Paragraph({children:[new TextRun({text:r[0],font:FONT_BODY,size:18,color:TEXT})]})] }),
      new TableCell({ width: { size: widths[1], type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: ri%2===0?WHITE:"F5F6F9" }, verticalAlign: VerticalAlign.CENTER, margins:{top:90,bottom:90,left:120,right:120}, children:[new Paragraph({children:[new TextRun({text:r[1],font:FONT_BODY,size:18,color:TEXT})]})] }),
      new TableCell({ width: { size: widths[2], type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: ri%2===0?WHITE:"F5F6F9" }, verticalAlign: VerticalAlign.CENTER, margins:{top:90,bottom:90,left:120,right:120}, children:[new Paragraph({children:[new TextRun({text:r[2],font:FONT_BODY,size:18,color:TEXT,bold:true})]})] }),
      statusCell(r[3], widths[3], ri%2===0?WHITE:"F5F6F9"),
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

const operationalPerformance = [
  heading("Operational Performance", HeadingLevel.HEADING_1, { underline: true }),
  body("Operational KPIs remained strong across FY2026, with delivery accuracy and order processing time both exceeding target. Automation rate is the one metric trailing plan, reflecting a delayed rollout of the second-phase workflow automation tooling — now scheduled for completion in Q2 FY2027."),
  new Paragraph({ spacing: { before: 160, after: 160 }, children: [] }),
  opTable(),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- STRATEGIC PRIORITIES ----------
const priorities = [
  { n: "01", title: "Process Automation", text: "Complete phase-two rollout of workflow automation across reporting and order management to lift automation rate from 54% to a 70% target." },
  { n: "02", title: "Data-Driven Decision Making", text: "Expand the analytics team and standardize KPI dashboards across all business units to shorten the decision cycle for regional leaders." },
  { n: "03", title: "Customer Retention", text: "Deepen enterprise account management with dedicated success managers, targeting retention above 93% by year-end 2027." },
  { n: "04", title: "Operational Efficiency", text: "Streamline delivery workflows to reduce average order processing time below 18 hours while maintaining accuracy above 98.5%." },
  { n: "05", title: "International Expansion", text: "Establish a formal go-to-market presence in two new European markets, building on the momentum from FY2026 regional growth." },
];

function priorityRow(p) {
  return new Table({
    width: { size: 9800, type: WidthType.DXA },
    columnWidths: [1200, 8600],
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({ children: [
      new TableCell({
        width: { size: 1200, type: WidthType.DXA },
        verticalAlign: VerticalAlign.CENTER,
        borders: { top:{style:BorderStyle.NONE},bottom:{style:BorderStyle.NONE},left:{style:BorderStyle.NONE},right:{style:BorderStyle.NONE} },
        margins: { top: 160, bottom: 160 },
        children: [new Paragraph({ children: [new TextRun({ text: p.n, font: FONT_HEAD, size: 40, color: GOLD, bold: true })] })],
      }),
      new TableCell({
        width: { size: 8600, type: WidthType.DXA },
        verticalAlign: VerticalAlign.CENTER,
        borders: { top:{style:BorderStyle.NONE},bottom:{style:BorderStyle.NONE},left:{style:BorderStyle.NONE},right:{style:BorderStyle.NONE} },
        margins: { top: 160, bottom: 160, left: 200 },
        children: [
          new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: p.title, font: FONT_HEAD, size: 24, color: NAVY, bold: true })] }),
          new Paragraph({ children: [new TextRun({ text: p.text, font: FONT_BODY, size: 20, color: TEXT })] }),
        ],
      }),
    ]})],
  });
}

const strategicPriorities = [
  heading("2026 Strategic Priorities", HeadingLevel.HEADING_1, { underline: true }),
  body("Five priorities anchor NorthPeak's strategy through FY2027, each directly tied to the performance drivers identified in this report."),
  new Paragraph({ spacing: { before: 100 }, children: [] }),
  ...priorities.map(priorityRow).flatMap((t, i) => i < priorities.length - 1 ? [t, new Paragraph({ spacing: { after: 200 }, children: [] })] : [t]),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---------- ROADMAP ----------
function roadmapQuarter(q, title, items) {
  return new TableCell({
    width: { size: 2450, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill: "F5F6F9" },
    margins: { top: 200, bottom: 200, left: 180, right: 180 },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 16, color: GOLD },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      left: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      right: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
    },
    children: [
      new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: q, font: FONT_BODY, size: 16, color: GOLD, bold: true, characterSpacing: 8 })] }),
      new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: title, font: FONT_HEAD, size: 20, color: NAVY, bold: true })] }),
      ...items.map(it => new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "— " + it, font: FONT_BODY, size: 16, color: TEXT })] })),
    ],
  });
}

const roadmap = [
  heading("2027 Strategic Roadmap", HeadingLevel.HEADING_1, { underline: true }),
  body("The roadmap below sequences NorthPeak's five strategic priorities into a 12-month execution plan, moving from foundational automation work in H1 to market expansion in H2."),
  new Paragraph({ spacing: { before: 160, after: 160 }, children: [] }),
  new Table({
    width: { size: 9800, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
    },
    rows: [new TableRow({ children: [
      roadmapQuarter("Q1", "Foundation", ["Pilot automation phase two", "Deploy unified KPI dashboards", "Hire regional success managers"]),
      roadmapQuarter("Q2", "Acceleration", ["Complete phase two and target 70% automation", "Launch enterprise retention program", "Finalize EU market entry plan"]),
      roadmapQuarter("Q3", "Expansion", ["Open two new European markets", "Scale Automation Solutions line", "Mid-year performance review"]),
      roadmapQuarter("Q4", "Consolidation", ["Retention target review (93%)", "FY2028 budget planning", "Annual strategy refresh"]),
    ]})],
  }),
  new Paragraph({ children: [new PageBreak()] }),
];

module.exports = { operationalPerformance, strategicPriorities, roadmap };
