const H = require("./build.js");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  Header, Footer, PageNumber, PageBreak, ImageRun, TableOfContents,
  SectionType, VerticalAlign, Tab, TabStopType, TabStopPosition,
  ExternalHyperlink, LevelFormat, convertInchesToTwip, PositionalTab,
  PositionalTabAlignment, PositionalTabLeader, NumberFormat,
  NAVY, NAVY2, GOLD, GREY, LIGHT_GREY, TEXT, WHITE, TEAL,
  FONT_HEAD, FONT_BODY,
  heading, body, bullet, numbered, cellText, tableCell, kpiCard, calloutBox, statusBadge, sectionDivider,
} = H;
const fs = require("fs");

const PAGE_W = 11906; // A4 width twips
const PAGE_H = 16838; // A4 height twips

// ============================================================
// COVER PAGE
// ============================================================
const coverImage = fs.readFileSync("cover_panel.png");

const coverTable = new Table({
  width: { size: PAGE_W, type: WidthType.DXA },
  borders: {
    top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
    left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
    insideHorizontal: { style: BorderStyle.NONE }, insideVertical: { style: BorderStyle.NONE },
  },
  rows: [
    new TableRow({
      // Word places the section-break paragraph after this table on the cover.
      height: { value: PAGE_H - 1600, rule: "atLeast" },
      children: [
        new TableCell({
          width: { size: 2600, type: WidthType.DXA },
          margins: { top: 0, bottom: 0, left: 0, right: 0 },
          children: [
            new Paragraph({
              children: [
                new ImageRun({
                  data: coverImage,
                  type: "png",
                  transformation: { width: 131, height: 842 },
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: PAGE_W - 2600, type: WidthType.DXA },
          margins: { top: 0, bottom: 0, left: 600, right: 600 },
          verticalAlign: VerticalAlign.CENTER,
          children: [
            new Paragraph({ spacing: { after: 900 }, children: [
              new TextRun({ text: "NORTHPEAK BUSINESS SOLUTIONS", font: FONT_BODY, size: 19, color: GOLD, bold: true, characterSpacing: 22 }),
            ]}),
            new Paragraph({ spacing: { after: 60 }, children: [
              new TextRun({ text: "2026 Business Performance", font: FONT_HEAD, size: 56, color: NAVY, bold: true }),
            ]}),
            new Paragraph({ spacing: { after: 420 }, children: [
              new TextRun({ text: "& Strategic Growth Report", font: FONT_HEAD, size: 56, color: NAVY, bold: true }),
            ]}),
            new Paragraph({
              spacing: { after: 900 },
              border: { top: { color: GOLD, space: 10, style: BorderStyle.SINGLE, size: 6 } },
              children: [
                new TextRun({ text: "An in-depth review of financial performance, customer growth, and strategic priorities across fiscal year 2026.", font: FONT_BODY, size: 22, color: GREY, italics: true }),
              ],
            }),
            new Paragraph({ children: [
              new TextRun({ text: "PREPARED BY THE OFFICE OF STRATEGY & FINANCE", font: FONT_BODY, size: 16, color: GREY, bold: true, characterSpacing: 10 }),
            ]}),
            new Paragraph({ children: [
              new TextRun({ text: "FISCAL YEAR 2026", font: FONT_BODY, size: 16, color: GREY, bold: true, characterSpacing: 10 }),
            ]}),
          ],
        }),
      ],
    }),
  ],
});

// ============================================================
// HEADER / FOOTER (for main section)
// ============================================================
const mainHeader = new Header({
  children: [
    new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
      border: { bottom: { color: LIGHT_GREY, space: 6, style: BorderStyle.SINGLE, size: 4 } },
      children: [
        new TextRun({ text: "NORTHPEAK BUSINESS SOLUTIONS", font: FONT_BODY, size: 15, color: NAVY, bold: true, characterSpacing: 8 }),
        new TextRun({ text: "\t2026 Business Performance & Strategic Growth Report", font: FONT_BODY, size: 15, color: GREY }),
      ],
    }),
  ],
});

const mainFooter = new Footer({
  children: [
    new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
      border: { top: { color: LIGHT_GREY, space: 6, style: BorderStyle.SINGLE, size: 4 } },
      children: [
        new TextRun({ text: "© 2026 NorthPeak Business Solutions", font: FONT_BODY, size: 15, color: GREY }),
        new TextRun({ text: "\tPage ", font: FONT_BODY, size: 15, color: GREY }),
        new TextRun({ children: [PageNumber.CURRENT], font: FONT_BODY, size: 15, color: GREY }),
        new TextRun({ text: " of ", font: FONT_BODY, size: 15, color: GREY }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT_BODY, size: 15, color: GREY }),
      ],
    }),
  ],
});

const blankFooter = new Footer({ children: [new Paragraph({ children: [] })] });
const blankHeader = new Header({ children: [new Paragraph({ children: [] })] });

module.exports = {
  coverTable, mainHeader, mainFooter, blankFooter, blankHeader, PAGE_W, PAGE_H,
};
