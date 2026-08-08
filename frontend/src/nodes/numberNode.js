import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const NumberNode = ({ id, data }) => {
  const [value, setValue] = useState(data?.value || 0);

  const nodeHandles = [
    {
      type: "source",
      position: Position.Right,
      id: `${id}-value`,
    },
  ];

  return (
    <BaseNode title="Number" handles={nodeHandles}>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: "12px",
        }}
      >
        Value:
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          style={{ marginTop: "4px" }}
        />
      </label>
    </BaseNode>
  );
};
