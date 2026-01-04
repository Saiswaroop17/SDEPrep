// Claude's comprehensive syllabus data - directly from JSON files
// Hierarchy: Level → Category → Section → Subsection → Topics/Patterns

// Import JSON data
import sde1Data from './sde1.json'
import sde2Data from './sde2.json'
import taskMappings from './topic_tasks_mapping.json'

// Practice Task interface for LeetCode problems with resources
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
        refactoring_guru?: string;
    };
}

// Extended types for hierarchical data
export interface Topic {
    id: string;
    name: string;
    items: string[];
    tasks?: PracticeTask[];
}

export interface Section {
    id: string;
    name: string;
    topics: Topic[];
}

export interface Category {
    id: string;
    name: string;
    weight: string;
    sections: Section[];
}

export interface PreparationPhase {
    weeks: string;
    focus: string;
    activities?: string[];
    targetCount?: string;
}

export interface PreparationStrategy {
    phases: PreparationPhase[];
    problemDistribution?: {
        easy: string;
        medium: string;
        hard: string;
        totalTarget: string;
    };
}

export interface HierarchicalLevel {
    id: number;
    name: string;
    shortName: string;
    experience: string;
    color: string;
    gradient: string;
    overview: string;
    interviewExpectation?: string;
    preparationStrategy?: PreparationStrategy;
    categories: Category[];
}

// Helper to flatten subsection data into items array
const processSubsection = (subsection: any): string[] => {
    const items: string[] = []

    // Add direct topics
    if (subsection.topics) {
        items.push(...subsection.topics)
    }

    // Add patterns with their details
    if (subsection.patterns) {
        subsection.patterns.forEach((pattern: any) => {
            items.push(`📌 ${pattern.name}${pattern.details ? ` — ${pattern.details}` : ''}`)
            if (pattern.topics) {
                items.push(...pattern.topics.map((t: string) => `  → ${t}`))
            }
            if (pattern.applications) {
                items.push(...pattern.applications.map((a: string) => `  ✓ ${a}`))
            }
        })
    }

    // Add applications
    if (subsection.applications) {
        items.push('─── Applications ───')
        items.push(...subsection.applications)
    }

    // Add complexity note if present
    if (subsection.complexity_note) {
        items.push(`⚠️ ${subsection.complexity_note}`)
    }

    return items
}

// Helper to get practice tasks for a topic ID
const getTasksForTopic = (topicId: string, levelId: string): PracticeTask[] => {
    const mappings = (taskMappings as any).topicMappings
    // Check if level specific mapping exists
    const levelMappings = mappings[levelId] || {}
    const mapping = levelMappings[topicId]

    if (!mapping || !mapping.tasks) return []

    return mapping.tasks.map((task: any) => ({
        id: task.id,
        name: task.name,
        leetcodeNum: task.leetcodeNum,
        difficulty: task.difficulty as 'Easy' | 'Medium' | 'Hard',
        pattern: task.pattern,
        resources: task.resources || {}
    }))
}

// Helper to process a section into topics
const processSection = (section: any, levelId: string): Topic[] => {
    const topics: Topic[] = []

    if (section.subsections) {
        section.subsections.forEach((subsection: any) => {
            topics.push({
                id: subsection.id,
                name: subsection.title,
                items: processSubsection(subsection),
                tasks: getTasksForTopic(subsection.id, levelId)
            })
        })
    } else if (section.topics) {
        // Section has direct topics (no subsections)
        topics.push({
            id: section.id,
            name: section.title,
            items: section.topics,
            tasks: getTasksForTopic(section.id, levelId)
        })
    } else if (section.problems) {
        // Section has problems list
        topics.push({
            id: section.id,
            name: 'Problems',
            items: section.problems,
            tasks: getTasksForTopic(section.id, levelId)
        })
    } else if (section.principles) {
        // Section has principles list
        topics.push({
            id: section.id,
            name: 'Principles',
            items: section.principles,
            tasks: getTasksForTopic(section.id, levelId)
        })
    } else if (section.details) {
        // Section has details (e.g., STAR method)
        topics.push({
            id: section.id,
            name: section.title,
            items: [section.details],
            tasks: getTasksForTopic(section.id, levelId)
        })
    }

    return topics
}

// Transform JSON curriculum into hierarchical format
const transformCurriculumHierarchical = (data: any, levelId: string): Category[] => {
    const categories: Category[] = []

    data.curriculum.forEach((category: any, catIndex: number) => {
        // Extract category number and name
        const categoryMatch = category.category.match(/CATEGORY (\d+): (.+)/)
        const catNum = categoryMatch ? categoryMatch[1] : String(catIndex + 1)
        const catName = categoryMatch ? categoryMatch[2] : category.category

        const sections: Section[] = []

        category.sections.forEach((section: any) => {
            const topics = processSection(section, levelId)

            if (topics.length > 0) {
                sections.push({
                    id: section.id,
                    name: section.title,
                    topics: topics
                })
            }
        })

        if (sections.length > 0) {
            categories.push({
                id: `cat-${catNum}`,
                name: catName,
                weight: category.weight || '',
                sections: sections
            })
        }
    })

    return categories
}

// Extract preparation strategy from JSON
const extractPreparationStrategy = (data: any): PreparationStrategy | undefined => {
    const strategy = data.preparation_strategy
    if (!strategy) return undefined

    return {
        phases: strategy.phases?.map((phase: any) => ({
            weeks: phase.weeks,
            focus: phase.focus,
            activities: phase.activities,
            targetCount: phase.target_count
        })) || [],
        problemDistribution: strategy.problem_distribution ? {
            easy: strategy.problem_distribution.easy,
            medium: strategy.problem_distribution.medium,
            hard: strategy.problem_distribution.hard,
            totalTarget: strategy.problem_distribution.total_target
        } : undefined
    }
}

// Generate SDE-1 Level
const sde1Level: HierarchicalLevel = {
    id: 1,
    name: "SDE-1 (Entry Level / New Grad)",
    shortName: "SDE-1",
    experience: "0-2 years",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    overview: (sde1Data as any).overview || "Complete pattern-based syllabus for entry-level FAANG interviews.",
    preparationStrategy: extractPreparationStrategy(sde1Data),
    categories: transformCurriculumHierarchical(sde1Data, 'sde1')
}

// Generate SDE-2 Level
const sde2Level: HierarchicalLevel = {
    id: 2,
    name: "SDE-2 (Mid-Level Engineer)",
    shortName: "SDE-2",
    experience: "3-5 years",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
    overview: (sde2Data as any).overview || "Advanced pattern-based syllabus for mid-level FAANG interviews.",
    interviewExpectation: (sde2Data as any).interview_expectation,
    preparationStrategy: extractPreparationStrategy(sde2Data),
    categories: transformCurriculumHierarchical(sde2Data, 'sde2')
}

// Export the combined syllabus
export const claudeHierarchicalData: HierarchicalLevel[] = [sde1Level, sde2Level]

// Meta skills
export const claudeMetaSkills = {
    silentEliminators: [
        "Clear communication",
        "Structured thinking",
        "Explaining trade-offs",
        "Debugging under pressure",
        "Writing clean code",
        "Asking clarifying questions",
        "Time management in interviews"
    ]
}
