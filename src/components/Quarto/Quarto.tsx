import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { useState } from "react";

import { QuartoGame, type QuartoBoard } from "../../quarto";
import { Piece } from "./Board/Piece/Piece";
import { Board } from "./Board/Board";

import classes from "./Quarto.module.css";

export function Quarto() {
  const [boardState, setBoardState] = useState<QuartoBoard>(
    QuartoGame.getEmptyBoard()
  );

  const [unusedPieceIds, setUnusedPieceIds] = useState<number[]>(
    QuartoGame.getAllPieceIds()
  );
  const [selectedPieceId, setSelectedPieceId] = useState<number | undefined>();

  const [turn, setTurn] = useState(0); // 0, 1, 2, 3, 4 - 0 is player 2 choosing, 1 is player 1 placing, 2 is player 1 choosing, 3 is player 2 placing
  const [winner, setWinner] = useState<number | undefined>(undefined); //undefined, 0 or 1

  function handleDragEnd(event: DragEndEvent) {
    if (winner !== undefined) return;

    console.log(event);

    const { active, over } = event;

    if (over) {
      const newBoardState = QuartoGame.placePiece(
        boardState,
        over.id as unknown as number,
        active.id as unknown as number
      );

      if (!newBoardState) {
        return;
      }

      setUnusedPieceIds((prev) => prev.filter((pid) => pid !== active.id));
      setBoardState([...newBoardState]);
      setTurn((prev) => (prev + 1) % QuartoGame.TURNS_COUNT);

      // Check for a win
      const win = QuartoGame.checkWin(newBoardState);
      if (win) {
        setWinner(QuartoGame.getPlayer(turn)); // Current player wins
      }
    }
  }

  function handleReset() {
    setBoardState(QuartoGame.getEmptyBoard());
    setUnusedPieceIds(QuartoGame.getAllPieceIds());
    setTurn(0);
    setWinner(undefined);
    setSelectedPieceId(undefined);
  }

  function handlePieceSelect(pieceId: number) {
    if (turn === 0 || turn === 2) {
      setSelectedPieceId(QuartoGame.selectPieceId(boardState, pieceId));
      setTurn((prev) => (prev + 1) % QuartoGame.TURNS_COUNT);
    }
  }

  const hint =
    turn === 0
      ? "Player 2 is choosing a piece"
      : turn === 1
        ? "Player 1 is placing the piece"
        : turn === 2
          ? "Player 1 is choosing a piece"
          : "Player 2 is placing the piece";

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className={classes.main}>
        <h1>Quarto Game</h1>
        {winner !== undefined ? (
          <>
            <h2>{`Player ${winner + 1} wins!`}</h2>
            <button onClick={handleReset}>New Game</button>
          </>
        ) : (
          <h2>{hint}</h2>
        )}

        <div className={classes.boardContainer}>
          <Board state={boardState} />
        </div>
        <div className={classes.piecesContainer}>
          {unusedPieceIds.map((pid) => (
            <div key={pid} className={classes.pieceWrapper}>
              <Piece
                pieceId={pid}
                onClick={
                  turn === 0 || turn === 2
                    ? () => handlePieceSelect(pid)
                    : undefined
                }
                selected={selectedPieceId === pid}
              />
            </div>
          ))}
        </div>
      </div>
    </DndContext>
  );
}
