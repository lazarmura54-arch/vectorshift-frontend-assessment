import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || "");
  const [method, setMethod] = useState(data?.method || "GET");

  const nodeHandles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-input`,
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-response`,
    },
  ];

  return (
    <BaseNode title="API" handles={nodeHandles}>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: "12px",
        }}
      >
        URL:
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          style={{ marginTop: "4px" }}
        />
      </label>

      <label
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: "12px",
        }}
      >
        Method:
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={{ marginTop: "4px" }}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
    </BaseNode>
  );
};
