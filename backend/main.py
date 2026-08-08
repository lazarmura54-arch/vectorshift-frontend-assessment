from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any


app = FastAPI()


# Allow the React frontend to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PipelineRequest(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


def is_dag(nodes, edges):
    # Create adjacency list
    graph = {node["id"]: [] for node in nodes}

    for edge in edges:
        source = edge["source"]
        target = edge["target"]

        if source in graph:
            graph[source].append(target)

    # 0 = unvisited
    # 1 = currently visiting
    # 2 = completely visited
    state = {node_id: 0 for node_id in graph}

    def dfs(node_id):
        # Node is currently in the recursion stack
        if state[node_id] == 1:
            return False

        # Already completely processed
        if state[node_id] == 2:
            return True

        state[node_id] = 1

        for neighbor in graph[node_id]:
            if neighbor not in state:
                continue

            if not dfs(neighbor):
                return False

        state[node_id] = 2
        return True

    # Check every node because the graph may be disconnected
    for node_id in graph:
        if state[node_id] == 0:
            if not dfs(node_id):
                return False

    return True


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: PipelineRequest):

    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    dag = is_dag(pipeline.nodes, pipeline.edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag,
    }