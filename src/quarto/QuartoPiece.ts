export class QuartoPiece {
  id: number;

  constructor(id: number) {
    this.id = id;
  }

  get isShort(): boolean {
    return (this.id & 8) !== 0;
  }

  get isDark(): boolean {
    return (this.id & 4) !== 0;
  }

  get isRound(): boolean {
    return (this.id & 2) !== 0;
  }

  get isHollow(): boolean {
    return (this.id & 1) !== 0;
  }

  toString() {
    return `Piece [${this.isShort ? "Short" : "Tall"}, ${
      this.isDark ? "Dark" : "Light"
    }, ${this.isRound ? "Round" : "Square"}, ${
      this.isHollow ? "Hollow" : "Solid"
    }]`;
  }
}
