// Each tile represents one day in the same order as the downloadable log.
(() => {
  const panel = document.getElementById('stock-test');
  if (!panel) return;
  const input = panel.querySelector('#stock-reams');
  const days = [...panel.querySelectorAll('[data-reams]')];
  const describe = count => count + ' of ' + days.length + ' days (' +
    Math.round(100 * count / days.length) + '%)';
  function update() {
    const stock = Number(input.value);
    let short = 0;
    for (const day of days) {
      const demand = Number(day.dataset.reams);
      const over = demand > stock;
      if (over) short++;
      day.classList.toggle('short', over);
      day.textContent = demand + (over ? ' !' : '');
    }
    input.setAttribute('aria-valuetext', stock + ' reams');
    panel.querySelector('#stock-value').textContent = stock + ' reams';
    panel.querySelector('#stock-short').textContent = describe(short);
    panel.querySelector('#stock-cover').textContent = describe(days.length - short);
  }
  input.addEventListener('input', update);
  input.disabled = false;
  update();
})();
