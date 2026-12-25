// Keep only one chapter outline expanded, including browsers without details[name].
const chapterOutlines = document.querySelectorAll('.chapter-sections');
chapterOutlines.forEach(function (outline) {
    outline.addEventListener('toggle', function () {
        if (!outline.open) return;
        chapterOutlines.forEach(function (other) {
            if (other !== outline) other.open = false;
        });
    });
});
function markCurrentSection() {
    document.querySelectorAll('.chapter-subsections a').forEach(function (link) {
        const target = new URL(link.href);
        if (target.pathname === location.pathname && target.hash === location.hash && location.hash) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}
markCurrentSection();
window.addEventListener('hashchange', markCurrentSection);
const contentsPanel = document.querySelector('.contents-panel');
const compactReader = window.matchMedia('(max-width: 900px)');
function updateContentsLayout() {
    if (contentsPanel) contentsPanel.open = !compactReader.matches;
}
updateContentsLayout();
compactReader.addEventListener('change', updateContentsLayout);
if (contentsPanel) {
    function dismissContents(event) {
        if (!compactReader.matches || !contentsPanel.open) return;
        if (!contentsPanel.contains(event.target) ||
            (event.type === 'click' && event.target.closest('a[href]'))) {
            contentsPanel.open = false;
        }
    }
    document.addEventListener('click', dismissContents);
    document.addEventListener('focusin', dismissContents);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && compactReader.matches && contentsPanel.open) {
            contentsPanel.open = false;
            contentsPanel.querySelector('summary').focus({ preventScroll: true });
        }
    });
}
const copyStatus = document.querySelector('#copy-status');
document.querySelectorAll('.copy-code').forEach(function (button) {
    button.addEventListener('click', async function () {
        const code = button.parentElement.querySelector('code').textContent;
        try {
            await navigator.clipboard.writeText(code);
            button.textContent = 'Copied';
            copyStatus.textContent = 'Code copied to clipboard.';
            window.setTimeout(function () { button.textContent = 'Copy'; }, 1800);
        } catch {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(button.parentElement.querySelector('code'));
            selection.removeAllRanges();
            selection.addRange(range);
            button.textContent = 'Selected';
            copyStatus.textContent = 'Code selected. Use your browser’s Copy command.';
        }
    });
});
const viewer = document.querySelector('#image-viewer');
const largeImage = viewer.querySelector('img');
const closeImage = viewer.querySelector('.close-image');
const originalImage = viewer.querySelector('.open-original');
const zoomImage = viewer.querySelector('.zoom-image');
const imageStatus = viewer.querySelector('.image-status');
let imageTrigger;
let actualSize = false;
function setImageSize() {
    largeImage.style.width = actualSize ? largeImage.naturalWidth + 'px' : 'calc(100% - 20px)';
    zoomImage.textContent = actualSize ? 'Fit to window' : 'Actual size';
}
largeImage.addEventListener('load', function () {
    imageStatus.hidden = true;
    largeImage.hidden = false;
    zoomImage.disabled = false;
    setImageSize();
});
largeImage.addEventListener('error', function () {
    largeImage.hidden = true;
    imageStatus.hidden = false;
    imageStatus.textContent = 'The illustration could not be loaded. Try opening the original image.';
});
function openImage(image, event) {
    if (!viewer.showModal) return;
    event.preventDefault();
    imageTrigger = image.closest('a') || image;
    actualSize = false;
    zoomImage.disabled = true;
    zoomImage.textContent = 'Actual size';
    imageStatus.textContent = 'Loading illustration…';
    imageStatus.hidden = false;
    largeImage.hidden = true;
    originalImage.href = image.currentSrc || image.src;
    largeImage.alt = image.alt;
    largeImage.src = originalImage.href;
    viewer.showModal();
    viewer.scrollTop = 0;
    viewer.scrollLeft = 0;
    // A previously loaded source may be available immediately from the cache.
    if (largeImage.complete && largeImage.naturalWidth) {
        imageStatus.hidden = true;
        largeImage.hidden = false;
        zoomImage.disabled = false;
        setImageSize();
    }
}
document.querySelectorAll('.lesson-content img').forEach(function (image) {
    image.addEventListener('click', function (event) { openImage(image, event); });
    if (!image.closest('a')) {
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', 'Enlarge illustration: ' + image.alt);
        image.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') openImage(image, event);
        });
    } else {
        image.parentElement.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') openImage(image, event);
        });
    }
});
zoomImage.addEventListener('click', function () {
    actualSize = !actualSize;
    setImageSize();
});
closeImage.addEventListener('click', function () { viewer.close(); });
viewer.addEventListener('close', function () {
    if (imageTrigger) imageTrigger.focus({preventScroll:true});
});
viewer.addEventListener('click', function (event) {
    if (event.target === viewer) {
        const bounds = viewer.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    }
});

// Reuse the chapter's existing lazy player, its title and verified runtime.
function labelLectureCards() {
    const heading = document.querySelector('.lesson-content h1');
    const chapter = document.querySelector('.lesson-number');
    if (!heading || !chapter) return;
    let active;
    for (const card of document.querySelectorAll('.lecture details')) {
        const summary = card.querySelector('summary');
        const source = card.querySelector('template')?.content.querySelector('iframe');
        const label = summary?.getAttribute('aria-label')?.match(/^Watch (.+) \((\d+:\d+)\)$/);
        if (!label || !source) continue;
        const [, name, duration] = label;
        const section = name.match(/^(\d+\.\d+) (.+)$/);
        const practice = name.match(/^Practice ([A-Z]) (.+)$/);
        let kind = chapter.textContent;
        let title = name;
        if (section) {
            kind = 'Section ' + section[1];
            title = section[2];
        } else if (practice) {
            kind = 'Practice ' + practice[1];
            title = practice[2];
        } else if (name === 'Chapter overview') {
            title = heading.textContent;
        }
        card.classList.add('video-card');
        summary.removeAttribute('aria-label');
        summary.innerHTML = '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="currentColor"/><path fill="white" d="M11 8.5v11l9-5.5z"/></svg><span></span><b></b><small></small>';
        summary.querySelector('span').textContent = kind;
        summary.querySelector('b').textContent = title;
        summary.querySelector('small').textContent = duration;
        const link = document.createElement('a');
        link.href = 'https://www.youtube.com/watch?v=' + new URL(source.src).pathname.split('/').pop();
        link.textContent = 'Watch on YouTube';
        link.setAttribute('aria-label', 'Watch on YouTube — ' + title);
        link.target = '_blank';
        link.rel = 'noopener';
        card.append(link);
        card.addEventListener('toggle', () => {
            if (card.open) {
                if (active && active !== card) active.open = false;
                active = card;
            } else if (active === card) active = null;
        });
    }
}
labelLectureCards();
