import { useDroppable } from "@dnd-kit/core";

import classes from "./Cell.module.css";
import type { QuartoCell } from "../../../../quarto";
import { Piece } from "../Piece/Piece";

type Props = {
  idx: number;
  state: QuartoCell;
};

export function Cell({ idx, state }: Props) {
  const { isOver, setNodeRef } = useDroppable({
    id: idx,
  });

  const style = {
    backgroundColor: isOver ? "green" : undefined,
  };

  return (
    <div className={classes.cell} ref={setNodeRef} style={style}>
      {state !== undefined ? (
        <div className={classes.pieceContainer}>
          <Piece pieceId={state} />
        </div>
      ) : null}
    </div>
  );
}
