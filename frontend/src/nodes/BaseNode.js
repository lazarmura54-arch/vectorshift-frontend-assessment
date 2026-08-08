// BaseNode.js
import { Handle } from "reactflow";

export const BaseNode = ({ title, handles = [], children, style }) => {
  return (
    <div className="base-node" style={style}>
      {/* Dynamically render all handles */}
      {handles.map((h, index) => (
        <Handle
          key={index}
          type={h.type}
          position={h.position}
          id={h.id}
          style={h.style}
        />
      ))}

      {/* Standardized Node Header */}
      <div className="base-node-header">
        <span>{title}</span>
      </div>

      {/* Unique Node Content */}
      <div className="base-node-content">{children}</div>
    </div>
  );
};
