import type { QuartoBoard } from "../../../quarto";
import classes from "./Board.module.css";
import { Cell } from "./Cell/Cell";

type Props = {
  state: QuartoBoard;
};

export function Board({ state }: Props) {
  return (
    <div className={classes.board}>
      {state.map((cellState, index) => (
        <Cell key={index} idx={index} state={cellState} />
      ))}
    </div>
  );
}
