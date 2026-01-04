import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, Youtube, GraduationCap, BookOpen, ExternalLink, Globe } from 'lucide-react'
import type { Topic } from '../data/syllabus'

interface ResourceModalProps {
    item: string;
    topic: Topic;
    isOpen: boolean;
    onClose: () => void;
}

// Simple heuristic mapping for local resources
const getLocalResources = (query: string, topicId: string) => {
    const resources = []
    const q = query.toLowerCase()

    // Alex Xu Vol 1 Mappings
    if (q.includes('rate limit')) {
        resources.push({ title: "Design A Rate Limiter", source: "Alex Xu Vol 1 Ch 4", url: "https://bytebytego.com/" })
    }
    if (q.includes('consistent hash')) {
        resources.push({ title: "Design Consistent Hashing", source: "Alex Xu Vol 1 Ch 5", url: "https://bytebytego.com/" })
    }
    if (q.includes('key-value') || q.includes('kv store')) {
        resources.push({ title: "Design A Key-Value Store", source: "Alex Xu Vol 1 Ch 6", url: "https://bytebytego.com/" })
    }
    if (q.includes('unique id') || q.includes('generator')) {
        resources.push({ title: "Design A Unique ID Generator", source: "Alex Xu Vol 1 Ch 7", url: "https://bytebytego.com/" })
    }
    if (q.includes('url shortener') || q.includes('tinyurl')) {
        resources.push({ title: "Design A URL Shortener", source: "Alex Xu Vol 1 Ch 8", url: "https://bytebytego.com/" })
    }
    if (q.includes('crawler')) {
        resources.push({ title: "Design A Web Crawler", source: "Alex Xu Vol 1 Ch 9", url: "https://bytebytego.com/" })
    }
    if (q.includes('notification')) {
        resources.push({ title: "Design A Notification System", source: "Alex Xu Vol 1 Ch 10", url: "https://bytebytego.com/" })
    }
    if (q.includes('news feed')) {
        resources.push({ title: "Design A News Feed System", source: "Alex Xu Vol 1 Ch 11", url: "https://bytebytego.com/" })
    }
    if (q.includes('chat')) {
        resources.push({ title: "Design A Chat System", source: "Alex Xu Vol 1 Ch 12", url: "https://bytebytego.com/" })
    }
    if (q.includes('youtube')) {
        resources.push({ title: "Design YouTube", source: "Alex Xu Vol 1 Ch 14", url: "https://bytebytego.com/" })
    }
    if (q.includes('google drive')) {
        resources.push({ title: "Design Google Drive", source: "Alex Xu Vol 1 Ch 15", url: "https://bytebytego.com/" })
    }

    // DDIA Mappings
    if (q.includes('replica') || q.includes('leader') || q.includes('follower')) {
        resources.push({ title: "Replication", source: "DDIA Chapter 5", url: "https://dataintensive.net/" })
    }
    if (q.includes('partition') || q.includes('sharding')) {
        resources.push({ title: "Partitioning", source: "DDIA Chapter 6", url: "https://dataintensive.net/" })
    }
    if (q.includes('transaction') || q.includes('acid') || q.includes('isolation')) {
        resources.push({ title: "Transactions", source: "DDIA Chapter 7", url: "https://dataintensive.net/" })
    }
    if (q.includes('consistency') || q.includes('consensus')) {
        resources.push({ title: "Consistency & Consensus", source: "DDIA Chapter 9", url: "https://dataintensive.net/" })
    }

    // Generic System Design
    if (topicId.startsWith('2') || topicId.startsWith('3')) {
        if (q.includes('load balanc')) {
            resources.push({ title: "Load Balancing", source: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer#load-balancer" })
        }
        if (q.includes('cach')) {
            resources.push({ title: "Caching", source: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer#cache" })
        }
    }

    return resources
}

export const ResourceModal = ({ item, topic, isOpen, onClose }: ResourceModalProps) => {
    // Clean item text (remove emojis and arrows and leading '📌' '→')
    const cleanItem = item.replace(/[📌→✓⚠️]/g, '').trim()
    const cleanTopic = topic.name.replace(/[📌→✓⚠️]/g, '').trim()

    // Determine context (SDE-1 vs SDE-2)
    const context = topic.id.startsWith('1') ? "DSA Algorithm" : "System Design"

    const searchQuery = `${cleanItem} ${cleanTopic} ${context}`

    const localResources = getLocalResources(cleanItem + " " + cleanTopic, topic.id)

    const modalRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', handleEscape)
        return () => window.removeEventListener('keydown', handleEscape)
    }, [onClose])

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="modal-overlay">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="modal-backdrop"
                        onClick={onClose}
                    />

                    <motion.div
                        ref={modalRef}
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="modal-container"
                    >
                        {/* Header */}
                        <div className="modal-header">
                            <div>
                                <h3 className="modal-title">{cleanItem}</h3>
                                <p className="modal-subtitle">{cleanTopic} • {context}</p>
                            </div>
                            <button onClick={onClose} className="modal-close-btn">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="modal-content">

                            {/* Local Recommendations */}
                            {localResources.length > 0 && (
                                <div className="recommendations-section">
                                    <h4 className="section-title">
                                        <GraduationCap size={16} />
                                        Recommended Resources
                                    </h4>
                                    <div className="rec-list">
                                        {localResources.map((res, idx) => (
                                            <a
                                                key={idx}
                                                href={res.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="rec-item"
                                            >
                                                <div className="rec-text-group">
                                                    <div className="rec-title">{res.title}</div>
                                                    <div className="rec-source">{res.source}</div>
                                                </div>
                                                <ExternalLink size={14} className="rec-icon" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Quick Search */}
                            <div className="search-section">
                                <h4 className="section-title">
                                    <Globe size={16} />
                                    Explore Online
                                </h4>
                                <div className="search-grid">
                                    <a
                                        href={`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="search-btn google-btn"
                                    >
                                        <Search size={18} />
                                        <span>Google Search</span>
                                    </a>

                                    <a
                                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="search-btn youtube-btn"
                                    >
                                        <Youtube size={18} />
                                        <span>YouTube</span>
                                    </a>

                                    <a
                                        href={`https://www.geeksforgeeks.org/search?q=${encodeURIComponent(cleanItem)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="search-btn gfg-btn"
                                    >
                                        <BookOpen size={18} />
                                        <span>GeeksForGeeks</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
