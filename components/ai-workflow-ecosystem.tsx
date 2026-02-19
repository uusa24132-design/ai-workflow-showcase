'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    TrendingUp,
    FileText,
    Twitter,
    Mic,
    Video,
    BookOpen,
    Brain,
    Database,
    Lightbulb,
    PenTool,
    Type,
    Subtitles,
    Scissors,
    Palette,
    Share2,
    Archive,
    Wrench,
    Play,
    ArrowRight,
    Sparkles,
    Zap,
    Target,
    Users
} from 'lucide-react'

export default function AIWorkflowEcosystem() {
    const [animateWorkflow, setAnimateWorkflow] = useState(false)
    const [visibleStats, setVisibleStats] = useState(false)
    const statsRef = useRef<HTMLDivElement>(null)

    // Animated particle background
    useEffect(() => {
        const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        canvas.width = window.innerWidth
        canvas.height = 600

        const particles: Array<{ x: number; y: number; vx: number; vy: number }> = []
        const particleCount = 50

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
            })
        }

        function animate() {
            if (!ctx || !canvas) return
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Draw grid
            ctx.strokeStyle = 'rgba(139, 92, 246, 0.1)'
            ctx.lineWidth = 1
            const gridSize = 50
            for (let x = 0; x < canvas.width; x += gridSize) {
                ctx.beginPath()
                ctx.moveTo(x, 0)
                ctx.lineTo(x, canvas.height)
                ctx.stroke()
            }
            for (let y = 0; y < canvas.height; y += gridSize) {
                ctx.beginPath()
                ctx.moveTo(0, y)
                ctx.lineTo(canvas.width, y)
                ctx.stroke()
            }

            // Draw and update particles
            particles.forEach((p, i) => {
                p.x += p.vx
                p.y += p.vy

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1

                // Draw particle
                ctx.fillStyle = 'rgba(139, 92, 246, 0.6)'
                ctx.beginPath()
                ctx.arc(p.x, p.y, 2, 0, Math.PI * 2)
                ctx.fill()

                // Draw connections
                particles.slice(i + 1).forEach((p2) => {
                    const dx = p.x - p2.x
                    const dy = p.y - p2.y
                    const dist = Math.sqrt(dx * dx + dy * dy)

                    if (dist < 100) {
                        ctx.strokeStyle = `rgba(139, 92, 246, ${0.2 * (1 - dist / 100)})`
                        ctx.lineWidth = 1
                        ctx.beginPath()
                        ctx.moveTo(p.x, p.y)
                        ctx.lineTo(p2.x, p2.y)
                        ctx.stroke()
                    }
                })
            })

            requestAnimationFrame(animate)
        }

        animate()

        const handleResize = () => {
            canvas.width = window.innerWidth
            canvas.height = 600
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // Stats counter animation observer
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleStats(true)
                    }
                })
            },
            { threshold: 0.3 }
        )

        if (statsRef.current) {
            observer.observe(statsRef.current)
        }

        return () => observer.disconnect()
    }, [])

    // Workflow animation
    const handleReplayWorkflow = () => {
        setAnimateWorkflow(false)
        setTimeout(() => setAnimateWorkflow(true), 100)
    }

    useEffect(() => {
        setAnimateWorkflow(true)
    }, [])

    // Architecture layers data
    const layers = [
        {
            name: '信息输入层',
            color: 'cyan',
            bgClass: 'from-cyan-500/20 to-cyan-600/20 border-cyan-500/30',
            badgeClass: 'bg-cyan-500/30 text-cyan-200 border-cyan-500/50',
            skills: [
                { icon: TrendingUp, name: '追热点' },
                { icon: FileText, name: '读微信文章' },
                { icon: Twitter, name: 'X推文抓取' },
                { icon: Mic, name: 'Granola会议' },
                { icon: Video, name: 'YouTube剪辑' },
            ],
        },
        {
            name: '学习沉淀层',
            color: 'purple',
            bgClass: 'from-purple-500/20 to-purple-600/20 border-purple-500/30',
            badgeClass: 'bg-purple-500/30 text-purple-200 border-purple-500/50',
            skills: [
                { icon: BookOpen, name: '学习文风' },
                { icon: Brain, name: 'NotebookLM' },
                { icon: Database, name: '个人素材库' },
                { icon: Lightbulb, name: '选题库' },
            ],
        },
        {
            name: '内容创作层',
            color: 'green',
            bgClass: 'from-green-500/20 to-green-600/20 border-green-500/30',
            badgeClass: 'bg-green-500/30 text-green-200 border-green-500/50',
            skills: [
                { icon: PenTool, name: '写文案' },
                { icon: Type, name: '优化标题' },
                { icon: Subtitles, name: '视频转录' },
                { icon: Scissors, name: '视频剪辑' },
            ],
        },
        {
            name: '可视化层',
            color: 'orange',
            bgClass: 'from-orange-500/20 to-orange-600/20 border-orange-500/30',
            badgeClass: 'bg-orange-500/30 text-orange-200 border-orange-500/50',
            skills: [
                { icon: Palette, name: 'Excalidraw图表' },
                { icon: Share2, name: 'Mermaid可视化' },
                { icon: Target, name: 'Obsidian画布' },
            ],
        },
        {
            name: '发布交付层',
            color: 'red',
            bgClass: 'from-red-500/20 to-red-600/20 border-red-500/30',
            badgeClass: 'bg-red-500/30 text-red-200 border-red-500/50',
            skills: [
                { icon: Share2, name: '会议分享' },
                { icon: Archive, name: 'X推文归档' },
                { icon: Wrench, name: '技能创建器' },
            ],
        },
    ]

    // Workflow steps
    const workflowSteps = [
        { icon: TrendingUp, name: '追热点', delay: 0 },
        { icon: Lightbulb, name: '选题库', delay: 1 },
        { icon: PenTool, name: '写文案', delay: 2 },
        { icon: Type, name: '优化标题', delay: 3 },
        { icon: Share2, name: '发布', delay: 4 },
    ]

    // Stats data
    const stats = [
        { number: 17, label: 'Skills', suffix: '' },
        { number: 8, label: 'Workflows', suffix: '' },
        { number: 5, label: '层架构', suffix: '' },
        { number: 2, label: '种文风', suffix: '' },
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950 text-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <canvas
                    id="hero-canvas"
                    className="absolute inset-0 z-0"
                    style={{ width: '100%', height: '600px' }}
                />
                <div className="relative z-10 container mx-auto px-4 py-24 sm:py-32 text-center">
                    <Badge className="mb-6 bg-purple-500/20 text-purple-300 border-purple-500/30 hover:bg-purple-500/30">
                        <Sparkles className="mr-2 h-3 w-3" />
                        AI-Powered Content Creation
                    </Badge>
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-green-400 bg-clip-text text-transparent leading-tight">
                        AI 自媒体工作流生态
                    </h1>
                    <p className="text-xl sm:text-2xl text-blue-300 mb-4 font-semibold">
                        17 Skills × 8 Workflows · 全链路AI赋能
                    </p>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
                        从信息采集到内容发布，用AI重新定义内容创作
                    </p>
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg">
                        探索生态系统
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </section>

            {/* Five-Layer Architecture Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">五层架构体系</h2>
                    <p className="text-gray-400 text-lg">从输入到输出的完整AI工作流</p>
                </div>

                <div className="space-y-8 max-w-6xl mx-auto">
                    {layers.map((layer, layerIndex) => (
                        <div key={layerIndex} className="relative">
                            {/* Layer Card */}
                            <Card className={`bg-gradient-to-r ${layer.bgClass} border backdrop-blur-xl`}>
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-4 mb-6">
                                        <Badge className={layer.badgeClass}>
                                            Layer {layerIndex + 1}
                                        </Badge>
                                        <h3 className="text-2xl font-bold">{layer.name}</h3>
                                    </div>

                                    {/* Skills Grid */}
                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                                        {layer.skills.map((skill, skillIndex) => (
                                            <div
                                                key={skillIndex}
                                                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                                            >
                                                <skill.icon className="h-6 w-6 mb-2 text-gray-300 group-hover:text-white transition-colors" />
                                                <p className="text-sm font-medium">{skill.name}</p>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Flowing Connection Lines */}
                            {layerIndex < layers.length - 1 && (
                                <div className="flex justify-center my-4">
                                    <div className="relative h-12 w-1 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-400 to-transparent animate-pulse" />
                                        <div
                                            className="absolute w-2 h-2 bg-purple-400 rounded-full left-1/2 -translate-x-1/2 animate-bounce"
                                            style={{ animationDuration: '2s', animationDelay: `${layerIndex * 0.5}s` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Workflow Showcase Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">核心工作流</h2>
                    <p className="text-gray-400 text-lg mb-8">热点到发布的自动化流程</p>
                    <Button
                        onClick={handleReplayWorkflow}
                        variant="outline"
                        className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
                    >
                        <Play className="mr-2 h-4 w-4" />
                        重新播放
                    </Button>
                </div>

                <div className="flex items-center justify-center gap-4 flex-wrap max-w-5xl mx-auto">
                    {workflowSteps.map((step, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <div
                                className={`relative bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-xl transition-all duration-500 ${animateWorkflow ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                                    }`}
                                style={{
                                    transitionDelay: animateWorkflow ? `${step.delay * 600}ms` : '0ms',
                                    animation: animateWorkflow ? `pulse 2s infinite ${step.delay * 600}ms` : 'none',
                                }}
                            >
                                <step.icon className="h-8 w-8 mb-2 text-purple-300" />
                                <p className="text-sm font-semibold whitespace-nowrap">{step.name}</p>

                                {/* Pulsing ring effect */}
                                {animateWorkflow && (
                                    <div
                                        className="absolute inset-0 rounded-2xl border-2 border-purple-400 animate-ping"
                                        style={{ animationDelay: `${step.delay * 600}ms`, animationDuration: '2s' }}
                                    />
                                )}
                            </div>

                            {/* Arrow between steps */}
                            {index < workflowSteps.length - 1 && (
                                <ArrowRight
                                    className={`h-6 w-6 text-purple-400 transition-opacity duration-500 ${animateWorkflow ? 'opacity-100' : 'opacity-0'
                                        }`}
                                    style={{ transitionDelay: animateWorkflow ? `${step.delay * 600 + 300}ms` : '0ms' }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section ref={statsRef} className="container mx-auto px-4 py-20">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                                {visibleStats ? (
                                    <CountUpAnimation target={stat.number} duration={2000} delay={index * 100} />
                                ) : (
                                    '0'
                                )}
                                {stat.suffix}
                            </div>
                            <p className="text-gray-400 text-lg">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* About Section */}
            <section className="container mx-auto px-4 py-20">
                <Card className="max-w-3xl mx-auto bg-gradient-to-br from-purple-950/50 to-blue-950/50 border-purple-500/30 backdrop-blur-xl">
                    <CardContent className="p-12 text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                            <Users className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-3xl font-bold mb-3">阿凌进化论</h3>
                        <p className="text-gray-400 text-lg mb-6">
                            06年生 · 大学生创业者 · 用AI重新定义内容创作
                        </p>
                        <div className="border-t border-white/10 pt-6">
                            <p className="text-xl text-purple-300 italic font-medium">
                                &quot;执行力大于一切，一年入行，三年懂行，五年成王&quot;
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 py-8">
                <div className="container mx-auto px-4 text-center text-gray-500">
                    <p>© 2026 阿凌进化论 · AI 自媒体工作流生态</p>
                </div>
            </footer>
        </div>
    )
}

/**
 * CountUpAnimation Component
 * Animates a number counting up from 0 to target value
 */
function CountUpAnimation({ target, duration, delay }: { target: number; duration: number; delay: number }) {
    const [count, setCount] = useState(0)

    useEffect(() => {
        const timer = setTimeout(() => {
            const startTime = Date.now()
            const interval = setInterval(() => {
                const elapsed = Date.now() - startTime
                const progress = Math.min(elapsed / duration, 1)
                const easeOutQuart = 1 - Math.pow(1 - progress, 4)
                setCount(Math.floor(easeOutQuart * target))

                if (progress >= 1) {
                    clearInterval(interval)
                    setCount(target)
                }
            }, 16)

            return () => clearInterval(interval)
        }, delay)

        return () => clearTimeout(timer)
    }, [target, duration, delay])

    return <>{count}</>
}
