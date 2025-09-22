import { QuartoPiece } from "./QuartoPiece";

export type QuartoCell = number | undefined;
export type QuartoBoard = QuartoCell[];

export class QuartoGame {
  static readonly BOARD_ROWS = 4;
  static readonly BOARD_COLS = 4;
  static readonly BOARD_SIZE = this.BOARD_ROWS * this.BOARD_COLS;
  static readonly TOTAL_PIECES = 16;
  static readonly TURNS_COUNT = 4; // 0, 1, 2, 3 - 0 is player 2 choosing, 1 is player 1 placing, 2 is player 1 choosing, 3 is player 2 placing

  static getEmptyBoard(): QuartoBoard {
    return Array(this.BOARD_SIZE).fill(undefined);
  }

  static cellIsPiece(cell: QuartoCell): cell is number {
    return cell !== undefined;
  }

  static getAllPieceIds(): number[] {
    return Array.from({ length: this.TOTAL_PIECES }, (_, i) => i);
  }

  static getUnusedPieceIds(board: QuartoBoard): number[] {
    const usedPieces = new Set(board.filter(this.cellIsPiece));
    return this.getAllPieceIds().filter((piece) => !usedPieces.has(piece));
  }

  static isValidMove(
    board: QuartoBoard,
    cellIndex: number,
    pieceId: number
  ): boolean {
    if (cellIndex < 0 || cellIndex >= this.BOARD_SIZE) {
      return false; // Out of bounds
    }
    if (board[cellIndex] !== undefined) {
      return false; // Cell already occupied
    }
    if (board.includes(pieceId)) {
      return false; // Piece already placed
    }
    return true;
  }

  static placePiece(
    board: QuartoBoard,
    cellIndex: number,
    pieceId: number
  ): false | QuartoBoard {
    if (!this.isValidMove(board, cellIndex, pieceId)) {
      return false;
    }

    board[cellIndex] = pieceId;
    return board;
  }

  static selectPieceId(
    board: QuartoBoard,
    pieceId: number
  ): number | undefined {
    if (this.getUnusedPieceIds(board).some((pid) => pid === pieceId)) {
      return pieceId;
    }
  }

  static checkLine(line: QuartoCell[]): boolean {
    if (line.includes(undefined)) return false;

    const attributes = [
      line.map((pid) => new QuartoPiece(pid!).isShort),
      line.map((pid) => new QuartoPiece(pid!).isDark),
      line.map((pid) => new QuartoPiece(pid!).isRound),
      line.map((pid) => new QuartoPiece(pid!).isHollow),
    ];

    return attributes.some(
      (attr) =>
        attr.every((val) => val === true) || attr.every((val) => val === false)
    );
  }

  static getRow(board: QuartoBoard, row: number): QuartoCell[] {
    return board.slice(row * 4, row * 4 + 4);
  }

  static getColumn(board: QuartoBoard, col: number): QuartoCell[] {
    return board.filter((_, idx) => idx % 4 === col);
  }

  static getDiagonal(board: QuartoBoard, main: boolean): QuartoCell[] {
    if (main) {
      return [0, 5, 10, 15].map((idx) => board[idx]);
    } else {
      return [3, 6, 9, 12].map((idx) => board[idx]);
    }
  }

  static checkWin(board: QuartoBoard): boolean {
    for (let i = 0; i < this.BOARD_ROWS; i++) {
      if (this.checkLine(this.getRow(board, i))) {
        return true;
      }
    }
    for (let i = 0; i < this.BOARD_COLS; i++) {
      if (this.checkLine(this.getColumn(board, i))) {
        return true;
      }
    }
    if (
      this.checkLine(this.getDiagonal(board, true)) ||
      this.checkLine(this.getDiagonal(board, false))
    ) {
      return true;
    }
    return false;
  }

  static getPlayer(turn: number): number {
    return (turn >> 1) & 1;
  }

  static isBoardFull(board: QuartoBoard): boolean {
    return board.every((cell) => cell !== undefined);
  }
}
