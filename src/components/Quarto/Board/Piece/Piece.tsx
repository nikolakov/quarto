import { useDraggable } from "@dnd-kit/core";

import classes from "./Piece.module.css";
import { QuartoPiece } from "../../../../quarto/QuartoPiece";
import { useMemo } from "react";

type Props = {
  pieceId: number;
  selected?: boolean;
  onClick?: () => void;
};

export function Piece({ pieceId, selected, onClick }: Props) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: pieceId,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  const { isShort, isDark, isRound, isHollow } = useMemo(
    () => new QuartoPiece(pieceId),
    [pieceId]
  );

  const pieceClasses = [classes.piece];

  if (isDark) {
    pieceClasses.push(classes.dark);
  }

  if (isRound) {
    pieceClasses.push(classes.round);
  }

  if (isShort) {
    pieceClasses.push(classes.short);
  }

  if (selected) {
    pieceClasses.push(classes.selected);
  }

  return (
    <div
      className={pieceClasses.join(" ")}
      ref={setNodeRef}
      style={style}
      {...(selected ? listeners : {})}
      {...attributes}
      role="button"
      tabIndex={0}
      onClick={onClick}
    >
      {isHollow ? <div className={classes.hole} /> : null}
    </div>
  );
}
