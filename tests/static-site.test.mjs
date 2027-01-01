import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const out = fileURLToPath(new URL("../out/", import.meta.url));
const blogFolder = fileURLToPath(new URL("../content/blog/", import.meta.url));
const posts = readdirSync(blogFolder).map(file => ({ slug: file.replace(/\.json$/, ""), ...JSON.parse(readFileSync(join(blogFolder, file), "utf8")) }));
const routes = ["", "ai-para-todos", "empresas", "agenda", "contacto", "privacidad", "blog", ...posts.map(post => `blog/${post.slug}`)];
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
for (const post of posts) {
  test(`artículo ${post.slug}: fuentes, fecha, textos y datos para Google`, () => {
    assert.match(post.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(["Noticia", "Tutorial", "Perspectiva"].includes(post.type));
    assert.match(post.date, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00-05:00$/);
    assert.ok(Date.parse(post.date) <= Date.now() + 864e5, "Fecha en el futuro");
    assert.ok(post.seoTitle.length <= 70 && post.description.length <= 160);
    assert.ok(post.sources.length > 0);
    for (const source of post.sources) assert.match(source.url, /^https:\/\//);
    assert.ok(existsSync(join(out, post.image.src)));
    const text = JSON.stringify(post);
    assert.doesNotMatch(text, /garantiza(?:do|mos)|Humberto|Jaleel|Julian Goldie/i);
    for (const match of text.matchAll(/\]\(\/blog\/([^/]+)\/\)/g)) assert.ok(posts.some(other => other.slug === match[1]), `Enlace roto ${match[1]}`);
    const html = read(`blog/${post.slug}`);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(\[.*?\])<\/script>/)[1]);
    assert.equal(data[0].headline, post.title);
    assert.equal(data[0].datePublished, post.date);
    for (const source of post.sources) assert.ok(data[0].citation.includes(source.url));
    assert.ok(readFileSync(join(out, "blog/rss.xml"), "utf8").includes(`/blog/${post.slug}/`));
  });
}
