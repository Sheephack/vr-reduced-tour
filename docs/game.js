function internalGameLogic(data, container, gamePoiEl){
  let renderOptions = data.scenes.scene4.gameInfo
  const internalOptionsContainer = container.querySelector('.game-options');
  const correctOrder = ["first","second","third","fourth"];

  // Array para almacenar el orden de clics del jugador (con IDs reales)
  let playerOrder = [];

  // Mapa para relacionar hashes aleatorios con los IDs reales
  const hashToIdMap = {};

  // Función para generar un hash aleatorio
  function generateRandomHash() {
    return Math.random().toString(36).substring(2, 10);
  }

  // Función para renderizar los elementos de forma aleatoria en el contenedor
  function renderRandomElements(data, internalOptionsContainer) {

    internalOptionsContainer.innerHTML = ""; // Limpiar el contenedor

    // Desordenar los elementos de forma aleatoria
    const shuffledData = data.sort(() => 0.5 - Math.random());

    // Crear y agregar cada div con un hash aleatorio como ID
    shuffledData.forEach((item) => {
      const element = document.createElement("div");
      const elementImage = document.createElement("img");
      element.appendChild(elementImage);
      const elementText = document.createElement("p");
      element.appendChild(elementText);
      element.className = "game-item";
      elementImage.src = item.src;
      elementText.innerHTML = item.text;

      // Generar un hash aleatorio y asignarlo como ID visible
      const hash = generateRandomHash();
      element.dataset.hash = hash;

      // Mapear el hash al ID real del elemento
      hashToIdMap[hash] = item.id;

      // Agregar el eventListener
      element.addEventListener("click", () => handleItemClick(hash, element));

      internalOptionsContainer.appendChild(element);
    });
  }

  // Función para manejar el clic en un elemento
  function handleItemClick(hash, element) {

    // Obtener el ID real a partir del hash
    const id = hashToIdMap[hash];

    // Si el elemento ya fue seleccionado, evitar seleccionarlo de nuevo
    if (playerOrder.includes(id)) return;

    // Añadir el ID real al array de orden del jugador
    playerOrder.push(id);

    // Resaltar el elemento seleccionado
    element.classList.add("selected");

    // Mostrar el elemento seleccionado en el recuadro superior
    displaySelectedElement(element);


    // Si el jugador ha seleccionado todos los elementos, comparar el orden
    if (playerOrder.length === correctOrder.length) {
      checkOrder();
    }
    renderUndoButton()
  }

  // Función para mostrar el elemento seleccionado en el recuadro superior
  function displaySelectedElement(element) {
    const targetIds = ["firstTarget", "secondTarget", "thirdTarget", "fourthTarget"];

    const nextTargetIndex = playerOrder.length - 1;
    const targetId = targetIds[nextTargetIndex];
    const nextTargetId = targetIds[nextTargetIndex + 1];


    const targetElement = document.getElementById(targetId);
    const nextTargetElement = document.getElementById(nextTargetId);

    if (!targetElement) {
      console.error("No se encontró el target:", targetId); // Diagnóstico si falla
      return;
    }

    const targetImage = targetElement.querySelector("img");
    const elementImage = element.querySelector("img");
    const elementText = element.querySelector("p");

    targetImage.src = elementImage.src;
    targetImage.classList.remove("placeholder-card");
    targetImage.classList.add("active-card");

    const targetText = document.createElement("p");
    targetText.className = "selected-card-text";
    targetText.textContent = elementText.textContent;
    targetElement.appendChild(targetText);

    if(nextTargetElement){
      const nextTargetImage = nextTargetElement.querySelector("img");
      nextTargetImage.src = "images/game/card-activa.png";
      nextTargetImage.classList.remove("placeholder-card");
      nextTargetImage.classList.add("active-card");
    }
  }

  // Función para comprobar si el orden seleccionado es el correcto
  function checkOrder() {
    //orden Correcto
    if (JSON.stringify(playerOrder) === JSON.stringify(correctOrder)) {
      const undoButton = document.querySelector("#undo-button");
      const containerInternal = document.querySelector('.gameContainerInternal');
      const returnButton = document.querySelector('.returnButtonContainer');
      internalOptionsContainer.innerHTML = "";
      internalOptionsContainer.style.backgroundColor = "unset";
      internalOptionsContainer.style.width = "1218px";
      internalOptionsContainer.style.height = "298px";
      internalOptionsContainer.style.border = "unset";
      internalOptionsContainer.style.marginTop = "0";
      internalOptionsContainer.style.backgroundImage = "url('images/game/excelente.png')";
      internalOptionsContainer.style.backgroundSize = "cover";
      internalOptionsContainer.style.flexDirection = "column";
      internalOptionsContainer.style.padding = "75px 0";
      undoButton.style.display = "none";
      returnButton.style.display = "flex";
      returnButton.addEventListener('click', function() {
        containerInternal.style.display = 'none';
        container.setAttribute('visible', 'true');
        resetGame(internalOptionsContainer, returnButton)
        gamePoiEl.setAttribute('visible', 'true');
      });
    } else {
      //orden incorrecto
      const undoButton = document.querySelector("#undo-button");
      const restartButton = document.querySelector('.restartButtonContainer');
      internalOptionsContainer.innerHTML = "";
      internalOptionsContainer.style.backgroundColor = "unset";
      internalOptionsContainer.style.border = "unset";
      internalOptionsContainer.style.backgroundImage = "url('images/game/error.png')";
      internalOptionsContainer.style.backgroundSize = "cover";
      internalOptionsContainer.style.flexDirection = "column";
      internalOptionsContainer.style.padding = "75px 0";
      restartButton.style.display = "flex";
      undoButton.style.display = "none";
      restartButton.addEventListener('click', function(){
        resetGame(internalOptionsContainer, restartButton)
      });
    }

  }

  // Función para reiniciar el juego
  function resetGame(options, restartButton) {

    playerOrder = [];
    const undoButton = document.querySelector("#undo-button");
    undoButton.style.display = "flex";

    const targetContainer = document.querySelectorAll(".game-targets div");


    targetContainer.forEach((item, index) => {
      let image = item.querySelector("img")
      // image.src = "images/game/card-placeholder.png";
      image.src = index === 0 ? "images/game/card-activa.png" : "images/game/card-placeholder.png";
      image.classList.remove("active-card");
      image.classList.add("placeholder-card");

      // const targetContainer = img.parentElement;
      const textElement = item.querySelector(".selected-card-text");
      if (textElement) item.removeChild(textElement);
      renderRandomElements(renderOptions, internalOptionsContainer);
      if(options){
        options.style.backgroundImage = "unset";
        options.style.backgroundColor = "#fff";
        options.style.border = "#004d95 1px solid";
        options.style.flexDirection = "row";
        options.style.padding = "0 151px";
        options.style.width = "1194px";
        options.style.marginTop = "10px";
      }
      if(restartButton){
        restartButton.style.display = "none";
      }
    })
  }


  // Función para deshacer el último elemento agregado
  function undoLastSelection() {
    resetGame()
  }

  let isUndoButtonVisible = false;
  let undoClickListenerAdded = false;
  // Crear y agregar el botón de deshacer al DOM
  function renderUndoButton() {
    const undoButton = document.querySelector("#undo-button");

    if(undoButton){
      if (playerOrder.length >= 1) {
        if (!isUndoButtonVisible){
          undoButton.style.display = "flex";
          isUndoButtonVisible = true;
        }
        if(!undoClickListenerAdded){
          undoButton.addEventListener("click", undoLastSelection);
          undoClickListenerAdded = true;
        }
      }else{
        if (isUndoButtonVisible){
          undoButton.style.display = "none";
          isUndoButtonVisible = false;
        }
      }
    }else{
      setTimeout(() => {

        renderUndoButton()
      }, 100);
    }
  }


  // Inicializar el juego
  function initGame() {
    if(internalOptionsContainer){
      renderRandomElements(renderOptions, internalOptionsContainer);

    }else{
      setTimeout(() => {

        initGame()
      }, 100);
    }
  }
  initGame()
}
