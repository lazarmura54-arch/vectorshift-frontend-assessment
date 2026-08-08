import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const BooleanNode = ({ id, data }) => {
  const [value, setValue] = useState(data?.value ?? true);

  const nodeHandles = [
    {
      type: "source",
      position: Position.Right,
      id: `${id}-value`,
    },
  ];

  return (
    <BaseNode title="Boolean" handles={nodeHandles}>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: "12px",
        }}
      >
        Value:
        <select
          value={value.toString()}
          onChange={(e) => setValue(e.target.value === "true")}
          style={{ marginTop: "4px" }}
        >
          <option value="true">True</option>
          <option value="false">False</option>
        </select>
      </label>
    </BaseNode>
  );
};
