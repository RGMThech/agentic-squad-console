import { SITE } from "@/lib/brand";

// Rota própria (e não app/robots.ts) porque o Next não gera a linha Content-Signal.
export const dynamic = "force-static";

const AREAS_INTERNAS = ["/login", "/squads", "/s/", "/admin", "/conta", "/api/"];

export function GET() {
  const txt = [
    "User-agent: *",
    "Allow: /",
    ...AREAS_INTERNAS.map((p) => `Disallow: ${p}`),
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "",
    `Sitemap: ${SITE.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
