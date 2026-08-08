// textNode.js

import { useState, useEffect } from "react";
import { Position, useUpdateNodeInternals } from "reactflow";
import { BaseNode } from "./BaseNode";

// Detect valid JavaScript variable names inside {{ }}
const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  const [variables, setVariables] = useState([]);

  const updateNodeInternals = useUpdateNodeInternals();

  // Recalculate variables whenever text changes
  useEffect(() => {
    const matches = Array.from(currText.matchAll(variableRegex)).map(
      (match) => match[1],
    );

    const uniqueVariables = [...new Set(matches)];

    setVariables(uniqueVariables);
  }, [currText]);

  // Tell React Flow that the handles changed
  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variables, updateNodeInternals]);

  // Calculate dimensions based on the text content
  const lines = currText.split("\n");

  // Use the longest line to calculate width
  const longestLineLength = Math.max(...lines.map((line) => line.length), 1);

  // Keep width within reasonable limits
  const dynamicWidth = Math.min(500, Math.max(220, longestLineLength * 7 + 80));

  // Grow height based on number of lines
  const dynamicHeight = Math.min(400, Math.max(120, lines.length * 24 + 80));

  // Dynamically create handles for variables
  const nodeHandles = [
    ...variables.map((variable, index) => ({
      type: "target",
      position: Position.Left,
      id: `${id}-${variable}`,
      style: {
        top: `${((index + 1) * 100) / (variables.length + 1)}%`,
      },
    })),

    {
      type: "source",
      position: Position.Right,
      id: `${id}-output`,
    },
  ];

  return (
    <BaseNode
      title="Text"
      handles={nodeHandles}
      style={{
        width: dynamicWidth,
        minHeight: dynamicHeight,
      }}
    >
      <label className="node-field text-node-field">
        <span className="node-label">Text:</span>

        <textarea
          className="node-textarea"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={3}
          style={{
            width: "100%",
            boxSizing: "border-box",
            resize: "none",
            overflowY: "auto",
          }}
        />
      </label>
    </BaseNode>
  );
};
