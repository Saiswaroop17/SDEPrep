import type { Category } from './types';
import { sde2DsaSections } from './sde2-dsa';
import { sde2SystemSections, sde2LldSections, sde2ConcurrencySections, sde2CsFundSections, sde2BehavioralSections } from './sde2-system';

export const sde2Categories: Category[] = [
    {
        id: 'advanced-dsa',
        name: 'Advanced Data Structures & Algorithms',
        weight: '50-60%',
        icon: '🧮',
        sections: sde2DsaSections
    },
    {
        id: 'system-design',
        name: 'System Design',
        weight: '20-25%',
        icon: '🏛️',
        sections: sde2SystemSections
    },
    {
        id: 'lld',
        name: 'Low-Level Design (LLD)',
        weight: '10-15%',
        icon: '🔧',
        sections: sde2LldSections
    },
    {
        id: 'concurrency',
        name: 'Concurrency & Multithreading',
        weight: '5-10%',
        icon: '⚡',
        sections: sde2ConcurrencySections
    },
    {
        id: 'cs-fundamentals',
        name: 'Computer Science Fundamentals',
        weight: '5-10%',
        icon: '💻',
        sections: sde2CsFundSections
    },
    {
        id: 'behavioral',
        name: 'Behavioral & Leadership',
        weight: '15-20%',
        icon: '🎯',
        sections: sde2BehavioralSections
    }
];
