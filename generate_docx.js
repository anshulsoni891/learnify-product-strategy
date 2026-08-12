const { 
  Document, Packer, Paragraph, TextRun, PageBreak, Table, TableRow, TableCell, 
  WidthType, BorderStyle, AlignmentType, HeadingLevel, Hyperlink, convertInchesToTwip 
} = require('docx');
const fs = require('fs');
const path = require('path');

console.log('Generating Learnify_Product_Strategy_Final.docx...');

const createHeaderCell = (text) => new TableCell({
  children: [new Paragraph({
    children: [new TextRun({ text, bold: true, color: 'FFFFFF', size: 20 })],
    alignment: AlignmentType.CENTER
  })],
  shading: { fill: '4A5568' },
  width: { size: 25, type: WidthType.PERCENTAGE }
});

const createCell = (text, isBold = false) => new TableCell({
  children: [new Paragraph({
    children: [new TextRun({ text, bold: isBold, size: 19 })],
    alignment: AlignmentType.LEFT
  })],
  width: { size: 25, type: WidthType.PERCENTAGE }
});

const doc = new Document({
  sections: [{
    properties: {},
    children: [
      // Title
      new Paragraph({
        text: 'Executive Product Strategy: Overcoming the Lesson 4 Motivation Cliff in Learnify',
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 }
      }),
      new Paragraph({
        children: [
          new TextRun({ text: 'Author: ', bold: true }),
          new TextRun('Product Management Intern  |  '),
          new TextRun({ text: 'Target Audience: ', bold: true }),
          new TextRun('VP of Product & EdTech Design Team\n'),
          new TextRun({ text: 'Product: ', bold: true }),
          new TextRun('Learnify App  |  '),
          new TextRun({ text: 'Date: ', bold: true }),
          new TextRun('August 2026')
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 }
      }),

      // Executive Summary
      new Paragraph({ text: '1. Executive Summary', heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } }),
      new Paragraph({
        text: 'Learnify currently faces a critical 70% user drop-off after students complete just three lessons. While initial acquisition is strong, middle-school students encounter a "Motivation Cliff" at Lesson 4. The initial gamified incentives (generic badges and fixed XP) rapidly lose motivational potency due to reward fatigue and a lack of social relatedness.',
        spacing: { after: 150 }
      }),
      new Paragraph({
        text: 'To solve this, we propose an integrated 2-part product strategy:\n1. Dynamic Reward Tiers ("Loot Chest System"): Replaces static badge rewards with variable-ratio reward chests (Bronze, Silver, Gold, Platinum) containing XP boosters, avatar cosmetics, and streak savers.\n2. Daily Peer Micro-Challenges ("Squad Quests & Duels"): Introduces safe, asynchronous 24-hour peer micro-challenges with pre-approved emoji reactions.',
        spacing: { after: 200 }
      }),

      // Table 1: Primary Metrics
      new Paragraph({ text: 'Key Strategic Targets:', heading: HeadingLevel.HEADING_3, spacing: { before: 200, after: 100 } }),
      new Table({
        rows: [
          new TableRow({ children: [createHeaderCell('Metric Name'), createHeaderCell('Baseline'), createHeaderCell('Target'), createHeaderCell('Impact Uplift')] }),
          new TableRow({ children: [createCell('Lesson 4 Retention (LCRR)', true), createCell('30.0%'), createCell('42.0%'), createCell('+12pp (+40% relative)')] }),
          new TableRow({ children: [createCell('Avg Lessons / User / Week'), createCell('4.2'), createCell('6.8'), createCell('+62% growth')] }),
          new TableRow({ children: [createCell('D7 DAU Return Rate'), createCell('24.0%'), createCell('38.0%'), createCell('+14pp uplift')] }),
          new TableRow({ children: [createCell('Peer Challenge Adoption'), createCell('0.0%'), createCell('55.0%'), createCell('New social core')] }),
        ],
        width: { size: 100, type: WidthType.PERCENTAGE }
      }),

      // Root Cause Analysis
      new Paragraph({ text: '2. Root Cause Analysis & Behavioral Framework', heading: HeadingLevel.HEADING_2, spacing: { before: 400, after: 150 } }),
      new Paragraph({
        text: 'Applying Self-Determination Theory (SDT) to middle-school learners (ages 11-14):\n• Autonomy Deficit: Fixed lesson paths with no reward choice or personalization.\n• Competence Deficit: Meaningless static points without tangible progression milestones.\n• Relatedness Deficit: Isolated solo drills lacking peer recognition or social proof.',
        spacing: { after: 200 }
      }),

      // Solution Design
      new Paragraph({ text: '3. Proposed Solution Design', heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } }),
      new Paragraph({
        text: 'Feature 1: Dynamic Reward Tiers (Loot Chests)\nAt Lesson 3, users unlock Bronze Mystery Chests containing variable probability items (XP Boosters, Avatar Gear, Streak Savers). Progressive lesson completion builds momentum toward Silver, Gold, and Platinum Chests.',
        spacing: { after: 150 }
      }),
      new Paragraph({
        text: 'Feature 2: Daily Peer Micro-Challenges & Squad Streaks\nUsers challenge classmates to 60-second asynchronous 3-question duels. 3-person squads work together to maintain a weekly Squad Streak. All social interactions use safe, COPPA-compliant pre-approved emojis.',
        spacing: { after: 200 }
      }),

      // A/B Testing Plan
      new Paragraph({ text: '4. A/B Testing & Experimentation Plan', heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } }),
      new Paragraph({
        text: 'Sample Size: N = 36,000 new users split evenly across 3 branches (Control, Variant 1: Dynamic Tiers, Variant 2: Tiers + Peer Challenges).\nObservation Window: 14 days.\nStatistical Confidence: 95% (alpha = 0.05, power = 0.80).',
        spacing: { after: 200 }
      }),

      // Conclusion
      new Paragraph({ text: '5. Executive Recommendation', heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } }),
      new Paragraph({
        text: 'The proposed solution transforms Learnify from a static badge app into a dynamic, socially connected learning ecosystem. We recommend approving the 6-week engineering sprint and launching the 14-day A/B test.',
        spacing: { after: 300 }
      })
    ]
  }]
});

Packer.toBuffer(doc).then((buffer) => {
  const outPath = path.join(__dirname, 'Learnify_Product_Strategy_Final.docx');
  fs.writeFileSync(outPath, buffer);
  console.log(`Successfully generated: ${outPath} (${buffer.length} bytes)`);
}).catch(err => console.error('Error creating docx:', err));
