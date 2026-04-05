// Graph Implementation with DFS & BFS

class Graph {
  constructor(isDirected = false) {
    this.adjacencyList = {};
    this.isDirected = isDirected;
  }

  // Add a vertex
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  // Add an edge
  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);

    this.adjacencyList[v1].push(v2);

    if (!this.isDirected) {
      this.adjacencyList[v2].push(v1);
    }
  }

  // Remove an edge
  removeEdge(v1, v2) {
    if (this.adjacencyList[v1]) {
      this.adjacencyList[v1] = this.adjacencyList[v1].filter(v => v !== v2);
    }

    if (!this.isDirected && this.adjacencyList[v2]) {
      this.adjacencyList[v2] = this.adjacencyList[v2].filter(v => v !== v1);
    }
  }

  // Check if edge exists
  hasEdge(v1, v2) {
    return this.adjacencyList[v1]?.includes(v2) || false;
  }

  // Print graph
  printGraph() {
    console.log("Adjacency List:");
    for (let vertex in this.adjacencyList) {
      console.log(`${vertex} -> ${this.adjacencyList[vertex].join(", ")}`);
    }
  }

  // Depth-First Search (DFS)
  dfs(start) {
    const visited = new Set();
    const result = [];

    const dfsHelper = (vertex) => {
      if (!vertex) return;

      visited.add(vertex);
      result.push(vertex);

      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
    return result;
  }

  // Breadth-First Search (BFS)
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    const result = [];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return result;
  }
}


// =======================
// TESTING THE GRAPH
// =======================

// Create an undirected graph
const graph = new Graph(false);

// Add edges (automatically adds vertices)
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");

// Print graph
console.log("Initial Graph:");
graph.printGraph();

// Check edge
console.log("\nCheck if edge A-B exists:");
console.log(graph.hasEdge("A", "B")); // true

// Remove edge
console.log("\nRemoving edge A-B...");
graph.removeEdge("A", "B");

// Print graph after removal
console.log("Graph after removing A-B:");
graph.printGraph();

// DFS traversal
console.log("\nDFS starting from A:");
console.log(graph.dfs("A")); // Example: [A, C, D, B]

// BFS traversal
console.log("\nBFS starting from A:");
console.log(graph.bfs("A")); // Example: [A, C, D, B]