import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nodes: nodes,
          edges: edges,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      alert(
        `Pipeline Analysis\n\n` +
          `Number of Nodes: ${data.num_nodes}\n` +
          `Number of Edges: ${data.num_edges}\n` +
          `Is DAG: ${data.is_dag ? "Yes" : "No"}`,
      );
    } catch (error) {
      console.error("Pipeline analysis failed:", error);

      alert(
        "Unable to analyze pipeline.\n\n" +
          "Make sure the backend server is running on port 8000.",
      );
    }
  };

  return (
    <div className="submit-container">
      <button type="button" className="submit-button" onClick={handleSubmit}>
        Analyze Pipeline
      </button>
    </div>
  );
};
