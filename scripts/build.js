const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  Header, Footer, PageNumber, PageBreak, ImageRun, TableOfContents,
  SectionType, VerticalAlign, Tab, TabStopType, TabStopPosition,
  ExternalHyperlink, LevelFormat, convertInchesToTwip, PositionalTab,
  PositionalTabAlignment, PositionalTabLeader, NumberFormat
} = require("docx");
const fs = require("fs");

// ---------- Palette ----------
const NAVY = "1B2A4A";
const NAVY2 = "243863";
const GOLD = "B08D4F";
const GREY = "6B7280";
const LIGHT_GREY = "E7E9EE";
const TEXT = "2B2F38";
const WHITE = "FFFFFF";
const TEAL = "2F6F6B";

const FONT_HEAD = "Georgia";
const FONT_BODY = "Calibri";

// ---------- Helpers ----------
function heading(text, level, opts = {}) {
  return new Paragraph({
    heading: level,
    spacing: { before: 320, after: 160 },
    children: [
      new TextRun({
        text, bold: true, font: FONT_HEAD,
        color: opts.color || NAVY,
        size: opts.size || (level === HeadingLevel.HEADING_1 ? 30 : level === HeadingLevel.HEADING_2 ? 24 : 22),
      }),
    ],
    border: opts.underline ? {
      bottom: { color: GOLD, space: 6, style: BorderStyle.SINGLE, size: 8 }
    } : undefined,
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 160, line: 276 },
    alignment: opts.align || AlignmentType.LEFT,
    children: Array.isArray(text) ? text : [new TextRun({ text, font: FONT_BODY, size: 21, color: TEXT, ...opts })],
  });
}

function bullet(text, opts = {}) {
  return new Paragraph({
    numbering: { reference: "main-bullets", level: 0 },
    spacing: { after: 90 },
    children: [new TextRun({ text, font: FONT_BODY, size: 21, color: TEXT, ...opts })],
  });
}

function numbered(text, opts = {}) {
  return new Paragraph({
    numbering: { reference: "main-numbers", level: 0 },
    spacing: { after: 90 },
    children: [new TextRun({ text, font: FONT_BODY, size: 21, color: TEXT, ...opts })],
  });
}

function cellText(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: { before: 40, after: 40 },
    children: [new TextRun({
      text, font: FONT_BODY, size: opts.size || 20,
      bold: opts.bold || false, color: opts.color || TEXT,
    })],
  });
}

function tableCell(text, opts = {}) {
  return new TableCell({
    width: { size: opts.width, type: WidthType.DXA },
    shading: opts.shading ? { type: ShadingType.CLEAR, fill: opts.shading } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [cellText(text, opts)],
    borders: opts.noBorders ? {
      top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE },
    } : undefined,
  });
}

function kpiCard(label, value, sub, color) {
  return new TableCell({
    width: { size: 2450, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill: "F5F6F9" },
    margins: { top: 180, bottom: 180, left: 160, right: 160 },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      left: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      right: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
    },
    children: [
      new Paragraph({
        spacing: { after: 40 },
        children: [new TextRun({ text: label.toUpperCase(), font: FONT_BODY, size: 15, color: GREY, bold: true, characterSpacing: 10 })],
      }),
      new Paragraph({
        spacing: { after: 40 },
        children: [new TextRun({ text: value, font: FONT_HEAD, size: 32, color: color || NAVY, bold: true })],
      }),
      new Paragraph({
        children: [new TextRun({ text: sub, font: FONT_BODY, size: 17, color: TEAL, bold: true })],
      }),
    ],
  });
}

function calloutBox(title, text) {
  return new Table({
    width: { size: 9350, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
      left: { style: BorderStyle.SINGLE, size: 24, color: GOLD },
      right: { style: BorderStyle.SINGLE, size: 4, color: LIGHT_GREY },
    },
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: 9350, type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, fill: "F8F6F1" },
        margins: { top: 200, bottom: 200, left: 260, right: 260 },
        children: [
          new Paragraph({
            spacing: { after: 60 },
            children: [new TextRun({ text: title.toUpperCase(), font: FONT_BODY, size: 17, color: GOLD, bold: true, characterSpacing: 8 })],
          }),
          new Paragraph({
            children: [new TextRun({ text, font: FONT_BODY, size: 21, color: TEXT, italics: true })],
          }),
        ],
      })],
    })],
  });
}

function statusBadge(status) {
  const map = {
    "On Target": TEAL,
    "Exceeded": "1F7A3D",
    "At Risk": "B0842F",
    "Below Target": "B0842F",
  };
  return map[status] || GREY;
}

function sectionDivider() {
  return new Paragraph({
    spacing: { before: 60, after: 260 },
    border: { bottom: { color: GOLD, space: 2, style: BorderStyle.SINGLE, size: 4 } },
    children: [],
  });
}

module.exports = {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  Header, Footer, PageNumber, PageBreak, ImageRun, TableOfContents,
  SectionType, VerticalAlign, Tab, TabStopType, TabStopPosition,
  ExternalHyperlink, LevelFormat, convertInchesToTwip, PositionalTab,
  PositionalTabAlignment, PositionalTabLeader, NumberFormat,
  NAVY, NAVY2, GOLD, GREY, LIGHT_GREY, TEXT, WHITE, TEAL,
  FONT_HEAD, FONT_BODY,
  heading, body, bullet, numbered, cellText, tableCell, kpiCard, calloutBox, statusBadge, sectionDivider,
};
