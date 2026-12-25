import path from 'node:path';
import {pathToFileURL, fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { Marked } from 'marked';


const textbook = new URL('./', import.meta.url);
const book = JSON.parse(await fs.readFile(new URL('assets/json/contents.json', textbook), 'utf8'));
const chapters = book.chapters;
const frontMatter = book.frontMatter || [];
const appendices = book.appendices || [];
const partPages = book.partPages;
const membersOf = part => chapters.filter(chapter => chapter.part === part);
const readingOrder = [...frontMatter, ...partPages.flatMap(opener => [opener, ...membersOf(opener.part)]), ...appendices];
const cssVersion = createHash('sha256').update(await fs.readFile(new URL('assets/css/chapter.css', textbook))).digest('hex').slice(0, 12);
const jsVersion = createHash('sha256').update(await fs.readFile(new URL('assets/js/chapter.js', textbook))).digest('hex').slice(0, 12);
// Load the interactive financial statements only for the chapter that uses them.
const statementAssets = ['assets/css/statements.css', 'assets/js/statements.js'];
const statementVersion = createHash('sha256');
for (const asset of statementAssets) statementVersion.update(await fs.readFile(new URL(asset, textbook)));
const statementHash = statementVersion.digest('hex').slice(0, 12);
const statementHead = `<link rel="stylesheet" href="assets/css/statements.css?v=${statementHash}"><script src="assets/js/statements.js?v=${statementHash}" defer></script>`;
const escapeHtml = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const renderer = new Marked({gfm: true});
// Keep the two review headings lighter than the guided practice heading.
const reviewIcons = {
  'Common mistakes': '<path d="M10.25 4.25a2 2 0 0 1 3.5 0l8.1 14A2 2 0 0 1 20.1 21H3.9a2 2 0 0 1-1.75-2.75Z"/><path d="M12 9v5m0 3.4v.1"/>',
  'Check your understanding': '<circle cx="12" cy="12" r="9.6"/><path d="m7.6 12 2.9 3 6-6"/>',
};
function reviewHeading(original, title) {
  if (!Object.hasOwn(reviewIcons, title)) return original;
  const id = title.toLowerCase().replaceAll(' ', '-');
  const icon = '<svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+reviewIcons[title]+'</svg>';
  return '<h2 class="review-heading" id="'+id+'">'+icon+'<span>'+title+'</span></h2>';
}
// Number figures by their reading order and resolve every prose reference from the same catalog.
const figurePattern = /<!-- figure: ([a-z0-9-]+) \| ([^\n]+) -->\s*\n([\s\S]*?)\n<!-- \/figure -->/g;
// Apply the book's fraction-bar convention to chapter text and illustrations.
function checkDivision(source, path) {
  const line = source.split('\n').findIndex(row => /÷|&divide;|&#(?:0*247|x0*f7);/i.test(row));
  if (line !== -1) throw new Error(path + ':' + (line + 1) + ' — show division as a stacked fraction.');
}
const imageRoot = new URL('assets/img/', textbook);
for (const file of await fs.readdir(imageRoot, {recursive:true})) {
  if (file.endsWith('.svg')) checkDivision(await fs.readFile(new URL(file, imageRoot), 'utf8'), 'assets/img/' + file);
}
const figureCatalog = new Map();
for (const chapter of chapters) {
  const markdown = await fs.readFile(new URL(chapter.source, textbook), 'utf8');
  checkDivision(markdown, chapter.source);
  let number = 0;
  for (const match of markdown.matchAll(figurePattern)) {
    if (figureCatalog.has(match[1])) throw new Error('Duplicate figure key: '+match[1]);
    const label = 'Figure '+chapter.number+'-'+(++number);
    figureCatalog.set(match[1], {label, id:'figure-'+chapter.number+'-'+number, chapter:chapter.id, caption:match[2]});
  }
}
const expandFigures = markdown => {
  markdown = markdown.replace(/\{\{figure:([a-z0-9-]+)\}\}/g, (_, key) => {
    const figure = figureCatalog.get(key);
    if (!figure) throw new Error('Unknown figure reference: '+key);
    return '<a class="figure-reference" href="'+figure.chapter+'.html#'+figure.id+'">'+figure.label+'</a>';
  });
  return markdown.replace(figurePattern, (_, key, caption, content) => {
    const figure = figureCatalog.get(key);
    return '<figure class="book-figure" id="'+figure.id+'" aria-labelledby="'+figure.id+'-caption">'+renderer.parse(content.trim())+'<figcaption id="'+figure.id+'-caption"><span class="figure-label">'+figure.label+'.</span> '+escapeHtml(caption)+'</figcaption></figure>\n';
  });
};

const requested = process.argv[2] || 'all';
if(requested !== 'all' && !readingOrder.some(c => c.id === requested)) throw new Error('Choose a page ID from contents.json, or all.');
function partLists(current) {
  return partPages.map(opener => {
    const members = membersOf(opener.part);
    const links = members.map(chapter => {
      const active = current === chapter.id ? ' aria-current="page"' : '';
      const label = 'Chapter ' + chapter.number + ' — ' + escapeHtml(chapter.title);
      return '<li><a href="' + chapter.id + '.html"' + active + '>' + label + '</a></li>';
    }).join('');
    const active = current === opener.id ? ' aria-current="page"' : '';
    return '<section class="sidebar-unit"><h2><a href="' + opener.id + '.html"' + active + '>' + escapeHtml(opener.title) + '</a></h2><ul>' + links + '</ul></section>';
  }).join('');
}
function appendixLinks(current) {
  if (!appendices.length) return '';
  const links = appendices.map(entry => {
    const active = entry.id === current ? ' aria-current="page"' : '';
    return '<li><a href="' + entry.id + '.html"' + active + '>' + escapeHtml(entry.title) + '</a></li>';
  }).join('');
  return '<section class="sidebar-unit"><h2>Appendices</h2><ul>' + links + '</ul></section>';
}
const side = current => '<aside class="book-sidebar"><details class="contents-panel" open><summary>Contents</summary><nav aria-label="Textbook contents"><h2 class="contents-link" style="margin:0;color:var(--ink)">Table of Contents</h2><section class="sidebar-unit"><h2>Before You Begin</h2><ul>'+frontMatter.map(c=>'<li><a class="front-matter-link" href="'+c.id+'.html"'+(c.id===current?' aria-current="page"':'')+'>'+escapeHtml(c.title)+'</a></li>').join('')+'</ul></section>'+partLists(current)+appendixLinks(current)+'</nav></details></aside>';
// Email addresses in data tables are values, not contact actions.
const plainTableEmails = html => html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, table =>
  table.replace(/<a\b[^>]*href="mailto:[^"]*"[^>]*>([\s\S]*?)<\/a>/gi, '$1')
);
// The author marks a four-step list once, including when it sits inside an answer disclosure.
function processCallouts(html) {
  return html.replace(/<!-- problem-solving(?:: ([a-z0-9-]+))? -->\s*<ol>([\s\S]*?)<\/ol>/g, (_, scenario, items) => {
    if (scenario && !html.includes('id="scenario-' + scenario + '"')) throw new Error('Missing scenario: ' + scenario);
    const expected = ['Define', 'Model', 'Solve', 'Interpret'];
    const labels = Array.from(items.matchAll(/<li>\s*(?:<p>)?<strong>([^<]+)\.<\/strong>/g), match => match[1]);
    const steps = items.split(/<li>\s*(?:<p>)?<strong>/).slice(1);
    if (steps.some(step => (step.match(/class="[^"]*\bstep-result\b[^"]*"/g) || []).length !== 1)) {
      throw new Error('Each DMSI step needs one emphasized result.');
    }
    if (labels.length !== expected.length || expected.some((step, index) => labels[index] !== step)) {
      throw new Error('A problem-solving callout must contain the four DMSI steps in order.');
    }
    // A continuation may omit the left side, but the expression must survive rendering.
    for (const [, row] of steps[2].matchAll(/<div class="equation-row[^"]*">([\s\S]*?)<\/div>/g)) {
      const cells = row.match(/^\s*<span>(.*?)<\/span>\s*<span>(.*?)<\/span>\s*<span>(.*)<\/span>\s*$/s);
      const plain = value => value.replace(/<[^>]*>/g, '').trim();
      const [left, op, right] = cells ? cells.slice(1).map(plain) : ['', '', ''];
      if (!op || !/[\p{L}\p{N}]/u.test(right) || (left && !/[\p{L}\p{N}]/u.test(left)) ||
          (op === '=' && /^\d+$/.test(left) && /^\d+$/.test(right) && Number(left) !== Number(right))) {
        throw new Error('Invalid Solve equation in ' + (scenario || 'DMSI') + ' — ' + plain(row));
      }
    }
    return '<section class="process-callout" aria-label="DMSI problem-solving process"><p class="process-title">DMSI</p><ol>'+items+'</ol></section>';
  });
}
const guideStyles = `<style>
#lesson .notation-guide table { width:100%; table-layout:fixed; }
#lesson .notation-guide th:first-child { width:21%; }
#lesson .notation-guide th:last-child { width:32%; }
#lesson .notation-guide :is(th,td):last-child { text-align:center; vertical-align:middle; }
#lesson .notation-guide td { vertical-align:middle; }
@media screen and (max-width:640px) {
  #lesson .notation-guide thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
  #lesson .notation-guide :is(table,tbody,tr,td) { display:block; width:100%; }
  #lesson .notation-guide td:first-child { background:#eef5fb; font-weight:700; }
  #lesson .notation-guide td:nth-child(2) { border:0; }
  #lesson .notation-guide td:last-child { text-align:left; padding-top:0; padding-bottom:.9em; }
  #lesson .notation-guide td:last-child::before { content:"Example"; display:block; font-weight:600; color:#496579; margin-bottom:.25em; }
}
</style>`;
const coverStyles = `<style>
#lesson.book-cover-frame { width:min(510px,74svh,calc(100% - 40px)); padding:0; margin:clamp(18px,4svh,42px) auto; container-type:inline-size; }
.book-cover { display:flex; flex-direction:column; aspect-ratio:4/5; background:white; color:#132e42; box-shadow:0 9px 30px #16395120,0 0 0 1px #16395118; padding:8% 6% 6%; box-sizing:border-box; }
.book-cover .edition { font-size:3.1cqw; font-weight:600; letter-spacing:.055em; color:#425c70; }
.book-cover h1 { margin:5cqw 0 3cqw; font-size:12.4cqw; letter-spacing:-.055em; line-height:1.02; color:inherit; font-weight:800; }
.book-cover h1 span { display:block; color:#0085c5; font-size:1.32em; }
.book-cover .author { font-size:4.1cqw; font-weight:500; }
.book-cover .art { flex:1; min-height:37cqw; background:url("assets/img/parts/business-records.webp") center/contain no-repeat; }
.book-cover .publisher { display:flex; align-items:center; gap:1.4cqw; font-size:3.6cqw; font-weight:700; }
.book-cover .publisher::before { content:""; width:5.4cqw; height:5.4cqw; background:url("data:image/png;base64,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") center/contain no-repeat; }
@media print { #lesson.book-cover-frame { width:90%; } .book-cover { box-shadow:none; print-color-adjust:exact; } }
</style>`;
// Optional local edition uses sibling chapter media and never writes local paths to the website.
const localRoot = process.env.LOCAL_VIDEO_BOOK;
const localOutput = localRoot ? new URL('Book/', pathToFileURL(path.resolve(localRoot) + path.sep)) : null;
if (localOutput) await fs.mkdir(localOutput, {recursive:true});
async function writePage(name, html) {
  if (localOutput) {
    const assets = path.relative(fileURLToPath(localOutput), fileURLToPath(textbook)).split(path.sep).join('/');
    html = html.replace(/(["'])assets\//g, (_, q) => q + assets + '/assets/');
  }
  await fs.writeFile(new URL(name, localOutput || textbook), html);
}

// One row per lecture: exact textbook heading, lecture title, duration, public YouTube ID.
// Null IDs reserve a position without rendering a broken player.
const lectures = JSON.parse(await fs.readFile(new URL('assets/json/lectures.json', textbook), 'utf8'));
async function addLectures(body, chapter) {
  const rows = lectures[chapter.id] || [];
  const folder = chapter.id.replace('chapter-', 'Chapter-');
  const localFiles = localOutput ? (await fs.readdir(path.join(localRoot,folder,'Videos'))).filter(n => n.endsWith('.mp4')).sort() : [];
  if (localOutput && localFiles.length !== rows.length) throw new Error('Check media count: ' + chapter.id);
  const groups = new Map();
  for (const [index, [heading, title, duration, id]] of rows.entries()) {
    if (!heading || !title || !/^\d+:[0-5]\d$/.test(duration) ||
        (id !== null && !/^[\w-]{11}$/.test(id))) {
      throw new Error('Invalid lecture: ' + chapter.id + ' ' + title);
    }
    if (!groups.has(heading)) groups.set(heading, []);
    const file = localFiles[index];
    if (localOutput) {
      const transcript = await fs.readFile(path.join(localRoot,folder,'Transcripts',file.replace(/\.mp4$/,'.txt')), 'utf8');
      if (!transcript.split('\n')[0].endsWith(title)) throw new Error('Check media title: ' + file);
      await fs.access(path.join(localRoot,folder,'Captions',file.replace(/\.mp4$/,'.vtt')));
    }
    groups.get(heading).push({title, duration, id, file});
  }
  // Keep the original heading and its navigation anchors intact.
  const matched = new Set();
  const output = body.replace(/<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/g, (heading, level, text) => {
    const topic = text.replace(/<[^>]*>/g, '').trim();
    const group = groups.get(topic);
    if (!group) return heading;
    if (matched.has(topic)) throw new Error('Ambiguous lecture heading: ' + topic);
    matched.add(topic);
    return heading + group.filter(clip => clip.id || clip.file).map(({title, duration, id, file}) => {
      const overview = level === '1';
      const label = overview ? 'Chapter overview' : title;
      const button = overview ? 'Watch chapter overview' : group.length > 1 ? escapeHtml(title) : 'Watch video';
      const player = file
        ? `<video controls playsinline preload="metadata" aria-label="${escapeHtml(label)}" src="../${folder}/Videos/${encodeURIComponent(file)}"><track kind="captions" src="../${folder}/Captions/${encodeURIComponent(file.replace(/\.mp4$/,'.vtt'))}" srclang="en" label="English"></video>`
        : `<iframe title="${escapeHtml(label)} — Business Mathematics" src="https://www.youtube-nocookie.com/embed/${id}?playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      return `
<div class="lecture">
  <details>
    <summary aria-label="Watch ${escapeHtml(label)} (${duration})"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M9 6.7 17.5 12 9 17.3Z" fill="#fff"/></svg> ${button} <small>${duration}</small></summary>
    <template>${player}</template>
  </details>
</div>`;
    }).join('');
  });
  for (const topic of groups.keys()) {
    if (!matched.has(topic)) throw new Error('Missing lecture heading in ' + chapter.id + ': ' + topic);
  }
  return output;
}

const lectureHead = `<style>
.lecture { display:flex; flex-wrap:wrap; gap:8px 20px; align-items:center; margin:0 0 18px; font-size:1rem; }
.lecture details { min-width:0; }
.lecture:has(+ .lecture) { margin-bottom:0; }
.lecture details[open] { width:100%; }
.lesson-content .lecture summary { display:flex; align-items:center; gap:9px; width:fit-content; max-width:100%; min-height:44px; padding:7px 14px; box-sizing:border-box; border-radius:9px; background:#80dfff; color:#093e65; font-weight:600; cursor:pointer; }
.lesson-content .lecture details > summary::before { display:none; }
.lecture summary::-webkit-details-marker { display:none; }
.lesson-content .lecture summary:hover { background:#63d4ff; color:#093e65; }
.lesson-content .lecture summary:focus-visible { outline:3px solid #165679; outline-offset:3px; }
.lecture summary svg path { fill:#fff; }
.lecture summary svg { display:block; flex:none; }
.lecture summary small { font-size:.86em; font-weight:500; color:inherit; font-variant-numeric:tabular-nums; }
.lecture details[open] summary svg { transform:rotate(90deg); }
.lecture :is(iframe,video) { display:block; width:100%; aspect-ratio:16/9; min-height:200px; border:0; margin:12px 0 0; }
@media print { .lecture { display:none; } }
</style>
<script>
document.addEventListener('DOMContentLoaded', () => {
  for (const box of document.querySelectorAll('.lecture details')) {
    box.addEventListener('toggle', () => {
      const frame = box.querySelector('iframe,video');
      if (!box.open) {
        if (frame instanceof HTMLVideoElement) frame.pause();
        frame?.remove();
      } else if (!frame) {
        const source = box.querySelector('template');
        source.after(source.content.cloneNode(true));
      }
    });
  }
});
</script>`;

const page = (title,content,current='',footer='') => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${escapeHtml(book.title)} textbook by ${escapeHtml(book.author || 'the author')}."><meta name="author" content="${escapeHtml(book.author || '')}"><title>${escapeHtml(title)}</title><link rel="stylesheet" href="assets/css/chapter.css?v=${cssVersion}"><script src="assets/js/chapter.js?v=${jsVersion}" defer></script>${lectures[current]?.some(row => localOutput || row[3]) ? lectureHead : ""}${current === "chapter-13" ? statementHead : ""}${current === 'how-to-use' ? guideStyles : ''}${!current ? coverStyles : ''}</head>
<body><a class="skip-link" href="#lesson">Skip to content</a><header class="course-header"><div style="display:block;padding-block:10px;line-height:1.4"><a class="course-title" href="index.html" aria-label="Business Mathematics — Book Cover" style="font-size:14px;text-decoration:none">${escapeHtml(book.title)}</a><small class="book-edition" style="display:block;font-size:12px;color:#314f62">First Edition · 2026 · <span style="white-space:nowrap">Lessons Unpacked</span></small></div></header><div class="book-layout">${side(current)}<div class="reading-pane"><main id="lesson" class="lesson-content${!current ? ' book-cover-frame' : ''}">${processCallouts(plainTableEmails(content))}</main>${footer?'<footer class="course-footer">'+footer+'</footer>':''}</div></div><dialog id="image-viewer" aria-label="Enlarged illustration"><div class="image-toolbar"><a class="open-original" target="_blank" rel="noopener">Open original image</a><button type="button" class="zoom-image">Actual size</button><button type="button" class="close-image">Close image</button></div><p class="image-status" role="status" hidden></p><img alt="" hidden></dialog><div class="sr-only" id="copy-status" role="status"></div></body></html>`;
// Use the same keyboard-scrollable region for front matter and chapter tables.
const wrapTables = body => body.replace(/<table(\s[^>]*)?>([\s\S]*?)<\/table>/g, (table, attributes = '', contents) => {
  if (attributes.includes('related-data-table') || attributes.includes('query-result-table')) return table;
  return '<div class="table-scroll" role="region" aria-label="Data table" tabindex="0"><table'+attributes+'>'+contents+'</table></div>';
});
const entryLabel = entry => entry.number ? 'Chapter '+entry.number : entry.title;
const navigation = entry => {
  const i = readingOrder.findIndex(c=>c.id===entry.id), links=[];
  if(i>0) links.push('<a rel="prev" href="'+readingOrder[i-1].id+'.html">Previous: '+escapeHtml(entryLabel(readingOrder[i-1]))+'</a>');
  links.push('<a href="index.html">Book Cover</a>');
  if(i<readingOrder.length-1) links.push('<a rel="next" href="'+readingOrder[i+1].id+'.html">Next: '+escapeHtml(entryLabel(readingOrder[i+1]))+'</a>');
  return '<nav class="book-navigation" aria-label="Chapter navigation">'+links.join('')+'</nav>';
};
const site = 'https://lessonsunpacked.github.io/business-math/';
const readerLink = (entry, label = entry.title) => `[${label}](${site}${entry.id}.html)`;
let contents = `# ${book.title}

By ${book.author}

**[Open the online textbook](${site})**

Copyright © 2026 Ethan Akarapunchai. All rights reserved.

Instructors must obtain [prior written permission from Ethan Akarapunchai](${site}copyright-and-licensing.html) before using these materials for teaching.

Each chapter has one Excel workbook with a formula guide, practice scenarios and solutions. The Chapter 11 workbook also includes the mortgage schedules. The Chapter 14 workbook includes the daily demand data for both print shops.

${frontMatter.map(entry => readerLink(entry)).join(' · ')}

`;
for (const opener of partPages) {
  contents += `## ${readerLink(opener)}

| Chapter | Excel workbook | Review exercises | Appendix A |
| --- | --- | --- | --- |
`;
  for (const ch of membersOf(opener.part)) {
    const file = 'Ch' + String(ch.number).padStart(2,'0') + '-Workbook.xlsx';
    contents += `| ${readerLink(ch, ch.number + '. ' + ch.title)} | [Download Excel](${site}assets/data/${file}) | [Practice](${site}${ch.id}.html#review-exercises) | [Solutions](${site}appendix-a.html#${ch.id}) |\n`;
  }
  contents += '\n';
}
contents += appendices.map(entry => readerLink(entry)).join(' · ') + '\n';
if (!localOutput) await fs.writeFile(new URL('README.md',textbook), contents);
const cover = `<div class="book-cover"><div class="edition">First Edition · 2026</div><h1><span>Business</span> Mathematics</h1><div class="author">${escapeHtml(book.author)}</div><div class="art" aria-hidden="true"></div><div class="publisher">Lessons Unpacked</div></div>`;
await writePage('index.html',page(book.title,cover));
for(const entry of [...frontMatter, ...partPages, ...appendices].filter(c=>requested==='all'||requested===c.id)) {
  const md=(await fs.readFile(new URL(entry.source,textbook),'utf8')).trim();
  if(!md.startsWith('# '+entry.title)) throw new Error('Heading mismatch in '+entry.source);
  let body=wrapTables(renderer.parse(md));
  if (entry.id === 'how-to-use') body = body.replace('class="table-scroll" role="region" aria-label="Data table"', 'class="table-scroll notation-guide" role="region" aria-label="Mathematical notation and examples"');
  if (entry.part) {
    const members = membersOf(entry.part);
    const links = members.map(ch => '<li><a href="'+ch.id+'.html">Chapter '+ch.number+' — '+escapeHtml(ch.title)+'</a></li>').join('');
    body = '<article class="part-opener"><p class="lesson-number">CHAPTERS '+members[0].number+'–'+members.at(-1).number+'</p>'+body+'<h2>Chapters in this part</h2><ul>'+links+'</ul></article>';
  }
  await writePage(entry.id+'.html',page(entry.title,body,entry.id,navigation(entry)));
  console.log('Built '+entry.id+'.html');
}
for(const chapter of chapters.filter(c=>requested==='all'||requested===c.id)){
  let md=(await fs.readFile(new URL(chapter.source,textbook),'utf8')).replace(/\n*<!-- book-navigation:start -->[\s\S]*?<!-- book-navigation:end -->\s*$/,'').trimEnd();
  if(!md.startsWith('# Chapter '+chapter.number+' — '+chapter.title)) throw new Error('Heading mismatch in '+chapter.source);
  const position = readingOrder.findIndex(c=>c.id===chapter.id);
  const mdLinks=[position>0&&'[Previous]('+readingOrder[position-1].source+')','[Table of Contents](README.md)',position<readingOrder.length-1&&'[Next]('+readingOrder[position+1].source+')'].filter(Boolean).join(' · ');
  if (!localOutput) await fs.writeFile(new URL(chapter.source,textbook),md+'\n\n<!-- book-navigation:start -->\n\n---\n\n'+mdLinks+'\n\n<!-- book-navigation:end -->\n');
  let body;
  if(chapter.status==='planned') {
    const outline = md.split(/^## /m).find(section => section.startsWith('Chapter outline\n'));
    body='<p class="lesson-number">CHAPTER '+chapter.number+'</p><h1>'+escapeHtml(chapter.title)+'</h1>';
    const introduction = md.split(/^## /m, 1)[0].replace(/^# [^\n]+/, '').replace(/<!--[\s\S]*?-->/g, '').trim();
    if (introduction) body += renderer.parse(introduction);
    body += '<p class="coming-soon">Coming soon</p>';
    if (outline) body += renderer.parse('## '+outline);
    const worked = md.split(/^## /m).find(section => section.startsWith('Worked example\n'));
    if (worked) body += renderer.parse('## '+worked);
  }
  else body=renderer.parse(expandFigures(md)).replace(/^<h1>[\s\S]*?<\/h1>/,'<p class="lesson-number">CHAPTER '+chapter.number+'</p><h1>'+escapeHtml(chapter.title)+'</h1>');
  body = await addLectures(body, chapter);
  // Task markers are explicit author choices; explanatory paragraphs retain normal styling.
  body = body.replace(/<!-- task -->\s*<p>/g, '<p class="task-action">');
  body = body.replace(/(<p class="task-action">)(\d+\.) /g, '$1<span class="step-number">$2</span> ');
  body = body.replace(/<!-- task-list -->\s*<(ol|ul)(\s[^>]*)?>/g, (_, tag, attrs = '') => '<'+tag+' class="task-list"'+attrs+'>');
  body = body.replace(/<h2>(Hands-On Practice[^<]*)<\/h2>/g, (_, title) => '<h2 class="guided-demo-heading"><span class="guided-demo-icon" aria-hidden="true">▶</span><span><span class="guided-demo-kicker">End of Chapter</span>'+title+'</span></h2>');
  body = body.replace(/<h2>([^<]+)<\/h2>/g, reviewHeading);
  body = wrapTables(body);
  await writePage(chapter.id+'.html',page('Chapter '+chapter.number+' — '+chapter.title,body,chapter.id,navigation(chapter)));
  console.log('Built '+chapter.id+'.html');
}
console.log('Built table of contents');
