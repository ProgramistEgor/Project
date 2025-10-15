document.addEventListener("DOMContentLoaded", function () {
  // Переменные
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const searchMessage = document.getElementById("searchMessage");
  const gamesGrid = document.getElementById("gamesGrid");

  // Массив с играми
  const games = [
    { image: "Image/Among us.jpg", alt: "Among US" },
    { image: "Image/Dota_2.jpg", alt: "Dota 2" },
    { image: "Image/Witcher 2.jpg", alt: "Witcher 2" },
    { image: "Image/PUBG.jpg", alt: "PUBG" },
  ];

  // Функции для игр
  function createGameCard(game) {
    const card = document.createElement("div");
    card.className = "game-card";

    const img = document.createElement("img");
    // Use encodeURI to correctly handle spaces and special characters in filenames
    img.src = encodeURI(game.image);
    img.alt = game.alt;
    img.className = "game-card__img";

    card.appendChild(img);
    return card;
  }

  function renderGames() {
    gamesGrid.innerHTML = "";

    games
      .sort((a, b) => {
        return a.alt.localeCompare(b.alt, undefined, { numeric: true });
      })
      .forEach((game) => {
        gamesGrid.appendChild(createGameCard(game));
      });
  }

  function performSearch() {
    const searchText = searchInput.value.toLowerCase().trim();
    const cards = gamesGrid.querySelectorAll(".game-card");

    if (searchText === "") {
      cards.forEach((card) => (card.style.display = "block"));
      searchMessage.style.display = "none";
      return;
    }

    let foundCount = 0;

    cards.forEach((card) => {
      const altText = card.querySelector(".game-card__img").alt.toLowerCase();

      if (altText.startsWith(searchText)) {
        card.style.display = "block";
        foundCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (foundCount === 0) {
      searchMessage.textContent = `Игр с названием "${searchInput.value}" не найдено`;
      searchMessage.style.display = "block";
    } else {
      searchMessage.style.display = "none";
    }
  }

  // Инициализация
  renderGames();

  searchButton.addEventListener("click", performSearch);
  searchInput.addEventListener("input", performSearch);
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") performSearch();
  });
});
