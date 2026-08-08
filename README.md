# VectorShift Frontend Technical Assessment

A React + FastAPI pipeline builder developed for the VectorShift Frontend Technical Assessment.

The application allows users to create node-based pipelines, connect nodes, work with dynamic Text node variables, and submit a pipeline to a FastAPI backend for structural analysis.

## Tech Stack

### Frontend

- React
- JavaScript
- React Flow
- HTML/CSS

### Backend

- Python
- FastAPI
- Uvicorn

## Implemented Requirements

### Part 1 — Node Abstraction

Implemented a reusable node structure to reduce duplicated code across node types.

Added the required node types:

- Input
- Output
- LLM
- Text
- Number
- Boolean
- Math
- API
- Delay

The nodes support the required handles and node-specific UI/configuration.

### Part 2 — Styling

Applied a consistent visual style across the application, including:

- Node cards
- Toolbar buttons
- Form controls
- Canvas layout
- Handles and connections
- Pipeline workspace

The interface is designed to provide a clean and consistent node-editor experience.

### Part 3 — Text Node Logic

The Text node supports dynamic behavior:

- Text content can be edited directly.
- The node automatically resizes based on its content.
- Short text keeps the node compact.
- Longer text expands the node.
- Multiline text is supported.
- Variables written using `{{variable}}` syntax are detected.
- Dynamic input handles are created for detected variables.
- Text content can shrink and expand without breaking the node layout.

### Part 4 — Backend Integration

The frontend communicates with a FastAPI backend through:

`POST /pipelines/parse`

When the user clicks **Submit**, the frontend sends the current pipeline's nodes and edges to the backend.

The backend calculates:

- Number of nodes
- Number of edges
- Whether the pipeline is a Directed Acyclic Graph (DAG)

Example response:

```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```
