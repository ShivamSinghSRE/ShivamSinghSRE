/**
 * Builds the profile SVG set. Presentation attributes only, so GitHub's
 * SVG sanitiser has nothing in a <style> block to strip.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sans =
  "ui-sans-serif, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif";

const themes = {
  dark: {
    bg: "#0c1222",
    bg2: "#141c2f",
    line: "#2a3a56",
    text: "#e7edf6",
    muted: "#b7c3d6",
    faint: "#8ea0bd",
    accent: "#3b82f6",
    accentText: "#d6e4ff",
    cyan: "#3aa7b8",
  },
  light: {
    bg: "#f4f6f9",
    bg2: "#ffffff",
    line: "#d5dce8",
    text: "#121826",
    muted: "#3d4c63",
    faint: "#5c6d88",
    accent: "#1d4ed8",
    accentText: "#1d4ed8",
    cyan: "#0f766e",
  },
};

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function topology(x, y, c) {
  const nodes = [
    [0, 36],
    [150, 8],
    [96, 108],
    [210, 78],
    [36, 176],
    [168, 188],
    [250, 150],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [2, 4],
    [4, 5],
    [3, 6],
    [5, 6],
  ];
  const lines = edges
    .map(([a, b]) => {
      const [x1, y1] = nodes[a];
      const [x2, y2] = nodes[b];
      return `<line x1="${x + x1}" y1="${y + y1}" x2="${x + x2}" y2="${y + y2}" stroke="${c.line}" stroke-width="1.25"/>`;
    })
    .join("");
  const dots = nodes
    .map(([nx, ny], i) => {
      const fill = i === 3 ? c.accent : i === 6 ? c.cyan : c.faint;
      const r = i === 3 ? 6 : 4;
      return `<circle cx="${x + nx}" cy="${y + ny}" r="${r}" fill="${fill}"/>`;
    })
    .join("");
  return `<g fill="none" stroke="none">${lines}${dots}</g>`;
}

function hero(mode) {
  const c = themes[mode];
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 460" width="1200" height="460" role="img" aria-labelledby="title desc">
  <title id="title">Shivam Singh</title>
  <desc id="desc">Principal SRE, DevSecOps, Cloud Security, and AI Infrastructure. Engineering reliable, secure and intelligent infrastructure at scale. San Francisco, CA.</desc>
  <rect width="1200" height="460" fill="${c.bg}"/>
  <rect x="0" y="0" width="1200" height="3" fill="${c.accent}"/>
  <g opacity="0.95">${topology(900, 120, c)}</g>
  <text x="64" y="92" fill="${c.accentText}" font-family="${sans}" font-size="14" font-weight="600" letter-spacing="2.4">SAN FRANCISCO, CA</text>
  <text x="64" y="178" fill="${c.text}" font-family="${sans}" font-size="64" font-weight="650" letter-spacing="-1.2">SHIVAM SINGH</text>
  <text x="64" y="236" fill="${c.text}" font-family="${sans}" font-size="20" font-weight="500">Principal SRE   ·   DevSecOps   ·   Cloud Security   ·   AI Infrastructure</text>
  <text x="64" y="286" fill="${c.muted}" font-family="${sans}" font-size="18">Engineering reliable, secure and intelligent infrastructure at scale.</text>
  <line x1="64" y1="340" x2="460" y2="340" stroke="${c.line}" stroke-width="1"/>
  <text x="64" y="388" fill="${c.muted}" font-family="${sans}" font-size="16">8+ years   ·   Azure, AWS, and GCP   ·   Kubernetes   ·   International remote</text>
</svg>
`;
}

function heroMobile(mode) {
  const c = themes[mode];
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 860" width="640" height="860" role="img" aria-labelledby="title desc">
  <title id="title">Shivam Singh</title>
  <desc id="desc">Principal SRE, DevSecOps, Cloud Security, and AI Infrastructure. Engineering reliable, secure and intelligent infrastructure at scale. San Francisco, CA.</desc>
  <rect width="640" height="860" fill="${c.bg}"/>
  <rect width="640" height="4" fill="${c.accent}"/>
  <text x="40" y="78" fill="${c.accentText}" font-family="${sans}" font-size="16" font-weight="600" letter-spacing="2">SAN FRANCISCO, CA</text>
  <text x="40" y="150" fill="${c.text}" font-family="${sans}" font-size="48" font-weight="650">SHIVAM SINGH</text>
  <text x="40" y="214" fill="${c.text}" font-family="${sans}" font-size="24" font-weight="500">Principal SRE</text>
  <text x="40" y="252" fill="${c.text}" font-family="${sans}" font-size="24" font-weight="500">DevSecOps · Cloud Security</text>
  <text x="40" y="290" fill="${c.text}" font-family="${sans}" font-size="24" font-weight="500">AI Infrastructure</text>
  <text x="40" y="350" fill="${c.muted}" font-family="${sans}" font-size="20">Engineering reliable, secure and</text>
  <text x="40" y="380" fill="${c.muted}" font-family="${sans}" font-size="20">intelligent infrastructure at scale.</text>
  <line x1="40" y1="424" x2="280" y2="424" stroke="${c.line}" stroke-width="1"/>
  <text x="40" y="468" fill="${c.muted}" font-family="${sans}" font-size="18">8+ years · Azure, AWS, and GCP</text>
  <text x="40" y="498" fill="${c.muted}" font-family="${sans}" font-size="18">Kubernetes · International remote</text>
  <g transform="translate(180 560) scale(0.9)">${topology(0, 0, c)}</g>
</svg>
`;
}

function card({ kicker, title, line }) {
  const c = themes.dark;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 200" width="720" height="200" role="img">
  <title>${esc(title)}</title>
  <rect width="720" height="200" rx="12" fill="${c.bg}"/>
  <rect x="0" y="0" width="4" height="200" fill="${c.accent}"/>
  <text x="36" y="52" fill="${c.cyan}" font-family="${sans}" font-size="13" font-weight="600" letter-spacing="1.4">${esc(kicker.toUpperCase())}</text>
  <text x="36" y="102" fill="${c.text}" font-family="${sans}" font-size="28" font-weight="620">${esc(title)}</text>
  <text x="36" y="146" fill="${c.muted}" font-family="${sans}" font-size="16">${esc(line)}</text>
</svg>
`;
}

function flowLines(title, steps) {
  const c = themes.dark;
  const boxW = 170;
  const gap = 22;
  const start = 24;
  const y = 78;
  const width = Math.max(980, start * 2 + steps.length * boxW + (steps.length - 1) * gap);
  const parts = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 220" width="${width}" height="220" role="img">`,
    `<title>${esc(title)}</title>`,
    `<desc>Sanitised diagram. Component names only. No endpoints, addresses, or account identifiers.</desc>`,
    `<rect width="${width}" height="220" rx="12" fill="${c.bg}"/>`,
    `<text x="24" y="40" fill="${c.faint}" font-family="${sans}" font-size="12" font-weight="600" letter-spacing="1.3">${esc(title.toUpperCase())}</text>`,
  ];
  steps.forEach((lines, i) => {
    const x = start + i * (boxW + gap);
    parts.push(
      `<rect x="${x}" y="${y}" width="${boxW}" height="92" rx="8" fill="${c.bg2}" stroke="${i === 0 ? c.accent : c.line}"/>`,
    );
    lines.forEach((line, li) => {
      parts.push(
        `<text x="${x + 14}" y="${y + 36 + li * 22}" fill="${li === 0 ? c.text : c.muted}" font-family="${sans}" font-size="${li === 0 ? 15 : 13}" font-weight="${li === 0 ? 600 : 400}">${esc(line)}</text>`,
      );
    });
    if (i < steps.length - 1) {
      const x1 = x + boxW + 2;
      const x2 = x + boxW + gap - 6;
      const mid = y + 46;
      parts.push(
        `<line x1="${x1}" y1="${mid}" x2="${x2}" y2="${mid}" stroke="${c.faint}" stroke-width="1.25"/>`,
        `<path d="M${x2 - 6} ${mid - 4} L${x2} ${mid} L${x2 - 6} ${mid + 4}" fill="none" stroke="${c.faint}" stroke-width="1.25"/>`,
      );
    }
  });
  parts.push(`</svg>`);
  return parts.join("\n");
}

function cert(issuer, lines, level) {
  const c = themes.dark;
  const title = lines.join(" ");
  const nameSvg = lines
    .map(
      (line, i) =>
        `<text x="32" y="${100 + i * 32}" fill="${c.text}" font-family="${sans}" font-size="24" font-weight="620">${esc(line)}</text>`,
    )
    .join("\n  ");
  const after = 100 + (lines.length - 1) * 32;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" width="640" height="240" role="img">
  <title>${esc(title)}</title>
  <desc>${esc(issuer)}. Verification link is not published.</desc>
  <rect width="640" height="240" rx="12" fill="${c.bg}"/>
  <rect x="0" y="0" width="640" height="3" fill="${c.accent}"/>
  <text x="32" y="52" fill="${c.cyan}" font-family="${sans}" font-size="13" font-weight="600" letter-spacing="1.5">${esc(issuer.toUpperCase())}</text>
  ${nameSvg}
  <text x="32" y="${after + 40}" fill="${c.muted}" font-family="${sans}" font-size="16">${esc(level)}</text>
  <text x="32" y="${after + 72}" fill="${c.faint}" font-family="${sans}" font-size="13">Credential link not published</text>
</svg>
`;
}

function icon() {
  const c = themes.dark;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img">
  <title>Shivam Singh</title>
  <rect width="64" height="64" rx="12" fill="${c.bg}"/>
  <circle cx="18" cy="40" r="4" fill="${c.accent}"/>
  <circle cx="34" cy="22" r="4" fill="${c.cyan}"/>
  <circle cx="48" cy="40" r="4" fill="${c.faint}"/>
  <path d="M18 40 L34 22 L48 40" fill="none" stroke="${c.line}" stroke-width="1.5"/>
</svg>
`;
}

function og() {
  const c = themes.dark;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img">
  <title>Shivam Singh</title>
  <rect width="1200" height="630" fill="${c.bg}"/>
  <rect width="1200" height="4" fill="${c.accent}"/>
  ${topology(820, 180, c)}
  <text x="72" y="230" fill="${c.accentText}" font-family="${sans}" font-size="16" font-weight="600" letter-spacing="2.6">SAN FRANCISCO, CA</text>
  <text x="72" y="320" fill="${c.text}" font-family="${sans}" font-size="72" font-weight="650">Shivam Singh</text>
  <text x="72" y="390" fill="${c.text}" font-family="${sans}" font-size="28">Principal SRE · DevSecOps · Cloud Security</text>
  <text x="72" y="450" fill="${c.muted}" font-family="${sans}" font-size="22">Reliable, secure infrastructure on Azure, AWS, and GCP.</text>
</svg>
`;
}

const write = (rel, body) => {
  writeFileSync(join(root, rel), body);
};

write("assets/banners/hero-dark.svg", hero("dark"));
write("assets/banners/hero-light.svg", hero("light"));
write("assets/banners/hero-mobile-dark.svg", heroMobile("dark"));
write("assets/banners/hero-mobile-light.svg", heroMobile("light"));
write("assets/icons/mark.svg", icon());
write("assets/og.svg", og());

const cards = [
  ["project-cards/fifa-qatar-2022.svg", "Neoma AI · 2022", "FIFA World Cup Qatar", "Private EKS, WAF, Security Hub, Datadog"],
  ["project-cards/fifa-womens-2023.svg", "Neoma AI · 2023", "FIFA Women's World Cup", "Canary and blue-green on Kubernetes"],
  ["project-cards/gaia.svg", "Neoma AI", "GAIA Kubernetes platform", "Terraform EKS, Argo CD, multi-region ECR"],
  ["project-cards/greece-transport.svg", "Neoma AI", "Transport Ministry of Greece", "GitOps, Helm, Istio, chaos experiments"],
  ["project-cards/dhamecha-intelligence.svg", "Ezaix", "Security Intelligence Platform", "Findings from 50 pipelines, every five minutes"],
  ["project-cards/dhamecha-gates.svg", "Ezaix", "DevSecOps pipeline gates", "Blocking scans on Azure DevOps"],
  ["project-cards/multitenant-compliance.svg", "Ezaix", "Four-tenant compliance", "Isolated AKS estates, SOC 2 evidence"],
  ["project-cards/south-dakota-aks.svg", "Ezaix", "Private SOC 2 AKS", "Firewall, VPN, Front Door Premium WAF"],
];
for (const [file, kicker, title, line] of cards) {
  write(`assets/${file}`, card({ kicker, title, line }));
}

write(
  "assets/certifications/aws-devops-engineer-professional.svg",
  cert("Amazon Web Services", ["DevOps Engineer", "Professional"], "Professional certification"),
);
write(
  "assets/certifications/gcp-professional-cloud-architect.svg",
  cert("Google Cloud", ["Professional", "Cloud Architect"], "Professional certification"),
);
write(
  "assets/certifications/gcp-professional-cloud-security-engineer.svg",
  cert("Google Cloud", ["Professional Cloud", "Security Engineer"], "Professional certification"),
);

const diagrams = {
  "architecture/fifa-eks.svg": [
    "FIFA World Cup Qatar 2022 — private EKS",
    [["Edge", "WAF"], ["Network", "Firewall"], ["Compute", "Private EKS"], ["Signals", "Datadog"], ["Checks", "Security Hub"]],
  ],
  "architecture/gitops-delivery.svg": [
    "FIFA Women's World Cup 2023 — release path",
    [["Build", "CI"], ["Ship", "Canary"], ["Cut over", "Blue-green"], ["Recover", "Auto rollback"]],
  ],
  "architecture/gaia-gitops.svg": [
    "GAIA — global Kubernetes platform",
    [["Define", "Terraform"], ["Run", "Amazon EKS"], ["Sync", "Argo CD"], ["Images", "Multi-region ECR"]],
  ],
  "architecture/istio-resilience.svg": [
    "Transport Ministry of Greece",
    [["Release", "GitOps"], ["Package", "Helm"], ["Mesh", "Istio"], ["Prove", "Chaos tests"]],
  ],
  "architecture/findings-register.svg": [
    "Security Intelligence Platform",
    [["Source", "50 pipelines"], ["Sync", "Every 5 min"], ["API", "Fastify"], ["Store", "PostgreSQL"], ["Edge", "Traefik on AKS"]],
  ],
  "architecture/pipeline-gates.svg": [
    "DevSecOps pipeline gate",
    [["Secrets", "Gitleaks"], ["Code", "Semgrep"], ["Images", "Trivy, Grype"], ["IaC", "Checkov"], ["App", "OWASP ZAP"]],
  ],
  "architecture/four-tenants.svg": [
    "Four isolated production tenants",
    [["Tenant", "Own AKS"], ["Data", "Own Atlas project"], ["Controls", "CIS aligned"], ["Evidence", "SOC 2"]],
  ],
  "architecture/private-edge.svg": [
    "Private SOC 2 AKS platform",
    [["Edge", "Front Door WAF"], ["Path", "VPN Gateway"], ["Policy", "Deny firewall"], ["Cluster", "Private AKS"]],
  ],
  "architecture/platform-pattern.svg": [
    "Reference platform pattern",
    [["Edge", "WAF and TLS"], ["Access", "Private network"], ["Cluster", "Kubernetes"], ["Delivery", "GitOps gates"], ["Signals", "SLOs"]],
  ],
};

for (const [file, [title, steps]] of Object.entries(diagrams)) {
  write(`assets/${file}`, flowLines(title, steps));
}

console.log("assets written");
