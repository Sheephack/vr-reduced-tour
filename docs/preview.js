const board = document.querySelector('#board');
const progress = document.querySelector('#progress');

function scaleBoard() {
  const portrait = window.matchMedia('(max-width: 650px) and (orientation: portrait)').matches;
  const width = (document.documentElement.clientWidth - 20) / 1218;
  const height = (window.innerHeight - document.querySelector('.instructions').offsetHeight - 76) / 1050;
  board.style.zoom = Math.min(1, width, portrait ? 1 : Math.max(0.36, height));
}

async function startPreview() {
  scaleBoard();
  window.addEventListener('resize', scaleBoard);
  document.fonts.ready.then(scaleBoard);
  const [data, fragment] = await Promise.all([
    fetch('data/appData.json').then(response => response.json()),
    fetch('data/fragments/juego-de-obleas.html').then(response => response.text())
  ]);
  board.innerHTML = fragment;
  const restart = board.querySelector('#restartButton');
  const replay = board.querySelector('#returnButton');
  const undo = board.querySelector('#undo-button');
  undo.setAttribute('aria-label', 'Borrar la selección');
  restart.setAttribute('aria-label', 'Volver a empezar');
  replay.textContent = 'Jugar de nuevo';
  replay.addEventListener('click', event => {
    event.stopPropagation();
    window.location.reload();
  });

  function syncControls() {
    for (const card of board.querySelectorAll('.game-item')) {
      const selected = card.classList.contains('selected');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-disabled', String(selected));
      card.tabIndex = selected ? -1 : 0;
    }
    const count = board.querySelectorAll('.selected-card-text').length;
    progress.textContent = count < 4 ? count + ' de 4 etapas seleccionadas' :
      replay.offsetHeight ? '¡Excelente! Completaste el recorrido.' : 'Probá de nuevo.';
  }

  board.addEventListener('keydown', event => {
    if (event.target.matches('.game-item') && ['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      event.target.click();
    }
  });
  board.addEventListener('click', syncControls);
  internalGameLogic(data, board, board);
  syncControls();
}

startPreview().catch(() => {
  board.textContent = 'No se pudo cargar el juego. Volvé a intentar en unos segundos.';
});

