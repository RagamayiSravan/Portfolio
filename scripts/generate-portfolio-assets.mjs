import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { jsPDF } from "jspdf";
import { resumeData } from "../src/data/resumeData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");

/**
 * Generates a valid 32x32 PNG-wrapped ICO favicon (`public/favicon.ico`)
 * using pure Node.js zlib so no external image binary dependency is needed.
 */
function createCrc32Table() {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = createCrc32Table();

function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) {
    c = CRC_TABLE[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function generateFaviconIco() {
  const size = 32;
  const raw = Buffer.alloc(size * (1 + size * 4));

  // Minimal 5x7 bitmap glyphs for 'P' and 'R'
  const glyphP = [
    "11110",
    "10001",
    "10001",
    "11110",
    "10000",
    "10000",
    "10000",
  ];
  const glyphR = [
    "11110",
    "10001",
    "10001",
    "11110",
    "10100",
    "10010",
    "10001",
  ];

  const isGlyphPixel = (x, y) => {
    // Center 'P' at x: 7..16, 'R' at x: 18..27, y: 9..22 (2x scaled)
    if (y < 9 || y >= 23) return false;
    const gy = Math.floor((y - 9) / 2);
    if (x >= 6 && x < 16) {
      const gx = Math.floor((x - 6) / 2);
      return glyphP[gy]?.[gx] === "1";
    }
    if (x >= 18 && x < 28) {
      const gx = Math.floor((x - 18) / 2);
      return glyphR[gy]?.[gx] === "1";
    }
    return false;
  };

  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 4);
    raw[rowStart] = 0; // filter type 0
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      const dx = x < 6 ? 6 - x : x > 25 ? x - 25 : 0;
      const dy = y < 6 ? 6 - y : y > 25 ? y - 25 : 0;
      const outsideCorner = dx * dx + dy * dy > 36;

      if (outsideCorner) {
        raw[idx] = 0;
        raw[idx + 1] = 0;
        raw[idx + 2] = 0;
        raw[idx + 3] = 0;
      } else if (isGlyphPixel(x, y)) {
        raw[idx] = 255;
        raw[idx + 1] = 255;
        raw[idx + 2] = 255;
        raw[idx + 3] = 255;
      } else {
        // Dark navy -> royal blue subtle diagonal gradient
        const t = (x + y) / (size * 2);
        raw[idx] = Math.round(10 + t * 22);
        raw[idx + 1] = Math.round(22 + t * 44);
        raw[idx + 2] = Math.round(48 + t * 92);
        raw[idx + 3] = 255;
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw);
  const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const pngBuffer = Buffer.concat([
    pngSignature,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);

  // ICO header (6 bytes) + 1 directory entry (16 bytes) + PNG payload
  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0); // reserved
  icoHeader.writeUInt16LE(1, 2); // ICO type
  icoHeader.writeUInt16LE(1, 4); // 1 image

  const dirEntry = Buffer.alloc(16);
  dirEntry[0] = size; // width
  dirEntry[1] = size; // height
  dirEntry[2] = 0; // color palette
  dirEntry[3] = 0; // reserved
  dirEntry.writeUInt16LE(1, 4); // color planes
  dirEntry.writeUInt16LE(32, 6); // bits per pixel
  dirEntry.writeUInt32LE(pngBuffer.length, 8);
  dirEntry.writeUInt32LE(22, 12); // offset after header+entry

  const icoBuffer = Buffer.concat([icoHeader, dirEntry, pngBuffer]);
  fs.writeFileSync(path.join(publicDir, "favicon.ico"), icoBuffer);
}

/**
 * Generates an ATS-clean, professionally formatted PDF resume from `src/data/resumeData.js`
 * at `public/ragamayi-pilli-portfolio-resume.pdf` while keeping `public/resume.pdf` untouched.
 */
function generateFormattedPortfolioPdf() {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 44;
  const maxWidth = pageWidth - marginX * 2;
  let y = 46;

  const navy = [15, 31, 61];
  const blue = [37, 99, 235];
  const slate = [51, 65, 85];
  const dark = [15, 23, 42];

  const ensureSpace = (needed = 28) => {
    if (y + needed > pageHeight - 40) {
      doc.addPage();
      y = 44;
    }
  };

  const addSectionHeading = (title) => {
    ensureSpace(34);
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...navy);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(...blue);
    doc.setLineWidth(1);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 14;
  };

  const addWrappedText = (text, options = {}) => {
    const { fontSize = 9.5, bold = false, color = dark, indent = 0, lineGap = 13 } = options;
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxWidth - indent);
    for (const line of lines) {
      ensureSpace(lineGap + 4);
      doc.text(line, marginX + indent, y);
      y += lineGap;
    }
  };

  const { personal, about, skillCategories, experience, projects, education, certifications } =
    resumeData;

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(...navy);
  doc.text(personal.name, marginX, y);
  y += 16;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...blue);
  doc.text(personal.title, marginX, y);
  y += 15;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...slate);
  doc.text(
    `${personal.locationFull}  |  ${personal.phone}  |  ${personal.email}`,
    marginX,
    y
  );
  y += 12;
  doc.text(`LinkedIn: ${personal.linkedin}  |  GitHub: ${personal.github}`, marginX, y);
  y += 12;
  if (personal.portfolioUrl) {
    doc.setTextColor(...blue);
    doc.textWithLink(`Portfolio: ${personal.portfolioUrl}`, marginX, y, {
      url: personal.portfolioUrl,
    });
    y += 10;
  } else {
    y += 2;
  }

  // Summary
  addSectionHeading("Professional Summary");
  addWrappedText(about.summary);

  // Experience
  addSectionHeading("Work Experience");
  for (const job of experience) {
    ensureSpace(40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...dark);
    doc.text(`${job.company} — ${job.role}`, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...slate);
    const meta = `${job.duration}  |  ${job.location}`;
    doc.text(meta, pageWidth - marginX, y, { align: "right" });
    y += 14;

    if (job.focusArea) {
      addWrappedText(job.focusArea, { fontSize: 9.2, bold: true, color: blue, lineGap: 12 });
    }

    if (job.companyApplications && job.companyApplications.length > 0) {
      for (const app of job.companyApplications) {
        addWrappedText(`${app.name} — ${app.tagline}: ${app.description}`, {
          fontSize: 9.1,
          indent: 8,
          lineGap: 12.5,
        });
      }
    }

    for (const bullet of job.responsibilities) {
      addWrappedText(`•  ${bullet}`, { fontSize: 9.2, indent: 8, lineGap: 12.5 });
    }
    y += 6;
  }

  // Technical Skills
  addSectionHeading("Technical Skills");
  for (const cat of skillCategories) {
    const names = cat.skills.map((s) => s.name).join(", ");
    addWrappedText(`${cat.title}: ${names}`, { fontSize: 9.2, lineGap: 13 });
  }

  // Personal Projects
  addSectionHeading("Personal Projects");
  for (const project of projects) {
    ensureSpace(40);
    addWrappedText(
      `${project.title} (${project.technologies.join(", ")})`,
      { fontSize: 10, bold: true, color: dark, lineGap: 13 }
    );
    if (project.extendedExplanation) {
      addWrappedText(project.extendedExplanation, {
        fontSize: 9.1,
        color: slate,
        indent: 8,
        lineGap: 12.5,
      });
    }
    for (const item of project.highlights) {
      addWrappedText(`•  ${item}`, { fontSize: 9.2, indent: 8, lineGap: 12.5 });
    }
    y += 4;
  }

  // Education
  addSectionHeading("Education");
  for (const edu of education) {
    addWrappedText(`${edu.degree}`, { fontSize: 10, bold: true, lineGap: 13 });
    addWrappedText(
      `${edu.institution} — Passed Out: ${edu.passedOut}  |  CGPA: ${edu.cgpa}`,
      { fontSize: 9.2, color: slate, lineGap: 13 }
    );
  }

  // Certifications
  addSectionHeading("Certifications");
  for (const cert of certifications) {
    addWrappedText(`•  ${cert.displayText}`, { fontSize: 9.5, lineGap: 13 });
  }

  const outPath = path.join(publicDir, "ragamayi-pilli-portfolio-resume.pdf");
  const buffer = Buffer.from(doc.output("arraybuffer"));
  fs.writeFileSync(outPath, buffer);
}

fs.mkdirSync(publicDir, { recursive: true });
generateFaviconIco();
generateFormattedPortfolioPdf();
console.log("Generated public/favicon.ico and public/ragamayi-pilli-portfolio-resume.pdf");
