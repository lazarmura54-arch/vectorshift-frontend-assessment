import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const DelayNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 1000);

  const nodeHandles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-input`,
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-output`,
    },
  ];

  return (
    <BaseNode title="Delay" handles={nodeHandles}>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: "12px",
        }}
      >
        Delay (ms):
        <input
          type="number"
          min="0"
          value={delay}
          onChange={(e) => setDelay(e.target.value)}
          style={{ marginTop: "4px" }}
        />
      </label>
    </BaseNode>
  );
};
