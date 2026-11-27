/* NusaStat charts — small canvas bar and line charts, no libraries.
   Every chart draws its own axes, labels and values so it reads
   without JavaScript help text, and re-renders when its data changes. */
'use strict';

const CHART = {
  ink: '#0b2a4a',
  grid: '#d8e0e8',
  muted: '#5c6f80',
  teal: '#0e7c7b',
  amber: '#f2a900',
  red: '#c0392b',
  green: '#1e7d46',
};

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, width, height };
}

function drawAxes(ctx, box, yMin, yMax, yTicks) {
  ctx.strokeStyle = CHART.grid;
  ctx.fillStyle = CHART.muted;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 1;
  yTicks.forEach(function (t) {
    const y = box.top + ((yMax - t) / (yMax - yMin)) * box.height;
    ctx.beginPath();
    ctx.moveTo(box.left, y);
    ctx.lineTo(box.left + box.width, y);
    ctx.stroke();
    ctx.fillText(String(t), box.left - 6, y);
  });
  ctx.strokeStyle = CHART.ink;
  ctx.beginPath();
  ctx.moveTo(box.left, box.top + box.height);
  ctx.lineTo(box.left + box.width, box.top + box.height);
  ctx.stroke();
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = Math.pow(10, Math.floor(Math.log10(span / count)));
  const nice = [1, 2, 5, 10].map(function (m) { return m * step; })
    .find(function (s) { return span / s <= count; }) || step * 10;
  const lo = Math.floor(min / nice) * nice;
  const hi = Math.ceil(max / nice) * nice;
  const ticks = [];
  for (let v = lo; v <= hi + 1e-9; v += nice) ticks.push(Math.round(v * 100) / 100);
  return { lo, hi, ticks };
}

/* Vertical bars. opts: { color, format } — format turns a value into its label. */
function drawBarChart(canvas, labels, values, opts) {
  const o = opts || {};
  const { ctx, width, height } = setupCanvas(canvas, o.height || 240);
  const pad = { left: 46, right: 12, top: 14, bottom: 30 };
  const box = { left: pad.left, top: pad.top, width: width - pad.left - pad.right, height: height - pad.top - pad.bottom };
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const t = niceTicks(min, max, 4);
  drawAxes(ctx, box, t.lo, t.hi, t.ticks);
  const n = values.length;
  const slot = box.width / n;
  const barW = Math.min(46, slot * 0.62);
  const fmt = o.format || function (v) { return String(v); };
  values.forEach(function (v, i) {
    const x = box.left + slot * i + (slot - barW) / 2;
    const y0 = box.top + ((t.hi - Math.max(0, v)) / (t.hi - t.lo)) * box.height;
    const y1 = box.top + ((t.hi - Math.min(0, v)) / (t.hi - t.lo)) * box.height;
    ctx.fillStyle = v < 0 ? CHART.red : (o.color || CHART.teal);
    ctx.fillRect(x, y0, barW, Math.max(1, y1 - y0));
    ctx.fillStyle = CHART.ink;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(fmt(v), x + barW / 2, y0 - 3);
    ctx.fillStyle = CHART.muted;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(labels[i]), x + barW / 2, box.top + box.height + 6);
  });
}

/* Horizontal bars, good for ranked lists and shares. */
function drawHBarChart(canvas, labels, values, opts) {
  const o = opts || {};
  const rowH = o.rowHeight || 30;
  const height = Math.max(120, labels.length * rowH + 24);
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { left: 185, right: 56, top: 8, bottom: 8 };
  const box = { left: pad.left, top: pad.top, width: width - pad.left - pad.right, height: height - pad.top - pad.bottom };
  const max = Math.max(...values);
  const fmt = o.format || function (v) { return String(v); };
  values.forEach(function (v, i) {
    const y = box.top + i * rowH + 5;
    const barH = 16;
    ctx.fillStyle = CHART.muted;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(labels[i]), box.left - 8, y + barH / 2);
    ctx.fillStyle = o.color || CHART.teal;
    ctx.fillRect(box.left, y, Math.max(2, (v / max) * box.width), barH);
    ctx.fillStyle = CHART.ink;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(fmt(v), box.left + Math.max(2, (v / max) * box.width) + 6, y + barH / 2);
  });
}

/* Line chart with dots and value labels. */
function drawLineChart(canvas, labels, values, opts) {
  const o = opts || {};
  const { ctx, width, height } = setupCanvas(canvas, o.height || 240);
  const pad = { left: 46, right: 16, top: 16, bottom: 30 };
  const box = { left: pad.left, top: pad.top, width: width - pad.left - pad.right, height: height - pad.top - pad.bottom };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = (max - min) || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const t = niceTicks(lo, hi, 4);
  drawAxes(ctx, box, t.lo, t.hi, t.ticks);
  const fmt = o.format || function (v) { return String(v); };
  const px = function (i) { return box.left + (values.length === 1 ? box.width / 2 : (i / (values.length - 1)) * box.width); };
  const py = function (v) { return box.top + ((t.hi - v) / (t.hi - t.lo)) * box.height; };
  ctx.strokeStyle = o.color || CHART.teal;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach(function (v, i) { if (i === 0) ctx.moveTo(px(i), py(v)); else ctx.lineTo(px(i), py(v)); });
  ctx.stroke();
  ctx.fillStyle = o.color || CHART.teal;
  values.forEach(function (v, i) {
    ctx.beginPath();
    ctx.arc(px(i), py(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = CHART.ink;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(fmt(v), px(i), py(v) - 7);
    ctx.fillStyle = o.color || CHART.teal;
    ctx.fillStyle = CHART.muted;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(labels[i]), px(i), box.top + box.height + 6);
  });
}
