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
const side = current => '<aside class="book-sidebar"><details class="contents-panel" open><summary>Contents</summary><nav aria-label="Textbook contents"><a class="contents-link" href="index.html"'+(!current?' aria-current="page"':'')+'>Table of Contents</a><section class="sidebar-unit"><h2>Before You Begin</h2><ul>'+frontMatter.map(c=>'<li><a class="front-matter-link" href="'+c.id+'.html"'+(c.id===current?' aria-current="page"':'')+'>'+escapeHtml(c.title)+'</a></li>').join('')+'</ul></section>'+partLists(current)+appendixLinks(current)+'</nav></details></aside>';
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
.book-cover .publisher { font-size:3.6cqw; font-weight:700; }
@media print { #lesson.book-cover-frame { width:90%; } .book-cover { box-shadow:none; print-color-adjust:exact; } }
</style>`;
const page = (title,content,current='',footer='') => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${escapeHtml(book.title)} textbook by ${escapeHtml(book.author || 'the author')}."><meta name="author" content="${escapeHtml(book.author || '')}"><title>${escapeHtml(title)}</title><link rel="stylesheet" href="assets/css/chapter.css?v=${cssVersion}"><script src="assets/js/chapter.js?v=${jsVersion}" defer></script>${current === "chapter-13" ? statementHead : ""}${current === 'how-to-use' ? guideStyles : ''}${!current ? coverStyles : ''}</head>
<body><a class="skip-link" href="#lesson">Skip to content</a><header class="course-header"><div style="display:block;padding-block:10px;line-height:1.4"><span class="course-title" style="font-size:14px">${escapeHtml(book.title)}</span><small class="book-edition" style="display:block;font-size:12px;color:#314f62">First Edition · 2026 · <span style="white-space:nowrap">Lessons Unpacked</span></small></div></header><div class="book-layout">${side(current)}<div class="reading-pane"><main id="lesson" class="lesson-content${!current ? ' book-cover-frame' : ''}">${processCallouts(plainTableEmails(content))}</main>${footer?'<footer class="course-footer">'+footer+'</footer>':''}</div></div><dialog id="image-viewer" aria-label="Enlarged illustration"><div class="image-toolbar"><a class="open-original" target="_blank" rel="noopener">Open original image</a><button type="button" class="zoom-image">Actual size</button><button type="button" class="close-image">Close image</button></div><p class="image-status" role="status" hidden></p><img alt="" hidden></dialog><div class="sr-only" id="copy-status" role="status"></div></body></html>`;
// Use the same keyboard-scrollable region for front matter and chapter tables.
const wrapTables = body => body.replace(/<table(\s[^>]*)?>([\s\S]*?)<\/table>/g, (table, attributes = '', contents) => {
  if (attributes.includes('related-data-table') || attributes.includes('query-result-table')) return table;
  return '<div class="table-scroll" role="region" aria-label="Data table" tabindex="0"><table'+attributes+'>'+contents+'</table></div>';
});
const entryLabel = entry => entry.number ? 'Chapter '+entry.number : entry.title;
const navigation = entry => {
  const i = readingOrder.findIndex(c=>c.id===entry.id), links=[];
  if(i>0) links.push('<a rel="prev" href="'+readingOrder[i-1].id+'.html">Previous: '+escapeHtml(entryLabel(readingOrder[i-1]))+'</a>');
  links.push('<a href="index.html">Table of Contents</a>');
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
await fs.writeFile(new URL('README.md',textbook), contents);
const cover = `<div class="book-cover"><div class="edition">First Edition · 2026</div><h1><span>Business</span> Mathematics</h1><div class="author">${escapeHtml(book.author)}</div><div class="art" aria-hidden="true"></div><div class="publisher">Lessons Unpacked</div></div>`;
await fs.writeFile(new URL('index.html',textbook),page(book.title,cover));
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
  await fs.writeFile(new URL(entry.id+'.html',textbook),page(entry.title,body,entry.id,navigation(entry)));
  console.log('Built '+entry.id+'.html');
}
for(const chapter of chapters.filter(c=>requested==='all'||requested===c.id)){
  let md=(await fs.readFile(new URL(chapter.source,textbook),'utf8')).replace(/\n*<!-- book-navigation:start -->[\s\S]*?<!-- book-navigation:end -->\s*$/,'').trimEnd();
  if(!md.startsWith('# Chapter '+chapter.number+' — '+chapter.title)) throw new Error('Heading mismatch in '+chapter.source);
  const position = readingOrder.findIndex(c=>c.id===chapter.id);
  const mdLinks=[position>0&&'[Previous]('+readingOrder[position-1].source+')','[Table of Contents](README.md)',position<readingOrder.length-1&&'[Next]('+readingOrder[position+1].source+')'].filter(Boolean).join(' · ');
  await fs.writeFile(new URL(chapter.source,textbook),md+'\n\n<!-- book-navigation:start -->\n\n---\n\n'+mdLinks+'\n\n<!-- book-navigation:end -->\n');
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
  // Task markers are explicit author choices; explanatory paragraphs retain normal styling.
  body = body.replace(/<!-- task -->\s*<p>/g, '<p class="task-action">');
  body = body.replace(/(<p class="task-action">)(\d+\.) /g, '$1<span class="step-number">$2</span> ');
  body = body.replace(/<!-- task-list -->\s*<(ol|ul)(\s[^>]*)?>/g, (_, tag, attrs = '') => '<'+tag+' class="task-list"'+attrs+'>');
  body = body.replace(/<h2>(Hands-On Practice[^<]*)<\/h2>/g, (_, title) => '<h2 class="guided-demo-heading"><span class="guided-demo-icon" aria-hidden="true">▶</span><span><span class="guided-demo-kicker">End of Chapter</span>'+title+'</span></h2>');
  body = body.replace(/<h2>([^<]+)<\/h2>/g, reviewHeading);
  body = wrapTables(body);
  await fs.writeFile(new URL(chapter.id+'.html',textbook),page('Chapter '+chapter.number+' — '+chapter.title,body,chapter.id,navigation(chapter)));
  console.log('Built '+chapter.id+'.html');
}
console.log('Built table of contents');
