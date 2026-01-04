import { motion } from 'framer-motion'
import type { Level } from '../data/syllabus'

interface LevelSelectorProps {
    levels: Level[]
    selectedLevel: number
    onSelectLevel: (id: number) => void
}

export default function LevelSelector({ levels, selectedLevel, onSelectLevel }: LevelSelectorProps) {
    return (
        <nav className="level-selector">
            <div className="level-tabs">
                {levels.map((level) => (
                    <button
                        key={level.id}
                        className={`level-tab ${selectedLevel === level.id ? 'active' : ''}`}
                        onClick={() => onSelectLevel(level.id)}
                        style={{
                            '--level-color': level.color,
                            '--level-gradient': level.gradient,
                        } as React.CSSProperties}
                    >
                        <span className="level-number">Level {level.id}</span>
                        <span className="level-name">{level.shortName}</span>
                        <span className="level-exp">{level.experience}</span>
                        {selectedLevel === level.id && (
                            <motion.div
                                className="level-indicator"
                                layoutId="levelIndicator"
                                style={{ background: level.gradient }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        )}
                    </button>
                ))}
            </div>
        </nav>
    )
}
