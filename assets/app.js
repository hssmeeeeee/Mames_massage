(() => {
  const logo = document.getElementById("bouncing-maman");
  const stage = document.querySelector(".bounce-stage");
  if (!logo || !stage) return;
  let x = 12, y = 12, vx = 2.2, vy = 1.7, previous = 0;
  function animate(now) {
    const dt = Math.min((now - (previous || now)) / 16.67, 2);
    previous = now;
    const maxX = Math.max(0, stage.clientWidth - logo.offsetWidth);
    const maxY = Math.max(0, stage.clientHeight - logo.offsetHeight);
    x += vx * dt; y += vy * dt;
    if (x <= 0) { x = 0; vx = Math.abs(vx); }
    if (x >= maxX) { x = maxX; vx = -Math.abs(vx); }
    if (y <= 0) { y = 0; vy = Math.abs(vy); }
    if (y >= maxY) { y = maxY; vy = -Math.abs(vy); }
    logo.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
  window.addEventListener("resize", () => {
    x = Math.min(x, Math.max(0, stage.clientWidth - logo.offsetWidth));
    y = Math.min(y, Math.max(0, stage.clientHeight - logo.offsetHeight));
  });
})();
