// Type definitions for the syllabus data structure
// Practice Task interface
export interface PracticeTask {
    id: string;
    name: string;
    leetcodeNum?: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    pattern: string;
    resources: {
        leetcode?: string;
        neetcode?: string;
        striver?: string;
        neetcodeio?: string;
        guide?: string;
    };
}

export interface Topic {
    id: string;
    name: string;
    items: string[];
    tasks?: PracticeTask[];
}

export interface TopicGroup {
    id: string;
    letter: string;
    name: string;
    topics: Topic[];
}

export interface Level {
    id: number;
    name: string;
    shortName: string;
    experience: string;
    color: string;
    gradient: string;
    groups: TopicGroup[];
}

// Complete syllabus data
export const syllabusData: Level[] = [
    {
        id: 1,
        name: "Entry Level / New Grad",
        shortName: "Entry",
        experience: "0-2 years",
        color: "#10b981",
        gradient: "linear-gradient(135deg, #10b981, #059669)",
        groups: [
            {
                id: "1-a",
                letter: "A",
                name: "Data Structures & Algorithms (Core Foundation)",
                topics: [
                    {
                        id: "1-a-1",
                        name: "Arrays & Strings",
                        items: [
                            "Array manipulation and traversal",
                            "Two-pointer technique",
                            "Sliding window problems",
                            "String manipulation and pattern matching",
                            "Palindrome problems",
                            "Anagram and character frequency problems",
                            "Prefix sum and difference arrays",
                            "Kadane's algorithm (maximum subarray)"
                        ]
                    },
                    {
                        id: "1-a-2",
                        name: "Linked Lists",
                        items: [
                            "Singly linked list operations (insertion, deletion, reversal)",
                            "Doubly linked list",
                            "Circular linked list",
                            "Floyd's cycle detection algorithm",
                            "Finding middle element",
                            "Merging sorted lists",
                            "Intersection and union of lists"
                        ]
                    },
                    {
                        id: "1-a-3",
                        name: "Stacks & Queues",
                        items: [
                            "Stack implementation and applications",
                            "Queue implementation (array and linked list)",
                            "Circular queue",
                            "Deque (double-ended queue)",
                            "Monotonic stack problems",
                            "Next greater/smaller element",
                            "Valid parentheses problems",
                            "Queue using stacks and vice versa"
                        ]
                    },
                    {
                        id: "1-a-4",
                        name: "Hash Tables & Sets",
                        items: [
                            "Hash function design",
                            "Collision resolution (chaining, open addressing)",
                            "HashSet and HashMap operations",
                            "Two-sum and variations",
                            "Group anagrams",
                            "Longest substring without repeating characters",
                            "Frequency counting problems"
                        ]
                    },
                    {
                        id: "1-a-5",
                        name: "Trees",
                        items: [
                            "Binary tree traversals (inorder, preorder, postorder, level-order)",
                            "Binary Search Tree (BST) operations",
                            "BST validation",
                            "Lowest common ancestor",
                            "Tree height and depth problems",
                            "Path sum problems",
                            "Serialization and deserialization",
                            "Mirror/symmetric tree problems"
                        ]
                    },
                    {
                        id: "1-a-6",
                        name: "Heaps & Priority Queues",
                        items: [
                            "Min-heap and max-heap implementation",
                            "Heapify operation",
                            "Top K elements problems",
                            "Kth largest/smallest element",
                            "Merge K sorted lists",
                            "Running median problem"
                        ]
                    },
                    {
                        id: "1-a-7",
                        name: "Sorting & Searching",
                        items: [
                            "Bubble sort, selection sort, insertion sort",
                            "Merge sort, quick sort, heap sort",
                            "Counting sort, radix sort",
                            "Binary search and variations",
                            "Search in rotated sorted array",
                            "First and last position in sorted array",
                            "Time and space complexity analysis"
                        ]
                    },
                    {
                        id: "1-a-8",
                        name: "Basic Graph Algorithms",
                        items: [
                            "Graph representations (adjacency matrix, adjacency list)",
                            "Depth-First Search (DFS)",
                            "Breadth-First Search (BFS)",
                            "Connected components",
                            "Cycle detection in undirected graphs",
                            "Topological sorting (basic)",
                            "Number of islands problem"
                        ]
                    },
                    {
                        id: "1-a-9",
                        name: "Recursion & Backtracking",
                        items: [
                            "Recursion fundamentals and stack frames",
                            "Base cases and recursive cases",
                            "Permutations and combinations",
                            "Subsets generation",
                            "N-Queens problem",
                            "Sudoku solver",
                            "Word search in grid",
                            "Phone number letter combinations"
                        ]
                    },
                    {
                        id: "1-a-10",
                        name: "Dynamic Programming (Introduction)",
                        items: [
                            "Memoization vs tabulation",
                            "1D DP problems (Fibonacci, climbing stairs)",
                            "Coin change problem",
                            "Longest increasing subsequence",
                            "0/1 Knapsack problem",
                            "House robber problem",
                            "Maximum subarray product"
                        ]
                    },
                    {
                        id: "1-a-11",
                        name: "Bit Manipulation",
                        items: [
                            "Bitwise operators (AND, OR, XOR, NOT)",
                            "Left shift and right shift",
                            "Setting, clearing, toggling bits",
                            "Checking if number is power of 2",
                            "Counting set bits",
                            "Single number problems",
                            "Bitwise subset generation"
                        ]
                    },
                    {
                        id: "1-a-12",
                        name: "Greedy Algorithms",
                        items: [
                            "Activity selection problem",
                            "Fractional knapsack",
                            "Huffman coding",
                            "Job sequencing",
                            "Minimum platforms problem",
                            "Jump game variations"
                        ]
                    }
                ]
            },
            {
                id: "1-b",
                letter: "B",
                name: "System Design (Fundamentals)",
                topics: [
                    {
                        id: "1-b-1",
                        name: "Basic Concepts",
                        items: [
                            "Client-server architecture",
                            "HTTP/HTTPS protocols",
                            "RESTful API design principles",
                            "Stateless vs stateful services",
                            "Request-response cycle"
                        ]
                    },
                    {
                        id: "1-b-2",
                        name: "Database Basics",
                        items: [
                            "SQL vs NoSQL databases",
                            "ACID properties",
                            "Database normalization (1NF, 2NF, 3NF)",
                            "Indexes and their importance",
                            "Primary keys and foreign keys",
                            "Simple JOIN operations"
                        ]
                    },
                    {
                        id: "1-b-3",
                        name: "Scalability Concepts",
                        items: [
                            "Vertical vs horizontal scaling",
                            "Load balancing basics",
                            "Caching fundamentals (CDN, application cache)",
                            "Stateless application design"
                        ]
                    },
                    {
                        id: "1-b-4",
                        name: "Basic Design Problems",
                        items: [
                            "URL shortener (simplified)",
                            "Pastebin",
                            "Simple chat application",
                            "Rate limiter (basic concept)"
                        ]
                    }
                ]
            },
            {
                id: "1-c",
                letter: "C",
                name: "Programming Languages & Fundamentals",
                topics: [
                    {
                        id: "1-c-1",
                        name: "Language Proficiency (Choose 1-2)",
                        items: [
                            "Python: OOP, generators, decorators, list comprehensions",
                            "Java: OOP, collections framework, generics, exceptions",
                            "C++: STL, pointers, memory management, templates",
                            "JavaScript: ES6+ features, closures, promises, async/await"
                        ]
                    },
                    {
                        id: "1-c-2",
                        name: "Object-Oriented Programming",
                        items: [
                            "Classes and objects",
                            "Inheritance and polymorphism",
                            "Encapsulation and abstraction",
                            "Interface vs abstract class",
                            "SOLID principles (basic understanding)",
                            "Design patterns: Singleton, Factory, Observer"
                        ]
                    },
                    {
                        id: "1-c-3",
                        name: "Complexity Analysis",
                        items: [
                            "Big O notation",
                            "Time complexity analysis",
                            "Space complexity analysis",
                            "Best, average, worst case scenarios",
                            "Amortized analysis (basic)"
                        ]
                    }
                ]
            },
            {
                id: "1-d",
                letter: "D",
                name: "Computer Science Fundamentals",
                topics: [
                    {
                        id: "1-d-1",
                        name: "Operating Systems Basics",
                        items: [
                            "Processes vs threads",
                            "Process states and lifecycle",
                            "Context switching",
                            "Deadlock (definition and conditions)",
                            "Mutex and semaphores (basic)",
                            "Virtual memory concept"
                        ]
                    },
                    {
                        id: "1-d-2",
                        name: "Computer Networks Basics",
                        items: [
                            "OSI and TCP/IP models",
                            "TCP vs UDP",
                            "IP addressing basics",
                            "DNS fundamentals",
                            "HTTP methods (GET, POST, PUT, DELETE)"
                        ]
                    },
                    {
                        id: "1-d-3",
                        name: "Databases",
                        items: [
                            "SQL queries (SELECT, JOIN, GROUP BY, aggregate functions)",
                            "Database indexing",
                            "Transactions and isolation levels",
                            "Primary key, foreign key, unique constraints"
                        ]
                    }
                ]
            },
            {
                id: "1-e",
                letter: "E",
                name: "Behavioral & Soft Skills",
                topics: [
                    {
                        id: "1-e-1",
                        name: "Core Competencies",
                        items: [
                            "STAR method for answering questions",
                            "Past project discussions",
                            "Teamwork and collaboration examples",
                            "Handling conflicts",
                            "Learning from failures",
                            "Time management examples"
                        ]
                    },
                    {
                        id: "1-e-2",
                        name: "Company-Specific Values",
                        items: [
                            "Amazon: Leadership Principles (14 principles)",
                            "Google: Googleyness and leadership",
                            "Meta: Move fast, be bold",
                            "Apple: Excellence and attention to detail",
                            "Netflix: Culture of freedom and responsibility"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Mid-Level",
        shortName: "Mid",
        experience: "3-5 years",
        color: "#3b82f6",
        gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
        groups: [
            {
                id: "2-a",
                letter: "A",
                name: "Advanced Data Structures & Algorithms",
                topics: [
                    {
                        id: "2-a-1",
                        name: "Advanced Tree Structures",
                        items: [
                            "AVL trees and rotations",
                            "Red-black trees",
                            "B-trees and B+ trees",
                            "Segment trees",
                            "Fenwick trees (Binary Indexed Tree)",
                            "Trie (prefix tree) and applications",
                            "Suffix trees and suffix arrays"
                        ]
                    },
                    {
                        id: "2-a-2",
                        name: "Advanced Graph Algorithms",
                        items: [
                            "Dijkstra's shortest path algorithm",
                            "Bellman-Ford algorithm",
                            "Floyd-Warshall algorithm",
                            "Minimum spanning tree (Prim's, Kruskal's)",
                            "Union-Find (Disjoint Set Union)",
                            "Strongly connected components (Tarjan's, Kosaraju's)",
                            "Articulation points and bridges",
                            "Network flow (Ford-Fulkerson, max flow min cut)",
                            "A* search algorithm"
                        ]
                    },
                    {
                        id: "2-a-3",
                        name: "Advanced Dynamic Programming",
                        items: [
                            "2D DP problems (edit distance, LCS, matrix chain multiplication)",
                            "DP on trees",
                            "DP with bitmasks",
                            "Longest palindromic substring/subsequence",
                            "Partition problems",
                            "State machine DP",
                            "DP optimization techniques (space optimization)"
                        ]
                    },
                    {
                        id: "2-a-4",
                        name: "String Algorithms",
                        items: [
                            "KMP pattern matching",
                            "Rabin-Karp algorithm",
                            "Z-algorithm",
                            "Manacher's algorithm",
                            "Aho-Corasick algorithm",
                            "Longest common substring",
                            "Palindrome partitioning"
                        ]
                    },
                    {
                        id: "2-a-5",
                        name: "Advanced Topics",
                        items: [
                            "Sliding window maximum/minimum",
                            "Range query problems",
                            "Interval scheduling and merging",
                            "Meet in the middle technique",
                            "Two-pointer advanced problems",
                            "Sweep line algorithms",
                            "Divide and conquer advanced problems"
                        ]
                    }
                ]
            },
            {
                id: "2-b",
                letter: "B",
                name: "System Design (Intermediate)",
                topics: [
                    {
                        id: "2-b-1",
                        name: "Core Components",
                        items: [
                            "Load balancers (L4 vs L7, algorithms)",
                            "Caching strategies (write-through, write-back, cache-aside)",
                            "Content Delivery Networks (CDN)",
                            "Reverse proxy vs forward proxy",
                            "API gateways",
                            "Message queues (Kafka, RabbitMQ, SQS)",
                            "Service discovery"
                        ]
                    },
                    {
                        id: "2-b-2",
                        name: "Database Design",
                        items: [
                            "SQL optimization and query planning",
                            "Database sharding strategies",
                            "Replication (master-slave, master-master)",
                            "Partitioning strategies",
                            "Consistent hashing",
                            "CAP theorem understanding",
                            "NoSQL databases (MongoDB, Cassandra, DynamoDB)",
                            "When to use SQL vs NoSQL"
                        ]
                    },
                    {
                        id: "2-b-3",
                        name: "Distributed Systems Concepts",
                        items: [
                            "Consistency models (strong, eventual, causal)",
                            "Consensus algorithms (Paxos, Raft basics)",
                            "Distributed transactions",
                            "Two-phase commit",
                            "Event sourcing",
                            "CQRS pattern",
                            "Idempotency"
                        ]
                    },
                    {
                        id: "2-b-4",
                        name: "Scalability & Performance",
                        items: [
                            "Horizontal vs vertical scaling trade-offs",
                            "Stateless architecture design",
                            "Database connection pooling",
                            "Circuit breaker pattern",
                            "Bulkhead pattern",
                            "Rate limiting techniques (token bucket, leaky bucket)",
                            "Throttling strategies"
                        ]
                    },
                    {
                        id: "2-b-5",
                        name: "Real-World System Design Problems",
                        items: [
                            "Design Twitter/X",
                            "Design Instagram",
                            "Design WhatsApp/Messenger",
                            "Design Uber/Lyft",
                            "Design Netflix",
                            "Design URL shortener (advanced)",
                            "Design web crawler",
                            "Design search autocomplete",
                            "Design notification system",
                            "Design newsfeed system",
                            "Design video streaming service",
                            "Design ride-sharing service"
                        ]
                    }
                ]
            },
            {
                id: "2-c",
                letter: "C",
                name: "Software Engineering Practices",
                topics: [
                    {
                        id: "2-c-1",
                        name: "Design Patterns (Advanced)",
                        items: [
                            "Creational: Builder, Prototype, Abstract Factory",
                            "Structural: Adapter, Decorator, Facade, Proxy, Composite",
                            "Behavioral: Strategy, Command, Observer, Iterator, State, Chain of Responsibility",
                            "Dependency Injection",
                            "Repository pattern",
                            "MVC/MVVM patterns"
                        ]
                    },
                    {
                        id: "2-c-2",
                        name: "Architecture Patterns",
                        items: [
                            "Microservices architecture",
                            "Monolithic vs microservices trade-offs",
                            "Event-driven architecture",
                            "Domain-driven design (DDD) basics",
                            "Layered architecture",
                            "Hexagonal architecture",
                            "Service-oriented architecture (SOA)"
                        ]
                    },
                    {
                        id: "2-c-3",
                        name: "API Design",
                        items: [
                            "RESTful API best practices",
                            "GraphQL basics",
                            "gRPC and Protocol Buffers",
                            "API versioning strategies",
                            "Rate limiting and throttling",
                            "Authentication and authorization (OAuth, JWT)",
                            "API documentation (OpenAPI/Swagger)"
                        ]
                    },
                    {
                        id: "2-c-4",
                        name: "Testing & Quality",
                        items: [
                            "Unit testing principles",
                            "Integration testing",
                            "Test-driven development (TDD)",
                            "Mocking and stubbing",
                            "Code coverage",
                            "Performance testing basics",
                            "Testing frameworks (JUnit, pytest, Jest)"
                        ]
                    },
                    {
                        id: "2-c-5",
                        name: "DevOps & Infrastructure",
                        items: [
                            "CI/CD pipelines",
                            "Docker containers basics",
                            "Version control (Git advanced: rebasing, cherry-picking)",
                            "Cloud platforms overview (AWS, GCP, Azure)",
                            "Infrastructure as Code concepts",
                            "Monitoring and logging",
                            "Blue-green deployments",
                            "Canary deployments"
                        ]
                    }
                ]
            },
            {
                id: "2-d",
                letter: "D",
                name: "Advanced Computer Science",
                topics: [
                    {
                        id: "2-d-1",
                        name: "Operating Systems (Advanced)",
                        items: [
                            "Process scheduling algorithms",
                            "Memory management (paging, segmentation)",
                            "File systems",
                            "I/O systems",
                            "Concurrency control",
                            "Thread synchronization (monitors, condition variables)",
                            "Deadlock prevention and recovery"
                        ]
                    },
                    {
                        id: "2-d-2",
                        name: "Computer Networks (Advanced)",
                        items: [
                            "TCP congestion control",
                            "Network security (SSL/TLS)",
                            "Load balancing algorithms",
                            "Proxy servers",
                            "WebSockets",
                            "HTTP/2 and HTTP/3",
                            "Content negotiation"
                        ]
                    },
                    {
                        id: "2-d-3",
                        name: "Database Systems (Advanced)",
                        items: [
                            "Query optimization",
                            "Execution plans",
                            "MVCC (Multi-Version Concurrency Control)",
                            "Write-ahead logging",
                            "Database recovery mechanisms",
                            "Distributed databases",
                            "NewSQL databases"
                        ]
                    }
                ]
            },
            {
                id: "2-e",
                letter: "E",
                name: "Domain-Specific Knowledge",
                topics: [
                    {
                        id: "2-e-1",
                        name: "Web Development",
                        items: [
                            "Browser rendering pipeline",
                            "Critical rendering path",
                            "Web performance optimization",
                            "Progressive web apps (PWA)",
                            "Cross-origin resource sharing (CORS)",
                            "Same-origin policy",
                            "Web security (XSS, CSRF, SQL injection)"
                        ]
                    },
                    {
                        id: "2-e-2",
                        name: "Mobile Development",
                        items: [
                            "Android/iOS architecture",
                            "Mobile app lifecycle",
                            "Memory constraints",
                            "Background processing",
                            "Push notifications",
                            "Local storage options",
                            "Mobile security"
                        ]
                    },
                    {
                        id: "2-e-3",
                        name: "Machine Learning Basics",
                        items: [
                            "Supervised vs unsupervised learning",
                            "Common algorithms (linear regression, decision trees, neural networks)",
                            "Model training and evaluation",
                            "Overfitting and underfitting",
                            "Feature engineering basics",
                            "When to use ML in system design"
                        ]
                    }
                ]
            },
            {
                id: "2-f",
                letter: "F",
                name: "Leadership & Communication",
                topics: [
                    {
                        id: "2-f-1",
                        name: "Technical Leadership",
                        items: [
                            "Mentoring junior engineers",
                            "Code review best practices",
                            "Leading technical discussions",
                            "Making trade-off decisions",
                            "Technical debt management",
                            "Driving technical initiatives"
                        ]
                    },
                    {
                        id: "2-f-2",
                        name: "Project Management",
                        items: [
                            "Agile methodologies (Scrum, Kanban)",
                            "Sprint planning",
                            "Story point estimation",
                            "Stakeholder communication",
                            "Risk assessment",
                            "Cross-functional collaboration"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 3,
        name: "Senior Level",
        shortName: "Senior",
        experience: "6-10 years",
        color: "#8b5cf6",
        gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
        groups: [
            {
                id: "3-a",
                letter: "A",
                name: "Expert-Level Algorithms & Problem Solving",
                topics: [
                    {
                        id: "3-a-1",
                        name: "Advanced Competitive Programming Topics",
                        items: [
                            "Heavy-light decomposition",
                            "Centroid decomposition",
                            "Square root decomposition",
                            "Mo's algorithm",
                            "Persistent data structures",
                            "Splay trees and link-cut trees",
                            "Advanced DP (convex hull trick, Knuth optimization)",
                            "Game theory (Nim game, Sprague-Grundy theorem)",
                            "Computational geometry"
                        ]
                    },
                    {
                        id: "3-a-2",
                        name: "Advanced Graph Theory",
                        items: [
                            "Maximum bipartite matching",
                            "Hungarian algorithm",
                            "Minimum cost flow",
                            "Euler path and circuit",
                            "Hamiltonian path (NP-complete awareness)",
                            "Planarity testing",
                            "Graph coloring problems",
                            "Traveling salesman problem approaches"
                        ]
                    },
                    {
                        id: "3-a-3",
                        name: "Mathematical Algorithms",
                        items: [
                            "Number theory (GCD, LCM, modular arithmetic)",
                            "Prime factorization and sieve algorithms",
                            "Fast Fourier Transform (FFT)",
                            "Matrix exponentiation",
                            "Chinese remainder theorem",
                            "Combinatorics problems",
                            "Probability and expected value problems"
                        ]
                    },
                    {
                        id: "3-a-4",
                        name: "Optimization Techniques",
                        items: [
                            "Greedy correctness proofs",
                            "Branch and bound",
                            "Approximation algorithms",
                            "Randomized algorithms",
                            "Online algorithms",
                            "Streaming algorithms",
                            "Space-time trade-offs"
                        ]
                    }
                ]
            },
            {
                id: "3-b",
                letter: "B",
                name: "Advanced System Design & Architecture",
                topics: [
                    {
                        id: "3-b-1",
                        name: "Large-Scale Distributed Systems",
                        items: [
                            "Distributed consensus (Paxos, Raft in depth)",
                            "Vector clocks and logical clocks",
                            "Gossip protocols",
                            "Consistent hashing (advanced applications)",
                            "Quorum-based systems",
                            "Chain replication",
                            "Distributed caching strategies",
                            "Multi-datacenter replication"
                        ]
                    },
                    {
                        id: "3-b-2",
                        name: "Data Storage & Processing",
                        items: [
                            "Data warehousing concepts",
                            "OLTP vs OLAP systems",
                            "Columnar databases",
                            "Time-series databases",
                            "Graph databases (Neo4j, Neptune)",
                            "Data lakes and lakehouses",
                            "Stream processing (Apache Flink, Storm, Kinesis)",
                            "Batch processing (Hadoop, Spark)",
                            "Lambda and Kappa architectures"
                        ]
                    },
                    {
                        id: "3-b-3",
                        name: "High Availability & Reliability",
                        items: [
                            "Fault tolerance mechanisms",
                            "Disaster recovery strategies",
                            "Multi-region architectures",
                            "Chaos engineering principles",
                            "Service mesh architectures",
                            "Health checks and heartbeats",
                            "Graceful degradation",
                            "Backup and restore strategies",
                            "SLA, SLO, SLI definitions and monitoring"
                        ]
                    },
                    {
                        id: "3-b-4",
                        name: "Security & Compliance",
                        items: [
                            "Authentication mechanisms (SSO, SAML, OAuth 2.0, OpenID Connect)",
                            "Authorization models (RBAC, ABAC)",
                            "Encryption at rest and in transit",
                            "Key management systems",
                            "Zero-trust architecture",
                            "DDoS protection",
                            "Security auditing and compliance (SOC 2, GDPR, HIPAA)",
                            "Penetration testing concepts"
                        ]
                    },
                    {
                        id: "3-b-5",
                        name: "Performance & Optimization",
                        items: [
                            "Profiling and performance tuning",
                            "Latency vs throughput optimization",
                            "Database query optimization (advanced)",
                            "Memory management and garbage collection tuning",
                            "Network optimization (TCP tuning, connection pooling)",
                            "CDN optimization strategies",
                            "Compression techniques",
                            "Async processing patterns"
                        ]
                    },
                    {
                        id: "3-b-6",
                        name: "Complex System Design Problems",
                        items: [
                            "Design Google Search",
                            "Design YouTube",
                            "Design Amazon e-commerce platform",
                            "Design Facebook",
                            "Design Dropbox/Google Drive",
                            "Design LinkedIn",
                            "Design Ticketmaster",
                            "Design Airbnb",
                            "Design payment system (Stripe/PayPal)",
                            "Design distributed cache (Redis/Memcached)",
                            "Design distributed lock service (Zookeeper)",
                            "Design rate limiter (advanced, distributed)",
                            "Design recommendation system",
                            "Design advertising platform",
                            "Design analytics platform",
                            "Design monitoring system (Prometheus/Datadog)",
                            "Design logging system (ELK stack)",
                            "Design CDN"
                        ]
                    }
                ]
            },
            {
                id: "3-c",
                letter: "C",
                name: "Software Architecture & Engineering Excellence",
                topics: [
                    {
                        id: "3-c-1",
                        name: "Architectural Patterns (Advanced)",
                        items: [
                            "Event sourcing and CQRS (detailed implementation)",
                            "Saga pattern for distributed transactions",
                            "Strangler fig pattern for migration",
                            "Backend for Frontend (BFF) pattern",
                            "Sidecar pattern",
                            "Ambassador pattern",
                            "Anti-corruption layer",
                            "Reactive architecture"
                        ]
                    },
                    {
                        id: "3-c-2",
                        name: "Code Quality & Maintainability",
                        items: [
                            "Clean code principles",
                            "SOLID principles (deep understanding and application)",
                            "Code smells and refactoring",
                            "Technical debt assessment",
                            "Legacy code modernization",
                            "Dependency management",
                            "Modularity and coupling/cohesion",
                            "API design for extensibility"
                        ]
                    },
                    {
                        id: "3-c-3",
                        name: "Performance Engineering",
                        items: [
                            "Performance budgets",
                            "Benchmarking methodologies",
                            "Load testing strategies (JMeter, Gatling)",
                            "Stress testing and chaos engineering",
                            "Capacity planning",
                            "Resource utilization optimization",
                            "Auto-scaling strategies",
                            "Cost optimization"
                        ]
                    },
                    {
                        id: "3-c-4",
                        name: "Data Engineering",
                        items: [
                            "ETL/ELT pipelines",
                            "Data modeling (star schema, snowflake schema)",
                            "Data quality and validation",
                            "Data lineage and governance",
                            "Real-time data processing",
                            "Data versioning",
                            "CDC (Change Data Capture)",
                            "Data mesh architecture"
                        ]
                    }
                ]
            },
            {
                id: "3-d",
                letter: "D",
                name: "Leadership & People Management",
                topics: [
                    {
                        id: "3-d-1",
                        name: "Technical Leadership",
                        items: [
                            "Setting technical vision and strategy",
                            "Architecture review boards",
                            "Technology stack selection",
                            "Build vs buy decisions",
                            "Open source strategy",
                            "Innovation and R&D initiatives",
                            "Technical roadmap planning",
                            "Influence without authority"
                        ]
                    },
                    {
                        id: "3-d-2",
                        name: "Team Leadership",
                        items: [
                            "Building high-performing teams",
                            "Hiring and interviewing",
                            "Performance management",
                            "Career development and mentorship",
                            "Delegation strategies",
                            "Conflict resolution",
                            "Creating psychological safety",
                            "Fostering innovation culture"
                        ]
                    },
                    {
                        id: "3-d-3",
                        name: "Organizational Impact",
                        items: [
                            "Cross-team collaboration",
                            "Stakeholder management",
                            "Engineering productivity initiatives",
                            "Driving organizational change",
                            "Building engineering culture",
                            "Incident management and postmortems",
                            "On-call and operational excellence",
                            "Engineering metrics and KPIs"
                        ]
                    },
                    {
                        id: "3-d-4",
                        name: "Communication & Influence",
                        items: [
                            "Technical writing and documentation",
                            "Presenting to executives",
                            "RFCs and design documents",
                            "Negotiation and persuasion",
                            "Building consensus",
                            "Managing up and down",
                            "Public speaking",
                            "Thought leadership"
                        ]
                    }
                ]
            },
            {
                id: "3-e",
                letter: "E",
                name: "Business & Product Acumen",
                topics: [
                    {
                        id: "3-e-1",
                        name: "Product Thinking",
                        items: [
                            "Understanding business metrics",
                            "Customer-centric design",
                            "Product-market fit assessment",
                            "Feature prioritization frameworks",
                            "A/B testing and experimentation",
                            "User research integration",
                            "Product roadmap influence",
                            "ROI analysis"
                        ]
                    },
                    {
                        id: "3-e-2",
                        name: "Strategic Thinking",
                        items: [
                            "Technical strategy development",
                            "Competitive analysis",
                            "Market trends awareness",
                            "Technology trends (AI/ML, blockchain, edge computing)",
                            "Platform thinking",
                            "Ecosystem development",
                            "Partnership evaluation"
                        ]
                    }
                ]
            },
            {
                id: "3-f",
                letter: "F",
                name: "Domain Expertise (Deep Dive)",
                topics: [
                    {
                        id: "3-f-1",
                        name: "Cloud-Native Architecture",
                        items: [
                            "Kubernetes architecture and operations",
                            "Service mesh (Istio, Linkerd)",
                            "Serverless architectures (Lambda, Cloud Functions)",
                            "Cloud cost optimization",
                            "Multi-cloud strategies",
                            "Cloud security best practices",
                            "Cloud networking (VPC, subnets, security groups)"
                        ]
                    },
                    {
                        id: "3-f-2",
                        name: "Machine Learning Systems",
                        items: [
                            "ML model serving and deployment",
                            "Feature stores",
                            "Model versioning and experimentation",
                            "Online learning systems",
                            "Recommendation systems architecture",
                            "ML pipeline orchestration",
                            "Model monitoring and drift detection",
                            "MLOps practices"
                        ]
                    },
                    {
                        id: "3-f-3",
                        name: "Real-Time Systems",
                        items: [
                            "Low-latency system design",
                            "High-frequency trading systems",
                            "Real-time analytics",
                            "Stream processing at scale",
                            "Time-series data management",
                            "Real-time collaboration systems"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 4,
        name: "Staff/Principal/Distinguished",
        shortName: "Staff+",
        experience: "10+ years",
        color: "#f59e0b",
        gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
        groups: [
            {
                id: "4-a",
                letter: "A",
                name: "Strategic Technical Leadership",
                topics: [
                    {
                        id: "4-a-1",
                        name: "Vision & Strategy",
                        items: [
                            "Multi-year technical strategy formulation",
                            "Industry trend analysis and prediction",
                            "Technology adoption lifecycle understanding",
                            "Platform strategy and evolution",
                            "Technical debt portfolio management",
                            "Innovation pipeline management",
                            "Open source strategy and contribution",
                            "Patent and IP strategy"
                        ]
                    },
                    {
                        id: "4-a-2",
                        name: "Organizational Architecture",
                        items: [
                            "Conway's Law application",
                            "Team topology design",
                            "Engineering organizational structure",
                            "Platform teams vs product teams",
                            "Center of excellence models",
                            "Guild and chapter structures",
                            "Engineering effectiveness frameworks",
                            "Developer productivity measurement"
                        ]
                    },
                    {
                        id: "4-a-3",
                        name: "Technical Decision Making",
                        items: [
                            "Architecture decision records (ADRs)",
                            "Trade-off analysis frameworks",
                            "Risk assessment and mitigation",
                            "Cost-benefit analysis at scale",
                            "Proof of concept vs prototyping strategies",
                            "Technology evaluation frameworks",
                            "Vendor selection and management",
                            "Deprecation and migration strategies"
                        ]
                    }
                ]
            },
            {
                id: "4-b",
                letter: "B",
                name: "Distributed Systems Mastery",
                topics: [
                    {
                        id: "4-b-1",
                        name: "Theoretical Foundations",
                        items: [
                            "CAP theorem deep dive and practical applications",
                            "PACELC theorem",
                            "FLP impossibility",
                            "Byzantine fault tolerance",
                            "Linearizability and serializability",
                            "Eventual consistency models",
                            "Conflict-free replicated data types (CRDTs)",
                            "Time in distributed systems (NTP, atomic clocks)"
                        ]
                    },
                    {
                        id: "4-b-2",
                        name: "Advanced Distributed Patterns",
                        items: [
                            "Distributed tracing (Jaeger, Zipkin)",
                            "Service mesh deep dive",
                            "Distributed transactions at scale",
                            "Event-driven architecture at scale",
                            "Reactive systems",
                            "Actor model (Akka, Orleans)",
                            "Distributed state machines",
                            "Coordination-free architectures"
                        ]
                    },
                    {
                        id: "4-b-3",
                        name: "Global-Scale Systems",
                        items: [
                            "Multi-region active-active architectures",
                            "Global load balancing and DNS strategies",
                            "Data sovereignty and compliance",
                            "Edge computing architectures",
                            "CDN internals and optimization",
                            "Global traffic management",
                            "Cross-region data synchronization",
                            "Geographic data partitioning"
                        ]
                    }
                ]
            },
            {
                id: "4-c",
                letter: "C",
                name: "Performance at Scale",
                topics: [
                    {
                        id: "4-c-1",
                        name: "Extreme Performance Optimization",
                        items: [
                            "CPU cache optimization",
                            "Memory hierarchy optimization",
                            "Lock-free and wait-free algorithms",
                            "SIMD programming",
                            "Compiler optimizations",
                            "System-level performance tuning",
                            "Kernel bypass networking",
                            "Hardware acceleration (GPU, FPGA)"
                        ]
                    },
                    {
                        id: "4-c-2",
                        name: "Cost Optimization at Scale",
                        items: [
                            "Cloud cost modeling",
                            "Resource rightsizing strategies",
                            "Reserved capacity planning",
                            "Spot/preemptible instance strategies",
                            "Cross-region cost optimization",
                            "Carbon-aware computing",
                            "FinOps practices",
                            "Efficiency metrics and tracking"
                        ]
                    }
                ]
            },
            {
                id: "4-d",
                letter: "D",
                name: "Advanced Domain Expertise",
                topics: [
                    {
                        id: "4-d-1",
                        name: "AI/ML Infrastructure",
                        items: [
                            "Large-scale ML training infrastructure",
                            "Distributed training strategies",
                            "Model compression and quantization",
                            "Edge ML deployment",
                            "AutoML systems",
                            "Neural architecture search",
                            "Federated learning systems",
                            "ML platform architecture",
                            "Responsible AI frameworks",
                            "AI ethics and fairness"
                        ]
                    },
                    {
                        id: "4-d-2",
                        name: "Data Platform Engineering",
                        items: [
                            "Real-time data pipelines at scale",
                            "Data lake and lakehouse architectures",
                            "Data mesh implementation",
                            "Streaming analytics platforms",
                            "Graph processing at scale",
                            "Geospatial data systems",
                            "Multi-modal data handling",
                            "Data privacy and anonymization"
                        ]
                    },
                    {
                        id: "4-d-3",
                        name: "Security Engineering",
                        items: [
                            "Zero-trust architecture design",
                            "Threat modeling at scale",
                            "Security automation and orchestration",
                            "Secrets management at scale",
                            "Identity and access management (IAM) platforms",
                            "Security incident response automation",
                            "Compliance automation",
                            "Supply chain security"
                        ]
                    },
                    {
                        id: "4-d-4",
                        name: "Infrastructure Engineering",
                        items: [
                            "Custom hardware design considerations",
                            "Datacenter architecture",
                            "Network topology design",
                            "Power and cooling optimization",
                            "Infrastructure reliability engineering",
                            "Capacity planning at scale",
                            "Hardware lifecycle management",
                            "Infrastructure cost modeling"
                        ]
                    }
                ]
            },
            {
                id: "4-e",
                letter: "E",
                name: "Industry & Thought Leadership",
                topics: [
                    {
                        id: "4-e-1",
                        name: "External Impact",
                        items: [
                            "Conference speaking and presentations",
                            "Technical blog writing and publishing",
                            "Book authoring",
                            "Open source project leadership",
                            "Standards committee participation",
                            "Industry working groups",
                            "Academic collaboration",
                            "Patent development"
                        ]
                    },
                    {
                        id: "4-e-2",
                        name: "Community Building",
                        items: [
                            "Building engineering brands",
                            "Developer relations strategy",
                            "Technical community engagement",
                            "Hackathon and event organization",
                            "Educational content creation",
                            "Mentorship at scale",
                            "Industry networking",
                            "Advisory roles"
                        ]
                    }
                ]
            },
            {
                id: "4-f",
                letter: "F",
                name: "Executive-Level Skills",
                topics: [
                    {
                        id: "4-f-1",
                        name: "Business Leadership",
                        items: [
                            "P&L understanding",
                            "Budget planning and allocation",
                            "Headcount planning",
                            "Vendor and contract negotiation",
                            "M&A technical due diligence",
                            "Board-level communication",
                            "Investor relations (for startups)",
                            "Business case development"
                        ]
                    },
                    {
                        id: "4-f-2",
                        name: "Organizational Transformation",
                        items: [
                            "Large-scale migration planning",
                            "Cultural transformation initiatives",
                            "Process improvement at scale",
                            "Engineering excellence programs",
                            "Quality and reliability programs",
                            "Incident management frameworks",
                            "On-call and operational maturity",
                            "Engineering career ladders"
                        ]
                    },
                    {
                        id: "4-f-3",
                        name: "Risk Management",
                        items: [
                            "Enterprise risk assessment",
                            "Business continuity planning",
                            "Compliance and regulatory strategy",
                            "Security and privacy governance",
                            "Technical audit preparation",
                            "Insurance and liability considerations",
                            "Crisis management",
                            "Reputation management"
                        ]
                    }
                ]
            },
            {
                id: "4-g",
                letter: "G",
                name: "Emerging Technologies & Innovation",
                topics: [
                    {
                        id: "4-g-1",
                        name: "Cutting-Edge Domains",
                        items: [
                            "Quantum computing readiness",
                            "Blockchain and Web3 technologies",
                            "Extended reality (AR/VR/MR)",
                            "IoT and edge computing",
                            "5G/6G network implications",
                            "Neuromorphic computing",
                            "DNA storage and computing",
                            "Green computing initiatives"
                        ]
                    },
                    {
                        id: "4-g-2",
                        name: "Research & Innovation",
                        items: [
                            "Research paper reading and evaluation",
                            "Proof-of-concept development",
                            "Innovation labs management",
                            "Technology scouting",
                            "Competitive intelligence",
                            "Academic partnerships",
                            "R&D portfolio management",
                            "Intellectual property development"
                        ]
                    }
                ]
            }
        ]
    }
];

// Cross-level skills data
export const crossLevelSkills = {
    problemSolving: [
        "Clarifying requirements and constraints",
        "Breaking down complex problems",
        "Identifying edge cases",
        "Communicating thought process clearly",
        "Testing and validation strategies",
        "Handling ambiguity",
        "Time management during interviews"
    ],
    codingBestPractices: [
        "Writing clean, readable code",
        "Proper variable naming",
        "Code organization and structure",
        "Error handling",
        "Input validation",
        "Commenting appropriately",
        "Following language idioms"
    ],
    interviewPreparation: [
        "Mock interviews practice",
        "Whiteboarding skills",
        "Thinking out loud",
        "Handling hints from interviewer",
        "Asking clarifying questions",
        "Time complexity discussion",
        "Alternative solutions discussion",
        "Optimization discussion"
    ]
};
