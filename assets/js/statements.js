// Each parent amount remains visible when its supporting accounts open.
// Without JavaScript, every account is readable in the original table.
document.querySelectorAll('table.financial-statement').forEach(table => {
    const groups = [];
    const toggleAll = document.createElement('button');
    toggleAll.type = 'button';
    toggleAll.className = 'fs-toggle-all';
    const updateLabel = () => {
        toggleAll.textContent = groups.every(group => !group.rows.hidden)
            ? 'Collapse all' : 'Expand all';
    };
    table.querySelectorAll('th[data-breakdown]').forEach(cell => {
        const rows = document.getElementById(cell.dataset.breakdown);
        if (!rows || rows.closest('table') !== table) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'fs-toggle';
        button.textContent = cell.textContent;
        button.setAttribute('aria-controls', rows.id);
        const setOpen = open => {
            rows.hidden = !open;
            button.setAttribute('aria-expanded', String(open));
        };
        button.addEventListener('click', () => {
            setOpen(rows.hidden);
            updateLabel();
        });
        cell.replaceChildren(button);
        setOpen(false);
        groups.push({rows, setOpen});
    });
    if (!groups.length) return;
    toggleAll.setAttribute('aria-controls', groups.map(group => group.rows.id).join(' '));
    toggleAll.addEventListener('click', () => {
        const open = groups.some(group => group.rows.hidden);
        groups.forEach(group => group.setOpen(open));
        updateLabel();
    });
    updateLabel();
    const toolbar = document.createElement('div');
    toolbar.className = 'fs-controls';
    toolbar.append(toggleAll);
    table.caption.append(toolbar);
});
