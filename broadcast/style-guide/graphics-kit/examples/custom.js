/* layout "custom": return the HTML for the content area only, y 308 to 972, x 80 to 1760. The frame is already drawn */
function draw(g) {
  var top = g.bars[0].v, o = strip('Points', []);
  g.bars.forEach(function (b, i) {
    var y = 308 + i * 134;
    o += box(80, y, 1680, 110, 'background:rgba(0,0,0,.34)') + box(80, y, 1100 * b.v / top, 110, 'background:' + rowColour(g.frame));
    o += player(b.first, b.last, g.frame, 130, y, 150, 110) + name(310, y, 600, 110, b.first, b.last, 1) + mid(1540, y, 200, 110, 72, 900, '#fff', b.v);
  });
  return o;
}
