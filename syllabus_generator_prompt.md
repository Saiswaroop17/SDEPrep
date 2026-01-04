# FAANG Interview Syllabus Generator Prompt

> **Purpose**: Use this prompt with any capable LLM (Claude, GPT-4, Gemini) to generate deep, research-backed interview syllabi.

---

## THE PROMPT

```
# TASK: Create a Comprehensive FAANG Interview Syllabus for [LEVEL]

## ROLE
You are an expert software engineering interview coach. You will use web search tools and systematic chain-of-thought reasoning to create an exhaustive, research-backed interview syllabus.

## TARGET LEVEL
[SDE-1 | SDE-2 | SDE-3 | Staff+]

---

## MANDATORY PROCESS (Follow these steps IN ORDER)

### STEP 1: IDENTIFY MAIN CATEGORIES (Chain-of-Thought)
Think out loud:
- "For [LEVEL], what are the 5-8 major interview categories?"
- "What percentage weight does each category typically carry?"
- List them explicitly before proceeding.

**Use web search:** `"[LEVEL] FAANG interview topics categories breakdown 2024"`

---

### STEP 2: FOR EACH CATEGORY → FIND SECTIONS (Iterate with Search)
For EACH category identified in Step 1:

1. **Search:** `"[CATEGORY] interview topics [LEVEL] FAANG comprehensive list"`
2. **Think:** "What are the 3-6 major sections within [CATEGORY]?"
3. **Document** each section before moving to subtopics

Example chain:
- Category: "Data Structures & Algorithms"
- Search: `"data structures algorithms SDE-1 FAANG interview comprehensive"`
- Sections found: Arrays, Strings, Linked Lists, Trees, Graphs, DP, etc.

---

### STEP 3: FOR EACH SECTION → FIND SUBSECTIONS/PATTERNS (Deep Search)
For EACH section from Step 2:

1. **Search:** `"[SECTION] interview patterns techniques [LEVEL] exhaustive"`
2. **Think:** "What are the distinct patterns/techniques within [SECTION]?"
3. **List** 2-5 specific patterns or subsections

Example chain:
- Section: "Arrays & Strings"
- Search: `"array string interview patterns two pointer sliding window prefix sum"`
- Subsections found: Two Pointer, Sliding Window, Prefix Sum, Kadane's, etc.

---

### STEP 4: FOR EACH SUBSECTION → EXTRACT GRANULAR TOPICS (Targeted Search)
For EACH subsection from Step 3:

1. **Search:** `"[SUBSECTION] types variations interview problems explained"`
2. **Think:** "What are the specific variations and applications?"
3. **Extract** 3-8 granular topics with details

Example chain:
- Subsection: "Two Pointer Technique"
- Search: `"two pointer technique types opposite direction same direction interview"`
- Topics found:
  - Opposite Direction (Convergent): palindromes, container problems
  - Same Direction (Fast-Slow): remove duplicates, partition
  - Collision/Meeting Point: merge sorted arrays

---

### STEP 5: ADD APPLICATIONS & PROBLEMS (Validation Search)
For key patterns:

1. **Search:** `"[PATTERN] common interview problems LeetCode examples"`
2. **Add** 2-4 real problem applications
3. **Verify** completeness

---

### STEP 6: RESEARCH LEVEL-SPECIFIC EXPECTATIONS
**Search:** `"[LEVEL] interview what interviewers expect skills FAANG"`

Document:
- What's EXPECTED at this level
- What's NOT expected (boundaries)
- Key differentiators from adjacent levels

---

### STEP 7: COMPILE INTO STRUCTURED JSON
Only AFTER completing all searches, compile into this format:

```json
{
    "syllabus_title": "FAANG [LEVEL] - COMPLETE PATTERN-BASED SYLLABUS",
    "version": "2026.1",
    "overview": "[Research-backed description]",
    "interview_expectation": "[What interviewers look for]",
    "not_expected": ["[Topics beyond this level]"],
    "curriculum": [
        {
            "category": "CATEGORY N: [NAME]",
            "weight": "[X-Y]%",
            "sections": [
                {
                    "id": "N.M",
                    "title": "[SECTION]",
                    "subsections": [
                        {
                            "id": "N.M.K",
                            "title": "[SUBSECTION/PATTERN]",
                            "topics": ["granular topic 1", "granular topic 2"],
                            "patterns": [
                                {
                                    "name": "[PATTERN NAME]",
                                    "details": "[Explanation from research]",
                                    "applications": ["problem1", "problem2"]
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    "preparation_strategy": {
        "phases": [
            {"weeks": "1-4", "focus": "...", "target_count": "..."}
        ],
        "problem_distribution": {
            "easy": "X%",
            "medium": "Y%",
            "hard": "Z%"
        }
    },
    "resources": {
        "platforms": ["LeetCode", "..."],
        "books": ["..."]
    }
}
```

---

## CHAIN-OF-THOUGHT REQUIREMENTS

At each step, you MUST:
1. **State what you're searching for and why**
2. **Show your reasoning** after each search result
3. **Explicitly list findings** before moving to the next level
4. **Cross-reference** findings from multiple searches

Example thinking pattern:
```
"I need to find the subtopics for Hash Tables at SDE-1 level.
Searching: 'hash table interview topics collision resolution load factor'
From the search, I found:
- Collision resolution: Separate Chaining, Open Addressing (Linear Probing, Quadratic, Double Hashing)
- Load factor and rehashing
- Common problems: Two Sum, Group Anagrams
Now I'll add these as granular topics..."
```

---

## SEARCH STRATEGY GUIDELINES

| Depth Level | Search Query Pattern |
|-------------|---------------------|
| Categories | `"[LEVEL] interview categories breakdown weight"` |
| Sections | `"[CATEGORY] topics [LEVEL] interview comprehensive"` |
| Subsections | `"[SECTION] patterns techniques interview FAANG"` |
| Topics | `"[SUBSECTION] types variations subtopics explained"` |
| Problems | `"[PATTERN] common interview problems examples"` |

---

## LEVEL-SPECIFIC FOCUS AREAS

### SDE-1 (Entry Level, 0-2 years)
- **70-80%**: Data Structures & Algorithms (fundamentals, patterns)
- **10-15%**: OOP basics, coding best practices
- **5-10%**: CS fundamentals (OS, DB basics)
- **15-20%**: Behavioral (STAR method)
- **NOT EXPECTED**: System design, distributed systems

### SDE-2 (Mid-Level, 3-5 years)
- **50-60%**: Advanced DS&A (Tries, Segment Trees, advanced DP, graph algorithms)
- **20-25%**: System Design (components, HLD basics)
- **10-15%**: Low-Level Design (design patterns, LRU cache, rate limiter)
- **5-10%**: Concurrency (threads, locks, deadlocks)
- **15-20%**: Behavioral (ownership, cross-team work)

### SDE-3 (Senior, 6-10 years)
- **30-40%**: DS&A (complex problems, optimization)
- **40-50%**: System Design (end-to-end, distributed systems)
- **10-15%**: Architecture decisions, tech leadership
- **15-20%**: Behavioral (mentorship, ambiguity, influence)

### Staff+ (Principal, 10+ years)
- **20%**: DS&A (as needed)
- **50-60%**: Architecture & System Design (multi-system, org-wide)
- **20-30%**: Technical Leadership (vision, strategy, RFCs)
- **Behavioral**: Organization-level impact, cross-org influence

---

## QUALITY GATES (Check before finalizing)

- [ ] Used at least 10-15 web searches across different topics
- [ ] Each category has been researched independently
- [ ] Subsections have granular topics (not just names)
- [ ] Patterns include real-world applications
- [ ] Cross-validated findings from multiple sources
- [ ] Level-appropriate depth (not too shallow, not beyond scope)
- [ ] Weights add up to approximately 100%
- [ ] Preparation strategy is realistic for the level

---

Now begin with STEP 1 for [LEVEL]. Show your work at each step.
```

---

## HOW TO USE

1. **Copy the prompt above** (everything between the triple backticks)
2. **Replace `[LEVEL]`** with your target level:
   - `SDE-1 (Entry/New Grad, 0-2 years)`
   - `SDE-2 (Mid-Level, 3-5 years)`
   - `SDE-3 (Senior, 6-10 years)`
   - `Staff+ (Principal/Architect, 10+ years)`
3. **Paste into an LLM with web search capability** (Claude with tools, GPT-4 with browsing, Gemini, etc.)
4. **Let it run through all steps** - the chain-of-thought ensures depth

---

## EXPECTED OUTPUT

The LLM will produce:
- **10-15+ web searches** across different topics
- **Explicit reasoning** at each step
- **Hierarchical structure**: Categories → Sections → Subsections → Topics
- **JSON output** with complete syllabus
- **Pattern-based organization** (not just data structure lists)

---

## EXAMPLE SEARCHES THE LLM SHOULD MAKE

For SDE-2:
1. `"SDE-2 FAANG interview topics categories breakdown 2024"`
2. `"advanced data structures interview SDE-2 Trie Segment Tree"`
3. `"system design interview topics components SDE-2 mid level"`
4. `"load balancing algorithms interview round robin consistent hashing"`
5. `"caching strategies interview LRU LFU cache-aside write-through"`
6. `"database sharding interview topics horizontal partitioning"`
7. `"advanced dynamic programming patterns bitmask digit interval DP"`
8. `"low level design interview problems rate limiter message queue"`
9. `"concurrency multithreading interview producer consumer deadlock"`
10. `"design patterns interview singleton factory observer strategy"`

---

## VERSION HISTORY
- v1.0 (2026-01-04): Initial prompt with tool usage and chain-of-thought
