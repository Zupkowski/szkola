const game = {
  gameArray: [],
  shipSizes: [4, 3, 3, 2, 2, 2, 1, 1, 1, 1],
  size: 10,
  init: function () {
    this.createPlayField();
    console.log(this.gameArray);
    this.placeShip();
  },
  createPlayField: function () {
    const pf = document.getElementById("playfield");
    for (let i = 0; i < this.size; i++) {
      this.gameArray[i] = [];
      for (let j = 0; j < this.size; j++) {
        const pc = document.createElement("div");
        pc.classList.add("piece");
        this.gameArray[i][j] = { x: j, isShip: false };
        pf.append(pc);
      }
    }
  },
  placeShip: function (numberMast) {
    const x = Math.floor(Math.random() * this.size);
    const y = Math.floor(Math.random() * this.size);
    const dir = Math.random() < 0.5 ? "h" : "v";

    for (let i = 0; i < numberMast; i++) {
      if (dir === "h") {
        this.gameArray[y].forEach((e) => {
          if (e["x"] == x + i) {
            e.isShip = true;
          }
        });
      } else {
        this.gameArray[y + i].forEach((e) => {
          if (e["x"] == x) {
            e.isShip = true;
          }
        });
      }
    }
    console.log(this.gameArray);
  },
};
