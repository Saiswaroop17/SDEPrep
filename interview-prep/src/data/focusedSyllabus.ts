// Type definitions for the focused syllabus (plan2)
import type { Level, TopicGroup, Topic } from './syllabus'

export { type Level, type TopicGroup, type Topic }

// Focused syllabus data - exam-style format
export const focusedSyllabusData: Level[] = [
    {
        id: 1,
        name: "Entry Level / New Grad / SDE-1",
        shortName: "SDE-1",
        experience: "0-2 years",
        color: "#10b981",
        gradient: "linear-gradient(135deg, #10b981, #059669)",
        groups: [
            {
                id: "f1-1",
                letter: "1",
                name: "Programming Fundamentals",
                topics: [
                    {
                        id: "f1-1-1",
                        name: "Language Mastery",
                        items: [
                            "Variables, scopes, lifetimes",
                            "Stack vs Heap",
                            "Value vs reference semantics",
                            "Memory allocation patterns",
                            "Mutable vs immutable objects",
                            "Pass by value vs pass by reference",
                            "Garbage collection (high-level)",
                            "Integer overflow & precision",
                            "Floating point pitfalls",
                            "Standard library mastery"
                        ]
                    }
                ]
            },
            {
                id: "f1-2",
                letter: "2",
                name: "Data Structures (Core)",
                topics: [
                    {
                        id: "f1-2-1",
                        name: "Linear Structures",
                        items: [
                            "Arrays - Static vs dynamic arrays",
                            "Arrays - Indexing cost",
                            "Arrays - Cache locality",
                            "Strings - Encoding (ASCII, UTF-8 basics)",
                            "Strings - String immutability",
                            "Linked Lists - Singly / doubly",
                            "Linked Lists - Fast–slow pointer techniques",
                            "Stacks - Expression evaluation",
                            "Stacks - Monotonic stacks",
                            "Queues - Circular queues",
                            "Queues - Deques"
                        ]
                    }
                ]
            },
            {
                id: "f1-3",
                letter: "3",
                name: "Algorithms (Core)",
                topics: [
                    {
                        id: "f1-3-1",
                        name: "Searching",
                        items: [
                            "Linear search",
                            "Binary search (all variants)",
                            "First/last occurrence",
                            "Lower/upper bound",
                            "Search on rotated arrays"
                        ]
                    },
                    {
                        id: "f1-3-2",
                        name: "Sorting",
                        items: [
                            "Bubble, Selection, Insertion",
                            "Merge sort",
                            "Quick sort",
                            "Heap sort",
                            "Stability & in-place properties",
                            "Time & space tradeoffs"
                        ]
                    }
                ]
            },
            {
                id: "f1-4",
                letter: "4",
                name: "Recursion & Backtracking",
                topics: [
                    {
                        id: "f1-4-1",
                        name: "Recursion Fundamentals",
                        items: [
                            "Call stack behavior",
                            "Base case design",
                            "Tree recursion",
                            "Backtracking templates",
                            "Subsets generation",
                            "Permutations",
                            "Combinations",
                            "Pruning techniques"
                        ]
                    }
                ]
            },
            {
                id: "f1-5",
                letter: "5",
                name: "Complexity Analysis",
                topics: [
                    {
                        id: "f1-5-1",
                        name: "Time & Space Complexity",
                        items: [
                            "Big-O / Ω / Θ notation",
                            "Best vs average vs worst case",
                            "Space complexity",
                            "Amortized analysis",
                            "Time–space tradeoffs"
                        ]
                    }
                ]
            },
            {
                id: "f1-6",
                letter: "6",
                name: "Problem Solving Patterns",
                topics: [
                    {
                        id: "f1-6-1",
                        name: "Core Patterns",
                        items: [
                            "Two pointers",
                            "Sliding window",
                            "Prefix sums",
                            "Hashing",
                            "Frequency maps"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Mid-Level / SDE-2",
        shortName: "SDE-2",
        experience: "2-5 years",
        color: "#3b82f6",
        gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
        groups: [
            {
                id: "f2-1",
                letter: "1",
                name: "Advanced Data Structures",
                topics: [
                    {
                        id: "f2-1-1",
                        name: "Trees",
                        items: [
                            "Binary trees",
                            "Binary Search Trees",
                            "Balanced trees (conceptual)",
                            "Tree traversals",
                            "Lowest Common Ancestor",
                            "Diameter / height / depth",
                            "Serialization & deserialization"
                        ]
                    },
                    {
                        id: "f2-1-2",
                        name: "Heaps",
                        items: [
                            "Min heap / max heap",
                            "Priority queues",
                            "Top-K problems",
                            "Heapify"
                        ]
                    },
                    {
                        id: "f2-1-3",
                        name: "Hash Tables",
                        items: [
                            "Collision handling",
                            "Load factor",
                            "Rehashing",
                            "Custom hashing (conceptual)"
                        ]
                    }
                ]
            },
            {
                id: "f2-2",
                letter: "2",
                name: "Graph Theory",
                topics: [
                    {
                        id: "f2-2-1",
                        name: "Graph Fundamentals",
                        items: [
                            "Adjacency list vs matrix",
                            "BFS traversal",
                            "DFS traversal",
                            "Cycle detection",
                            "Connected components"
                        ]
                    },
                    {
                        id: "f2-2-2",
                        name: "Graph Algorithms",
                        items: [
                            "Topological sort",
                            "Dijkstra's shortest path",
                            "Bellman-Ford (conceptual)",
                            "Kruskal's MST",
                            "Prim's MST"
                        ]
                    }
                ]
            },
            {
                id: "f2-3",
                letter: "3",
                name: "Dynamic Programming",
                topics: [
                    {
                        id: "f2-3-1",
                        name: "DP Fundamentals",
                        items: [
                            "Overlapping subproblems",
                            "Optimal substructure",
                            "Memoization vs tabulation"
                        ]
                    },
                    {
                        id: "f2-3-2",
                        name: "DP Patterns",
                        items: [
                            "0/1 Knapsack",
                            "Unbounded knapsack",
                            "LIS / LCS",
                            "Matrix DP",
                            "DP on trees",
                            "DP on grids",
                            "State compression DP (intro)"
                        ]
                    }
                ]
            },
            {
                id: "f2-4",
                letter: "4",
                name: "Bit Manipulation",
                topics: [
                    {
                        id: "f2-4-1",
                        name: "Bitwise Operations",
                        items: [
                            "Bitwise operators",
                            "XOR tricks",
                            "Bit masks",
                            "Power of two checks",
                            "Counting set bits",
                            "Subsets using bits"
                        ]
                    }
                ]
            },
            {
                id: "f2-5",
                letter: "5",
                name: "Object-Oriented Design",
                topics: [
                    {
                        id: "f2-5-1",
                        name: "OOD Principles",
                        items: [
                            "SOLID principles",
                            "Encapsulation",
                            "Inheritance vs composition",
                            "Interfaces vs abstract classes",
                            "Design for extensibility"
                        ]
                    },
                    {
                        id: "f2-5-2",
                        name: "Design Patterns",
                        items: [
                            "Singleton",
                            "Factory",
                            "Strategy",
                            "Observer"
                        ]
                    }
                ]
            },
            {
                id: "f2-6",
                letter: "6",
                name: "Low-Level Design (LLD)",
                topics: [
                    {
                        id: "f2-6-1",
                        name: "LLD Concepts",
                        items: [
                            "Class design problems",
                            "API contracts",
                            "State machines",
                            "Error handling",
                            "Thread safety (basic)",
                            "UML-level thinking"
                        ]
                    }
                ]
            },
            {
                id: "f2-7",
                letter: "7",
                name: "Systems Basics",
                topics: [
                    {
                        id: "f2-7-1",
                        name: "OS Fundamentals",
                        items: [
                            "Processes vs threads",
                            "Context switching",
                            "Deadlocks",
                            "Locks vs semaphores",
                            "Memory paging (high level)"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 3,
        name: "Senior Engineer / SDE-3",
        shortName: "Senior",
        experience: "5-8 years",
        color: "#8b5cf6",
        gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
        groups: [
            {
                id: "f3-1",
                letter: "1",
                name: "Advanced System Design",
                topics: [
                    {
                        id: "f3-1-1",
                        name: "Fundamentals",
                        items: [
                            "Scalability",
                            "Availability",
                            "Reliability",
                            "Consistency",
                            "Latency vs throughput"
                        ]
                    },
                    {
                        id: "f3-1-2",
                        name: "Architecture",
                        items: [
                            "Monolith vs microservices",
                            "Stateless vs stateful services",
                            "Load balancing strategies",
                            "API gateways",
                            "Service discovery"
                        ]
                    }
                ]
            },
            {
                id: "f3-2",
                letter: "2",
                name: "Distributed Systems",
                topics: [
                    {
                        id: "f3-2-1",
                        name: "Distributed Concepts",
                        items: [
                            "CAP theorem",
                            "Eventual consistency",
                            "Strong vs weak consistency",
                            "Replication strategies",
                            "Leader election",
                            "Consensus (Raft / Paxos – conceptual)",
                            "Distributed locking"
                        ]
                    }
                ]
            },
            {
                id: "f3-3",
                letter: "3",
                name: "Storage Systems",
                topics: [
                    {
                        id: "f3-3-1",
                        name: "Database Design",
                        items: [
                            "SQL vs NoSQL",
                            "Indexing strategies",
                            "Sharding",
                            "Partitioning",
                            "Caching layers",
                            "Write-ahead logs",
                            "Read/write amplification"
                        ]
                    }
                ]
            },
            {
                id: "f3-4",
                letter: "4",
                name: "Caching",
                topics: [
                    {
                        id: "f3-4-1",
                        name: "Cache Strategies",
                        items: [
                            "Cache invalidation",
                            "Cache eviction policies",
                            "CDN concepts",
                            "Local vs distributed cache"
                        ]
                    }
                ]
            },
            {
                id: "f3-5",
                letter: "5",
                name: "Messaging & Async Systems",
                topics: [
                    {
                        id: "f3-5-1",
                        name: "Message Queues",
                        items: [
                            "Queues vs streams",
                            "At-least / at-most / exactly-once semantics",
                            "Backpressure",
                            "Pub-sub models"
                        ]
                    }
                ]
            },
            {
                id: "f3-6",
                letter: "6",
                name: "Advanced LLD",
                topics: [
                    {
                        id: "f3-6-1",
                        name: "System Design Patterns",
                        items: [
                            "Designing extensible systems",
                            "Plug-in architectures",
                            "Versioning strategies",
                            "Failure handling",
                            "Observability hooks"
                        ]
                    }
                ]
            },
            {
                id: "f3-7",
                letter: "7",
                name: "Performance Engineering",
                topics: [
                    {
                        id: "f3-7-1",
                        name: "Performance Concepts",
                        items: [
                            "Profiling",
                            "Latency analysis",
                            "Bottleneck detection",
                            "Load testing concepts"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 4,
        name: "Staff / Principal Engineer",
        shortName: "Staff+",
        experience: "8+ years",
        color: "#f59e0b",
        gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
        groups: [
            {
                id: "f4-1",
                letter: "1",
                name: "Architecture & Trade-Offs",
                topics: [
                    {
                        id: "f4-1-1",
                        name: "Strategic Design",
                        items: [
                            "Designing for change",
                            "Long-term maintainability",
                            "Cost vs performance",
                            "Build vs buy decisions",
                            "Tech debt strategy"
                        ]
                    }
                ]
            },
            {
                id: "f4-2",
                letter: "2",
                name: "Distributed Architecture",
                topics: [
                    {
                        id: "f4-2-1",
                        name: "Global Systems",
                        items: [
                            "Multi-region systems",
                            "Data locality",
                            "Disaster recovery",
                            "Global consistency models",
                            "Failover strategies"
                        ]
                    }
                ]
            },
            {
                id: "f4-3",
                letter: "3",
                name: "Engineering Leadership",
                topics: [
                    {
                        id: "f4-3-1",
                        name: "Technical Leadership",
                        items: [
                            "Setting technical direction",
                            "Mentoring senior engineers",
                            "Reviewing system designs",
                            "De-risking projects",
                            "RFC writing"
                        ]
                    }
                ]
            },
            {
                id: "f4-4",
                letter: "4",
                name: "Security & Reliability",
                topics: [
                    {
                        id: "f4-4-1",
                        name: "Security Concepts",
                        items: [
                            "Authentication & authorization",
                            "Threat modeling",
                            "Rate limiting",
                            "Circuit breakers",
                            "Chaos engineering (conceptual)"
                        ]
                    }
                ]
            },
            {
                id: "f4-5",
                letter: "5",
                name: "Org-Scale Design",
                topics: [
                    {
                        id: "f4-5-1",
                        name: "Organization Patterns",
                        items: [
                            "Platform vs product teams",
                            "Shared services",
                            "API governance",
                            "Developer experience (DX)"
                        ]
                    }
                ]
            }
        ]
    }
];

// Meta skills for focused syllabus
export const focusedMetaSkills = {
    silentEliminators: [
        "Clear communication",
        "Structured thinking",
        "Explaining trade-offs",
        "Debugging under pressure",
        "Writing clean code",
        "Asking clarifying questions",
        "Time management in interviews"
    ]
};

// Plan metadata
export const planMetadata = {
    comprehensive: {
        id: 'comprehensive',
        name: 'Comprehensive',
        description: 'Exhaustive coverage of all topics',
        icon: '📚',
        color: '#8b5cf6'
    },
    focused: {
        id: 'focused',
        name: 'Focused',
        description: 'Exam-style, interview-ready',
        icon: '🎯',
        color: '#10b981'
    }
};
