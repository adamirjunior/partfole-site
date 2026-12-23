// Topo: vídeo em loop da B3 com legenda alternando; pausa fora da tela
(function () {
  const stage = document.getElementById('b3-show');
  if (!stage) return;
  const video = stage.querySelector('video');
  const cap = stage.querySelector('.shot-cap');
  const textos = [
    ['Bateria B3', 'Feita para o acordeon Roland FR.'],
    ['Conector original', 'Liga direto no acordeon, sem adaptação.'],
    ['Até 8 horas', 'de autonomia em uma única carga.']
  ];
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (parado) { video.removeAttribute('autoplay'); video.pause(); return; }

  let i = 0, timer = null;
  const troca = () => {
    i = (i + 1) % textos.length;
    cap.classList.add('out');
    setTimeout(() => {
      cap.querySelector('b').textContent = textos[i][0];
      cap.querySelector('span').textContent = textos[i][1];
      cap.classList.remove('out');
    }, 500);
  };
  const tocar = () => { const p = video.play(); if (p) p.catch(() => {}); };   // sem autoplay: fica o pôster
  new IntersectionObserver(es => {
    clearInterval(timer);
    if (es[0].isIntersecting) { tocar(); timer = setInterval(troca, 6000); }
    else video.pause();
  }).observe(stage);
  // iPhone em economia de energia só libera o vídeo após um toque
  document.addEventListener('touchstart', () => { if (video.paused) tocar(); }, { once: true, passive: true });
})();
