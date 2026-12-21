import { BRAND, SITE } from "@/lib/brand";
import { landingMarkdown } from "@/lib/landing";

export const dynamic = "force-static";

export function GET() {
  return new Response(landingMarkdown(SITE, BRAND), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
