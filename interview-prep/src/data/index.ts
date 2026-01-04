import type { Level } from './types';
import { sde1Categories } from './sde1Tasks';
import { sde2Categories } from './sde2Tasks';

export const levels: Level[] = [
    {
        id: 1,
        name: 'SDE-1 (Entry Level)',
        shortName: 'SDE-1',
        experience: '0-2 years',
        color: '#10b981',
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        overview: 'Foundation building with focus on DSA mastery (70-80%). Strong problem-solving with medium difficulty focus.',
        categories: sde1Categories
    },
    {
        id: 2,
        name: 'SDE-2 (Mid Level)',
        shortName: 'SDE-2',
        experience: '3-5 years',
        color: '#3b82f6',
        gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        overview: 'Advanced algorithms, System Design (20-25%), LLD, and production-grade thinking. Medium/Hard problems.',
        interviewExpectation: 'Can you solve complex problems, design components, and write production-grade logic?',
        categories: sde2Categories
    }
];

export const metaSkills = [
    { name: 'Time & Space Complexity Analysis', description: 'Master Big-O notation and trade-offs' },
    { name: 'Problem-Solving Patterns', description: 'Recognize and apply common algorithmic patterns' },
    { name: 'Code Quality', description: 'Write clean, readable, and maintainable code' },
    { name: 'Communication', description: 'Explain your thought process clearly' },
    { name: 'Testing Mindset', description: 'Think about edge cases and test your solutions' }
];

export * from './types';
