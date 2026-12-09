// 빌드 뒤에 돈다. 주소마다 HTML 파일을 만들어, 하위 페이지 주소로 바로 들어와도 열리고 검색에 페이지별로 실리게 한다.
// (GitHub Pages는 /brand 요청에 brand.html을 그대로 내준다.)
//  - 웰니스 페이지: 제목·설명·대표 주소(canonical)·공유 미리보기를 그 페이지 것으로 바꾼 HTML
//  - 그 밖의 화면: 검색에 싣지 않는 HTML
//  - 404.html: 어느 파일에도 없는 주소로 들어왔을 때 앱이 열려 메인으로 돌려보낸다
//  - sitemap.xml: 검색에 올릴 페이지 목록
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGE_META, PAGES, SITE_ORIGIN, SITEMAP_PAGES } from '../src/pages/wellness/pages.js'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const shell = await readFile(join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// 정해진 태그를 정확히 한 번 바꾼다. 못 찾으면 빌드를 멈춘다(index.html의 태그가 바뀌었는데 모르고 지나가지 않게).
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html에서 바꿀 자리를 찾지 못했습니다: ${pattern}`)
  return html.replace(pattern, replacement)
}

function pageHtml(path, { title, description }) {
  const url = SITE_ORIGIN + path
  let html = shell
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
  return html
}

const noindex = swap(shell, /(<link rel="canonical"[^>]*>)/, '<meta name="robots" content="noindex" />')

async function write(file, html) {
  await mkdir(dirname(join(dist, file)), { recursive: true })
  await writeFile(join(dist, file), html)
}

for (const [path, meta] of Object.entries(PAGE_META)) {
  if (path === PAGES.home) continue // 메인은 index.html 그대로
  await write(`${path.slice(1)}.html`, pageHtml(path, meta))
}

// 웰니스가 아닌 화면(주소가 정해진 것만). 그 밖의 주소는 404.html이 받는다.
for (const path of ['dawn', 'login', 'signup', 'rooms', 'about', 'mbti']) await write(`${path}.html`, noindex)
await write('404.html', noindex)

const today = new Date().toISOString().slice(0, 10)
const urls = SITEMAP_PAGES.map((path) => `  <url>\n    <loc>${SITE_ORIGIN}${path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

console.log(`pages: ${Object.keys(PAGE_META).length - 1} + sitemap ${SITEMAP_PAGES.length}`)
