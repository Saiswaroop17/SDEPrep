import type { Category } from './types';

export const sde1Categories: Category[] = [
    {
        id: 'dsa',
        name: 'Data Structures & Algorithms',
        weight: '70-80%',
        icon: '🧮',
        sections: [
            {
                id: '1.1',
                name: 'Arrays & Strings',
                groups: [
                    {
                        id: '1.1.1',
                        name: 'Array Fundamentals',
                        tasks: [
                            { id: 'arr-ops', name: 'Array operations (access, insertion, deletion)', resources: [{ type: 'article', title: 'Array Operations', url: 'https://www.geeksforgeeks.org/array-data-structure/', source: 'GeeksForGeeks' }] },
                            { id: 'arr-mem', name: 'Memory layout and indexing', resources: [{ type: 'youtube', title: 'Array Memory Layout', url: 'https://www.youtube.com/watch?v=pmN9ExDf3yQ', source: 'mycodeschool' }] },
                            { id: 'arr-static-dynamic', name: 'Static vs Dynamic arrays', resources: [{ type: 'youtube', title: 'Static vs Dynamic Arrays', url: 'https://www.youtube.com/watch?v=PEnFFiQe1pM', source: 'CS Dojo' }] },
                            { id: 'arr-multi-dim', name: 'Multi-dimensional arrays', resources: [{ type: 'article', title: '2D Arrays', url: 'https://www.geeksforgeeks.org/multidimensional-arrays-in-java/', source: 'GeeksForGeeks' }] }
                        ]
                    },
                    {
                        id: '1.1.2',
                        name: 'Two Pointer Technique',
                        tasks: [
                            { id: 'tp-opposite', name: 'Opposite Direction (Convergent) - Moving from both ends', resources: [{ type: 'youtube', title: 'Two Pointers Pattern', url: 'https://www.youtube.com/watch?v=On03HWe2tZM', source: 'NeetCode' }] },
                            { id: 'tp-same', name: 'Same Direction (Fast-Slow) - Different speeds', resources: [{ type: 'article', title: 'Fast Slow Pointers', url: 'https://emre.me/coding-patterns/fast-slow-pointers/', source: 'Emre.me' }] },
                            { id: 'tp-collision', name: 'Collision/Meeting Point - Merging sorted arrays', resources: [{ type: 'youtube', title: 'Merge Sorted Arrays', url: 'https://www.youtube.com/watch?v=P1Ic85RarKY', source: 'NeetCode' }] },
                            { id: 'lc-125', name: 'Valid Palindrome', leetcodeNum: 125, difficulty: 'Easy', pattern: 'Opposite Direction', resources: [{ type: 'leetcode', title: 'LeetCode #125', url: 'https://leetcode.com/problems/valid-palindrome/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=jJXJ16kPFWg', source: 'NeetCode' }] },
                            { id: 'lc-167', name: 'Two Sum II', leetcodeNum: 167, difficulty: 'Medium', pattern: 'Opposite Direction', resources: [{ type: 'leetcode', title: 'LeetCode #167', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=cQ1Oz4ckceM', source: 'NeetCode' }] },
                            { id: 'lc-15', name: '3Sum', leetcodeNum: 15, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #15', url: 'https://leetcode.com/problems/3sum/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=jzZsG8n2R9A', source: 'NeetCode' }] },
                            { id: 'lc-11', name: 'Container With Most Water', leetcodeNum: 11, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #11', url: 'https://leetcode.com/problems/container-with-most-water/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=UuiTKBwPgAo', source: 'NeetCode' }] },
                            { id: 'lc-42', name: 'Trapping Rain Water', leetcodeNum: 42, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #42', url: 'https://leetcode.com/problems/trapping-rain-water/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=ZI2z5pq0TqA', source: 'NeetCode' }] },
                            { id: 'lc-26', name: 'Remove Duplicates from Sorted Array', leetcodeNum: 26, difficulty: 'Easy', pattern: 'Same Direction', resources: [{ type: 'leetcode', title: 'LeetCode #26', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/', source: 'LeetCode' }] }
                        ]
                    },
                    {
                        id: '1.1.3',
                        name: 'Sliding Window',
                        tasks: [
                            { id: 'sw-fixed', name: 'Fixed Size Window Pattern', resources: [{ type: 'youtube', title: 'Sliding Window Pattern', url: 'https://www.youtube.com/watch?v=MK-NZ4hN7rs', source: 'NeetCode' }] },
                            { id: 'sw-variable', name: 'Variable Size Window Pattern', resources: [{ type: 'article', title: 'Variable Sliding Window', url: 'https://emre.me/coding-patterns/sliding-window/', source: 'Emre.me' }] },
                            { id: 'sw-monotonic', name: 'Monotonic Sliding Window (Deque)', resources: [{ type: 'youtube', title: 'Monotonic Queue', url: 'https://www.youtube.com/watch?v=DfljaUwZsOk', source: 'NeetCode' }] },
                            { id: 'lc-121', name: 'Best Time to Buy and Sell Stock', leetcodeNum: 121, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #121', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=1pkOgXD63yU', source: 'NeetCode' }] },
                            { id: 'lc-3', name: 'Longest Substring Without Repeating Characters', leetcodeNum: 3, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #3', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=wiGpQwVHdE0', source: 'NeetCode' }] },
                            { id: 'lc-424', name: 'Longest Repeating Character Replacement', leetcodeNum: 424, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #424', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=gqXU1UyA8pk', source: 'NeetCode' }] },
                            { id: 'lc-76', name: 'Minimum Window Substring', leetcodeNum: 76, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #76', url: 'https://leetcode.com/problems/minimum-window-substring/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=jSto0O4AJbM', source: 'NeetCode' }] },
                            { id: 'lc-239', name: 'Sliding Window Maximum', leetcodeNum: 239, difficulty: 'Hard', pattern: 'Monotonic Deque', resources: [{ type: 'leetcode', title: 'LeetCode #239', url: 'https://leetcode.com/problems/sliding-window-maximum/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=DfljaUwZsOk', source: 'NeetCode' }] }
                        ]
                    },
                    {
                        id: '1.1.4',
                        name: 'Prefix Sum / Cumulative Sum',
                        tasks: [
                            { id: 'ps-1d', name: '1D Prefix Sum - Range query optimization', resources: [{ type: 'article', title: 'Prefix Sum Array', url: 'https://www.geeksforgeeks.org/prefix-sum-array-implementation-applications-competitive-programming/', source: 'GeeksForGeeks' }] },
                            { id: 'ps-hashmap', name: 'Prefix Sum with HashMap - Tracking running sums', resources: [{ type: 'youtube', title: 'Prefix Sum + HashMap', url: 'https://www.youtube.com/watch?v=fFVZt-6sgyo', source: 'NeetCode' }] },
                            { id: 'ps-modulo', name: 'Prefix Sum with Modulo Arithmetic', resources: [{ type: 'article', title: 'Subarray Divisible by K', url: 'https://www.geeksforgeeks.org/count-sub-arrays-sum-divisible-k/', source: 'GeeksForGeeks' }] },
                            { id: 'ps-2d', name: '2D Prefix Sum - Matrix rectangle queries', resources: [{ type: 'youtube', title: '2D Prefix Sum', url: 'https://www.youtube.com/watch?v=KE8MQuwE2yA', source: 'NeetCode' }] },
                            { id: 'lc-303', name: 'Range Sum Query - Immutable', leetcodeNum: 303, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #303', url: 'https://leetcode.com/problems/range-sum-query-immutable/', source: 'LeetCode' }] },
                            { id: 'lc-560', name: 'Subarray Sum Equals K', leetcodeNum: 560, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #560', url: 'https://leetcode.com/problems/subarray-sum-equals-k/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=fFVZt-6sgyo', source: 'NeetCode' }] },
                            { id: 'lc-304', name: 'Range Sum Query 2D - Immutable', leetcodeNum: 304, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #304', url: 'https://leetcode.com/problems/range-sum-query-2d-immutable/', source: 'LeetCode' }] }
                        ]
                    },
                    {
                        id: '1.1.5',
                        name: "Kadane's Algorithm & Variants",
                        tasks: [
                            { id: 'lc-53', name: 'Maximum Subarray (Classic Kadane)', leetcodeNum: 53, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #53', url: 'https://leetcode.com/problems/maximum-subarray/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=5WZl3MMT0Eg', source: 'NeetCode' }] },
                            { id: 'lc-152', name: 'Maximum Product Subarray', leetcodeNum: 152, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #152', url: 'https://leetcode.com/problems/maximum-product-subarray/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=lXVy6YWFcRM', source: 'NeetCode' }] },
                            { id: 'lc-918', name: 'Maximum Sum Circular Subarray', leetcodeNum: 918, difficulty: 'Medium', pattern: 'Circular Kadane', resources: [{ type: 'leetcode', title: 'LeetCode #918', url: 'https://leetcode.com/problems/maximum-sum-circular-subarray/', source: 'LeetCode' }] },
                            { id: 'kadane-deletion', name: 'Max Subarray with deletion/modification', resources: [{ type: 'article', title: 'Kadane Variants', url: 'https://www.geeksforgeeks.org/maximum-subarray-sum-using-divide-and-conquer-algorithm/', source: 'GeeksForGeeks' }] }
                        ]
                    },
                    {
                        id: '1.1.8',
                        name: 'String Pattern Matching',
                        tasks: [
                            { id: 'str-naive', name: 'Naive Pattern Search O(mn)', resources: [{ type: 'article', title: 'Naive Pattern Search', url: 'https://www.geeksforgeeks.org/naive-algorithm-for-pattern-searching/', source: 'GeeksForGeeks' }] },
                            { id: 'str-rolling-hash', name: 'Rolling Hash (Rabin-Karp concept)', resources: [{ type: 'youtube', title: 'Rabin-Karp Algorithm', url: 'https://www.youtube.com/watch?v=qQ8vS2btsxI', source: 'Abdul Bari' }, { type: 'article', title: 'Rabin-Karp', url: 'https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/', source: 'GeeksForGeeks' }] },
                            { id: 'str-kmp', name: 'KMP Algorithm (Failure function)', resources: [{ type: 'youtube', title: 'KMP Algorithm', url: 'https://www.youtube.com/watch?v=JoF0Z7nVSrA', source: 'NeetCode' }, { type: 'article', title: 'KMP Algorithm', url: 'https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/', source: 'GeeksForGeeks' }] },
                            { id: 'str-z', name: 'Z-Algorithm basics', resources: [{ type: 'youtube', title: 'Z-Algorithm', url: 'https://www.youtube.com/watch?v=CpZh4eF8QBw', source: 'Tushar Roy' }, { type: 'article', title: 'Z-Algorithm', url: 'https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/', source: 'GeeksForGeeks' }] },
                            { id: 'lc-28', name: 'Find Index of First Occurrence', leetcodeNum: 28, difficulty: 'Easy', pattern: 'String Matching', resources: [{ type: 'leetcode', title: 'LeetCode #28', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/', source: 'LeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.2',
                name: 'Linked Lists',
                groups: [
                    {
                        id: '1.2.1',
                        name: 'Linked List Basics',
                        tasks: [
                            { id: 'lc-206', name: 'Reverse Linked List', leetcodeNum: 206, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #206', url: 'https://leetcode.com/problems/reverse-linked-list/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=G0_I-ZF0S38', source: 'NeetCode' }] },
                            { id: 'lc-21', name: 'Merge Two Sorted Lists', leetcodeNum: 21, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #21', url: 'https://leetcode.com/problems/merge-two-sorted-lists/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=XIdigk956u0', source: 'NeetCode' }] },
                            { id: 'lc-143', name: 'Reorder List', leetcodeNum: 143, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #143', url: 'https://leetcode.com/problems/reorder-list/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=S5bfdUTrKLM', source: 'NeetCode' }] },
                            { id: 'lc-19', name: 'Remove Nth Node From End', leetcodeNum: 19, difficulty: 'Medium', pattern: 'Nth from end', resources: [{ type: 'leetcode', title: 'LeetCode #19', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=XVuQxVej3yM', source: 'NeetCode' }] }
                        ]
                    },
                    {
                        id: '1.2.3',
                        name: "Fast & Slow Pointer (Floyd's)",
                        tasks: [
                            { id: 'floyd-cycle', name: 'Cycle Detection - Find start, length, removal', resources: [{ type: 'youtube', title: 'Floyd Cycle Detection', url: 'https://www.youtube.com/watch?v=gBTe7lFR3vc', source: 'NeetCode' }] },
                            { id: 'floyd-middle', name: 'Finding Middle - Odd/even handling', resources: [{ type: 'article', title: 'Middle of Linked List', url: 'https://www.geeksforgeeks.org/write-a-c-function-to-print-the-middle-of-the-linked-list/', source: 'GeeksForGeeks' }] },
                            { id: 'lc-141', name: 'Linked List Cycle', leetcodeNum: 141, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #141', url: 'https://leetcode.com/problems/linked-list-cycle/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=gBTe7lFR3vc', source: 'NeetCode' }] },
                            { id: 'lc-142', name: 'Linked List Cycle II (Find start)', leetcodeNum: 142, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #142', url: 'https://leetcode.com/problems/linked-list-cycle-ii/', source: 'LeetCode' }] },
                            { id: 'lc-876', name: 'Middle of the Linked List', leetcodeNum: 876, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #876', url: 'https://leetcode.com/problems/middle-of-the-linked-list/', source: 'LeetCode' }] },
                            { id: 'lc-287', name: 'Find the Duplicate Number', leetcodeNum: 287, difficulty: 'Medium', pattern: "Floyd's Algorithm", resources: [{ type: 'leetcode', title: 'LeetCode #287', url: 'https://leetcode.com/problems/find-the-duplicate-number/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=wjYnzkAhcNk', source: 'NeetCode' }] }
                        ]
                    },
                    {
                        id: '1.2.4',
                        name: 'Reversal Patterns',
                        tasks: [
                            { id: 'rev-iterative', name: 'Iterative Reversal', resources: [{ type: 'youtube', title: 'Iterative Reversal', url: 'https://www.youtube.com/watch?v=G0_I-ZF0S38', source: 'NeetCode' }] },
                            { id: 'rev-recursive', name: 'Recursive Reversal', resources: [{ type: 'article', title: 'Recursive Reversal', url: 'https://www.geeksforgeeks.org/reverse-a-linked-list/', source: 'GeeksForGeeks' }] },
                            { id: 'rev-groups', name: 'Reverse in Groups (K-Group)', resources: [{ type: 'youtube', title: 'Reverse in K-Group', url: 'https://www.youtube.com/watch?v=1UOPsfP85V4', source: 'NeetCode' }] },
                            { id: 'rev-pairwise', name: 'Pairwise Swap', resources: [{ type: 'article', title: 'Pairwise Swap', url: 'https://www.geeksforgeeks.org/pairwise-swap-elements-of-a-given-linked-list/', source: 'GeeksForGeeks' }] },
                            { id: 'lc-25', name: 'Reverse Nodes in k-Group', leetcodeNum: 25, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #25', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=1UOPsfP85V4', source: 'NeetCode' }] },
                            { id: 'lc-92', name: 'Reverse Linked List II (Partial)', leetcodeNum: 92, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #92', url: 'https://leetcode.com/problems/reverse-linked-list-ii/', source: 'LeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.3',
                name: 'Stacks & Queues',
                groups: [
                    {
                        id: '1.3.2',
                        name: 'Stack Applications',
                        tasks: [
                            { id: 'stack-expr-infix', name: 'Expression Evaluation - Infix notation', resources: [{ type: 'article', title: 'Infix Evaluation', url: 'https://www.geeksforgeeks.org/expression-evaluation/', source: 'GeeksForGeeks' }] },
                            { id: 'stack-expr-prefix', name: 'Expression Evaluation - Prefix notation', resources: [{ type: 'article', title: 'Prefix Evaluation', url: 'https://www.geeksforgeeks.org/evaluation-prefix-expressions/', source: 'GeeksForGeeks' }] },
                            { id: 'stack-expr-postfix', name: 'Expression Evaluation - Postfix notation', resources: [{ type: 'youtube', title: 'Postfix Evaluation', url: 'https://www.youtube.com/watch?v=iu0082c4HDE', source: 'NeetCode' }] },
                            { id: 'stack-infix-postfix', name: 'Infix to Postfix Conversion', resources: [{ type: 'article', title: 'Infix to Postfix', url: 'https://www.geeksforgeeks.org/stack-set-2-infix-to-postfix/', source: 'GeeksForGeeks' }] },
                            { id: 'stack-paren-balance', name: 'Parentheses Balance & Validity', resources: [{ type: 'youtube', title: 'Valid Parentheses', url: 'https://www.youtube.com/watch?v=WTzjTskDFMg', source: 'NeetCode' }] },
                            { id: 'stack-paren-gen', name: 'Parentheses Generation', resources: [{ type: 'youtube', title: 'Generate Parentheses', url: 'https://www.youtube.com/watch?v=s9fokUqJ76A', source: 'NeetCode' }] },
                            { id: 'stack-monotonic', name: 'Monotonic Stack Pattern', resources: [{ type: 'youtube', title: 'Monotonic Stack', url: 'https://www.youtube.com/watch?v=cTBiBSnjO3c', source: 'NeetCode' }] },
                            { id: 'stack-nge', name: 'Next Greater Element Pattern', resources: [{ type: 'article', title: 'Next Greater Element', url: 'https://www.geeksforgeeks.org/next-greater-element/', source: 'GeeksForGeeks' }] },
                            { id: 'lc-20', name: 'Valid Parentheses', leetcodeNum: 20, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #20', url: 'https://leetcode.com/problems/valid-parentheses/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=WTzjTskDFMg', source: 'NeetCode' }] },
                            { id: 'lc-150', name: 'Evaluate Reverse Polish Notation', leetcodeNum: 150, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #150', url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=iu0082c4HDE', source: 'NeetCode' }] },
                            { id: 'lc-22', name: 'Generate Parentheses', leetcodeNum: 22, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #22', url: 'https://leetcode.com/problems/generate-parentheses/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=s9fokUqJ76A', source: 'NeetCode' }] },
                            { id: 'lc-739', name: 'Daily Temperatures', leetcodeNum: 739, difficulty: 'Medium', pattern: 'Monotonic Stack', resources: [{ type: 'leetcode', title: 'LeetCode #739', url: 'https://leetcode.com/problems/daily-temperatures/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=cTBiBSnjO3c', source: 'NeetCode' }] },
                            { id: 'lc-84', name: 'Largest Rectangle in Histogram', leetcodeNum: 84, difficulty: 'Hard', pattern: 'Monotonic Stack', resources: [{ type: 'leetcode', title: 'LeetCode #84', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=zx5Sw9130L0', source: 'NeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.4',
                name: 'Binary Search',
                groups: [
                    {
                        id: '1.4.1',
                        name: 'Binary Search Patterns',
                        tasks: [
                            { id: 'lc-704', name: 'Binary Search', leetcodeNum: 704, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #704', url: 'https://leetcode.com/problems/binary-search/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=s4DPM8ct1pI', source: 'NeetCode' }] },
                            { id: 'lc-74', name: 'Search a 2D Matrix', leetcodeNum: 74, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #74', url: 'https://leetcode.com/problems/search-a-2d-matrix/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=Ber2pi2C0j0', source: 'NeetCode' }] },
                            { id: 'lc-875', name: 'Koko Eating Bananas', leetcodeNum: 875, difficulty: 'Medium', pattern: 'Binary Search on Answer', resources: [{ type: 'leetcode', title: 'LeetCode #875', url: 'https://leetcode.com/problems/koko-eating-bananas/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=U2SozAs9RzA', source: 'NeetCode' }] },
                            { id: 'lc-153', name: 'Find Minimum in Rotated Sorted Array', leetcodeNum: 153, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #153', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=nIVW4P8b1VA', source: 'NeetCode' }] },
                            { id: 'lc-33', name: 'Search in Rotated Sorted Array', leetcodeNum: 33, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #33', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=U8XENwh8Oy8', source: 'NeetCode' }] },
                            { id: 'lc-4', name: 'Median of Two Sorted Arrays', leetcodeNum: 4, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #4', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=q6IEA26hvXc', source: 'NeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.5',
                name: 'Trees',
                groups: [
                    {
                        id: '1.5.3',
                        name: 'Tree Traversals (DFS)',
                        tasks: [
                            { id: 'tree-inorder-rec', name: 'Inorder - Recursive', resources: [{ type: 'article', title: 'Tree Traversals', url: 'https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/', source: 'GeeksForGeeks' }] },
                            { id: 'tree-inorder-iter', name: 'Inorder - Iterative', resources: [{ type: 'youtube', title: 'Iterative Inorder', url: 'https://www.youtube.com/watch?v=g_S5WuasWUE', source: 'NeetCode' }] },
                            { id: 'tree-morris', name: 'Morris Traversal O(1) space', resources: [{ type: 'youtube', title: 'Morris Traversal', url: 'https://www.youtube.com/watch?v=wGXB9OWhPTg', source: 'Tushar Roy' }, { type: 'article', title: 'Morris Traversal', url: 'https://www.geeksforgeeks.org/morris-traversal-for-preorder/', source: 'GeeksForGeeks' }] },
                            { id: 'tree-preorder-iter', name: 'Preorder - Iterative & Serialization', resources: [{ type: 'article', title: 'Iterative Preorder', url: 'https://www.geeksforgeeks.org/iterative-preorder-traversal/', source: 'GeeksForGeeks' }] },
                            { id: 'tree-postorder-iter', name: 'Postorder - Iterative & Deletion', resources: [{ type: 'article', title: 'Iterative Postorder', url: 'https://www.geeksforgeeks.org/iterative-postorder-traversal/', source: 'GeeksForGeeks' }] },
                            { id: 'lc-94', name: 'Binary Tree Inorder Traversal', leetcodeNum: 94, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #94', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/', source: 'LeetCode' }] },
                            { id: 'lc-102', name: 'Binary Tree Level Order Traversal', leetcodeNum: 102, difficulty: 'Medium', pattern: 'BFS', resources: [{ type: 'leetcode', title: 'LeetCode #102', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=6ZnyEApgFYg', source: 'NeetCode' }] },
                            { id: 'lc-104', name: 'Maximum Depth of Binary Tree', leetcodeNum: 104, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #104', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=hTM3phVI6YQ', source: 'NeetCode' }] },
                            { id: 'lc-226', name: 'Invert Binary Tree', leetcodeNum: 226, difficulty: 'Easy', resources: [{ type: 'leetcode', title: 'LeetCode #226', url: 'https://leetcode.com/problems/invert-binary-tree/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=OnSn2XEQ4MY', source: 'NeetCode' }] }
                        ]
                    },
                    {
                        id: '1.5.7',
                        name: 'Binary Search Tree (BST)',
                        tasks: [
                            { id: 'bst-invariant', name: 'BST Invariant - In-order sorted sequence', resources: [{ type: 'article', title: 'BST Properties', url: 'https://www.geeksforgeeks.org/binary-search-tree-data-structure/', source: 'GeeksForGeeks' }] },
                            { id: 'bst-search', name: 'BST Search Operation', resources: [{ type: 'article', title: 'BST Search', url: 'https://www.geeksforgeeks.org/binary-search-tree-set-1-search-and-insertion/', source: 'GeeksForGeeks' }] },
                            { id: 'bst-insert', name: 'BST Insertion Operation', resources: [{ type: 'youtube', title: 'BST Insert', url: 'https://www.youtube.com/watch?v=LFzAoJJt92M', source: 'NeetCode' }] },
                            { id: 'bst-delete', name: 'BST Deletion Operation', resources: [{ type: 'article', title: 'BST Delete', url: 'https://www.geeksforgeeks.org/binary-search-tree-set-2-delete/', source: 'GeeksForGeeks' }] },
                            { id: 'bst-validation', name: 'BST Validation', resources: [{ type: 'youtube', title: 'Validate BST', url: 'https://www.youtube.com/watch?v=s6ATEkipzow', source: 'NeetCode' }] },
                            { id: 'bst-construction', name: 'BST Construction from arrays/traversals', resources: [{ type: 'youtube', title: 'Construct BST from Preorder', url: 'https://www.youtube.com/watch?v=UmJT3j26t1I', source: 'NeetCode' }] },
                            { id: 'lc-98', name: 'Validate Binary Search Tree', leetcodeNum: 98, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #98', url: 'https://leetcode.com/problems/validate-binary-search-tree/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=s6ATEkipzow', source: 'NeetCode' }] },
                            { id: 'lc-230', name: 'Kth Smallest Element in a BST', leetcodeNum: 230, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #230', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=5LUXSvjmGCw', source: 'NeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.6',
                name: 'Heap / Priority Queue',
                groups: [
                    {
                        id: '1.6.1',
                        name: 'Heap Problems',
                        tasks: [
                            { id: 'lc-215', name: 'Kth Largest Element in an Array', leetcodeNum: 215, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #215', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=XEmy13g1Qxc', source: 'NeetCode' }] },
                            { id: 'lc-973', name: 'K Closest Points to Origin', leetcodeNum: 973, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #973', url: 'https://leetcode.com/problems/k-closest-points-to-origin/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=rI2EBUEMfTk', source: 'NeetCode' }] },
                            { id: 'lc-295', name: 'Find Median from Data Stream', leetcodeNum: 295, difficulty: 'Hard', pattern: 'Two Heaps', resources: [{ type: 'leetcode', title: 'LeetCode #295', url: 'https://leetcode.com/problems/find-median-from-data-stream/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=itmhHWaHupI', source: 'NeetCode' }] },
                            { id: 'lc-23', name: 'Merge K Sorted Lists', leetcodeNum: 23, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #23', url: 'https://leetcode.com/problems/merge-k-sorted-lists/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=q5a5OiGbT6Q', source: 'NeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.7',
                name: 'Graphs',
                groups: [
                    {
                        id: '1.7.1',
                        name: 'Graph Traversals',
                        tasks: [
                            { id: 'lc-200', name: 'Number of Islands', leetcodeNum: 200, difficulty: 'Medium', pattern: 'DFS/BFS Grid', resources: [{ type: 'leetcode', title: 'LeetCode #200', url: 'https://leetcode.com/problems/number-of-islands/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=pV2kpPD66nE', source: 'NeetCode' }] },
                            { id: 'lc-133', name: 'Clone Graph', leetcodeNum: 133, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #133', url: 'https://leetcode.com/problems/clone-graph/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=mQeF6bN8hMk', source: 'NeetCode' }] },
                            { id: 'lc-994', name: 'Rotting Oranges', leetcodeNum: 994, difficulty: 'Medium', pattern: 'Multi-source BFS', resources: [{ type: 'leetcode', title: 'LeetCode #994', url: 'https://leetcode.com/problems/rotting-oranges/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=y704fEOx0s0', source: 'NeetCode' }] }
                        ]
                    },
                    {
                        id: '1.7.5',
                        name: 'Topological Sort',
                        tasks: [
                            { id: 'topo-dfs', name: 'DFS-based Topological Sort (Post-order)', resources: [{ type: 'youtube', title: 'Topological Sort', url: 'https://www.youtube.com/watch?v=eL-KzMXSXXI', source: 'WilliamFiset' }, { type: 'article', title: 'Topological Sort DFS', url: 'https://www.geeksforgeeks.org/topological-sorting/', source: 'GeeksForGeeks' }] },
                            { id: 'topo-kahn', name: "Kahn's Algorithm (BFS, In-degree)", resources: [{ type: 'youtube', title: "Kahn's Algorithm", url: 'https://www.youtube.com/watch?v=cIBFEhD77b4', source: 'WilliamFiset' }, { type: 'article', title: "Kahn's Algorithm", url: 'https://www.geeksforgeeks.org/topological-sorting-indegree-based-solution/', source: 'GeeksForGeeks' }] },
                            { id: 'topo-apps', name: 'Applications: Dependency resolution, Course prerequisites', resources: [{ type: 'article', title: 'Topological Sort Applications', url: 'https://www.geeksforgeeks.org/topological-sorting/', source: 'GeeksForGeeks' }] },
                            { id: 'lc-207', name: 'Course Schedule', leetcodeNum: 207, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #207', url: 'https://leetcode.com/problems/course-schedule/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=EgI5nU9etnU', source: 'NeetCode' }] },
                            { id: 'lc-210', name: 'Course Schedule II', leetcodeNum: 210, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #210', url: 'https://leetcode.com/problems/course-schedule-ii/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=Akt3glAwyfY', source: 'NeetCode' }] }
                        ]
                    },
                    {
                        id: '1.7.9',
                        name: 'Union-Find (Disjoint Set)',
                        tasks: [
                            { id: 'uf-find', name: 'Find with Path Compression', resources: [{ type: 'youtube', title: 'Union Find', url: 'https://www.youtube.com/watch?v=ibjEGG7ylHk', source: 'WilliamFiset' }, { type: 'article', title: 'Path Compression', url: 'https://www.geeksforgeeks.org/union-find-algorithm-set-2-union-by-rank/', source: 'GeeksForGeeks' }] },
                            { id: 'uf-union', name: 'Union by Rank/Size', resources: [{ type: 'article', title: 'Union by Rank', url: 'https://www.geeksforgeeks.org/union-find-algorithm-set-2-union-by-rank/', source: 'GeeksForGeeks' }] },
                            { id: 'uf-connectivity', name: 'Application: Dynamic Connectivity', resources: [{ type: 'youtube', title: 'Dynamic Connectivity', url: 'https://www.youtube.com/watch?v=wU6udHRIkcc', source: 'WilliamFiset' }] },
                            { id: 'uf-cycle', name: 'Application: Cycle Detection in Undirected Graph', resources: [{ type: 'article', title: 'Cycle Detection with DSU', url: 'https://www.geeksforgeeks.org/detect-cycle-undirected-graph/', source: 'GeeksForGeeks' }] },
                            { id: 'lc-684', name: 'Redundant Connection', leetcodeNum: 684, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #684', url: 'https://leetcode.com/problems/redundant-connection/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=FXWRE67PLL0', source: 'NeetCode' }] },
                            { id: 'lc-323', name: 'Number of Connected Components', leetcodeNum: 323, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #323', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/', source: 'LeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.8',
                name: 'Backtracking',
                groups: [
                    {
                        id: '1.8.1',
                        name: 'Backtracking Problems',
                        tasks: [
                            { id: 'lc-78', name: 'Subsets', leetcodeNum: 78, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #78', url: 'https://leetcode.com/problems/subsets/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=REOH22Xwdkk', source: 'NeetCode' }] },
                            { id: 'lc-39', name: 'Combination Sum', leetcodeNum: 39, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #39', url: 'https://leetcode.com/problems/combination-sum/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=GBKI9VSKdGg', source: 'NeetCode' }] },
                            { id: 'lc-46', name: 'Permutations', leetcodeNum: 46, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #46', url: 'https://leetcode.com/problems/permutations/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=s7AvT7cGdSo', source: 'NeetCode' }] },
                            { id: 'lc-79', name: 'Word Search', leetcodeNum: 79, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #79', url: 'https://leetcode.com/problems/word-search/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=pfiQ_PS1g8E', source: 'NeetCode' }] },
                            { id: 'lc-51', name: 'N-Queens', leetcodeNum: 51, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #51', url: 'https://leetcode.com/problems/n-queens/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=Ph95IHmRp5M', source: 'NeetCode' }] }
                        ]
                    }
                ]
            },
            {
                id: '1.10',
                name: 'Dynamic Programming',
                groups: [
                    {
                        id: '1.10.3',
                        name: 'Knapsack Patterns',
                        tasks: [
                            { id: 'dp-01-knapsack', name: '0/1 Knapsack Pattern', resources: [{ type: 'youtube', title: '0/1 Knapsack', url: 'https://www.youtube.com/watch?v=8LusJS5-AGo', source: 'Abdul Bari' }, { type: 'article', title: '0/1 Knapsack', url: 'https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/', source: 'GeeksForGeeks' }] },
                            { id: 'dp-subset-sum', name: 'Subset Sum Problem', resources: [{ type: 'article', title: 'Subset Sum', url: 'https://www.geeksforgeeks.org/subset-sum-problem-dp-25/', source: 'GeeksForGeeks' }] },
                            { id: 'dp-target-sum', name: 'Target Sum Problem', resources: [{ type: 'youtube', title: 'Target Sum', url: 'https://www.youtube.com/watch?v=g0npyaQtAQM', source: 'NeetCode' }] },
                            { id: 'dp-unbounded', name: 'Unbounded Knapsack Pattern', resources: [{ type: 'article', title: 'Unbounded Knapsack', url: 'https://www.geeksforgeeks.org/unbounded-knapsack-repetition-items-allowed/', source: 'GeeksForGeeks' }] },
                            { id: 'dp-rod-cutting', name: 'Rod Cutting Problem', resources: [{ type: 'youtube', title: 'Rod Cutting', url: 'https://www.youtube.com/watch?v=IRwVmTmN6go', source: 'Abdul Bari' }] },
                            { id: 'lc-416', name: 'Partition Equal Subset Sum', leetcodeNum: 416, difficulty: 'Medium', pattern: '0/1 Knapsack', resources: [{ type: 'leetcode', title: 'LeetCode #416', url: 'https://leetcode.com/problems/partition-equal-subset-sum/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=IsvocB5BJhw', source: 'NeetCode' }] },
                            { id: 'lc-322', name: 'Coin Change', leetcodeNum: 322, difficulty: 'Medium', pattern: 'Unbounded Knapsack', resources: [{ type: 'leetcode', title: 'LeetCode #322', url: 'https://leetcode.com/problems/coin-change/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=H9bfqozjoqs', source: 'NeetCode' }] }
                        ]
                    },
                    {
                        id: '1.10.5',
                        name: 'LIS Pattern',
                        tasks: [
                            { id: 'lis-n2', name: 'LIS O(n²) approach', resources: [{ type: 'article', title: 'LIS O(n²)', url: 'https://www.geeksforgeeks.org/longest-increasing-subsequence-dp-3/', source: 'GeeksForGeeks' }] },
                            { id: 'lis-nlogn', name: 'LIS O(n log n) with Binary Search', resources: [{ type: 'youtube', title: 'LIS O(n log n)', url: 'https://www.youtube.com/watch?v=on2hvxBXJH4', source: 'Tushar Roy' }] },
                            { id: 'lis-russian-doll', name: 'Russian Doll Envelopes', resources: [{ type: 'youtube', title: 'Russian Doll Envelopes', url: 'https://www.youtube.com/watch?v=FLbqgyJ-70I', source: 'NeetCode' }] },
                            { id: 'lc-300', name: 'Longest Increasing Subsequence', leetcodeNum: 300, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #300', url: 'https://leetcode.com/problems/longest-increasing-subsequence/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=cjWnW0hdF1Y', source: 'NeetCode' }] },
                            { id: 'lc-354', name: 'Russian Doll Envelopes', leetcodeNum: 354, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #354', url: 'https://leetcode.com/problems/russian-doll-envelopes/', source: 'LeetCode' }] }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'sysdesign',
        name: 'System Design & OOP',
        weight: '10-15%',
        icon: '🏗️',
        sections: [
            {
                id: '2.1',
                name: 'Object-Oriented Programming',
                groups: [
                    {
                        id: '2.1.1',
                        name: 'Four Pillars of OOP',
                        tasks: [
                            { id: 'oop-encapsulation', name: 'Encapsulation', resources: [{ type: 'youtube', title: 'OOP Encapsulation', url: 'https://www.youtube.com/watch?v=pTB0EiLXUC8', source: 'Programming with Mosh' }, { type: 'article', title: 'Encapsulation', url: 'https://www.geeksforgeeks.org/encapsulation-in-java/', source: 'GeeksForGeeks' }] },
                            { id: 'oop-abstraction', name: 'Abstraction', resources: [{ type: 'article', title: 'Abstraction', url: 'https://www.geeksforgeeks.org/abstraction-in-java-2/', source: 'GeeksForGeeks' }] },
                            { id: 'oop-inheritance', name: 'Inheritance', resources: [{ type: 'article', title: 'Inheritance', url: 'https://www.geeksforgeeks.org/inheritance-in-java/', source: 'GeeksForGeeks' }] },
                            { id: 'oop-polymorphism', name: 'Polymorphism', resources: [{ type: 'article', title: 'Polymorphism', url: 'https://www.geeksforgeeks.org/polymorphism-in-java/', source: 'GeeksForGeeks' }] }
                        ]
                    },
                    {
                        id: '2.1.2',
                        name: 'SOLID Principles',
                        tasks: [
                            { id: 'solid-s', name: 'S - Single Responsibility Principle', resources: [{ type: 'guide', title: 'SOLID Principles', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                            { id: 'solid-o', name: 'O - Open-Closed Principle', resources: [{ type: 'guide', title: 'SOLID Principles', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                            { id: 'solid-l', name: 'L - Liskov Substitution Principle', resources: [{ type: 'guide', title: 'SOLID Principles', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                            { id: 'solid-i', name: 'I - Interface Segregation Principle', resources: [{ type: 'guide', title: 'SOLID Principles', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                            { id: 'solid-d', name: 'D - Dependency Inversion Principle', resources: [{ type: 'guide', title: 'SOLID Principles', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] }
                        ]
                    },
                    {
                        id: '2.1.3',
                        name: 'Design Patterns',
                        tasks: [
                            { id: 'dp-singleton', name: 'Singleton Pattern', resources: [{ type: 'guide', title: 'Singleton', url: 'https://refactoring.guru/design-patterns/singleton', source: 'Refactoring Guru' }] },
                            { id: 'dp-factory', name: 'Factory Pattern', resources: [{ type: 'guide', title: 'Factory Method', url: 'https://refactoring.guru/design-patterns/factory-method', source: 'Refactoring Guru' }] },
                            { id: 'dp-builder', name: 'Builder Pattern', resources: [{ type: 'guide', title: 'Builder', url: 'https://refactoring.guru/design-patterns/builder', source: 'Refactoring Guru' }] },
                            { id: 'dp-observer', name: 'Observer Pattern', resources: [{ type: 'guide', title: 'Observer', url: 'https://refactoring.guru/design-patterns/observer', source: 'Refactoring Guru' }] },
                            { id: 'dp-strategy', name: 'Strategy Pattern', resources: [{ type: 'guide', title: 'Strategy', url: 'https://refactoring.guru/design-patterns/strategy', source: 'Refactoring Guru' }] }
                        ]
                    }
                ]
            },
            {
                id: '2.2',
                name: 'Low-Level Design (LLD)',
                groups: [
                    {
                        id: '2.2.1',
                        name: 'LLD Fundamentals',
                        tasks: [
                            { id: 'lld-class-design', name: 'Class Design Principles', resources: [{ type: 'youtube', title: 'Class Design', url: 'https://www.youtube.com/watch?v=tVRyb4HaHgw', source: 'Concept && Coding' }, { type: 'article', title: 'Class Design', url: 'https://www.geeksforgeeks.org/class-diagram/', source: 'GeeksForGeeks' }] },
                            { id: 'lld-uml', name: 'UML Diagrams - Class, Sequence, Use Case', resources: [{ type: 'youtube', title: 'UML Diagrams', url: 'https://www.youtube.com/watch?v=UI6lqHOVHic', source: 'FreeCodeCamp' }, { type: 'article', title: 'UML Tutorial', url: 'https://www.geeksforgeeks.org/unified-modeling-language-uml-introduction/', source: 'GeeksForGeeks' }] },
                            { id: 'lld-class-relationships', name: 'Class Relationships (Association, Aggregation, Composition)', resources: [{ type: 'article', title: 'UML Relationships', url: 'https://www.geeksforgeeks.org/association-composition-aggregation-java/', source: 'GeeksForGeeks' }] }
                        ]
                    },
                    {
                        id: '2.2.2',
                        name: 'LLD Problem Sets',
                        tasks: [
                            { id: 'lld-parking-lot', name: 'Design Parking Lot', difficulty: 'Medium', resources: [{ type: 'youtube', title: 'Parking Lot LLD', url: 'https://www.youtube.com/watch?v=tVRyb4HaHgw', source: 'Concept && Coding' }] },
                            { id: 'lld-elevator', name: 'Design Elevator System', difficulty: 'Hard', resources: [{ type: 'youtube', title: 'Elevator System LLD', url: 'https://www.youtube.com/watch?v=siqiJAJWUVg', source: 'Concept && Coding' }] },
                            { id: 'lld-vending', name: 'Design Vending Machine', difficulty: 'Medium', resources: [{ type: 'youtube', title: 'Vending Machine LLD', url: 'https://www.youtube.com/watch?v=D0kDMUgo27c', source: 'Concept && Coding' }] }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'csfund',
        name: 'CS Fundamentals',
        weight: '5-10%',
        icon: '💻',
        sections: [
            {
                id: '3.1',
                name: 'Operating Systems',
                groups: [
                    {
                        id: '3.1.1',
                        name: 'OS Concepts',
                        tasks: [
                            { id: 'os-process-thread', name: 'Process vs Thread', resources: [{ type: 'youtube', title: 'Process vs Thread', url: 'https://www.youtube.com/watch?v=4rLW7zg21gI', source: 'Jacob Sorber' }, { type: 'article', title: 'Process vs Thread', url: 'https://www.geeksforgeeks.org/difference-between-process-and-thread/', source: 'GeeksForGeeks' }] },
                            { id: 'os-mutex', name: 'Mutex - Mutual Exclusion', resources: [{ type: 'youtube', title: 'Mutex Explained', url: 'https://www.youtube.com/watch?v=DvF3AsTglUU', source: 'Jacob Sorber' }] },
                            { id: 'os-semaphore', name: 'Semaphores (Binary, Counting)', resources: [{ type: 'article', title: 'Semaphores', url: 'https://www.geeksforgeeks.org/semaphores-in-process-synchronization/', source: 'GeeksForGeeks' }] },
                            { id: 'os-deadlock', name: 'Deadlock - Conditions & Prevention', resources: [{ type: 'youtube', title: 'Deadlock Explained', url: 'https://www.youtube.com/watch?v=oEbXlbmqoXk', source: 'Neso Academy' }, { type: 'article', title: 'Deadlock', url: 'https://www.geeksforgeeks.org/introduction-of-deadlock-in-operating-system/', source: 'GeeksForGeeks' }] },
                            { id: 'os-paging', name: 'Paging', resources: [{ type: 'article', title: 'Paging', url: 'https://www.geeksforgeeks.org/paging-in-operating-system/', source: 'GeeksForGeeks' }] },
                            { id: 'os-virtual-memory', name: 'Virtual Memory', resources: [{ type: 'youtube', title: 'Virtual Memory', url: 'https://www.youtube.com/watch?v=5lFnKYCZT5o', source: 'Computerphile' }] },
                            { id: 'os-stack-heap', name: 'Stack vs Heap Memory', resources: [{ type: 'youtube', title: 'Stack vs Heap', url: 'https://www.youtube.com/watch?v=_8-ht2AKyH4', source: 'mycodeschool' }] }
                        ]
                    }
                ]
            },
            {
                id: '3.3',
                name: 'Database Management Systems',
                groups: [
                    {
                        id: '3.3.1',
                        name: 'DBMS Concepts',
                        tasks: [
                            { id: 'db-joins', name: 'SQL Joins (INNER, LEFT, RIGHT, FULL)', resources: [{ type: 'youtube', title: 'SQL Joins', url: 'https://www.youtube.com/watch?v=9yeOJ0ZMUYw', source: 'Fireship' }, { type: 'article', title: 'SQL Joins', url: 'https://www.w3schools.com/sql/sql_join.asp', source: 'W3Schools' }] },
                            { id: 'db-aggregates', name: 'SQL Aggregates (COUNT, SUM, AVG, GROUP BY)', resources: [{ type: 'article', title: 'SQL Aggregates', url: 'https://www.w3schools.com/sql/sql_count_avg_sum.asp', source: 'W3Schools' }] },
                            { id: 'db-subqueries', name: 'SQL Subqueries', resources: [{ type: 'article', title: 'Subqueries', url: 'https://www.geeksforgeeks.org/sql-subquery/', source: 'GeeksForGeeks' }] },
                            { id: 'db-1nf', name: 'Normalization - 1NF', resources: [{ type: 'youtube', title: 'Database Normalization', url: 'https://www.youtube.com/watch?v=GFQaEYEc8_8', source: 'Decomplexify' }] },
                            { id: 'db-2nf', name: 'Normalization - 2NF', resources: [{ type: 'article', title: '2NF', url: 'https://www.geeksforgeeks.org/second-normal-form-2nf/', source: 'GeeksForGeeks' }] },
                            { id: 'db-3nf', name: 'Normalization - 3NF', resources: [{ type: 'article', title: '3NF', url: 'https://www.geeksforgeeks.org/third-normal-form-3nf/', source: 'GeeksForGeeks' }] },
                            { id: 'db-acid', name: 'ACID Properties', resources: [{ type: 'youtube', title: 'ACID Explained', url: 'https://www.youtube.com/watch?v=yaQ5YMWkxq4', source: 'Hussein Nasser' }] },
                            { id: 'db-indexing', name: 'Indexing (B-trees)', resources: [{ type: 'youtube', title: 'Database Indexing', url: 'https://www.youtube.com/watch?v=-qNSXK7s7_w', source: 'Hussein Nasser' }] }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'behavioral',
        name: 'Behavioral & Soft Skills',
        weight: '15-20%',
        icon: '🎯',
        sections: [
            {
                id: '5.1',
                name: 'STAR Method',
                groups: [
                    {
                        id: '5.1.1',
                        name: 'STAR Framework',
                        tasks: [
                            { id: 'star-situation', name: 'S - Situation: Set the context', resources: [{ type: 'youtube', title: 'STAR Method', url: 'https://www.youtube.com/watch?v=0nN7Q7DrI6Q', source: 'Indeed' }] },
                            { id: 'star-task', name: 'T - Task: Your responsibility', resources: [{ type: 'article', title: 'STAR Method', url: 'https://www.themuse.com/advice/star-interview-method', source: 'The Muse' }] },
                            { id: 'star-action', name: 'A - Action: What YOU did', resources: [{ type: 'youtube', title: 'Action in STAR', url: 'https://www.youtube.com/watch?v=0nN7Q7DrI6Q', source: 'Indeed' }] },
                            { id: 'star-result', name: 'R - Result: Quantifiable outcomes', resources: [{ type: 'article', title: 'STAR Results', url: 'https://www.themuse.com/advice/star-interview-method', source: 'The Muse' }] }
                        ]
                    }
                ]
            },
            {
                id: '5.3',
                name: 'Company-Specific Principles',
                groups: [
                    {
                        id: '5.3.1',
                        name: 'Amazon Leadership Principles',
                        tasks: [
                            { id: 'lp-customer-obsession', name: 'Customer Obsession', resources: [{ type: 'youtube', title: 'Amazon LP: Customer Obsession', url: 'https://www.youtube.com/watch?v=CpcxVE5JIX4', source: 'Dan Croitor' }] },
                            { id: 'lp-ownership', name: 'Ownership', resources: [{ type: 'youtube', title: 'Amazon LP: Ownership', url: 'https://www.youtube.com/watch?v=tjqs6rPqfCQ', source: 'Dan Croitor' }] },
                            { id: 'lp-dive-deep', name: 'Dive Deep', resources: [{ type: 'youtube', title: 'Amazon LP: Dive Deep', url: 'https://www.youtube.com/watch?v=fqZXydTBpzg', source: 'Dan Croitor' }] },
                            { id: 'lp-deliver-results', name: 'Deliver Results', resources: [{ type: 'youtube', title: 'Amazon LP: Deliver Results', url: 'https://www.youtube.com/watch?v=G6KDLglx0Tc', source: 'Dan Croitor' }] }
                        ]
                    },
                    {
                        id: '5.3.2',
                        name: 'Other Companies',
                        tasks: [
                            { id: 'google-googleyness', name: 'Google - Googleyness', resources: [{ type: 'article', title: 'Googleyness', url: 'https://www.levels.fyi/blog/what-is-googleyness.html', source: 'Levels.fyi' }] },
                            { id: 'meta-move-fast', name: 'Meta - Move Fast, Focus on Impact', resources: [{ type: 'article', title: 'Meta Values', url: 'https://www.metacareers.com/life/company-culture', source: 'Meta Careers' }] }
                        ]
                    }
                ]
            }
        ]
    }
];
