export interface Resource {
    type: 'leetcode' | 'youtube' | 'article' | 'book' | 'guide' | 'bytebytego' | 'ddia';
    title: string;
    url: string;
    source?: string;
}

export interface Task {
    id: string;
    name: string;
    leetcodeNum?: number;
    difficulty?: 'Easy' | 'Medium' | 'Hard';
    pattern?: string;
    resources: Resource[];
}

export interface TaskGroup {
    id: string;
    name: string;
    tasks: Task[];
}

export interface Section {
    id: string;
    name: string;
    groups: TaskGroup[];
}

export interface Category {
    id: string;
    name: string;
    weight?: string;
    icon?: string;
    sections: Section[];
}

export interface Level {
    id: number;
    name: string;
    shortName: string;
    experience: string;
    color: string;
    gradient: string;
    overview: string;
    interviewExpectation?: string;
    categories: Category[];
}

export interface PreparationStrategy {
    phases: {
        weeks: string;
        focus: string;
        activities?: string[];
        target_count?: string;
    }[];
    problem_distribution: {
        easy: string;
        medium: string;
        hard: string;
        total_target: string;
    };
}
