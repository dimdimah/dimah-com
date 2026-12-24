import {
  profileData,
  educationData,
  experienceData,
  projectDatas,
  skillsData,
} from "@/data/home";

const RGB = {
  paper: [250, 249, 245],
  paper2: [243, 237, 224],
  oat: [227, 218, 204],
  ink: [42, 35, 32],
  ink2: [74, 64, 58],
  mute: [133, 121, 109],
  clay: [217, 119, 87],
  clayDark: [179, 90, 60],
  clayLight: [244, 214, 200],
  manilla: [235, 219, 188],
  rule: [196, 186, 172],
  good: [79, 127, 52],
  cream: [255, 247, 238],
};

const HEX = {
  paper: "FAF9F5",
  paper2: "F3EDE0",
  oat: "E3DACC",
  ink: "2A2320",
  ink2: "4A403A",
  mute: "85796D",
  clay: "D97757",
  clayDark: "B35A3C",
  clayLight: "F4D6C8",
  manilla: "EBDBBC",
  rule: "C4BAAC",
  good: "4F7F34",
  cream: "FFF7EE",
};

const PPT_FONT_HEAD = "Segoe Print";
const PPT_FONT_BODY = "Arial";

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 16;
const CONTENT_W = PAGE_W - MARGIN * 2;
const PDF_TOP = 25;
const PDF_BOTTOM = 267;
const PDF_SKILL_CARD_W = (CONTENT_W - 8) / 2;

function safeText(value) {
  return String(value ?? "")
    .replace(/[\u2014\u2013]/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"');
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanUrl(url) {
  return String(url || "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");
}

function loadImageElement(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Gagal memuat gambar"));
    img.src = url;
  });
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function makePlaceholderImage(title = "Proyek", year = "") {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1000;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#F3EDE0";
  ctx.fillRect(0, 0, 1600, 1000);
  ctx.fillStyle = "#F4D6C8";
  ctx.beginPath();
  ctx.arc(1480, 90, 230, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#E3DACC";
  ctx.beginPath();
  ctx.arc(120, 900, 250, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(42,35,32,0.10)";
  ctx.beginPath();
  ctx.roundRect(150, 160, 1310, 700, 34);
  ctx.fill();

  ctx.fillStyle = "#FAF9F5";
  ctx.strokeStyle = "#2A2320";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(130, 140, 1310, 700, 34);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.translate(700, 132);
  ctx.rotate(-0.07);
  ctx.fillStyle = "#D4A27F";
  ctx.fillRect(-90, -22, 180, 44);
  ctx.restore();

  ctx.fillStyle = "#B35A3C";
  ctx.font = "bold 34px Arial, sans-serif";
  ctx.fillText("PORTOFOLIO PROJECT", 220, 276);
  if (year) ctx.fillText(safeText(year), 220, 322);

  ctx.fillStyle = "#2A2320";
  ctx.font = "bold 74px Georgia, serif";
  const lines = wrapCanvasText(ctx, safeText(title), 1080).slice(0, 3);
  lines.forEach((line, index) => ctx.fillText(line, 220, 462 + index * 88));

  ctx.strokeStyle = "#B35A3C";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(220, 742);
  ctx.lineTo(560, 742);
  ctx.stroke();

  ctx.fillStyle = "#85796D";
  ctx.font = "26px Arial, sans-serif";
  ctx.fillText(`${profileData.name} - ${profileData.position}`, 220, 792);

  return {
    dataUrl: canvas.toDataURL("image/png"),
    width: canvas.width,
    height: canvas.height,
  };
}

async function imageToPng(src, title, year) {
  try {
    if (!src) throw new Error("missing image");
    const response = await fetch(src);
    if (!response.ok) throw new Error(`image ${response.status}`);
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    try {
      const img = await loadImageElement(objectUrl);
      const width = 1600;
      const naturalWidth = img.naturalWidth || 1200;
      const naturalHeight = img.naturalHeight || 750;
      const height = Math.max(
        1,
        Math.round((width * naturalHeight) / naturalWidth)
      );
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#FAF9F5";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      return { dataUrl: canvas.toDataURL("image/png"), width, height };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return makePlaceholderImage(title, year);
  }
}

async function loadProjectImages() {
  const map = {};
  await Promise.all(
    projectDatas.map(async (project) => {
      map[project.id] = await imageToPng(
        project.image,
        project.nameProject,
        project.pub_year
      );
    })
  );
  return map;
}

async function loadExperienceImages() {
  const map = {};
  await Promise.all(
    experienceData.map(async (exp) => {
      map[exp.id] = await imageToPng(
        exp.image,
        exp.institution,
        exp.duration
      );
    })
  );
  return map;
}

function paintPdfBackground(doc) {
  doc.setFillColor(...RGB.paper2);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
  doc.setFillColor(...RGB.oat);
  doc.circle(196, 14, 14, "F");
  doc.setFillColor(...RGB.clayLight);
  doc.circle(12, 283, 14, "F");
}

function addPdfPage(doc) {
  doc.addPage("a4", "portrait");
  paintPdfBackground(doc);
  return PDF_TOP;
}

function ensurePdfSpace(doc, y, needed) {
  if (y + needed <= PDF_BOTTOM) return y;
  return addPdfPage(doc);
}

function pdfSplit(doc, text, width) {
  return doc.splitTextToSize(safeText(text), width);
}

function pdfDrawLines(doc, lines, x, y, lineHeight) {
  lines.forEach((line, index) => doc.text(line, x, y + index * lineHeight));
  return y + lines.length * lineHeight;
}

function pdfSectionTitle(doc, kicker, title, y) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...RGB.clayDark);
  doc.text(safeText(kicker.toUpperCase()), MARGIN, y);
  doc.setFontSize(23);
  doc.setTextColor(...RGB.ink);
  doc.text(safeText(title), MARGIN, y + 9.5);
  doc.setDrawColor(...RGB.clayDark);
  doc.setLineWidth(1.2);
  doc.line(MARGIN, y + 14.5, MARGIN + 24, y + 14.5);
  return y + 23;
}

function pdfContactRow(doc, label, value, x, y, width) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...RGB.clayDark);
  doc.text(label.toUpperCase(), x, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...RGB.ink2);
  const lines = pdfSplit(doc, value, width);
  return pdfDrawLines(doc, lines, x, y + 5, 4.6);
}

function buildPdfCover(doc) {
  paintPdfBackground(doc);
  let y = 24;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...RGB.clayDark);
  doc.text(`PORTOFOLIO ${new Date().getFullYear()}`, MARGIN, y);

  y = 42;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(31);
  doc.setTextColor(...RGB.ink);
  doc.text(safeText(profileData.name), MARGIN, y);

  y += 11;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14.5);
  doc.setTextColor(...RGB.clayDark);
  doc.text(safeText(profileData.position), MARGIN, y);

  y += 5;
  doc.setDrawColor(...RGB.clayDark);
  doc.setLineWidth(1.5);
  doc.line(MARGIN, y, MARGIN + 52, y);

  y += 10;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...RGB.ink2);
  const descLines = pdfSplit(doc, profileData.description, CONTENT_W);
  y = pdfDrawLines(doc, descLines, MARGIN, y, 4.8) + 5;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...RGB.mute);
  doc.text("KONTAK", MARGIN, y);
  y += 8;

  const contacts = [
    ["Email", profileData.email],
    ["WhatsApp", profileData.phone],
    ["LinkedIn", cleanUrl(profileData.linkedin)],
    ["Domisili", profileData.location],
  ];
  contacts.forEach(([label, value], index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = MARGIN + col * 92;
    pdfContactRow(doc, label, value, x, y + row * 11, 86);
  });
  y += 23;

  const stats = [
    {
      value: String(experienceData.length).padStart(2, "0"),
      label: "PENGALAMAN & PROYEK",
    },
    { value: "3,69", label: "IPK / 4,00 - CUM LAUDE" },
    { value: "01", label: "JUARA 1 NASIONAL 2024" },
  ];
  const boxW = (CONTENT_W - 16) / 3;
  const boxH = 26;
  stats.forEach((stat, index) => {
    const x = MARGIN + index * (boxW + 8);
    doc.setFillColor(...RGB.paper);
    doc.setDrawColor(...RGB.rule);
    doc.setLineWidth(0.4);
    doc.roundedRect(x, y, boxW, boxH, 3, 3, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(...RGB.clayDark);
    doc.text(stat.value, x + 5, y + 13);
    doc.setFontSize(7);
    doc.setTextColor(...RGB.mute);
    const labelLines = pdfSplit(doc, stat.label, boxW - 10).slice(0, 2);
    labelLines.forEach((line, i) =>
      doc.text(line, x + 5, y + 19 + i * 3.2)
    );
  });
  y += boxH + 12;

  doc.setDrawColor(...RGB.rule);
  doc.setLineWidth(0.3);
  doc.setLineDashPattern([1.3, 1.3], 0);
  doc.line(MARGIN, y - 6, PAGE_W - MARGIN, y - 6);
  doc.setLineDashPattern([], 0);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...RGB.clayDark);
  doc.text("PENDIDIKAN", MARGIN, y);

  y += 6.5;
  doc.setFontSize(11.5);
  doc.setTextColor(...RGB.ink);
  doc.text(safeText(profileData.institution), MARGIN, y);

  y += 5.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...RGB.ink2);
  doc.text(
    safeText(`${profileData.degree} - IPK ${profileData.ipk}`),
    MARGIN,
    y
  );

  y += 5.5;
  doc.setFontSize(8.5);
  doc.setTextColor(...RGB.mute);
  const edu = educationData[0];
  if (edu?.thesis) {
    const thesisLines = pdfSplit(doc, edu.thesis, CONTENT_W);
    y = pdfDrawLines(doc, thesisLines, MARGIN, y, 4.2) + 3;
  }
  y += 4;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...RGB.clayDark);
  doc.text("FOKUS KEAHLIAN", MARGIN, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...RGB.ink2);
  const focusLines = pdfSplit(
    doc,
    skillsData.map((item) => item.category).join("  ·  "),
    CONTENT_W
  );
  y = pdfDrawLines(doc, focusLines, MARGIN, y, 4.4) + 6;

  const bandY = Math.min(y + 2, 264);
  doc.setFillColor(...RGB.clayDark);
  doc.roundedRect(MARGIN, bandY, CONTENT_W, 14, 3, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...RGB.cream);
  doc.text(
    "Terbuka untuk peluang IT Support, System Administration & Web Development.",
    MARGIN + 6,
    bandY + 8.6
  );
}

function pdfSkillCardHeight(doc, category, cardW) {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const innerW = cardW - 14;
  let h = 15;
  category.skills.forEach((skill) => {
    const lines = pdfSplit(doc, skill, innerW);
    h += lines.length * 4 + 1.6;
  });
  return h + 4;
}

function buildPdfAbout(doc) {
  doc.addPage("a4", "portrait");
  paintPdfBackground(doc);
  let y = PDF_TOP;
  y = pdfSectionTitle(doc, "Tentang", "Profil Singkat", y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...RGB.ink2);
  const aboutLines = pdfSplit(doc, profileData.description, CONTENT_W);
  y = pdfDrawLines(doc, aboutLines, MARGIN, y, 4.8) + 6;

  const facts = [
    ["PENDIDIKAN", `${profileData.institution} - ${profileData.degree}`],
    ["IPK", profileData.ipk],
    ["DOMISILI", profileData.location],
  ];
  const factW = (CONTENT_W - 16) / 3;
  let factBottom = y;
  facts.forEach(([label, value], index) => {
    const x = MARGIN + index * (factW + 8);
    doc.setDrawColor(...RGB.rule);
    doc.setLineWidth(0.35);
    doc.line(x, y - 4, x + factW, y - 4);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...RGB.mute);
    doc.text(label, x, y + 1);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...RGB.ink2);
    const lines = pdfSplit(doc, value, factW);
    const bottom = pdfDrawLines(doc, lines, x, y + 6, 4.1);
    factBottom = Math.max(factBottom, bottom);
  });
  y = factBottom + 8;

  y = pdfSectionTitle(doc, "Keahlian", "Empat Bidang Utama", y);

  for (let row = 0; row < 2; row++) {
    const cats = skillsData.slice(row * 2, row * 2 + 2);
    const rowH = Math.max(
      ...cats.map((cat) => pdfSkillCardHeight(doc, cat, PDF_SKILL_CARD_W))
    );
    y = ensurePdfSpace(doc, y, rowH + 4);
    cats.forEach((cat, colIndex) => {
      const x = MARGIN + colIndex * (PDF_SKILL_CARD_W + 8);
      doc.setFillColor(...RGB.paper);
      doc.setDrawColor(...RGB.rule);
      doc.setLineWidth(0.4);
      doc.roundedRect(x, y, PDF_SKILL_CARD_W, rowH, 3, 3, "FD");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(...RGB.ink);
      doc.text(safeText(cat.category), x + 5, y + 9);
      let cy = y + 16;
      cat.skills.forEach((skill) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(...RGB.ink2);
        const lines = pdfSplit(doc, skill, PDF_SKILL_CARD_W - 14);
        doc.setFillColor(...RGB.clay);
        doc.circle(x + 6.6, cy - 1.1, 0.75, "F");
        lines.forEach((line, i) => doc.text(line, x + 10, cy + i * 4));
        cy += lines.length * 4 + 1.6;
      });
    });
    y += rowH + 6;
  }

  const techStack = [
    ...new Set([
      ...experienceData.flatMap((item) => item.tools || []),
      ...projectDatas.flatMap((item) => item.techstack || []),
    ]),
  ];
  y = ensurePdfSpace(doc, y, 24);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...RGB.clayDark);
  doc.text("TEKNOLOGI & TOOLS", MARGIN, y);
  y += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...RGB.ink2);
  const techLines = pdfSplit(doc, techStack.join(" · "), CONTENT_W);
  pdfDrawLines(doc, techLines, MARGIN, y, 4.1);
}

function drawPdfBullets(doc, items, startY, { bulletColor, textColor, fontSize }) {
  let y = startY;
  const lineH = fontSize * 0.47;
  items.forEach((item) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);
    const lines = pdfSplit(doc, item, CONTENT_W - 12);
    const blockH = lines.length * lineH + 1.8;
    y = ensurePdfSpace(doc, y, blockH);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);
    doc.setTextColor(...textColor);
    doc.setFillColor(...bulletColor);
    doc.circle(MARGIN + 5.8, y - 1.15, 0.8, "F");
    lines.forEach((line, i) => doc.text(line, MARGIN + 10, y + i * lineH));
    y += blockH;
  });
  return y;
}

function buildPdfExperience(doc) {
  doc.addPage("a4", "portrait");
  paintPdfBackground(doc);
  let y = PDF_TOP;
  y = pdfSectionTitle(doc, "Pengalaman", "Perjalanan Profesional", y);

  experienceData.forEach((exp, index) => {
    y = ensurePdfSpace(doc, y, 46);
    if (y === PDF_TOP && index > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...RGB.clayDark);
      doc.text("PENGALAMAN - LANJUTAN", MARGIN, y);
      y += 7;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...RGB.clayDark);
    doc.text(String(index + 1).padStart(2, "0"), MARGIN, y + 1);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...RGB.ink);
    const instLines = pdfSplit(doc, exp.institution, CONTENT_W - 12);
    y = pdfDrawLines(doc, instLines, MARGIN + 10, y + 1, 5.4);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...RGB.clayDark);
    const metaLines = pdfSplit(
      doc,
      `${exp.position} - ${exp.duration} (${exp.type})`,
      CONTENT_W - 12
    );
    y = pdfDrawLines(doc, metaLines, MARGIN + 10, y + 1, 4.3) + 2.5;

    if (exp.responsibilities?.length) {
      y = drawPdfBullets(doc, exp.responsibilities, y, {
        bulletColor: RGB.clay,
        textColor: RGB.ink2,
        fontSize: 9,
      });
    }

    if (exp.tools?.length) {
      y = ensurePdfSpace(doc, y, 8);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      const toolLines = pdfSplit(
        doc,
        `Tools: ${exp.tools.join(" · ")}`,
        CONTENT_W - 12
      );
      doc.setTextColor(...RGB.mute);
      y = pdfDrawLines(doc, toolLines, MARGIN + 10, y + 1.5, 4) + 2;
    }

    if (exp.achievements?.length) {
      y = ensurePdfSpace(doc, y, 12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(...RGB.good);
      doc.text("PENCAPAIAN", MARGIN + 10, y + 2);
      y += 5;
      y = drawPdfBullets(doc, exp.achievements, y, {
        bulletColor: RGB.good,
        textColor: RGB.ink2,
        fontSize: 9,
      });
    }

    if (index < experienceData.length - 1) {
      y = ensurePdfSpace(doc, y, 8);
      doc.setDrawColor(...RGB.rule);
      doc.setLineWidth(0.3);
      doc.setLineDashPattern([1.3, 1.3], 0);
      doc.line(MARGIN, y + 2, PAGE_W - MARGIN, y + 2);
      doc.setLineDashPattern([], 0);
      y += 8;
    }
  });
}

function buildPdfProjects(doc, projectImages) {
  doc.addPage("a4", "portrait");
  paintPdfBackground(doc);
  let y = PDF_TOP;
  y = pdfSectionTitle(doc, "Proyek", "Proyek Terpilih", y);

  const cardH = 62;
  const imgW = 78;
  const imgH = 50;
  const textX = MARGIN + 90;
  const textW = CONTENT_W - 96;

  projectDatas.forEach((project, index) => {
    const nextY = ensurePdfSpace(doc, y, cardH + 6);
    if (nextY === PDF_TOP && index > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...RGB.clayDark);
      doc.text("PROYEK - LANJUTAN", MARGIN, PDF_TOP);
      y = PDF_TOP + 7;
    } else {
      y = nextY;
    }

    doc.setFillColor(...RGB.paper);
    doc.setDrawColor(...RGB.rule);
    doc.setLineWidth(0.4);
    doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 3, 3, "FD");

    const ix = MARGIN + 6;
    const iy = y + 6;
    doc.setFillColor(...RGB.paper2);
    doc.roundedRect(ix, iy, imgW, imgH, 2, 2, "F");

    const img = projectImages[project.id];
    if (img?.dataUrl) {
      const ratio = img.width / img.height;
      let drawW = imgW - 2;
      let drawH = drawW / ratio;
      if (drawH > imgH - 2) {
        drawH = imgH - 2;
        drawW = drawH * ratio;
      }
      doc.addImage(
        img.dataUrl,
        "PNG",
        ix + (imgW - drawW) / 2,
        iy + (imgH - drawH) / 2,
        drawW,
        drawH,
        undefined,
        "FAST"
      );
    }
    doc.setDrawColor(...RGB.ink);
    doc.setLineWidth(0.35);
    doc.roundedRect(ix, iy, imgW, imgH, 2, 2, "S");

    let ty = y + 10;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...RGB.clayDark);
    doc.text(
      `${String(index + 1).padStart(2, "0")}  /  ${project.pub_year}`,
      textX,
      ty
    );
    ty += 6.5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12.5);
    doc.setTextColor(...RGB.ink);
    const titleLines = pdfSplit(doc, project.nameProject, textW).slice(0, 2);
    titleLines.forEach((line, i) => doc.text(line, textX, ty + i * 5.3));
    ty += titleLines.length * 5.3 + 1;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...RGB.ink2);
    const tagLines = pdfSplit(doc, project.tagline, textW).slice(0, 3);
    tagLines.forEach((line, i) => doc.text(line, textX, ty + i * 4.1));
    ty += tagLines.length * 4.1 + 3;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.8);
    doc.setTextColor(...RGB.mute);
    doc.text("TEKNOLOGI", textX, ty);
    ty += 4;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.setTextColor(...RGB.ink2);
    const fullTechLines = pdfSplit(
      doc,
      project.techstack.join(" · "),
      textW
    );
    const techLines = fullTechLines.slice(0, 2);
    if (fullTechLines.length > 2) {
      techLines[1] = `${techLines[1].slice(
        0,
        Math.max(0, techLines[1].length - 1)
      )}...`;
    }
    techLines.forEach((line, i) => doc.text(line, textX, ty + i * 3.7));

    y += cardH + 6;
  });
}

function buildPdfContact(doc) {
  doc.addPage("a4", "portrait");
  paintPdfBackground(doc);
  let y = PDF_TOP;
  y = pdfSectionTitle(doc, "Kontak", "Mari Terhubung", y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...RGB.ink2);
  const intro = pdfSplit(
    doc,
    "Terbuka untuk peluang IT Support, System Administration, dan pengembangan web - full-time, kontrak, atau proyek.",
    CONTENT_W
  );
  y = pdfDrawLines(doc, intro, MARGIN, y, 5) + 10;

  const rows = [
    ["Email", profileData.email],
    ["WhatsApp", profileData.phone],
    ["LinkedIn", cleanUrl(profileData.linkedin)],
    ["Domisili", profileData.location],
    ["Pendidikan", `${profileData.institution} - ${profileData.degree}`],
    ["IPK", profileData.ipk],
  ];
  rows.forEach(([label, value]) => {
    doc.setDrawColor(...RGB.rule);
    doc.setLineWidth(0.3);
    doc.setLineDashPattern([1.3, 1.3], 0);
    doc.line(MARGIN, y, PAGE_W - MARGIN, y);
    doc.setLineDashPattern([], 0);
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...RGB.clayDark);
    doc.text(label.toUpperCase(), MARGIN, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(...RGB.ink);
    const lines = pdfSplit(doc, value, CONTENT_W - 38);
    y = pdfDrawLines(doc, lines, MARGIN + 38, y, 4.8) + 5;
  });

  const bandY = Math.min(y + 12, 238);
  doc.setFillColor(...RGB.clayDark);
  doc.roundedRect(MARGIN, bandY, CONTENT_W, 26, 4, 4, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...RGB.cream);
  doc.text("Mari bicarakan detailnya.", MARGIN + 8, bandY + 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    "Balas dalam 1-2 hari kerja via email atau WhatsApp.",
    MARGIN + 8,
    bandY + 19.5
  );
}

function addPdfFooters(doc) {
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page++) {
    doc.setPage(page);
    doc.setDrawColor(...RGB.rule);
    doc.setLineWidth(0.3);
    doc.setLineDashPattern([1.3, 1.3], 0);
    doc.line(MARGIN, PAGE_H - 14, PAGE_W - MARGIN, PAGE_H - 14);
    doc.setLineDashPattern([], 0);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...RGB.mute);
    doc.text(safeText(`${profileData.name} - Portofolio`), MARGIN, PAGE_H - 9);
    doc.text(`${page} / ${total}`, PAGE_W - MARGIN, PAGE_H - 9, {
      align: "right",
    });
  }
}

export async function exportPortfolioPDF() {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  doc.setProperties({
    title: `Portofolio - ${profileData.name}`,
    author: profileData.name,
    subject: "Portofolio IT Support & Programmer",
  });

  const projectImages = await loadProjectImages();

  buildPdfCover(doc);
  buildPdfAbout(doc);
  buildPdfExperience(doc);
  buildPdfProjects(doc, projectImages);
  buildPdfContact(doc);
  addPdfFooters(doc);

  doc.save(`${slugify(`Portofolio ${profileData.name}`)}.pdf`);
}

function pptBaseSlide(pptx) {
  const slide = pptx.addSlide();
  slide.background = { color: HEX.paper2 };
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 11.85,
    y: -0.95,
    w: 2.6,
    h: 2.6,
    fill: { color: HEX.clayLight },
    line: { color: HEX.clayLight, width: 0 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: -1.05,
    y: 5.95,
    w: 2.7,
    h: 2.7,
    fill: { color: HEX.oat },
    line: { color: HEX.oat, width: 0 },
  });
  return slide;
}

function pptPaperCard(
  slide,
  pptx,
  { x, y, w, h, fill = HEX.paper, line = HEX.ink, lineWidth = 1.25 }
) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 0.06,
    y: y + 0.08,
    w,
    h,
    rectRadius: 0.12,
    fill: { color: HEX.rule },
    line: { color: HEX.rule, width: 0 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.12,
    fill: { color: fill },
    line: { color: line, width: lineWidth },
  });
}

function pptTitleBlock(slide, pptx, kicker, title, titleSize = 26) {
  slide.addText(kicker.toUpperCase(), {
    x: 0.55,
    y: 0.3,
    w: 9,
    h: 0.28,
    fontFace: PPT_FONT_BODY,
    fontSize: 10,
    bold: true,
    color: HEX.clayDark,
    charSpacing: 1.5,
  });
  slide.addText(title, {
    x: 0.55,
    y: 0.64,
    w: 11.6,
    h: 0.75,
    fontFace: PPT_FONT_HEAD,
    fontSize: titleSize,
    bold: true,
    color: HEX.ink,
    fit: "shrink",
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.55,
    y: 1.42,
    w: 1.4,
    h: 0,
    line: { color: HEX.clayDark, width: 2.5 },
  });
}

function pptFooter(slide, pptx, page, total) {
  slide.addShape(pptx.ShapeType.line, {
    x: 0.55,
    y: 7.02,
    w: 12.23,
    h: 0,
    line: { color: HEX.rule, width: 0.75, dashType: "dash" },
  });
  slide.addText(`${profileData.name} - Portofolio`, {
    x: 0.55,
    y: 7.08,
    w: 6,
    h: 0.28,
    fontFace: PPT_FONT_BODY,
    fontSize: 9,
    color: HEX.mute,
  });
  slide.addText(`${page} / ${total}`, {
    x: 10.8,
    y: 7.08,
    w: 1.98,
    h: 0.28,
    fontFace: PPT_FONT_BODY,
    fontSize: 9,
    color: HEX.mute,
    align: "right",
  });
}

function pptAddImage(slide, pptx, image, box) {
  pptPaperCard(slide, pptx, {
    ...box,
    fill: HEX.paper,
    line: HEX.ink,
    lineWidth: 1.25,
  });
  if (!image?.dataUrl) return;
  const inner = {
    x: box.x + 0.09,
    y: box.y + 0.09,
    w: box.w - 0.18,
    h: box.h - 0.18,
  };
  slide.addImage({
    data: image.dataUrl,
    ...inner,
    sizing: { type: "contain", w: inner.w, h: inner.h },
  });
}

function buildPptCover(pptx) {
  const slide = pptBaseSlide(pptx);
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.26,
    h: 7.5,
    fill: { color: HEX.clayDark },
    line: { color: HEX.clayDark, width: 0 },
  });

  slide.addText(`PORTOFOLIO · ${new Date().getFullYear()}`, {
    x: 0.78,
    y: 0.72,
    w: 6,
    h: 0.3,
    fontFace: PPT_FONT_BODY,
    fontSize: 10,
    bold: true,
    color: HEX.clayDark,
    charSpacing: 1.5,
  });
  slide.addText(profileData.name, {
    x: 0.78,
    y: 1.1,
    w: 7.4,
    h: 1.0,
    fontFace: PPT_FONT_HEAD,
    fontSize: 40,
    bold: true,
    color: HEX.ink,
    fit: "shrink",
  });
  slide.addText(profileData.position, {
    x: 0.78,
    y: 2.12,
    w: 6.8,
    h: 0.45,
    fontFace: PPT_FONT_BODY,
    fontSize: 20,
    bold: true,
    color: HEX.clayDark,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.78,
    y: 2.78,
    w: 1.5,
    h: 0,
    line: { color: HEX.clayDark, width: 2.5 },
  });
  slide.addText(profileData.description, {
    x: 0.78,
    y: 3.05,
    w: 7.0,
    h: 2.05,
    fontFace: PPT_FONT_BODY,
    fontSize: 12.5,
    color: HEX.ink2,
    lineSpacingMultiple: 1.25,
    fit: "shrink",
  });
  slide.addText(
    `Email  ${profileData.email}   ·   WhatsApp  ${profileData.phone}`,
    {
      x: 0.78,
      y: 5.35,
      w: 7.2,
      h: 0.3,
      fontFace: PPT_FONT_BODY,
      fontSize: 10.5,
      bold: true,
      color: HEX.ink,
    }
  );
  slide.addText(
    `LinkedIn  ${cleanUrl(profileData.linkedin)}   ·   ${profileData.location}`,
    {
      x: 0.78,
      y: 5.68,
      w: 7.2,
      h: 0.3,
      fontFace: PPT_FONT_BODY,
      fontSize: 10.5,
      color: HEX.ink2,
    }
  );

  const stats = [
    {
      value: String(experienceData.length).padStart(2, "0"),
      label: "PENGALAMAN & PROYEK",
    },
    { value: "3,69", label: "IPK / 4,00 - CUM LAUDE" },
    { value: "01", label: "JUARA 1 NASIONAL 2024" },
  ];
  stats.forEach((stat, index) => {
    const y = 0.9 + index * 1.5;
    pptPaperCard(slide, pptx, { x: 8.45, y, w: 4.25, h: 1.25 });
    slide.addText(stat.value, {
      x: 8.68,
      y: y + 0.16,
      w: 1.35,
      h: 0.85,
      fontFace: PPT_FONT_HEAD,
      fontSize: 30,
      bold: true,
      color: HEX.clayDark,
      valign: "mid",
      fit: "shrink",
    });
    slide.addText(stat.label, {
      x: 10.05,
      y: y + 0.2,
      w: 2.45,
      h: 0.82,
      fontFace: PPT_FONT_BODY,
      fontSize: 9.5,
      bold: true,
      color: HEX.mute,
      charSpacing: 0.6,
      valign: "mid",
      fit: "shrink",
    });
  });

  pptPaperCard(slide, pptx, {
    x: 8.45,
    y: 5.55,
    w: 4.25,
    h: 0.95,
    fill: HEX.manilla,
  });
  slide.addText(profileData.institution, {
    x: 8.7,
    y: 5.66,
    w: 3.8,
    h: 0.32,
    fontFace: PPT_FONT_BODY,
    fontSize: 11,
    bold: true,
    color: HEX.ink,
    fit: "shrink",
  });
  slide.addText(`${profileData.degree} - IPK ${profileData.ipk}`, {
    x: 8.7,
    y: 6.0,
    w: 3.8,
    h: 0.32,
    fontFace: PPT_FONT_BODY,
    fontSize: 9,
    color: HEX.ink2,
    fit: "shrink",
  });
  return slide;
}

function buildPptAbout(pptx) {
  const slide = pptBaseSlide(pptx);
  pptTitleBlock(slide, pptx, "Profil", "Tentang Saya");

  pptPaperCard(slide, pptx, { x: 0.55, y: 1.68, w: 4.35, h: 5.12 });
  slide.addText("PROFIL SINGKAT", {
    x: 0.78,
    y: 1.84,
    w: 3.8,
    h: 0.26,
    fontFace: PPT_FONT_BODY,
    fontSize: 8.5,
    bold: true,
    color: HEX.clayDark,
    charSpacing: 1.2,
  });
  slide.addText(profileData.description, {
    x: 0.78,
    y: 2.16,
    w: 3.88,
    h: 2.5,
    fontFace: PPT_FONT_BODY,
    fontSize: 10.2,
    color: HEX.ink2,
    lineSpacingMultiple: 1.2,
    fit: "shrink",
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.78,
    y: 4.82,
    w: 3.88,
    h: 0,
    line: { color: HEX.rule, width: 1, dashType: "dash" },
  });
  slide.addText(
    [
      {
        text: "PENDIDIKAN\n",
        options: {
          fontSize: 8,
          bold: true,
          color: HEX.mute,
          charSpacing: 1,
        },
      },
      {
        text: `${profileData.institution} - ${profileData.degree}\n\n`,
        options: { fontSize: 10.5, bold: true, color: HEX.ink },
      },
      {
        text: "IPK & PRESTASI\n",
        options: {
          fontSize: 8,
          bold: true,
          color: HEX.mute,
          charSpacing: 1,
        },
      },
      {
        text: `${profileData.ipk} - Juara 1 CORISINDO 2024\n\n`,
        options: { fontSize: 10.5, bold: true, color: HEX.ink },
      },
      {
        text: "DOMISILI\n",
        options: {
          fontSize: 8,
          bold: true,
          color: HEX.mute,
          charSpacing: 1,
        },
      },
      {
        text: profileData.location,
        options: { fontSize: 10.5, bold: true, color: HEX.ink },
      },
    ],
    {
      x: 0.78,
      y: 4.98,
      w: 3.88,
      h: 1.65,
      fontFace: PPT_FONT_BODY,
      fontSize: 10.5,
      color: HEX.ink2,
      valign: "top",
      fit: "shrink",
      lineSpacingMultiple: 1.05,
    }
  );

  const cardW = (7.63 - 0.2) / 2;
  skillsData.forEach((category, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 5.12 + col * (cardW + 0.2);
    const y = 1.68 + row * 2.62;
    pptPaperCard(slide, pptx, { x, y, w: cardW, h: 2.48 });
    slide.addText(category.category, {
      x: x + 0.22,
      y: y + 0.16,
      w: cardW - 0.44,
      h: 0.4,
      fontFace: PPT_FONT_HEAD,
      fontSize: 12.5,
      bold: true,
      color: HEX.clayDark,
      fit: "shrink",
    });
    slide.addText(category.skills.join(" · "), {
      x: x + 0.22,
      y: y + 0.62,
      w: cardW - 0.44,
      h: 1.72,
      fontFace: PPT_FONT_BODY,
      fontSize: 9.5,
      color: HEX.ink2,
      lineSpacingMultiple: 1.15,
      fit: "shrink",
    });
  });
  return slide;
}

function buildPptExperience(pptx, exp, index, total, image) {
  const slide = pptBaseSlide(pptx);
  pptTitleBlock(
    slide,
    pptx,
    `Pengalaman ${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    exp.institution,
    22
  );
  slide.addText(
    `${exp.position}  ·  ${exp.duration}  ·  ${exp.type}`,
    {
      x: 0.55,
      y: 1.5,
      w: 11.6,
      h: 0.3,
      fontFace: PPT_FONT_BODY,
      fontSize: 12,
      bold: true,
      color: HEX.clayDark,
      fit: "shrink",
    }
  );

  pptAddImage(slide, pptx, image, { x: 0.55, y: 1.92, w: 5.15, h: 3.45 });

  const responsibilities = (exp.responsibilities || []).slice(0, 4);
  if (responsibilities.length) {
    slide.addText(
      responsibilities.map((item) => `• ${item}`).join("\n"),
      {
        x: 6.0,
        y: 1.92,
        w: 6.75,
        h: 2.15,
        fontFace: PPT_FONT_BODY,
        fontSize: 10.5,
        color: HEX.ink2,
        lineSpacingMultiple: 1.18,
        fit: "shrink",
      }
    );
  }

  slide.addText("TOOLS & TEKNOLOGI", {
    x: 6.0,
    y: 4.16,
    w: 4,
    h: 0.24,
    fontFace: PPT_FONT_BODY,
    fontSize: 8.5,
    bold: true,
    color: HEX.clayDark,
    charSpacing: 1.2,
  });
  slide.addText((exp.tools || []).join(" · "), {
    x: 6.0,
    y: 4.42,
    w: 6.75,
    h: 0.8,
    fontFace: PPT_FONT_BODY,
    fontSize: 10,
    color: HEX.ink2,
    fit: "shrink",
  });

  slide.addText("TAGS", {
    x: 0.55,
    y: 5.55,
    w: 3,
    h: 0.24,
    fontFace: PPT_FONT_BODY,
    fontSize: 8.5,
    bold: true,
    color: HEX.clayDark,
    charSpacing: 1.2,
  });
  slide.addText((exp.tags || []).join(" · "), {
    x: 0.55,
    y: 5.8,
    w: 5.15,
    h: 0.5,
    fontFace: PPT_FONT_BODY,
    fontSize: 10,
    color: HEX.mute,
    fit: "shrink",
  });

  if (exp.achievements?.length) {
    pptPaperCard(slide, pptx, {
      x: 6.0,
      y: 5.35,
      w: 6.75,
      h: 1.25,
      fill: HEX.clayLight,
      line: HEX.clayDark,
      lineWidth: 1,
    });
    slide.addText("PENCAPAIAN", {
      x: 6.22,
      y: 5.45,
      w: 4,
      h: 0.24,
      fontFace: PPT_FONT_BODY,
      fontSize: 8.5,
      bold: true,
      color: HEX.clayDark,
      charSpacing: 1.2,
    });
    slide.addText(exp.achievements[0], {
      x: 6.22,
      y: 5.72,
      w: 6.32,
      h: 0.75,
      fontFace: PPT_FONT_BODY,
      fontSize: 10.5,
      bold: true,
      color: HEX.ink,
      lineSpacingMultiple: 1.15,
      fit: "shrink",
    });
  }
  return slide;
}

function buildPptProject(pptx, project, index, total, image) {
  const slide = pptBaseSlide(pptx);
  pptTitleBlock(
    slide,
    pptx,
    `Proyek ${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    project.nameProject,
    24
  );

  slide.addText(`${project.pub_year}  ·  ${(project.tags || []).join(" · ")}`, {
    x: 0.55,
    y: 1.5,
    w: 8,
    h: 0.3,
    fontFace: PPT_FONT_BODY,
    fontSize: 11.5,
    bold: true,
    color: HEX.clayDark,
    fit: "shrink",
  });

  pptAddImage(slide, pptx, image, { x: 0.55, y: 1.92, w: 6.55, h: 4.1 });

  slide.addText(project.tagline, {
    x: 7.42,
    y: 1.92,
    w: 5.36,
    h: 1.15,
    fontFace: PPT_FONT_BODY,
    fontSize: 12.5,
    color: HEX.ink2,
    lineSpacingMultiple: 1.2,
    fit: "shrink",
  });

  slide.addText("TECH STACK", {
    x: 7.42,
    y: 3.18,
    w: 4,
    h: 0.24,
    fontFace: PPT_FONT_BODY,
    fontSize: 8.5,
    bold: true,
    color: HEX.clayDark,
    charSpacing: 1.2,
  });
  slide.addText((project.techstack || []).join(" · "), {
    x: 7.42,
    y: 3.44,
    w: 5.36,
    h: 1.0,
    fontFace: PPT_FONT_BODY,
    fontSize: 10.5,
    color: HEX.ink2,
    lineSpacingMultiple: 1.15,
    fit: "shrink",
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 7.42,
    y: 4.72,
    w: 5.36,
    h: 0,
    line: { color: HEX.rule, width: 1, dashType: "dash" },
  });

  slide.addText("DETAIL PROYEK", {
    x: 7.42,
    y: 4.88,
    w: 4,
    h: 0.24,
    fontFace: PPT_FONT_BODY,
    fontSize: 8.5,
    bold: true,
    color: HEX.clayDark,
    charSpacing: 1.2,
  });
  slide.addText(`Halaman portofolio: ${project.url}`, {
    x: 7.42,
    y: 5.14,
    w: 5.36,
    h: 0.55,
    fontFace: PPT_FONT_BODY,
    fontSize: 10.5,
    color: HEX.mute,
    fit: "shrink",
  });

  slide.addText(`${profileData.name} - ${profileData.position}`, {
    x: 0.55,
    y: 6.18,
    w: 6.55,
    h: 0.3,
    fontFace: PPT_FONT_BODY,
    fontSize: 10,
    color: HEX.mute,
    fit: "shrink",
  });
  return slide;
}

function buildPptContact(pptx) {
  const slide = pptBaseSlide(pptx);
  pptTitleBlock(slide, pptx, "Kontak", "Mari Terhubung");

  slide.addText(
    "Terbuka untuk peluang IT Support, System Administration, dan pengembangan web - full-time, kontrak, atau proyek.",
    {
      x: 0.55,
      y: 1.75,
      w: 6.3,
      h: 1.25,
      fontFace: PPT_FONT_BODY,
      fontSize: 14,
      color: HEX.ink2,
      lineSpacingMultiple: 1.25,
      fit: "shrink",
    }
  );

  const rows = [
    ["EMAIL", profileData.email],
    ["WHATSAPP", profileData.phone],
    ["LINKEDIN", cleanUrl(profileData.linkedin)],
    ["DOMISILI", profileData.location],
    ["GITHUB", "github.com/dimdimah"],
  ];
  rows.forEach(([label, value], index) => {
    const y = 3.18 + index * 0.64;
    slide.addShape(pptx.ShapeType.line, {
      x: 0.55,
      y,
      w: 6.3,
      h: 0,
      line: { color: HEX.rule, width: 0.75, dashType: "dash" },
    });
    slide.addText(label, {
      x: 0.55,
      y: y + 0.08,
      w: 1.25,
      h: 0.28,
      fontFace: PPT_FONT_BODY,
      fontSize: 8.5,
      bold: true,
      color: HEX.clayDark,
      charSpacing: 1,
      fit: "shrink",
    });
    slide.addText(value, {
      x: 1.85,
      y: y + 0.05,
      w: 5.0,
      h: 0.34,
      fontFace: PPT_FONT_BODY,
      fontSize: 11.5,
      bold: true,
      color: HEX.ink,
      fit: "shrink",
    });
  });

  pptPaperCard(slide, pptx, {
    x: 7.35,
    y: 1.75,
    w: 5.43,
    h: 4.65,
    fill: HEX.paper,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 9.9,
    y: 1.62,
    w: 0.75,
    h: 0.24,
    rectRadius: 0.04,
    fill: { color: HEX.clay },
    line: { color: HEX.clay, width: 0 },
  });
  slide.addText(profileData.name, {
    x: 7.7,
    y: 2.1,
    w: 4.75,
    h: 1.0,
    fontFace: PPT_FONT_HEAD,
    fontSize: 27,
    bold: true,
    color: HEX.ink,
    fit: "shrink",
  });
  slide.addText(profileData.position, {
    x: 7.7,
    y: 3.05,
    w: 4.75,
    h: 0.4,
    fontFace: PPT_FONT_BODY,
    fontSize: 15,
    bold: true,
    color: HEX.clayDark,
  });
  slide.addText(
    `${profileData.institution}\n${profileData.degree}\nIPK ${profileData.ipk}`,
    {
      x: 7.7,
      y: 3.55,
      w: 4.75,
      h: 1.2,
      fontFace: PPT_FONT_BODY,
      fontSize: 11.5,
      color: HEX.ink2,
      lineSpacingMultiple: 1.25,
    }
  );
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 7.72,
    y: 5.54,
    w: 0.18,
    h: 0.18,
    fill: { color: HEX.good },
    line: { color: HEX.good, width: 0 },
  });
  slide.addText("Tersedia untuk peluang baru", {
    x: 7.98,
    y: 5.45,
    w: 4.5,
    h: 0.4,
    fontFace: PPT_FONT_BODY,
    fontSize: 11,
    bold: true,
    color: HEX.good,
  });
  return slide;
}

export async function exportPortfolioPPT() {
  const mod = await import("pptxgenjs");
  const PptxGenJS = mod.default || mod;
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_16x9";
  pptx.author = profileData.name;
  pptx.company = profileData.name;
  pptx.subject = "Portofolio IT Support & Programmer";
  pptx.title = `Portofolio - ${profileData.name}`;

  const [projectImages, experienceImages] = await Promise.all([
    loadProjectImages(),
    loadExperienceImages(),
  ]);

  const slides = [];
  slides.push(buildPptCover(pptx));
  slides.push(buildPptAbout(pptx));
  experienceData.forEach((exp, index) => {
    slides.push(
      buildPptExperience(
        pptx,
        exp,
        index,
        experienceData.length,
        experienceImages[exp.id]
      )
    );
  });
  projectDatas.forEach((project, index) => {
    slides.push(
      buildPptProject(
        pptx,
        project,
        index,
        projectDatas.length,
        projectImages[project.id]
      )
    );
  });
  slides.push(buildPptContact(pptx));

  slides.forEach((slide, index) => pptFooter(slide, pptx, index + 1, slides.length));

  await pptx.writeFile({
    fileName: `${slugify(`Portofolio ${profileData.name}`)}.pptx`,
  });
}
