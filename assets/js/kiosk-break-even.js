(() => {
  'use strict';
  const panel = document.getElementById('kiosk-planner');
  if (!panel) return;
  const graph = panel.querySelector('.be-graph');
  const controls = panel.querySelector('.be-controls');
  const inputs = [...controls.querySelectorAll('input')];
  const status = panel.querySelector('.be-status');
  function draw(price, variable, fixed, width) {
    // Use the same scales for every price and cost combination.
    const compact = width < 490;
    const w = Math.round(Math.max(286, width));
    const left = compact ? 59 : 79, right = w - (compact ? 15 : 23);
    const bottom = compact ? 287 : 320, top = 16;
    const x = n => left + n * (right - left) / 500;
    const y = n => bottom - n * (bottom - top) / 15000;
    const units = fixed / (price - variable);
    const cx = x(units), cy = y(units * price);
    const endSales = y(500 * price);
    const endCost = y(fixed + 500 * variable);
    const margin = price - variable;
    const whole = Math.ceil(units);
    const exact = fixed % margin === 0;
    const point = (exact ? '' : '≈ ') + units.toLocaleString('en-US', {maximumFractionDigits:2}) + ' plants';
    const amount = n => '$' + n.toLocaleString('en-US');
    const result = exact ? 'At ' + whole + ' plants, revenue and total cost both equal ' + amount(price * whole) + '.'
      : 'At ' + (whole - 1) + ' plants, the loss is ' + amount(fixed - margin * (whole - 1)) + '. At ' + whole + ' plants, the profit is ' + amount(margin * whole - fixed) + '.';
    const size = compact ? 12 : 14;
    const fmt = n => Number(n.toFixed(2));
    const line = (a,b,c,d,color,stroke=1,dash='') => '<path d="M'+fmt(a)+' '+fmt(b)+'L'+fmt(c)+' '+fmt(d)+'" fill="none" stroke="'+color+'" stroke-width="'+stroke+'" stroke-dasharray="'+(dash||'none')+'"/>';
    const text = (a,b,s,anchor='middle',weight=400,color='#375469') => '<text x="'+fmt(a)+'" y="'+fmt(b)+'" text-anchor="'+anchor+'" font-weight="'+weight+'" fill="'+color+'">'+s+'</text>';
    const title = exact ? 'Break-even. ' + result : 'Break-even at about ' + units.toFixed(2) + ' plants. ' + result;
    const markup = ['<svg viewBox="0 0 '+w+' '+(bottom+61)+'" role="img" aria-label="'+title+'" font-size="'+size+'" xmlns="http://www.w3.org/2000/svg">'];
    for (let n=0;n<=15000;n+=3000) {
      markup.push(line(left,y(n),right,y(n),'#d6e2e9'),text(left-9,y(n)+4,amount(n),'end'));
    }
    for (let n=0;n<=500;n+=100) {
      markup.push(line(x(n),bottom,x(n),bottom+5,'#668494'),text(x(n),bottom+22,n));
    }
    markup.push(text((left+right)/2,bottom+51,'Plants sold per month','middle',600));
    markup.push('<path fill="#fbe1ce" d="M'+left+' '+bottom+'V'+fmt(y(fixed))+'L'+fmt(cx)+' '+fmt(cy)+'Z"/>',
      '<path fill="#caede7" d="M'+right+' '+fmt(endCost)+'V'+fmt(endSales)+'L'+fmt(cx)+' '+fmt(cy)+'Z"/>',
      line(left,y(fixed),right,y(fixed),'#52687c',1.8,'6 5'),
      line(left,bottom,right,bottom,'#668494'),line(left,top,left,bottom,'#668494'),
      line(left,bottom,right,endSales,'#006f66',3),
      line(left,y(fixed),right,endCost,'#ac4813',3),
      line(cx,cy,cx,bottom,'#15384f',1.4,'3 4'));
    // The leader stays above both lines, even at the extreme slider values.
    const tx = left+10, ty = top+18;
    markup.push(text(tx,ty,'Break-even','start',700,'#14374f'),
      text(tx,ty+20,point,'start',600,'#14374f'),
      line(tx,ty+30,cx,ty+30,'#284b63',1.4),
      line(cx,ty+30,cx,cy,'#284b63',1.4),
      '<circle cx="'+fmt(cx)+'" cy="'+fmt(cy)+'" r="6" fill="#14374f" stroke="white" stroke-width="2"/></svg>');
    return {svg:markup.join(''),result,margin,whole};
  }
  function update() {
    const [price, variable, fixed] = inputs.map(input => {
      const value = Number(input.value);
      const display = '$' + value.toLocaleString('en-US');
      input.setAttribute('aria-valuetext',display);
      input.closest('label').querySelector('span').textContent = display;
      return value;
    });
    const {svg, result, margin} = draw(price, variable, fixed, graph.clientWidth);
    graph.innerHTML = svg;
    const heading = '$' + price + ' − $' + variable + ' = $' + margin;
    if (status.querySelector("strong span").textContent !== heading || status.lastElementChild.textContent !== result) {
      status.querySelector("strong span").textContent = heading;
      status.lastElementChild.textContent = result;
    }
  }
  controls.hidden = false;
  controls.addEventListener('input', update);
  controls.querySelector('button').addEventListener('click', () => {
    inputs.forEach(input => {input.value = input.defaultValue;});
    update();
  });
  update();
  if ('ResizeObserver' in window) {
    new ResizeObserver(update).observe(panel);
  } else {
    window.addEventListener('resize',update);
  }
})();
