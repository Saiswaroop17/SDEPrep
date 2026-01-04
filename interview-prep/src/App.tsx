import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { levels, metaSkills, type Task, type Resource } from './data'
import { 
    Target, Trophy, ChevronDown, ChevronRight, Check, Circle, 
    ExternalLink, Youtube, BookOpen, FileText, X, Sparkles,
    Code2, Search
} from 'lucide-react'
import './style.css'

// Progress tracking with localStorage
const useProgress = () => {
    const [completed, setCompleted] = useState<Set<string>>(() => {
        const saved = localStorage.getItem('interview-prep-progress-v2')
        return saved ? new Set(JSON.parse(saved)) : new Set()
    })

    useEffect(() => {
        localStorage.setItem('interview-prep-progress-v2', JSON.stringify([...completed]))
    }, [completed])

    const toggleItem = (id: string) => {
        setCompleted(prev => {
            const next = new Set(prev)
            if (next.has(id)) {
                next.delete(id)
            } else {
                next.add(id)
            }
            return next
        })
    }

    return { completed, toggleItem }
}

// Resource Icon Component
const ResourceIcon = ({ type }: { type: Resource['type'] }) => {
    switch (type) {
        case 'leetcode':
            return <Code2 size={16} />
        case 'youtube':
            return <Youtube size={16} />
        case 'book':
        case 'ddia':
            return <BookOpen size={16} />
        case 'article':
            return <FileText size={16} />
        case 'guide':
        case 'bytebytego':
            return <ExternalLink size={16} />
        default:
            return <ExternalLink size={16} />
    }
}

// Task Modal Component
function TaskModal({ 
    task, 
    isOpen, 
    onClose,
    isCompleted,
    onToggle
}: { 
    task: Task
    isOpen: boolean
    onClose: () => void
    isCompleted: boolean
    onToggle: () => void
}) {
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        if (isOpen) {
            window.addEventListener('keydown', handleEscape)
            document.body.style.overflow = 'hidden'
        }
        return () => {
            window.removeEventListener('keydown', handleEscape)
            document.body.style.overflow = ''
        }
    }, [isOpen, onClose])

    if (!isOpen) return null

    const searchQuery = `${task.name} ${task.pattern || ''} tutorial`

    return (
        <div className="modal-overlay" onClick={onClose}>
            <motion.div
                className="modal-container"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={e => e.stopPropagation()}
            >
                <div className="modal-header">
                    <div className="modal-title-section">
                        <h3 className="modal-title">
                            {task.leetcodeNum && <span className="modal-lc-num">#{task.leetcodeNum}</span>}
                            {task.name}
                        </h3>
                        {task.difficulty && (
                            <span className={`difficulty-badge ${task.difficulty.toLowerCase()}`}>
                                {task.difficulty}
                            </span>
                        )}
                        {task.pattern && (
                            <span className="pattern-badge">{task.pattern}</span>
                        )}
                    </div>
                    <button className="modal-close" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body">
                    {/* Mark as Complete */}
                    <button 
                        className={`complete-btn ${isCompleted ? 'completed' : ''}`}
                        onClick={onToggle}
                    >
                        {isCompleted ? <Check size={18} /> : <Circle size={18} />}
                        <span>{isCompleted ? 'Completed' : 'Mark as Complete'}</span>
                    </button>

                    {/* Resources */}
                    {task.resources.length > 0 && (
                        <div className="resources-section">
                            <h4 className="resources-title">📚 Learning Resources</h4>
                            <div className="resources-list">
                                {task.resources.map((resource, idx) => (
                                    <a
                                        key={idx}
                                        href={resource.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`resource-item ${resource.type}`}
                                    >
                                        <ResourceIcon type={resource.type} />
                                        <div className="resource-info">
                                            <span className="resource-title">{resource.title}</span>
                                            {resource.source && (
                                                <span className="resource-source">{resource.source}</span>
                                            )}
                                        </div>
                                        <ExternalLink size={14} className="resource-arrow" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quick Search */}
                    <div className="quick-search-section">
                        <h4 className="resources-title">🔍 Explore More</h4>
                        <div className="search-links">
                            <a
                                href={`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="search-link google"
                            >
                                <Search size={16} />
                                <span>Google</span>
                            </a>
                            <a
                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="search-link youtube"
                            >
                                <Youtube size={16} />
                                <span>YouTube</span>
                            </a>
                            <a
                                href={`https://www.geeksforgeeks.org/search?q=${encodeURIComponent(task.name)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="search-link gfg"
                            >
                                <BookOpen size={16} />
                                <span>GeeksForGeeks</span>
                            </a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

// Task Item Component
function TaskItem({ 
    task, 
    completed, 
    onToggle 
}: { 
    task: Task
    completed: Set<string>
    onToggle: (id: string) => void
}) {
    const [showModal, setShowModal] = useState(false)
    const isCompleted = completed.has(task.id)

    return (
        <>
            <div 
                className={`task-item ${isCompleted ? 'completed' : ''}`}
                onClick={() => setShowModal(true)}
            >
                <button 
                    className="task-checkbox"
                    onClick={(e) => {
                        e.stopPropagation()
                        onToggle(task.id)
                    }}
                >
                    {isCompleted ? <Check size={14} /> : <Circle size={14} />}
                </button>
                <div className="task-content">
                    <span className="task-name">
                        {task.leetcodeNum && <span className="lc-num">#{task.leetcodeNum}</span>}
                        {task.name}
                    </span>
                    <div className="task-meta">
                        {task.difficulty && (
                            <span className={`task-difficulty ${task.difficulty.toLowerCase()}`}>
                                {task.difficulty}
                            </span>
                        )}
                        {task.resources.length > 0 && (
                            <span className="task-resources-count">
                                {task.resources.length} resource{task.resources.length > 1 ? 's' : ''}
                            </span>
                        )}
                    </div>
                </div>
                <ChevronRight size={16} className="task-arrow" />
            </div>

            <AnimatePresence>
                {showModal && (
                    <TaskModal
                        task={task}
                        isOpen={showModal}
                        onClose={() => setShowModal(false)}
                        isCompleted={isCompleted}
                        onToggle={() => onToggle(task.id)}
                    />
                )}
            </AnimatePresence>
        </>
    )
}

// Topic Group Component
function TopicGroup({ 
    group, 
    completed, 
    onToggle,
    levelColor
}: { 
    group: { id: string; name: string; tasks: Task[] }
    completed: Set<string>
    onToggle: (id: string) => void
    levelColor: string
}) {
    const [isOpen, setIsOpen] = useState(false)
    
    const progress = useMemo(() => {
        const done = group.tasks.filter(t => completed.has(t.id)).length
        return { done, total: group.tasks.length }
    }, [group.tasks, completed])

    const allDone = progress.done === progress.total && progress.total > 0

    return (
        <div className={`topic-group ${allDone ? 'all-done' : ''}`}>
            <button 
                className="topic-header"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="topic-left">
                    <span 
                        className="topic-indicator"
                        style={{ background: allDone ? levelColor : 'transparent', borderColor: levelColor }}
                    >
                        {allDone && <Check size={12} />}
                    </span>
                    <span className="topic-name">{group.name}</span>
                </div>
                <div className="topic-right">
                    <span className="topic-progress">{progress.done}/{progress.total}</span>
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ChevronDown size={18} />
                    </motion.div>
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="topic-tasks"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {group.tasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                completed={completed}
                                onToggle={onToggle}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

// Section Component
function SectionCard({ 
    section, 
    completed, 
    onToggle,
    levelColor
}: { 
    section: { id: string; name: string; groups: any[] }
    completed: Set<string>
    onToggle: (id: string) => void
    levelColor: string
}) {
    const [isOpen, setIsOpen] = useState(true)

    const sectionProgress = useMemo(() => {
        let total = 0
        let done = 0
        section.groups.forEach(g => {
            g.tasks.forEach((t: Task) => {
                total++
                if (completed.has(t.id)) done++
            })
        })
        return { total, done, percent: total > 0 ? Math.round((done / total) * 100) : 0 }
    }, [section, completed])

    return (
        <div className="section-card">
            <button
                className="section-header"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="section-left">
                    <span className="section-id" style={{ background: levelColor }}>{section.id}</span>
                    <span className="section-name">{section.name}</span>
                </div>
                <div className="section-right">
                    <div className="section-progress-bar">
                        <div 
                            className="section-progress-fill"
                            style={{ width: `${sectionProgress.percent}%`, background: levelColor }}
                        />
                    </div>
                    <span className="section-progress-text">{sectionProgress.done}/{sectionProgress.total}</span>
                    {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="section-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {section.groups.map(group => (
                            <TopicGroup
                                key={group.id}
                                group={group}
                                completed={completed}
                                onToggle={onToggle}
                                levelColor={levelColor}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

// Category Component
function CategoryCard({ 
    category, 
    completed, 
    onToggle,
    levelColor,
    index
}: { 
    category: any
    completed: Set<string>
    onToggle: (id: string) => void
    levelColor: string
    index: number
}) {
    const [isOpen, setIsOpen] = useState(true)

    const categoryProgress = useMemo(() => {
        let total = 0
        let done = 0
        category.sections.forEach((s: any) => {
            s.groups.forEach((g: any) => {
                g.tasks.forEach((t: Task) => {
                    total++
                    if (completed.has(t.id)) done++
                })
            })
        })
        return { total, done, percent: total > 0 ? Math.round((done / total) * 100) : 0 }
    }, [category, completed])

    return (
        <motion.div
            className="category-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
        >
            <button
                className="category-header"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="category-left">
                    <span className="category-icon">{category.icon}</span>
                    <div className="category-info">
                        <span className="category-name">{category.name}</span>
                        {category.weight && <span className="category-weight">{category.weight}</span>}
                    </div>
                </div>
                <div className="category-right">
                    <div className="category-progress-ring">
                        <svg viewBox="0 0 36 36" className="progress-ring">
                            <path
                                className="progress-ring-bg"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path
                                className="progress-ring-fill"
                                style={{ stroke: levelColor }}
                                strokeDasharray={`${categoryProgress.percent}, 100`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                        </svg>
                        <span className="progress-ring-text">{categoryProgress.percent}%</span>
                    </div>
                    {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="category-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {category.sections.map((section: any) => (
                            <SectionCard
                                key={section.id}
                                section={section}
                                completed={completed}
                                onToggle={onToggle}
                                levelColor={levelColor}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

// Level Selector Component
function LevelSelector({ 
    selectedLevel, 
    onSelectLevel 
}: { 
    selectedLevel: number
    onSelectLevel: (id: number) => void 
}) {
    return (
        <div className="level-selector">
            {levels.map(level => (
                <button
                    key={level.id}
                    className={`level-btn ${selectedLevel === level.id ? 'active' : ''}`}
                    onClick={() => onSelectLevel(level.id)}
                    style={{ 
                        '--level-color': level.color,
                        '--level-gradient': level.gradient
                    } as React.CSSProperties}
                >
                    <span className="level-short">{level.shortName}</span>
                    <span className="level-exp">{level.experience}</span>
                </button>
            ))}
        </div>
    )
}

// Main App Component
function App() {
    const [selectedLevel, setSelectedLevel] = useState(1)
    const { completed, toggleItem } = useProgress()

    const currentLevel = levels.find(l => l.id === selectedLevel)!

    // Calculate total progress for current level
    const levelProgress = useMemo(() => {
        let total = 0
        let done = 0
        currentLevel.categories.forEach(cat => {
            cat.sections.forEach(sec => {
                sec.groups.forEach(g => {
                    g.tasks.forEach(t => {
                        total++
                        if (completed.has(t.id)) done++
                    })
                })
            })
        })
        return { total, done, percent: total > 0 ? Math.round((done / total) * 100) : 0 }
    }, [currentLevel, completed])

    return (
        <div className="app">
            {/* Header */}
            <header className="header">
                <div className="header-content">
                    <div className="logo">
                        <Target className="logo-icon" />
                        <h1>FAANG Interview Prep</h1>
                    </div>
                    <div className="header-stats">
                        <div className="stat-badge">
                            <Trophy size={18} />
                            <span>{levelProgress.percent}%</span>
                        </div>
                        <div className="stat-detail">
                            {levelProgress.done}/{levelProgress.total} tasks
                        </div>
                    </div>
                </div>
            </header>

            {/* Level Selector */}
            <LevelSelector
                selectedLevel={selectedLevel}
                onSelectLevel={setSelectedLevel}
            />

            {/* Main Content */}
            <main className="main">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedLevel}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Level Header */}
                        <div 
                            className="level-header"
                            style={{ background: currentLevel.gradient }}
                        >
                            <div className="level-header-content">
                                <Sparkles size={28} />
                                <div className="level-header-text">
                                    <h2>{currentLevel.name}</h2>
                                    <p>{currentLevel.overview}</p>
                                    {currentLevel.interviewExpectation && (
                                        <p className="interview-focus">💡 {currentLevel.interviewExpectation}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="categories">
                            {currentLevel.categories.map((category, index) => (
                                <CategoryCard
                                    key={category.id}
                                    category={category}
                                    completed={completed}
                                    onToggle={toggleItem}
                                    levelColor={currentLevel.color}
                                    index={index}
                                />
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Meta Skills */}
                <section className="meta-skills">
                    <h3>🧠 Essential Meta-Skills</h3>
                    <p>Master these or fail — regardless of technical ability</p>
                    <div className="meta-tags">
                        {metaSkills.map((skill, i) => (
                            <div key={i} className="meta-skill-item">
                                <span className="meta-tag">{skill.name}</span>
                                <span className="meta-desc">{skill.description}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="footer">
                <p>📚 Comprehensive FAANG Interview Preparation</p>
            </footer>
        </div>
    )
}

export default App
