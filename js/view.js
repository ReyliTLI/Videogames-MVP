// Vista: gestiona la interfaz de usuario

class GameView {
  constructor() {
    this.titleInput = document.getElementById('game-title');
    this.genreInput = document.getElementById('game-genre');
    this.addButton = document.getElementById('add-game');
    this.gameList = document.getElementById('games');
  }

  bindAddGame(handler) {
    this.addButton.addEventListener('click', () => {
      const title = this.titleInput.value.trim();
      const genre = this.genreInput.value.trim();

      if (title && genre) {
        handler({ title, genre });
        this.clearInputs();
      } else {
        alert("Por favor, completa ambos campos.");
      }
    });
  }

  clearInputs() {
    this.titleInput.value = '';
    this.genreInput.value = '';
  }

  displayGames(games) {
    this.gameList.innerHTML = '';
    games.forEach(game => {
      const li = document.createElement('li');
      li.textContent = `${game.title} - ${game.genre}`;
      this.gameList.appendChild(li);
    });
  }
}
