import type { Portfolio } from "../types/Portfolio";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildHTML(portfolio: Portfolio) {
  const p = portfolio;

  const skills = p.skills.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("");

  const projects = p.projects
    .map(
      (x) => `
      <div class="card">
        <div class="h3">${escapeHtml(x.name || "Untitled Project")}</div>
        ${x.description ? `<div class="muted">${escapeHtml(x.description)}</div>` : ""}
        ${x.technologies ? `<div class="small muted"><b>Tech:</b> ${escapeHtml(x.technologies)}</div>` : ""}
        ${x.link ? `<div class="small muted"><b>Link:</b> <a href="${escapeHtml(x.link)}" target="_blank" rel="noopener">${escapeHtml(x.link)}</a></div>` : ""}
      </div>
    `
    )
    .join("");

  const experience = p.experience
    .map(
      (x) => `
      <div class="card">
        <div class="h3">${escapeHtml(x.role || "Role")}${x.company ? ` — ${escapeHtml(x.company)}` : ""}</div>
        <div class="small muted">${escapeHtml([x.startDate, x.endDate].filter(Boolean).join(" - "))}</div>
        ${x.location ? `<div class="small muted">${escapeHtml(x.location)}</div>` : ""}
        ${x.description ? `<div class="muted">${escapeHtml(x.description)}</div>` : ""}
      </div>
    `
    )
    .join("");

  const education = p.education
    .map(
      (x) => `
      <div class="card">
        <div class="h3">${escapeHtml(x.institution || "Institution")}</div>
        <div class="muted">${escapeHtml([x.degree, x.field].filter(Boolean).join(" • "))}</div>
        <div class="small muted">${escapeHtml([x.startDate, x.endDate].filter(Boolean).join(" - "))}</div>
        ${x.description ? `<div class="muted">${escapeHtml(x.description)}</div>` : ""}
      </div>
    `
    )
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(p.personalInfo.fullName || "Portfolio")}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { 
      font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; 
      background: linear-gradient(135deg, #0f172a 0%, #020617 100%);
      color: #e5e7eb; 
      min-height: 100vh;
      line-height: 1.6;
    }
    .wrap { max-width: 900px; margin: 0 auto; padding: 48px 32px; }
    .header { 
      border-bottom: 1px solid rgba(148,163,184,0.15); 
      padding-bottom: 24px; 
      margin-bottom: 32px;
      position: relative;
    }
    .header::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 0;
      width: 100px;
      height: 3px;
      background: linear-gradient(90deg, #3b82f6, #8b5cf6);
      border-radius: 2px;
    }
    .h1 { 
      font-size: 36px; 
      font-weight: 800; 
      background: linear-gradient(135deg, #fff 0%, #cbd5e1 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .h2 { 
      color: #60a5fa; 
      margin-top: 8px; 
      font-size: 18px;
      font-weight: 500;
    }
    .muted { color: rgba(229,231,235,0.85); margin-top: 8px; }
    .small { font-size: 13px; }
    .section { margin-top: 32px; }
    .sectionTitle { 
      font-size: 11px; 
      letter-spacing: .15em; 
      text-transform: uppercase; 
      color: #60a5fa; 
      font-weight: 700;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .sectionTitle::after {
      content: '';
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, rgba(96,165,250,0.3), transparent);
    }
    .chips { display: flex; flex-wrap: wrap; gap: 10px; }
    .chip { 
      display: inline-block; 
      padding: 8px 16px; 
      border-radius: 999px; 
      background: linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.15) 100%);
      border: 1px solid rgba(59,130,246,0.25); 
      font-size: 13px;
      font-weight: 500;
      color: #93c5fd;
      transition: all 0.2s;
    }
    .cards { display: grid; gap: 16px; }
    .card { 
      border-radius: 16px; 
      padding: 20px; 
      background: rgba(30,41,59,0.5); 
      border: 1px solid rgba(148,163,184,0.1);
      backdrop-filter: blur(8px);
      transition: all 0.2s;
    }
    .card:hover {
      border-color: rgba(148,163,184,0.2);
      transform: translateY(-2px);
    }
    .h3 { font-weight: 700; font-size: 16px; color: #f8fafc; }
    .contact-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 8px;
      margin-top: 16px;
    }
    .contact-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: #94a3b8;
    }
    .contact-item strong {
      color: #64748b;
      font-weight: 500;
    }
    a { color: #60a5fa; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .bio {
      margin-top: 16px;
      padding: 16px;
      background: rgba(30,41,59,0.3);
      border-radius: 12px;
      border-left: 3px solid #3b82f6;
      font-style: italic;
      color: #cbd5e1;
    }
    @media print {
      body { background: white; color: black; }
      .wrap { padding: 20px; }
      .muted { color: #333; }
      .sectionTitle { color: #111; }
      .card { background: #f9fafb; border: 1px solid #e5e7eb; }
      .chip { background: #f3f4f6; border: 1px solid #d1d5db; color: #374151; }
      .h1 { -webkit-text-fill-color: #111; color: #111; }
      .h2 { color: #3b82f6; }
      .header::after { background: #3b82f6; }
    }
    @media (max-width: 640px) {
      .wrap { padding: 24px 16px; }
      .h1 { font-size: 28px; }
      .contact-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <div class="h1">${escapeHtml(p.personalInfo.fullName || "Your Name")}</div>
      <div class="h2">${escapeHtml(p.personalInfo.title || "Your Title")}</div>
      <div class="contact-grid">
        ${p.personalInfo.email ? `<div class="contact-item"><strong>Email:</strong> <a href="mailto:${escapeHtml(p.personalInfo.email)}">${escapeHtml(p.personalInfo.email)}</a></div>` : ""}
        ${p.personalInfo.phone ? `<div class="contact-item"><strong>Phone:</strong> ${escapeHtml(p.personalInfo.phone)}</div>` : ""}
        ${p.personalInfo.location ? `<div class="contact-item"><strong>Location:</strong> ${escapeHtml(p.personalInfo.location)}</div>` : ""}
        ${p.personalInfo.website ? `<div class="contact-item"><strong>Website:</strong> <a href="${escapeHtml(p.personalInfo.website)}" target="_blank" rel="noopener">${escapeHtml(p.personalInfo.website)}</a></div>` : ""}
      </div>
      ${p.personalInfo.bio ? `<div class="bio">${escapeHtml(p.personalInfo.bio)}</div>` : ""}
    </div>

    ${p.skills.length > 0 ? `
    <div class="section">
      <div class="sectionTitle">Skills</div>
      <div class="chips">${skills}</div>
    </div>
    ` : ""}

    ${p.projects.length > 0 ? `
    <div class="section">
      <div class="sectionTitle">Projects</div>
      <div class="cards">${projects}</div>
    </div>
    ` : ""}

    ${p.experience.length > 0 ? `
    <div class="section">
      <div class="sectionTitle">Experience</div>
      <div class="cards">${experience}</div>
    </div>
    ` : ""}

    ${p.education.length > 0 ? `
    <div class="section">
      <div class="sectionTitle">Education</div>
      <div class="cards">${education}</div>
    </div>
    ` : ""}
  </div>
</body>
</html>`;
}

export function downloadHTML(portfolio: Portfolio) {
  const html = buildHTML(portfolio);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${(portfolio.personalInfo.fullName || "portfolio").replace(/ /g, "_")}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();

  URL.revokeObjectURL(url);
}

export async function downloadPDF(portfolio: Portfolio) {
  const html = buildHTML(portfolio);

  const w = window.open("", "_blank");
  if (!w) throw new Error("Popup blocked. Allow popups to download PDF.");

  w.document.open();
  w.document.write(html);
  w.document.close();

  await new Promise((r) => setTimeout(r, 400));

  w.focus();
  w.print();
}
