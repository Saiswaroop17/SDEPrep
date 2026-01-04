import { motion } from 'framer-motion'
import { BookOpen, Target, Brain } from 'lucide-react'

type PlanType = 'comprehensive' | 'focused' | 'claude'

interface PlanSwitcherProps {
    currentPlan: PlanType
    onSwitch: (plan: PlanType) => void
}

const plans = [
    {
        id: 'comprehensive' as const,
        name: 'Comprehensive',
        description: 'Full coverage',
        icon: BookOpen,
        color: '#8b5cf6',
        gradient: 'linear-gradient(135deg, #8b5cf6, #6366f1)'
    },
    {
        id: 'focused' as const,
        name: 'Focused',
        description: 'Exam style',
        icon: Target,
        color: '#10b981',
        gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
        id: 'claude' as const,
        name: 'Claude Research',
        description: 'Deep hierarchy',
        icon: Brain,
        color: '#f59e0b',
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    }
]

export default function PlanSwitcher({ currentPlan, onSwitch }: PlanSwitcherProps) {
    return (
        <div className="plan-switcher">
            <span className="plan-label">Study Plan:</span>
            <div className="plan-toggle">
                {plans.map((plan) => {
                    const Icon = plan.icon
                    const isActive = currentPlan === plan.id

                    return (
                        <button
                            key={plan.id}
                            className={`plan-option ${isActive ? 'active' : ''}`}
                            onClick={() => onSwitch(plan.id)}
                            style={{ '--plan-color': plan.color, '--plan-gradient': plan.gradient } as React.CSSProperties}
                        >
                            <Icon className="plan-icon" />
                            <div className="plan-info">
                                <span className="plan-name">{plan.name}</span>
                                <span className="plan-desc">{plan.description}</span>
                            </div>
                            {isActive && (
                                <motion.div
                                    className="plan-active-indicator"
                                    layoutId="planIndicator"
                                    style={{ background: plan.gradient }}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
