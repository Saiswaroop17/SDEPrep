import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check, BookOpen } from 'lucide-react'

interface CrossLevelSkillsProps {
    skills: {
        problemSolving: string[]
        codingBestPractices: string[]
        interviewPreparation: string[]
    }
    completed: Set<string>
    onToggle: (id: string) => void
}

const skillGroups = [
    { key: 'problemSolving', title: 'Problem-Solving Approach', color: '#6366f1' },
    { key: 'codingBestPractices', title: 'Coding Best Practices', color: '#14b8a6' },
    { key: 'interviewPreparation', title: 'Interview-Specific Preparation', color: '#f43f5e' },
]

export default function CrossLevelSkills({ skills, completed, onToggle }: CrossLevelSkillsProps) {
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <motion.section
            className="cross-level-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
        >
            <button
                className="cross-level-header"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="cross-header-left">
                    <BookOpen className="cross-icon" />
                    <div>
                        <h3>Cross-Level Skills</h3>
                        <p>Essential skills for all experience levels</p>
                    </div>
                </div>
                <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="chevron-icon"
                >
                    <ChevronDown />
                </motion.div>
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        className="cross-level-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="skill-groups-grid">
                            {skillGroups.map(({ key, title, color }) => (
                                <div key={key} className="skill-group-card">
                                    <h4 style={{ color }}>{title}</h4>
                                    <ul className="skill-items">
                                        {skills[key as keyof typeof skills].map((skill, index) => {
                                            const itemId = `cross-${key}-${index}`
                                            const isCompleted = completed.has(itemId)

                                            return (
                                                <li key={itemId} className={`skill-item ${isCompleted ? 'completed' : ''}`}>
                                                    <label className="skill-label">
                                                        <input
                                                            type="checkbox"
                                                            checked={isCompleted}
                                                            onChange={() => onToggle(itemId)}
                                                            className="skill-checkbox"
                                                        />
                                                        <span className="custom-checkbox" style={{ borderColor: color }}>
                                                            {isCompleted && <Check className="check-icon" style={{ color }} />}
                                                        </span>
                                                        <span className="skill-text">{skill}</span>
                                                    </label>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    )
}
