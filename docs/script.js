// Datos de la apliacación
let appStoredData = null;
let originallyMuted = false;

// Init
window.onload = function() {
  loadAppData().then(data => {
    appStoredData = data;
    // Renderiza los elementos iniciales
    renderInitialHotspots(data);
  });
};

// Carga de data de JSON
async function loadAppData() {
  try{
    const response = await fetch('data/appData.json');
    data = await response.json();
    return data;
  }catch(error){
    console.error('Error loading hotspots:', error);
    return null;
  }
}
//Carga de Fragmentos html
async function EmbeddedHtmlFragment(html) {
  try{
    const response = await fetch(html);
    htmlReturned = await response.text();
    return htmlReturned;
  }catch(error){
    console.error('Error loading html fragment:', error);
    return null;
  }
}


//Se cambia la funcionalidad original, genera el primer renderizado por default al cargar la ventana.
function renderInitialHotspots(data) {
  var hotspotContainer = document.querySelector('#hotspotsContainer');

  // Limpia cualquier hotspot anterior
  hotspotContainer.innerHTML = '';
  // Itera sobre cada hotspot y crea una entidad
  data.scenes.scene1.groups.forEach(function(hotspot) {
    if(hotspot.type === "initContainer"){
      var htmlContainer = document.createElement('a-entity');
      htmlContainer.setAttribute('htmlembed', hotspot.isHtml)
      htmlContainer.setAttribute('position', hotspot.entityPosition)
      htmlContainer.setAttribute('rotation', hotspot.entityRotation)
      htmlContainer.classList.add('screen')
      EmbeddedHtmlFragment(hotspot.routeToHtml).then(function(html){
        htmlContainer.innerHTML = html;
      })
      hotspotContainer.appendChild(htmlContainer);
      setTimeout(() => {
        initInstructions(htmlContainer)

      }, 300);
    }
  });
}
function renderInitialMovementHotspots(data) {
  var hotspotContainer = document.querySelector('#hotspotsContainer');

  // Limpia cualquier hotspot anterior
  hotspotContainer.innerHTML = '';
  // Itera sobre cada hotspot y crea una entidad
  data.scenes.scene1.groups.forEach(function(hotspot) {
    if(hotspot.type === "hotspot"){
      var hotspotEl = document.createElement('a-entity');
      var hotspotImg = document.createElement('a-image');
      hotspotEl.appendChild(hotspotImg);

      // Configura las propiedades del hotspot
      hotspotEl.setAttribute('position', hotspot.entityPosition)
      hotspotEl.setAttribute('rotation', hotspot.entityRotation)
      hotspotEl.setAttribute('look-at', "[camera]")

      hotspotImg.setAttribute('src', hotspot.imgSrc);
      hotspotImg.setAttribute('width', "1")
      hotspotImg.setAttribute('height', "1")
      hotspotImg.setAttribute('class', "screen")
      hotspotImg.setAttribute('event-set__mouseenter', hotspot.mouseEnterEvent)
      hotspotImg.setAttribute('event-set__mouseleave', hotspot.mouseLeaveEvent)

      hotspot.hoverTooltip ? hotspotImg.setAttribute('hover-tooltip', hotspot.hoverTooltip) : null;

      // Añade cursor-listener si es necesario
      hotspotImg.setAttribute('cursor-listener', hotspot.cursorListener);

      // Añade el hotspot al contenedor de hotspots
      hotspotContainer.appendChild(hotspotEl);
    }else if(hotspot.type === "poi"){
      var poiEl = document.createElement('a-entity');
      var poiImg = document.createElement('a-image');
      poiEl.appendChild(poiImg);

      // Configura las propiedades del poi
      poiEl.setAttribute('position', hotspot.entityPosition)
      poiEl.setAttribute('rotation', hotspot.entityRotation)
      poiEl.setAttribute('look-at', "[camera]")
      poiEl.setAttribute('visible', 'true');

      poiImg.setAttribute('src', hotspot.imgSrc);
      poiImg.setAttribute('width', "1")
      poiImg.setAttribute('height', "1")
      poiImg.setAttribute('class', "screen")
      poiImg.setAttribute('event-set__mouseenter', hotspot.mouseEnterEvent)
      poiImg.setAttribute('event-set__mouseleave', hotspot.mouseLeaveEvent)

      // Añade cursor-listener si es necesario
      poiImg.setAttribute('cursor-listener', hotspot.cursorListener);

      // Añade el poi al contenedor de hotspots
      hotspotContainer.appendChild(poiEl);
      // Abrir el modal al hacer clic en el botón
      let htmlContainer = null;

      poiEl.addEventListener('click', function() {

        if (!htmlContainer) {

          data.scenes.scene1.groups.forEach(function(hotspot) {
        if (hotspot.id === "reviewInstructions") {
          htmlContainer = document.createElement('a-entity');
          htmlContainer.setAttribute('htmlembed', hotspot.isHtml);
          htmlContainer.setAttribute('position', hotspot.entityPosition);
          htmlContainer.setAttribute('rotation', hotspot.entityRotation);
          htmlContainer.classList.add('screen');
          EmbeddedHtmlFragment(hotspot.routeToHtml).then(function(html) {
        htmlContainer.innerHTML = html;
          });
          hotspotContainer.appendChild(htmlContainer);

          setTimeout(() => {
        const returnButton = htmlContainer.querySelector('#review-button');
        const containerInternal = htmlContainer.querySelector('.container-instructions-review');

        returnButton.addEventListener('click', function() {
          containerInternal.style.display = 'none';
          poiEl.setAttribute('visible', 'true');
        });
          }, 300);
        }
          });
        } else {
          const containerInternal = htmlContainer.querySelector('.container-instructions-review');
          const isHidden = containerInternal.style.display === 'none';
          containerInternal.style.display = isHidden ? 'flex' : 'none';
        }
        poiEl.setAttribute('visible', 'false');
      });
    }else if(hotspot.type === "deco"){
      var decoEl = document.createElement('a-entity');
      var decoImg = document.createElement('a-image');
      decoEl.appendChild(decoImg);

      decoEl.setAttribute('position', hotspot.entityPosition)
      decoEl.setAttribute('rotation', hotspot.entityRotation)
      decoEl.setAttribute('look-at', "[camera]")
      decoEl.setAttribute('class', "no-pointer")

      decoImg.setAttribute('raycaster', "objects: none")
      decoImg.setAttribute('src', hotspot.imgSrc);
      decoImg.setAttribute('width', "1.3")
      decoImg.setAttribute('height', "0.9")
      decoImg.setAttribute('class', "no-pointer")

      hotspotContainer.appendChild(decoEl);
    }else if(hotspot.type === "hud"){
      HUDRenderLogic(hotspot)
    }
  });
}

//Elimina cualquier hotspot presente
function clearHotspots(){
  var hotspotContainer = document.querySelector('#hotspotsContainer');
  hotspotContainer.innerHTML = '';
}

//Genera hotspots en funcion del sky seleccionado
function renderHotspots(targetSkyId){
  var hotspotContainer = document.querySelector('#hotspotsContainer');
  appStoredData.scenes[targetSkyId].groups.forEach(function(hotspot) {
    switch(hotspot.type){
      case "hotspot":
        var hotspotEl = document.createElement('a-entity');
        var hotspotImg = document.createElement('a-image');
        hotspotEl.appendChild(hotspotImg);

        // Configura las propiedades del hotspot
        hotspotEl.setAttribute('position', hotspot.entityPosition)
        hotspotEl.setAttribute('rotation', hotspot.entityRotation)
        hotspotEl.setAttribute('look-at', "[camera]")

        hotspotImg.setAttribute('src', hotspot.imgSrc);
        hotspotImg.setAttribute('width', "1")
        hotspotImg.setAttribute('height', "1")
        hotspotImg.setAttribute('class', hotspot.class)
        hotspotImg.setAttribute('event-set__mouseenter', hotspot.mouseEnterEvent)
        hotspotImg.setAttribute('event-set__mouseleave', hotspot.mouseLeaveEvent)

        hotspot.hoverTooltip ? hotspotImg.setAttribute('hover-tooltip', hotspot.hoverTooltip) : null;

        // Añade cursor-listener si es necesario
        hotspotImg.setAttribute('cursor-listener', hotspot.cursorListener);

        // Añade el hotspot al contenedor de hotspots
        hotspotContainer.appendChild(hotspotEl);
        break;
      case "poi":
        var poiEl = document.createElement('a-entity');
        var poiImg = document.createElement('a-image');
        poiEl.appendChild(poiImg);

        // Configura las propiedades del poi
        poiEl.setAttribute('position', hotspot.entityPosition)
        poiEl.setAttribute('rotation', hotspot.entityRotation)
        poiEl.setAttribute('look-at', "[camera]")

        poiImg.setAttribute('src', hotspot.imgSrc);
        poiImg.setAttribute('width', "1")
        poiImg.setAttribute('height', "1")
        poiImg.setAttribute('class', "screen")
        poiImg.setAttribute('event-set__mouseenter', hotspot.mouseEnterEvent)
        poiImg.setAttribute('event-set__mouseleave', hotspot.mouseLeaveEvent)

        // Añade cursor-listener si es necesario
        poiImg.setAttribute('cursor-listener', hotspot.cursorListener);

        // Añade el poi al contenedor de hotspots
        hotspotContainer.appendChild(poiEl);

        // Abrir el modal al hacer clic en el botón
        let htmlContainer = null;

        poiEl.addEventListener('click', function() {

          if (!htmlContainer) {

            data.scenes.scene1.groups.forEach(function(hotspot) {
          if (hotspot.id === "reviewInstructions") {
            htmlContainer = document.createElement('a-entity');
            htmlContainer.setAttribute('htmlembed', hotspot.isHtml);
            htmlContainer.setAttribute('position', hotspot.entityPosition);
            htmlContainer.setAttribute('rotation', hotspot.entityRotation);
            htmlContainer.classList.add('screen');
            EmbeddedHtmlFragment(hotspot.routeToHtml).then(function(html) {
          htmlContainer.innerHTML = html;
            });
            hotspotContainer.appendChild(htmlContainer);

            setTimeout(() => {
          const returnButton = htmlContainer.querySelector('#review-button');
          const containerInternal = htmlContainer.querySelector('.container-instructions-review');

          returnButton.addEventListener('click', function() {
            containerInternal.style.display = 'none';
            poiEl.setAttribute('visible', 'true');
          });
            }, 300);
          }
            });
          } else {
            const containerInternal = htmlContainer.querySelector('.container-instructions-review');
            const isHidden = containerInternal.style.display === 'none';
            containerInternal.style.display = isHidden ? 'flex' : 'none';
          }
          poiEl.setAttribute('visible', 'false');
        });
        break;
      case "deco":
        var decoEl = document.createElement('a-entity');
        var decoImg = document.createElement('a-image');
        decoEl.appendChild(decoImg);

        decoEl.setAttribute('position', hotspot.entityPosition)
        decoEl.setAttribute('rotation', hotspot.entityRotation)
        decoEl.setAttribute('look-at', "[camera]")
        decoEl.setAttribute('class', "no-pointer")

        decoImg.setAttribute('raycaster', "objects: none")
        decoImg.setAttribute('src', hotspot.imgSrc);
        decoImg.setAttribute('width', "1.3")
        decoImg.setAttribute('height', "0.9")
        decoImg.setAttribute('class', "no-pointer")

        hotspotContainer.appendChild(decoEl);
        break;
      case "hud":
        HUDRenderLogic(hotspot)
        break;
      case "videoPoi":
        var videoPoiEl = document.createElement('a-entity');
        var videoPoiImg = document.createElement('a-image');
        videoPoiEl.appendChild(videoPoiImg);
        videoPoiEl.setAttribute('id', 'videoPOI');

        // Configura las propiedades del poi
        videoPoiEl.setAttribute('position', hotspot.entityPosition)
        videoPoiEl.setAttribute('rotation', hotspot.entityRotation)
        videoPoiEl.setAttribute('look-at', "[camera]")

        videoPoiImg.setAttribute('src', hotspot.imgSrc);
        videoPoiImg.setAttribute('width', "1")
        videoPoiImg.setAttribute('height', "1.5")
        videoPoiImg.setAttribute('class', "screen")
        videoPoiImg.setAttribute('event-set__mouseenter', hotspot.mouseEnterEvent)
        videoPoiImg.setAttribute('event-set__mouseleave', hotspot.mouseLeaveEvent)

        // hotspot.hoverTooltip ? videoPoiImg.setAttribute('hover-tooltip', hotspot.hoverTooltip) : null;

        // Añade cursor-listener si es necesario
        videoPoiImg.setAttribute('cursor-listener', hotspot.cursorListener);

        // Añade el poi al contenedor de hotspots
        hotspotContainer.appendChild(videoPoiEl);

        setTimeout(() => {

          const videoButton = document.getElementById('videoPOI');
          // Abrir el modal al hacer clic en el botón
          videoButton.addEventListener('click', function() {
              let isVisible = videoExternal.getAttribute('visible')
              console.log(isVisible)
              if (isVisible === false || isVisible === 'false') {
                  videoExternal.setAttribute('visible', true);

              } else if (isVisible === true || isVisible === 'true') {
              videoExternal.setAttribute('visible', false);

              }

          });
        }, 300);
        break;
      case "video":
        const videoContainer = document.createElement('a-entity');
        const videoEl = document.createElement('a-video');
        videoContainer.appendChild(videoEl);
        videoContainer.setAttribute('id', hotspot.id);
        videoContainer.classList.add(hotspot.class);
        videoContainer.setAttribute('visible', false);

        videoEl.setAttribute('position', hotspot.entityPosition);
        videoEl.setAttribute('rotation', hotspot.entityRotation);
        videoEl.setAttribute('play-on-click', '');
        videoEl.setAttribute('src', hotspot.videoSrc);
        videoEl.setAttribute('width', hotspot.width);
        videoEl.setAttribute('height', hotspot.height);

        hotspotContainer.appendChild(videoContainer);
        break;
      case "gamePoi":
        var gamePoiEl = document.createElement('a-entity');
        var gamePoiImg = document.createElement('a-image');
        gamePoiEl.appendChild(gamePoiImg);

        // Configura las propiedades del poi
        gamePoiEl.setAttribute('position', hotspot.entityPosition)
        gamePoiEl.setAttribute('rotation', hotspot.entityRotation)
        gamePoiEl.setAttribute('look-at', "[camera]")

        gamePoiImg.setAttribute('src', hotspot.imgSrc);
        gamePoiImg.setAttribute('width', "1")
        gamePoiImg.setAttribute('height', "1.5")
        gamePoiImg.setAttribute('class', "screen")

        // hotspot.hoverTooltip ? gamePoiImg.setAttribute('hover-tooltip', hotspot.hoverTooltip) : null;

        // Añade cursor-listener si es necesario
        gamePoiImg.setAttribute('cursor-listener', hotspot.cursorListener);

        // Añade el poi al contenedor de hotspots
        hotspotContainer.appendChild(gamePoiEl);

        // Abrir el modal al hacer clic en el botón
        let gameContainer = null;

        gamePoiEl.addEventListener('click', function() {

          if (!gameContainer) {

            data.scenes.scene4.groups.forEach(function(hotspot) {
          if (hotspot.id === "game") {
            gameContainer = document.createElement('a-entity');
            gameContainer.setAttribute('htmlembed', hotspot.isHtml);
            gameContainer.setAttribute('position', hotspot.entityPosition);
            gameContainer.setAttribute('rotation', hotspot.entityRotation);
            gameContainer.classList.add('screen');
            EmbeddedHtmlFragment(hotspot.routeToHtml).then(function(html) {
            gameContainer.innerHTML = html;
            });
            hotspotContainer.appendChild(gameContainer);

            setTimeout(() => {
              const returnButton = gameContainer.querySelector('.game-close-button');
              const containerInternal = gameContainer.querySelector('.gameContainerInternal');

              internalGameLogic(data, gameContainer, gamePoiEl)

              returnButton.addEventListener('click', function() {
                containerInternal.style.display = 'none';
                gamePoiEl.setAttribute('visible', 'true');
              });
            }, 300);
          }
            });
          } else {
            const containerInternal = gameContainer.querySelector('.gameContainerInternal');
            const isHidden = containerInternal.style.display === 'none';
            containerInternal.style.display = isHidden ? 'flex' : 'none';
          }
          gamePoiEl.setAttribute('visible', 'false');
        });
        break;
      case "endModal":
        var endContainer = document.createElement('a-entity');
        endContainer.setAttribute('htmlembed', hotspot.isHtml)
        endContainer.setAttribute('position', hotspot.entityPosition)
        endContainer.setAttribute('rotation', hotspot.entityRotation)
        endContainer.classList.add('screen')
        EmbeddedHtmlFragment(hotspot.routeToHtml).then(function(html){
          endContainer.innerHTML = html;
        })
        hotspotContainer.appendChild(endContainer);

        function reloadPage(){
          const endButton = document.querySelector('#endButton');
          if(endButton){
            endButton.addEventListener('click', function(){
              location.reload();
            });
          }else{
            setTimeout(() => {
              console.log('No encontrado, se reintenta')
              reloadPage()
            }, 100);
          }
        }
        reloadPage()
        break;
    }
  });
  if (targetSkyId === "scene5"){
    const container = document.querySelector("#scene5")
    appStoredData.scenes[targetSkyId].coordinates.forEach(function(coordinate){
      container.setAttribute('rotation', coordinate.rotation)
    })
  }
}


// //Funcionalidad del boton de inicio:
function initInstructions(container) {
  const beginButton = container.querySelector('#beginButton');
  const containerInternal = document.querySelector('.containerInternal');
  const backgroundSound = document.getElementById('backgroundSound');
  const videoModal = document.getElementById('videoContainer');
  const videoExternal = document.getElementById('videoExternal');
  // const soundControl = document.getElementById('muteButton');

  function init(){
    if(beginButton){
      beginButton.addEventListener('click', function() {
        // Reproducir sonido de fondo
        backgroundSound.play();
        // Ocultar el contenedor
        containerInternal.style.display = 'none';
        // Genera los hotspots de la primer escena luego de cerrar el contenedor.
        setTimeout(() => {
          renderInitialMovementHotspots(appStoredData);
        }, 300);
      });
    }else{
      setTimeout(() => {
        console.log('No encontrado, se reintenta')
        init()
      }, 100);
    }
  }
  init()
  soundControl.addEventListener('click', function() {
      if (backgroundSound.muted) {
          backgroundSound.muted = false;
          originallyMuted = false;
          soundControl.innerHTML = '<img src="images/volume_up.svg" alt="">';
      } else {
          backgroundSound.muted = true;
          originallyMuted = true;
          soundControl.innerHTML = '<img src="images/volume_down.svg" alt="">';
      }
  });
};

function HUDRenderLogic(hudData){
  const hudContainer = document.querySelector('#hud');

  var htmlContainer = document.createElement('a-entity');
  let hudImage = document.createElement('a-image');
  htmlContainer.appendChild(hudImage);
  hudImage.setAttribute('material', 'transparent: true; alphaTest: 0.5');
  hudImage.setAttribute('width', '1');
  hudImage.setAttribute('height', '0.27');
    // htmlContainer.setAttribute('htmlembed', hudData.isHtml)
    hudImage.setAttribute('src', hudData.imgSrc)
    htmlContainer.setAttribute('position', hudData.entityPosition)
    htmlContainer.setAttribute('rotation', hudData.entityRotation)
    htmlContainer.classList.add('screen')
    // EmbeddedHtmlFragment(hudData.routeToHtml).then(function(html){
    //   htmlContainer.innerHTML = html;
    //   let hudText = htmlContainer.querySelector('.hud-text');
    //   hudText.innerHTML = hudData.hudText;
    // })
    hudContainer.appendChild(htmlContainer);
    setTimeout(() => {
      hudContainer.innerHTML = '';
    }, 4000);
}

//COMPONENTES AFRAME

//Handler de hotspots de movimiento.
AFRAME.registerComponent('cursor-listener', {
  schema: {
      skyId: { type: 'string' }  // Id del cielo a manejar
  },
  init: function () {
      // Escuchar eventos de click para cambiar de cielo
      this.el.addEventListener('click', () => {
          const targetSkyId = this.data.scene;

          // Ocultar todos los cielos
          document.querySelectorAll('a-sky').forEach(sky => {
              sky.setAttribute('visible', 'false');
          });

          // Mostrar el cielo seleccionado
          const targetSky = document.getElementById(targetSkyId);
          targetSky.setAttribute('visible', 'true');

          clearHotspots();
          renderHotspots(targetSkyId)
      });
  },

});

AFRAME.registerComponent('hover-tooltip', {
  schema: {
    tooltipImage: { type: 'string' },
    offsetY: { type: 'number', default: 1 }
  },

  init: function () {
    const el = this.el;

    const tooltipEl = document.createElement('a-image');
    tooltipEl.setAttribute('geometry', {
      primitive: 'plane',
      height: 0.39,
      width: 1,
    });
    tooltipEl.setAttribute('material', { src: this.data.tooltipImage });
    tooltipEl.setAttribute('position', this.data.tooltipPosition);
    tooltipEl.setAttribute('rotation', this.data.tooltipRotation);
    tooltipEl.setAttribute('visible', 'true');

    el.appendChild(tooltipEl);
  }
});
// //Funcion que permite la reproduccion del video.
AFRAME.registerComponent('play-on-click', {
  init: function () {
    this.onClick = this.onClick.bind(this);
    this.savedCursorListeners = new Map();
  },
  play: function () {
      const poi = document.querySelector('#videoPOI')
      poi.addEventListener('click', this.onClick);
  },
  pause: function () {
      const poi = document.querySelector('#videoPOI')
      if(poi){
        poi.removeEventListener('click', this.onClick);
      }
  },
  onClick: function (evt) {
    const backgroundSound = document.getElementById('backgroundSound');
    const videoPoI = document.querySelector('#videoPOI');
    const navigationHidden = document.querySelectorAll('.hidable')
    var self = this;

    var videoEl = this.el.getAttribute('material').src;
    if (!videoEl) { return; }
    this.el.object3D.visible = true;
    if (videoEl.paused){
        videoEl.play();
        if(originallyMuted === false){
          backgroundSound.muted = true;
        }
        videoPoI.setAttribute('position', "0 -1.4 5");
        const videoImage = videoPoI.querySelector('a-image');
        videoImage.setAttribute('src', '#cross')
        // videoImage.setAttribute('hover-tooltip', "tooltipImage: #tooltip5; tooltipRotation: 0 0 0; tooltipPosition: 0 0.8 0")
        HUDRenderLogic(appStoredData.scenes.scene2.groups[5])

        navigationHidden.forEach(function(item){
          const cursorListener = item.getAttribute('cursor-listener');
          if (cursorListener){
            self.savedCursorListeners.set(item, cursorListener);
            item.removeAttribute('cursor-listener');
          }
          item.setAttribute('visible', 'false');
        })
    }else{
      videoEl.pause()
      if(originallyMuted === false){
        backgroundSound.muted = false;
      }
      videoPoI.setAttribute('position', "0 0.25 5");
      const videoImage = videoPoI.querySelector('a-image');
      videoImage.setAttribute('src', '#hotspot-video')
      // videoImage.setAttribute('hover-tooltip', "tooltipImage: #tooltip3; tooltipRotation: 0 0 0; tooltipPosition: 0 0.8 0")
      const navigationHidden = document.querySelectorAll('.hidable')
        navigationHidden.forEach(function(item){
          if (self.savedCursorListeners.has(item)) {
            const originalValue = self.savedCursorListeners.get(item);
            item.setAttribute('cursor-listener', originalValue);
          }
          item.setAttribute('visible', 'true');

        })
        self.savedCursorListeners.clear();
    }
  }
});
