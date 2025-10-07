// Presentador: conecta el modelo y la vista

document.addEventListener('DOMContentLoaded', () => {
  const model = new GameModel();
  const view = new GameView();

  const presenter = {
    handleAddGame(game) {
      model.addGame(game);
      view.displayGames(model.getGames());
    }
  };

  view.bindAddGame(presenter.handleAddGame);
});
