/* The way in. The handstand rises, then becomes a window that grows until the app is all there is. Only on a fresh start, and a tap skips it. */
(() => {
  const g = document.getElementById('gate'); if (!g) return;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches; let seen; try { seen = sessionStorage.seen; sessionStorage.seen = 1; } catch (_) {}
  if (still || seen) return g.remove();
  const art = g.querySelector('.gate-in'), svg = g.querySelector('svg'); let gone = false;
  const end = () => { gone = true; g.remove(); };
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  async function open() {
    if (gone) return; const r = svg.getBoundingClientRect(), W = g.clientWidth, H = g.clientHeight, q = Math.min(2, devicePixelRatio || 1), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W * q; c.height = H * q;
    // the same mist the page has, painted once
    const m = document.createElement('canvas'); m.width = c.width; m.height = c.height; const mx = m.getContext('2d'), im = new Image(); im.src = 'style/mist.webp'; try { await im.decode(); } catch (_) {} if (gone) return;
    mx.fillStyle = '#dadee5'; mx.fillRect(0, 0, m.width, m.height); if (im.naturalWidth) { const s = Math.max(m.width / im.naturalWidth, m.height / im.naturalHeight), w = im.naturalWidth * s; mx.drawImage(im, (m.width - w) / 2, 0, w, im.naturalHeight * s); }
    const arms = new Path2D('M32 83V63Q32 50 45 50H55Q68 50 68 63V83'), body = new Path2D('M50 46V20'), k0 = r.height / 79, cx = r.left + (50 - 25) * k0, cy = r.top + (50 - 11) * k0, t0 = performance.now(), MS = 950;
    const full = Math.max(W, H) / 5.5 * 1.5; // body is 15 wide: grown until it covers the corners
    const frame = t => { if (gone) return; const p = Math.min(1, (t - t0) / MS), e = ease(p), k = k0 * Math.pow(full / k0, e); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height); x.globalAlpha = p > .72 ? 1 - (p - .72) / .28 : 1; x.drawImage(m, 0, 0); x.globalAlpha = 1;
      x.globalCompositeOperation = 'destination-out'; const ox = cx + (W / 2 - cx) * e, oy = cy + (H / 2 - cy) * e; x.setTransform(k * q, 0, 0, k * q, (ox - 50 * k) * q, (oy - 48 * k) * q); x.lineCap = x.lineJoin = 'round'; x.lineWidth = 11; x.stroke(arms); x.lineWidth = 15; x.stroke(body); x.beginPath(); x.arc(50, 73, 9, 0, 7); x.fill();
      if (!c.isConnected) { g.prepend(c); g.classList.add('go'); art.style.animation = 'none'; art.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' }); }
      p < 1 ? requestAnimationFrame(frame) : end(); };
    requestAnimationFrame(frame);
  }
  g.addEventListener('pointerdown', end); setTimeout(open, 1050); setTimeout(() => { if (!gone) end(); }, 4000);
})();
