import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const out = fileURLToPath(new URL("../out/", import.meta.url));
const routes = ["", "ai-para-todos", "empresas", "agenda", "contacto", "privacidad"];
const read = route => readFileSync(join(out, route, "index.html"), "utf8");
const markup = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
for (const route of routes) {
  test(`/${route}: contenido, SEO, navegación y recursos`, () => {
    const html = read(route);
    const body = markup(html);
    assert.equal((body.match(/<h1\b/g) || []).length, 1);
    assert.match(html, /<html[^>]+lang="es"/);
    assert.ok(body.includes(`rel="canonical" href="https://bee-smart.ai/${route ? route + "/" : ""}"`));
    assert.match(body, /property="og:title"/);
    assert.match(body, /name="description"/);
    assert.match(body, /rel="icon"[^>]+favicon.svg/);
    assert.match(body, /<dialog[^>]+navigation-dialog/);
    assert.doesNotMatch(html, /formsubmit\.co|codex-preview|30 de septiembre|30 SEP/);
    for (const match of body.matchAll(/(?:src|href)="(\/(?:images|brands|_next)\/[^"?]+)"/g)) assert.ok(existsSync(join(out, match[1])), `Falta recurso ${match[1]}`);
    for (const match of body.matchAll(/<img\b[^>]*>/g)) {
      assert.match(match[0], /alt=/);
      assert.match(match[0], /loading="(?:eager|lazy)"/);
    }
  });
}
test("cursos solo personalizados: sin fechas, precios ni inscripción abierta", () => {
  for (const route of ["", "ai-para-todos", "empresas", "agenda", "contacto"]) {
    const html = markup(read(route));
    assert.doesNotMatch(html, /IA para Todos|por confirmar|histórica|finalizada|lista de espera|USD 500|\$75|GPT-4o|Claude 3\.5/i);
  }
  const courses = markup(read("ai-para-todos"));
  assert.match(courses, /curso%20personalizado%20para%20mi%20equipo/);
  assert.match(courses, /curso%20privado/);
});
test("captación personal y empresarial con Google Forms", () => {
  const html = markup(read("contacto"));
  assert.doesNotMatch(html, /<form\b|formsubmit/);
  assert.match(html, /data-event="business_form_click"/);
  assert.match(html, /docs.google.com\/forms/);
});
test("agenda empresarial integrada y con alternativa pública", () => {
  const html = markup(read("agenda"));
  assert.match(html, /llamada de diagnóstico BEE SMART/i);
  assert.match(html, /calendar\.google\.com\/calendar\/appointments\/schedules/);
  assert.match(html, /calendar\.app\.google\/tuj9wB9Ka2h1kbLE9/);
  assert.match(html, /data-event="booking_click"/);
});
test("indexación y artefactos de producción", () => {
  const robots = readFileSync(join(out, "robots.txt"), "utf8");
  const sitemap = readFileSync(join(out, "sitemap.xml"), "utf8");
  assert.match(robots, /Sitemap: https:\/\/bee-smart.ai\/sitemap.xml/);
  for (const route of routes) assert.ok(sitemap.includes(`https://bee-smart.ai/${route ? route + "/" : ""}`));
  assert.doesNotMatch(sitemap, /gracias/);
  assert.match(read("contacto/gracias"), /noindex/);
  assert.equal(existsSync(join(out, "__qa-mobile.html")), false);
});
