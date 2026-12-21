import { BRAND, SITE } from "@/lib/brand";
import { landingMarkdown } from "@/lib/landing";

// Versão Markdown da landing. O middleware entrega esta rota em "/" quando o agente pede Accept: text/markdown.
export const dynamic = "force-static";

export function GET() {
  return new Response(landingMarkdown(SITE, BRAND), { headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" } });
}
