// Modelo: almacena y gestiona los datos

class GameModel {
  constructor() {
    this.games = [];
  }

  addGame(game) {
    this.games.push(game);
  }

  getGames() {
    return this.games;
  }
}
