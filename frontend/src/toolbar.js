import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <DraggableNode type="customInput" label="Input" />
      <DraggableNode type="llm" label="LLM" />
      <DraggableNode type="customOutput" label="Output" />
      <DraggableNode type="text" label="Text" />
      <DraggableNode type="number" label="Number" />
      <DraggableNode type="boolean" label="Boolean" />
      <DraggableNode type="math" label="Math" />
      <DraggableNode type="api" label="API" />
      <DraggableNode type="delay" label="Delay" />
    </div>
  );
};
