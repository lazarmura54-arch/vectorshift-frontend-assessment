import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const MathNode = ({ id }) => {
  const nodeHandles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-a`,
      style: { top: "35%" },
    },
    {
      type: "target",
      position: Position.Left,
      id: `${id}-b`,
      style: { top: "65%" },
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-result`,
    },
  ];

  return (
    <BaseNode title="Math" handles={nodeHandles}>
      <div style={{ fontSize: "12px" }}>
        <div>Input A</div>
        <div>Input B</div>
        <div>Result</div>
      </div>
    </BaseNode>
  );
};
