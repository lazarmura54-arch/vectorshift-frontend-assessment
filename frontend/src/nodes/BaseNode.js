// BaseNode.js
import { Handle } from "reactflow";

export const BaseNode = ({ title, handles = [], children, style }) => {
  const nodeType = title ? title.toLowerCase().replace(/\s+/g, "-") : "default";

  return (
    <div className={`base-node node-${nodeType}`} style={style}>
      {/* Node handles */}
      {handles.map((h, index) => (
        <Handle
          key={index}
          type={h.type}
          position={h.position}
          id={h.id}
          style={h.style}
          className="base-node-handle"
        />
      ))}

      {/* Colored node accent */}
      <div className="base-node-accent" />

      {/* Header */}
      <div className="base-node-header">
        <div className="base-node-title">
          <span className="base-node-icon">{title?.charAt(0)}</span>

          <span>{title}</span>
        </div>
      </div>

      {/* Content */}
      <div className="base-node-content">{children}</div>
    </div>
  );
};
