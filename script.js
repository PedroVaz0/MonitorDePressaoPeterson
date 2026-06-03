let pressao = 0;
  const MAX = 30;
  const ARC = 330; // dashoffset at 0%

  function update() {
    const pct = pressao / MAX;
    const offset = ARC - pct * ARC;
    const fill = document.getElementById('gaugeFill');
    const num = document.getElementById('svgNum');
    const btn = document.getElementById('btnInject');
    const overlay = document.getElementById('overlay');

    fill.style.strokeDashoffset = offset;
    num.textContent = pressao.toFixed(1);

    if (pressao >= MAX) {
      fill.style.stroke = '#ef4444';
      num.setAttribute('fill', '#ef4444');
      btn.disabled = true;
      overlay.classList.add('show');
    } else if (pressao >= 20) {
      fill.style.stroke = '#f59e0b';
      num.setAttribute('fill', '#f59e0b');
      btn.disabled = false;
      overlay.classList.remove('show');
    } else {
      fill.style.stroke = '#1a9fc4';
      num.setAttribute('fill', '#1a1a2e');
      btn.disabled = false;
      overlay.classList.remove('show');
    }
  }

  function injetar() {
    if (pressao >= MAX) return;
    pressao = Math.min(pressao + 5, MAX);
    update();
  }

  function resetar() {
    pressao = 0;
    update();
  }

  update();