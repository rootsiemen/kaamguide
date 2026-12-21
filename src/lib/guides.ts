import fs from "node:fs";
import path from "node:path";

export interface Guide {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readingMinutes: number;
  contentHtml: string;
  faqs: { q: string; a: string }[];
  headings: { id: string; text: string }[];
}

export function slugifyHeading(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categoryAnchor(name: string): string {
  return "cat-" + slugifyHeading(name);
}

const CONTENT_DIR = path.join(process.cwd(), "content", "guides");

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx > 0) {
      meta[line.slice(0, idx).trim()] = line
        .slice(idx + 1)
        .trim()
        .replace(/^["']|["']$/g, "");
    }
  }
  return { meta, body: match[2] };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(s: string): string {
  return escapeHtml(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(
      /\[([^\]]+)\]\((https?:[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
}

/** Minimal markdown → HTML: headings, paragraphs, lists, tables, quotes, hr. */
export interface RenderedMd {
  html: string;
  headings: { id: string; text: string }[];
}

export function mdToHtml(md: string): RenderedMd {
  const headings: { id: string; text: string }[] = [];
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let i = 0;
  let listType: "ul" | "ol" | null = null;

  const closeList = () => {
    if (listType) {
      out.push(`</${listType}>`);
      listType = null;
    }
  };

  while (i < lines.length) {
    const line = lines[i];

    // Table block
    if (/^\s*\|.*\|\s*$/.test(line) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] ?? "")) {
      closeList();
      const header = line
        .split("|")
        .slice(1, -1)
        .map((c) => `<th>${inline(c.trim())}</th>`)
        .join("");
      out.push(`<table><thead><tr>${header}</tr></thead><tbody>`);
      i += 2;
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        const cells = lines[i]
          .split("|")
          .slice(1, -1)
          .map((c) => `<td>${inline(c.trim())}</td>`)
          .join("");
        out.push(`<tr>${cells}</tr>`);
        i++;
      }
      out.push("</tbody></table>");
      continue;
    }

    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      closeList();
      const level = h[1].length;
      if (level === 2) {
        const id = slugifyHeading(h[2]);
        headings.push({ id, text: h[2].replace(/\*\*/g, "") });
        out.push(`<h2 id="${id}" class="scroll-mt-28">${inline(h[2])}</h2>`);
      } else {
        out.push(`<h${level}>${inline(h[2])}</h${level}>`);
      }
      i++;
      continue;
    }

    if (/^\s*---+\s*$/.test(line)) {
      closeList();
      out.push("<hr />");
      i++;
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      closeList();
      out.push(`<blockquote>${inline(line.replace(/^\s*>\s?/, ""))}</blockquote>`);
      i++;
      continue;
    }

    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (ul || ol) {
      const type = ul ? "ul" : "ol";
      if (listType !== type) {
        closeList();
        out.push(`<${type}>`);
        listType = type as "ul" | "ol";
      }
      out.push(`<li>${inline((ul ?? ol)![1])}</li>`);
      i++;
      continue;
    }

    if (line.trim() === "") {
      closeList();
      i++;
      continue;
    }

    const imgLine = line.match(/^\s*!\[([^\]]*)\]\(((?:https?:|\/)[^)\s]+)\)\s*$/);
    if (imgLine) {
      closeList();
      out.push(
        `<img src="${imgLine[2]}" alt="${escapeHtml(imgLine[1])}" loading="lazy" decoding="async" />`,
      );
      i++;
      continue;
    }

    closeList();
    // Join wrapped paragraph lines
    const para: string[] = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() !== "" && !/^(#{2,4}\s|\s*[-*]\s|\s*\d+[.)]\s|\s*\||\s*!\[)/.test(lines[i])) {
      para.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${inline(para.join(" "))}</p>`);
  }
  closeList();
  return { html: out.join("\n"), headings };
}

function countWords(md: string): number {
  return md.split(/\s+/).filter(Boolean).length;
}


function extractFaqs(body: string): { q: string; a: string }[] {
  const m = body.match(/^##\s+.*(Aksar Poche Jane Wale Sawal|FAQ).*$/im);
  if (!m || m.index === undefined) return [];
  const section = body.slice(m.index + m[0].length);
  const parts = section.split(/\*\*([^*]+)\*\*/);
  const faqs: { q: string; a: string }[] = [];
  for (let i = 1; i < parts.length - 1; i += 2) {
    const q = parts[i].trim();
    if (!q.endsWith("?")) continue;
    const a = (parts[i + 1] ?? "")
      .split(/^##\s/m)[0]
      .split(/^\s*---\s*$/m)[0]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (a.length > 15) faqs.push({ q, a });
  }
  return faqs.slice(0, 10);
}

export function getAllGuides(): Guide[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { meta, body } = parseFrontmatter(raw);
      const rendered = mdToHtml(body);
      return {
        slug: file.replace(/\.md$/, ""),
        title: meta.title ?? file,
        description: meta.description ?? "",
        date: meta.date ?? "1970-01-01",
        category: meta.category ?? "General",
        readingMinutes: Math.max(1, Math.round(countWords(body) / 180)),
        contentHtml: rendered.html,
        headings: rendered.headings,
        faqs: extractFaqs(body),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getGuide(slug: string): Guide | undefined {
  return getAllGuides().find((g) => g.slug === slug);
}

export function getAllSlugs(): string[] {
  return getAllGuides().map((g) => g.slug);
}

export const CATEGORIES = [
  { name: "Passport", blurb: "Naya passport, renewal aur khoya hua passport" },
  { name: "NADRA / CNIC", blurb: "CNIC, B-Form aur family registration" },
  { name: "Driving License", blurb: "Learner, permanent license aur renewal" },
  { name: "Bills", blurb: "Bijli, gas aur utility bill check karna" },
  { name: "Tax / FBR", blurb: "Filer banana, tax return aur ATL check" },
  { name: "Domicile", blurb: "Domicile aur PRC certificate ka tareeqa" },
  { name: "Gaari / Vehicle", blurb: "Gaari verification, transfer aur token tax" },
  { name: "Certificates", blurb: "Birth, marriage, character aur degree attestation" },
  { name: "Schemes", blurb: "BISP, loan schemes, pension aur sahulat cards" },
  { name: "Mobile / PTA", blurb: "PTA registration, mobile tax aur DIRBS" },
];
