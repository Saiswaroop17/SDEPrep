import type { Section } from './types';

// SDE2 Advanced Data Structures & Algorithms
export const sde2DsaSections: Section[] = [
    {
        id: '1.1',
        name: 'Advanced Data Structures',
        groups: [
            {
                id: '1.1.1',
                name: 'Trie (Prefix Tree)',
                tasks: [
                    { id: 'trie-node', name: 'Trie node structure and implementation', resources: [{ type: 'youtube', title: 'Trie Explained', url: 'https://www.youtube.com/watch?v=oobqoCJlHA0', source: 'NeetCode' }] },
                    { id: 'trie-insert', name: 'Insert operation O(m)', resources: [{ type: 'article', title: 'Trie Insert', url: 'https://www.geeksforgeeks.org/trie-insert-and-search/', source: 'GeeksForGeeks' }] },
                    { id: 'trie-search', name: 'Search operation O(m)', resources: [{ type: 'youtube', title: 'Trie Search', url: 'https://www.youtube.com/watch?v=oobqoCJlHA0', source: 'NeetCode' }] },
                    { id: 'trie-startswith', name: 'StartsWith operation', resources: [{ type: 'article', title: 'Trie Prefix', url: 'https://www.geeksforgeeks.org/trie-insert-and-search/', source: 'GeeksForGeeks' }] },
                    { id: 'trie-delete', name: 'Delete operation with cleanup', resources: [{ type: 'article', title: 'Trie Delete', url: 'https://www.geeksforgeeks.org/trie-delete/', source: 'GeeksForGeeks' }] },
                    { id: 'trie-space-opt', name: 'Space optimization techniques', resources: [{ type: 'article', title: 'Compressed Trie', url: 'https://www.geeksforgeeks.org/compressed-tries/', source: 'GeeksForGeeks' }] },
                    { id: 'trie-autocomplete', name: 'Application: Autocomplete systems', resources: [{ type: 'youtube', title: 'Design Autocomplete', url: 'https://www.youtube.com/watch?v=S458dEnfKRg', source: 'NeetCode' }] },
                    { id: 'trie-spellcheck', name: 'Application: Spell checkers', resources: [{ type: 'article', title: 'Spell Checker Trie', url: 'https://www.geeksforgeeks.org/spell-checking-trie-data-structure/', source: 'GeeksForGeeks' }] },
                    { id: 'trie-ip-routing', name: 'Application: IP routing (longest prefix match)', resources: [{ type: 'article', title: 'Longest Prefix Match', url: 'https://www.geeksforgeeks.org/longest-prefix-matching-in-routers/', source: 'GeeksForGeeks' }] },
                    { id: 'trie-xor', name: 'Application: Maximum XOR of two numbers', resources: [{ type: 'youtube', title: 'Max XOR Trie', url: 'https://www.youtube.com/watch?v=EIhAwfHubE8', source: 'Take U Forward' }] },
                    { id: 'lc-208', name: 'Implement Trie (Prefix Tree)', leetcodeNum: 208, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #208', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=oobqoCJlHA0', source: 'NeetCode' }] },
                    { id: 'lc-211', name: 'Design Add and Search Words', leetcodeNum: 211, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #211', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=BTf05gs_8iU', source: 'NeetCode' }] },
                    { id: 'lc-212', name: 'Word Search II', leetcodeNum: 212, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #212', url: 'https://leetcode.com/problems/word-search-ii/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=asbcE9mZz_U', source: 'NeetCode' }] }
                ]
            },
            {
                id: '1.1.2',
                name: 'Segment Tree',
                tasks: [
                    { id: 'segtree-construct', name: 'Tree construction from array O(n)', resources: [{ type: 'youtube', title: 'Segment Tree Build', url: 'https://www.youtube.com/watch?v=Oq2E2yGadnU', source: 'WilliamFiset' }, { type: 'article', title: 'Segment Tree Construction', url: 'https://www.geeksforgeeks.org/segment-tree-set-1-sum-of-given-range/', source: 'GeeksForGeeks' }] },
                    { id: 'segtree-sum-query', name: 'Range sum queries O(log n)', resources: [{ type: 'article', title: 'Range Sum Query', url: 'https://www.geeksforgeeks.org/segment-tree-set-1-sum-of-given-range/', source: 'GeeksForGeeks' }] },
                    { id: 'segtree-min-query', name: 'Range minimum queries O(log n)', resources: [{ type: 'article', title: 'Range Min Query', url: 'https://www.geeksforgeeks.org/segment-tree-set-1-range-minimum-query/', source: 'GeeksForGeeks' }] },
                    { id: 'segtree-max-query', name: 'Range maximum queries O(log n)', resources: [{ type: 'youtube', title: 'Range Max Query', url: 'https://www.youtube.com/watch?v=ZBHKZF5w4YU', source: 'Tushar Roy' }] },
                    { id: 'segtree-point-update', name: 'Point updates O(log n)', resources: [{ type: 'article', title: 'Point Update', url: 'https://www.geeksforgeeks.org/segment-tree-set-1-sum-of-given-range/', source: 'GeeksForGeeks' }] },
                    { id: 'segtree-lazy', name: 'Lazy propagation for range updates', resources: [{ type: 'youtube', title: 'Lazy Propagation', url: 'https://www.youtube.com/watch?v=xuoQdt5pHj0', source: 'WilliamFiset' }, { type: 'article', title: 'Lazy Propagation', url: 'https://www.geeksforgeeks.org/lazy-propagation-in-segment-tree/', source: 'GeeksForGeeks' }] },
                    { id: 'segtree-kth-element', name: 'Application: Kth element in a range', resources: [{ type: 'article', title: 'Kth Element', url: 'https://www.geeksforgeeks.org/segment-trees-kth-smallest-element-in-range/', source: 'GeeksForGeeks' }] },
                    { id: 'segtree-count-range', name: 'Application: Count of elements in a range', resources: [{ type: 'article', title: 'Count in Range', url: 'https://www.geeksforgeeks.org/count-smaller-elements-on-right-side/', source: 'GeeksForGeeks' }] },
                    { id: 'lc-307', name: 'Range Sum Query - Mutable', leetcodeNum: 307, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #307', url: 'https://leetcode.com/problems/range-sum-query-mutable/', source: 'LeetCode' }] }
                ]
            },
            {
                id: '1.1.3',
                name: 'Fenwick Tree (Binary Indexed Tree)',
                tasks: [
                    { id: 'bit-structure', name: 'BIT structure and indexing', resources: [{ type: 'youtube', title: 'Fenwick Tree Intro', url: 'https://www.youtube.com/watch?v=CWDQJGaN1gY', source: 'WilliamFiset' }] },
                    { id: 'bit-prefix-query', name: 'Prefix sum queries O(log n)', resources: [{ type: 'article', title: 'BIT Query', url: 'https://www.geeksforgeeks.org/binary-indexed-tree-or-fenwick-tree-2/', source: 'GeeksForGeeks' }] },
                    { id: 'bit-point-update', name: 'Point updates O(log n)', resources: [{ type: 'article', title: 'BIT Update', url: 'https://www.geeksforgeeks.org/binary-indexed-tree-or-fenwick-tree-2/', source: 'GeeksForGeeks' }] },
                    { id: 'bit-range-update', name: 'Range updates with BIT', resources: [{ type: 'article', title: 'BIT Range Update', url: 'https://www.geeksforgeeks.org/binary-indexed-tree-range-update-range-queries/', source: 'GeeksForGeeks' }] },
                    { id: 'lc-315', name: 'Count of Smaller Numbers After Self', leetcodeNum: 315, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #315', url: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/', source: 'LeetCode' }] }
                ]
            },
            {
                id: '1.1.4',
                name: 'Self-Balancing Trees',
                tasks: [
                    { id: 'avl-balance-factor', name: 'AVL Tree: Balance factor calculation', resources: [{ type: 'youtube', title: 'AVL Tree', url: 'https://www.youtube.com/watch?v=jDM6_TnYIqE', source: 'Abdul Bari' }] },
                    { id: 'avl-rotations', name: 'AVL Rotations: LL, RR, LR, RL', resources: [{ type: 'article', title: 'AVL Rotations', url: 'https://www.geeksforgeeks.org/avl-tree-set-1-insertion/', source: 'GeeksForGeeks' }] },
                    { id: 'avl-insert-delete', name: 'AVL Insertion/Deletion with rebalancing', resources: [{ type: 'youtube', title: 'AVL Insertion', url: 'https://www.youtube.com/watch?v=jDM6_TnYIqE', source: 'Abdul Bari' }] },
                    { id: 'avl-vs-rb', name: 'AVL vs Red-Black Tree comparison', resources: [{ type: 'article', title: 'AVL vs RB', url: 'https://www.geeksforgeeks.org/avl-tree-vs-red-black-tree/', source: 'GeeksForGeeks' }] },
                    { id: 'btree-properties', name: 'B-Tree: Multi-way tree properties', resources: [{ type: 'youtube', title: 'B-Tree Intro', url: 'https://www.youtube.com/watch?v=aZjYr87r1b8', source: 'Abdul Bari' }] },
                    { id: 'btree-split-merge', name: 'B-Tree: Node splitting and merging', resources: [{ type: 'article', title: 'B-Tree Operations', url: 'https://www.geeksforgeeks.org/introduction-of-b-tree-2/', source: 'GeeksForGeeks' }] },
                    { id: 'btree-database', name: 'B-Tree: Why used in databases/file systems', resources: [{ type: 'youtube', title: 'B-Tree in Databases', url: 'https://www.youtube.com/watch?v=aZjYr87r1b8', source: 'Abdul Bari' }] },
                    { id: 'btree-vs-bplus', name: 'B-Tree vs B+ Tree differences', resources: [{ type: 'article', title: 'B-Tree vs B+', url: 'https://www.geeksforgeeks.org/difference-between-b-tree-and-b-tree/', source: 'GeeksForGeeks' }] }
                ]
            }
        ]
    },
    {
        id: '1.2',
        name: 'Advanced Graph Algorithms',
        groups: [
            {
                id: '1.2.1',
                name: 'Shortest Path Algorithms',
                tasks: [
                    { id: 'dijkstra-pq', name: "Dijkstra's: Priority queue implementation O(E log V)", resources: [{ type: 'youtube', title: "Dijkstra's Algorithm", url: 'https://www.youtube.com/watch?v=pSqmAO-m7Lk', source: 'WilliamFiset' }] },
                    { id: 'dijkstra-nonneg', name: "Dijkstra's: Non-negative edge weights requirement", resources: [{ type: 'article', title: 'Why Non-negative', url: 'https://www.geeksforgeeks.org/why-does-dijkstras-algorithm-fail-on-negative-weights/', source: 'GeeksForGeeks' }] },
                    { id: 'dijkstra-path', name: "Dijkstra's: Path reconstruction", resources: [{ type: 'youtube', title: 'Path Reconstruction', url: 'https://www.youtube.com/watch?v=pVfj6mxhdMw', source: 'WilliamFiset' }] },
                    { id: 'dijkstra-apps', name: "Dijkstra's: Applications (GPS, network routing)", resources: [{ type: 'article', title: 'Dijkstra Applications', url: 'https://www.geeksforgeeks.org/applications-of-dijkstras-shortest-path-algorithm/', source: 'GeeksForGeeks' }] },
                    { id: 'bellman-negative', name: 'Bellman-Ford: Handling negative edge weights', resources: [{ type: 'youtube', title: 'Bellman-Ford', url: 'https://www.youtube.com/watch?v=lyw4FaxrwHg', source: 'WilliamFiset' }] },
                    { id: 'bellman-cycle', name: 'Bellman-Ford: Negative cycle detection', resources: [{ type: 'article', title: 'Negative Cycle', url: 'https://www.geeksforgeeks.org/detect-negative-cycle-graph-bellman-ford/', source: 'GeeksForGeeks' }] },
                    { id: 'bellman-complexity', name: 'Bellman-Ford: O(VE) complexity', resources: [{ type: 'article', title: 'Bellman-Ford', url: 'https://www.geeksforgeeks.org/bellman-ford-algorithm-dp-23/', source: 'GeeksForGeeks' }] },
                    { id: 'floyd-all-pairs', name: 'Floyd-Warshall: All-pairs shortest paths', resources: [{ type: 'youtube', title: 'Floyd-Warshall', url: 'https://www.youtube.com/watch?v=4OQeCuLYj-4', source: 'WilliamFiset' }] },
                    { id: 'floyd-dp', name: 'Floyd-Warshall: O(V³) DP approach', resources: [{ type: 'article', title: 'Floyd-Warshall', url: 'https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/', source: 'GeeksForGeeks' }] },
                    { id: 'floyd-closure', name: 'Floyd-Warshall: Transitive closure', resources: [{ type: 'article', title: 'Transitive Closure', url: 'https://www.geeksforgeeks.org/transitive-closure-of-a-graph/', source: 'GeeksForGeeks' }] },
                    { id: 'lc-743', name: 'Network Delay Time', leetcodeNum: 743, difficulty: 'Medium', pattern: "Dijkstra's", resources: [{ type: 'leetcode', title: 'LeetCode #743', url: 'https://leetcode.com/problems/network-delay-time/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=EaphyqKU4PQ', source: 'NeetCode' }] },
                    { id: 'lc-787', name: 'Cheapest Flights Within K Stops', leetcodeNum: 787, difficulty: 'Medium', pattern: 'Bellman-Ford', resources: [{ type: 'leetcode', title: 'LeetCode #787', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=5eIK3zUdYmE', source: 'NeetCode' }] }
                ]
            },
            {
                id: '1.2.2',
                name: 'Minimum Spanning Tree',
                tasks: [
                    { id: 'prim-greedy', name: "Prim's: Greedy approach from arbitrary vertex", resources: [{ type: 'youtube', title: "Prim's Algorithm", url: 'https://www.youtube.com/watch?v=jsmMtJpPnhU', source: 'WilliamFiset' }] },
                    { id: 'prim-pq', name: "Prim's: Priority queue implementation", resources: [{ type: 'article', title: "Prim's MST", url: 'https://www.geeksforgeeks.org/prims-minimum-spanning-tree-mst-greedy-algo-5/', source: 'GeeksForGeeks' }] },
                    { id: 'prim-dense', name: "Prim's: Dense graph preference", resources: [{ type: 'article', title: 'When to use Prim', url: 'https://www.geeksforgeeks.org/difference-between-prims-and-kruskals-algorithm/', source: 'GeeksForGeeks' }] },
                    { id: 'kruskal-sort', name: "Kruskal's: Edge sorting approach", resources: [{ type: 'youtube', title: "Kruskal's Algorithm", url: 'https://www.youtube.com/watch?v=JZBQLXgSGfs', source: 'WilliamFiset' }] },
                    { id: 'kruskal-uf', name: "Kruskal's: Union-Find for cycle detection", resources: [{ type: 'article', title: "Kruskal's MST", url: 'https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/', source: 'GeeksForGeeks' }] },
                    { id: 'kruskal-sparse', name: "Kruskal's: Sparse graph preference", resources: [{ type: 'article', title: 'When to use Kruskal', url: 'https://www.geeksforgeeks.org/difference-between-prims-and-kruskals-algorithm/', source: 'GeeksForGeeks' }] },
                    { id: 'mst-network', name: 'MST Application: Network design', resources: [{ type: 'article', title: 'MST Applications', url: 'https://www.geeksforgeeks.org/applications-of-minimum-spanning-tree/', source: 'GeeksForGeeks' }] },
                    { id: 'mst-clustering', name: 'MST Application: Clustering algorithms', resources: [{ type: 'article', title: 'MST Clustering', url: 'https://www.geeksforgeeks.org/clustering-using-minimum-spanning-tree/', source: 'GeeksForGeeks' }] },
                    { id: 'mst-tsp', name: 'MST Application: Approximation for TSP', resources: [{ type: 'article', title: 'TSP Approximation', url: 'https://www.geeksforgeeks.org/travelling-salesman-problem-using-minimum-spanning-tree/', source: 'GeeksForGeeks' }] },
                    { id: 'lc-1584', name: 'Min Cost to Connect All Points', leetcodeNum: 1584, difficulty: 'Medium', pattern: 'MST', resources: [{ type: 'leetcode', title: 'LeetCode #1584', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=f7JOBJIC-NA', source: 'NeetCode' }] }
                ]
            },
            {
                id: '1.2.3',
                name: 'Advanced Graph Problems',
                tasks: [
                    { id: 'scc-kosaraju', name: 'Strongly Connected Components: Kosaraju', resources: [{ type: 'youtube', title: 'Kosaraju SCC', url: 'https://www.youtube.com/watch?v=RpgcYiky7uw', source: 'WilliamFiset' }] },
                    { id: 'scc-tarjan', name: 'Strongly Connected Components: Tarjan', resources: [{ type: 'youtube', title: 'Tarjan SCC', url: 'https://www.youtube.com/watch?v=TyWtx7q2D7Y', source: 'WilliamFiset' }] },
                    { id: 'articulation-points', name: 'Articulation points and bridges', resources: [{ type: 'youtube', title: 'Articulation Points', url: 'https://www.youtube.com/watch?v=2kREIkF9UAs', source: 'WilliamFiset' }] },
                    { id: 'bipartite-check', name: 'Bipartite graph checking', resources: [{ type: 'youtube', title: 'Bipartite Check', url: 'https://www.youtube.com/watch?v=GhjwOiJ4SqU', source: 'WilliamFiset' }] },
                    { id: 'graph-coloring', name: 'Graph coloring (basic)', resources: [{ type: 'article', title: 'Graph Coloring', url: 'https://www.geeksforgeeks.org/graph-coloring-applications/', source: 'GeeksForGeeks' }] },
                    { id: 'eulerian-paths', name: 'Eulerian and Hamiltonian paths', resources: [{ type: 'youtube', title: 'Eulerian Path', url: 'https://www.youtube.com/watch?v=xR4sGgwtR2I', source: 'WilliamFiset' }] },
                    { id: 'lc-785', name: 'Is Graph Bipartite?', leetcodeNum: 785, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #785', url: 'https://leetcode.com/problems/is-graph-bipartite/', source: 'LeetCode' }] }
                ]
            }
        ]
    },
    {
        id: '1.3',
        name: 'Advanced Dynamic Programming',
        groups: [
            {
                id: '1.3.1',
                name: 'Bitmask DP',
                tasks: [
                    { id: 'bitmask-state', name: 'State compression with bitmasks', resources: [{ type: 'youtube', title: 'Bitmask DP Intro', url: 'https://www.youtube.com/watch?v=rlTkd4yOQpE', source: 'Errichto' }] },
                    { id: 'bitmask-subset', name: 'Subset iteration using bits', resources: [{ type: 'article', title: 'Bitmask Subset', url: 'https://www.geeksforgeeks.org/iterating-over-all-subsets-of-any-set/', source: 'GeeksForGeeks' }] },
                    { id: 'bitmask-tsp', name: 'Traveling Salesman Problem (TSP)', resources: [{ type: 'youtube', title: 'TSP Bitmask DP', url: 'https://www.youtube.com/watch?v=Q4zHb-Swzro', source: 'WilliamFiset' }] },
                    { id: 'bitmask-assignment', name: 'Assignment problems', resources: [{ type: 'article', title: 'Assignment Problem', url: 'https://www.geeksforgeeks.org/assignment-problem-using-bitmask-dp/', source: 'GeeksForGeeks' }] },
                    { id: 'bitmask-note', name: 'Note: Suitable for n ≤ 20-25 elements', resources: [{ type: 'article', title: 'Bitmask DP', url: 'https://cp-algorithms.com/algebra/all-submasks.html', source: 'CP-Algorithms' }] }
                ]
            },
            {
                id: '1.3.2',
                name: 'Digit DP',
                tasks: [
                    { id: 'digit-counting', name: 'Counting numbers with digit constraints', resources: [{ type: 'youtube', title: 'Digit DP', url: 'https://www.youtube.com/watch?v=heUFId6Qd1A', source: 'Errichto' }] },
                    { id: 'digit-tight', name: 'Tight constraint handling', resources: [{ type: 'article', title: 'Digit DP Tight', url: 'https://www.geeksforgeeks.org/digit-dp-introduction/', source: 'GeeksForGeeks' }] },
                    { id: 'digit-range', name: 'Range queries [L, R] via f(R) - f(L-1)', resources: [{ type: 'article', title: 'Digit DP Range', url: 'https://codeforces.com/blog/entry/53960', source: 'Codeforces' }] },
                    { id: 'digit-sum', name: 'Digit sum problems', resources: [{ type: 'article', title: 'Digit Sum DP', url: 'https://www.geeksforgeeks.org/digit-dp-introduction/', source: 'GeeksForGeeks' }] }
                ]
            },
            {
                id: '1.3.3',
                name: 'Interval DP',
                tasks: [
                    { id: 'interval-state', name: 'dp[l][r] state definition', resources: [{ type: 'article', title: 'Interval DP', url: 'https://www.geeksforgeeks.org/interval-dp/', source: 'GeeksForGeeks' }] },
                    { id: 'interval-split', name: 'Interval splitting transitions', resources: [{ type: 'youtube', title: 'Interval DP Pattern', url: 'https://www.youtube.com/watch?v=_nCsPn7_OgI', source: 'Tushar Roy' }] },
                    { id: 'interval-matrix', name: 'Matrix chain multiplication', resources: [{ type: 'youtube', title: 'Matrix Chain', url: 'https://www.youtube.com/watch?v=prx1psByp7U', source: 'Abdul Bari' }] },
                    { id: 'interval-game', name: 'Optimal game strategies', resources: [{ type: 'article', title: 'Optimal Strategy', url: 'https://www.geeksforgeeks.org/optimal-strategy-for-a-game-dp-31/', source: 'GeeksForGeeks' }] },
                    { id: 'interval-palindrome', name: 'Palindrome partitioning', resources: [{ type: 'youtube', title: 'Palindrome Partition', url: 'https://www.youtube.com/watch?v=_H8V5hJUGd0', source: 'NeetCode' }] },
                    { id: 'lc-312', name: 'Burst Balloons', leetcodeNum: 312, difficulty: 'Hard', pattern: 'Interval DP', resources: [{ type: 'leetcode', title: 'LeetCode #312', url: 'https://leetcode.com/problems/burst-balloons/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=VFskby7lUbw', source: 'NeetCode' }] },
                    { id: 'lc-131', name: 'Palindrome Partitioning', leetcodeNum: 131, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #131', url: 'https://leetcode.com/problems/palindrome-partitioning/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=3jvWodd7ht0', source: 'NeetCode' }] }
                ]
            },
            {
                id: '1.3.4',
                name: 'Tree DP',
                tasks: [
                    { id: 'tree-dp-postorder', name: 'Post-order DFS for bottom-up computation', resources: [{ type: 'article', title: 'Tree DP', url: 'https://www.geeksforgeeks.org/dynamic-programming-trees-set-1/', source: 'GeeksForGeeks' }] },
                    { id: 'tree-dp-state', name: 'State at each node from children', resources: [{ type: 'youtube', title: 'Tree DP', url: 'https://www.youtube.com/watch?v=1anLVU6xJiI', source: 'Errichto' }] },
                    { id: 'tree-dp-reroot', name: 'Rerooting technique', resources: [{ type: 'article', title: 'Rerooting DP', url: 'https://codeforces.com/blog/entry/68571', source: 'Codeforces' }] },
                    { id: 'tree-dp-house-robber', name: 'House Robber III pattern', resources: [{ type: 'youtube', title: 'House Robber III', url: 'https://www.youtube.com/watch?v=nHR8ytpzz7c', source: 'NeetCode' }] },
                    { id: 'lc-337', name: 'House Robber III', leetcodeNum: 337, difficulty: 'Medium', pattern: 'Tree DP', resources: [{ type: 'leetcode', title: 'LeetCode #337', url: 'https://leetcode.com/problems/house-robber-iii/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=nHR8ytpzz7c', source: 'NeetCode' }] }
                ]
            },
            {
                id: '1.3.5',
                name: 'DP Optimization',
                tasks: [
                    { id: 'dp-opt-space', name: 'Space optimization (rolling array)', resources: [{ type: 'article', title: 'Space Optimization', url: 'https://www.geeksforgeeks.org/space-optimization-using-bit-manipulation/', source: 'GeeksForGeeks' }] },
                    { id: 'dp-opt-state', name: 'State reduction techniques', resources: [{ type: 'article', title: 'State Reduction', url: 'https://www.geeksforgeeks.org/bitmasking-and-dynamic-programming-set-1-count-ways-to-assign-unique-cap-to-every-person/', source: 'GeeksForGeeks' }] },
                    { id: 'dp-opt-dnc', name: 'Divide and conquer optimization (conceptual)', resources: [{ type: 'article', title: 'D&C Optimization', url: 'https://cp-algorithms.com/dynamic_programming/divide-and-conquer-dp.html', source: 'CP-Algorithms' }] },
                    { id: 'dp-opt-monotonic', name: 'Monotonic deque optimization', resources: [{ type: 'article', title: 'Monotonic Deque DP', url: 'https://www.geeksforgeeks.org/monotonic-stack/', source: 'GeeksForGeeks' }] }
                ]
            }
        ]
    },
    {
        id: '1.4',
        name: 'Advanced String Algorithms',
        groups: [
            {
                id: '1.4.1',
                name: 'Pattern Matching Algorithms',
                tasks: [
                    { id: 'kmp-failure', name: 'KMP Algorithm (failure function)', resources: [{ type: 'youtube', title: 'KMP Algorithm', url: 'https://www.youtube.com/watch?v=JoF0Z7nVSrA', source: 'NeetCode' }, { type: 'article', title: 'KMP Algorithm', url: 'https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/', source: 'GeeksForGeeks' }] },
                    { id: 'rabin-karp', name: 'Rabin-Karp (rolling hash)', resources: [{ type: 'youtube', title: 'Rabin-Karp', url: 'https://www.youtube.com/watch?v=qQ8vS2btsxI', source: 'Abdul Bari' }] },
                    { id: 'z-algorithm', name: 'Z-Algorithm', resources: [{ type: 'youtube', title: 'Z-Algorithm', url: 'https://www.youtube.com/watch?v=CpZh4eF8QBw', source: 'Tushar Roy' }] },
                    { id: 'lc-28-kmp', name: 'Find Index of First Occurrence (KMP)', leetcodeNum: 28, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #28', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/', source: 'LeetCode' }] }
                ]
            },
            {
                id: '1.4.2',
                name: 'Advanced String Structures',
                tasks: [
                    { id: 'suffix-array', name: 'Suffix arrays (conceptual)', resources: [{ type: 'youtube', title: 'Suffix Arrays', url: 'https://www.youtube.com/watch?v=zqKlL3ZpTqs', source: 'WilliamFiset' }] },
                    { id: 'lcp-array', name: 'Longest common prefix (LCP) array', resources: [{ type: 'article', title: 'LCP Array', url: 'https://www.geeksforgeeks.org/kasais-algorithm-for-construction-of-lcp-array-from-suffix-array/', source: 'GeeksForGeeks' }] },
                    { id: 'manacher', name: "Manacher's algorithm for palindromes", resources: [{ type: 'youtube', title: "Manacher's Algorithm", url: 'https://www.youtube.com/watch?v=nbTSfrEfo6M', source: 'Tushar Roy' }] },
                    { id: 'lc-5', name: 'Longest Palindromic Substring', leetcodeNum: 5, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #5', url: 'https://leetcode.com/problems/longest-palindromic-substring/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=XYQecbcd6_c', source: 'NeetCode' }] }
                ]
            }
        ]
    }
];

