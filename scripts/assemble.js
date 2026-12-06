const {
  Document, Packer, SectionType, HeadingLevel, LevelFormat,
} = require("docx");
const fs = require("fs");
const { coverTable, mainHeader, mainFooter, blankFooter, blankHeader, PAGE_W, PAGE_H } = require("./index.js");
const { tocPage, execSummary, companyOverview } = require("./sections1.js");
const { financialPerformance, salesPerformance, customerAnalytics } = require("./sections2.js");
const { operationalPerformance, strategicPriorities, roadmap } = require("./sections3.js");
const { risks, conclusion, designFeatures, finalPage } = require("./sections4.js");

const doc = new Document({
  creator: "NorthPeak Business Solutions",
  title: "2026 Business Performance & Strategic Growth Report",
  features: { updateFields: true },
  numbering: {
    config: [
      {
        reference: "main-bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "—", alignment: "left", style: { paragraph: { indent: { left: 420, hanging: 260 } } } }],
      },
      {
        reference: "main-numbers",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: "left", style: { paragraph: { indent: { left: 420, hanging: 260 } } } }],
      },
    ],
  },
  styles: {
    default: {
      document: { run: { font: "Calibri", size: 21 } },
    },
  },
  sections: [
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: PAGE_W, height: PAGE_H },
          margin: { top: 0, bottom: 0, left: 0, right: 0, header: 0, footer: 0 },
        },
      },
      headers: { default: blankHeader },
      footers: { default: blankFooter },
      children: [coverTable],
    },
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: {
          size: { width: PAGE_W, height: PAGE_H },
          margin: { top: 1250, bottom: 1150, left: 1150, right: 1150 },
        },
        titlePage: false,
      },
      headers: { default: mainHeader },
      footers: { default: mainFooter },
      children: [
        ...tocPage,
        ...execSummary,
        ...companyOverview,
        ...financialPerformance,
        ...salesPerformance,
        ...customerAnalytics,
        ...operationalPerformance,
        ...strategicPriorities,
        ...roadmap,
        ...risks,
        ...conclusion,
        ...designFeatures,
        ...finalPage,
      ],
    },
  ],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("NorthPeak_Business_Performance_Report_2026.docx", buffer);
  console.log("Document written.");
}).catch(err => {
  console.error("ERROR:", err);
  process.exit(1);
});
