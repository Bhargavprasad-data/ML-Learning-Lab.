export function drawAxes(c, labels = ['Feature 1', 'Feature 2']) {
  const x = c.getContext('2d');
  const w = c.width;
  const h = c.height;
  x.clearRect(0, 0, w, h);
  x.fillStyle = '#fbfdff';
  x.fillRect(0, 0, w, h);
  x.strokeStyle = '#e7edf5';
  for (let i = 0; i <= 10; i++) {
    const xx = 45 + (i * (w - 75)) / 10;
    const yy = h - 35 - (i * (h - 75)) / 10;
    x.beginPath();
    x.moveTo(xx, 20);
    x.lineTo(xx, h - 35);
    x.stroke();
    x.beginPath();
    x.moveTo(45, yy);
    x.lineTo(w - 30, yy);
    x.stroke();
  }
  x.strokeStyle = '#7c8ba1';
  x.lineWidth = 1.5;
  x.beginPath();
  x.moveTo(45, 20);
  x.lineTo(45, h - 35);
  x.lineTo(w - 30, h - 35);
  x.stroke();
  x.fillStyle = '#64748b';
  x.font = '11px Arial';
  x.textAlign = 'center';
  x.fillText(labels[0], w / 2, h - 8);
  x.save();
  x.translate(13, h / 2);
  x.rotate(-Math.PI / 2);
  x.fillText(labels[1], 0, 0);
  x.restore();
  return x;
}
