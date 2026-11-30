'use client'

import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  GraduationCap,
  Heart,
  Layers,
  Lightbulb,
  Play,
  Lock,
  Sparkles,
  Target,
  Users,
  Wallet,
} from 'lucide-react'
import {
  dayOneLessons,
  dayOneQuestions,
  instituteModules,
  instituteResources,
  successDimensions,
} from '@/lib/entrepreneurialInstitute'

type DayOneAnswers = {
  definitionOfSuccess: string
  primaryVenture: string
  customVenture: string
  householdMonthlyNeed: string
  dependableIncome: string
  liquidReserves: string
  opportunityRanking: string
  businessFixedOutflows: string
  monthlyNetCashFlow: string
  founderHours: string
  cashFlowEvidence: string
  next90DayAction: string
}

type StoredProgress = {
  answers?: Partial<DayOneAnswers>
  completedLessons?: string[]
  quizAnswers?: Record<string, number>
}

const STORAGE_KEY = 'beam:entrepreneurial-institute:day-one:v1'

const initialAnswers: DayOneAnswers = {
  definitionOfSuccess: '',
  primaryVenture: '',
  customVenture: '',
  householdMonthlyNeed: '',
  dependableIncome: '',
  liquidReserves: '',
  opportunityRanking: '',
  businessFixedOutflows: '',
  monthlyNetCashFlow: '',
  founderHours: '',
  cashFlowEvidence: '',
  next90DayAction: '',
}

const ventureOptions = [
  'Mothership',
  'Guava',
  'Silverback',
  'Mining / infrastructure',
  'Real estate',
  'Other',
]

const learningCycle = [
  { title: 'Learn', description: 'Study a principle, framework, or case.' },
  { title: 'Question', description: 'Challenge assumptions and identify what is unknown.' },
  { title: 'Apply', description: 'Use a real venture as the working laboratory.' },
  { title: 'Measure', description: 'Define evidence, numbers, and observable outcomes.' },
  { title: 'Reflect', description: 'Extract the lesson and update your judgment.' },
  { title: 'Teach', description: 'Explain the insight clearly enough to pass it on.' },
]

const dimensionsIcons = [Heart, Target, Wallet, Layers, Users]

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description: string
  light?: boolean
}) {
  return (
    <div className="max-w-2xl mb-10">
      <p className={`text-xs font-semibold uppercase tracking-[0.22em] mb-3 ${light ? 'text-beam-300' : 'text-beam-700'}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl md:text-4xl font-semibold tracking-tight ${light ? 'text-white' : 'text-gray-950'}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base md:text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-gray-600'}`}>
        {description}
      </p>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  prefix,
  help,
  type = 'text',
  allowNegative = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  prefix?: string
  help?: string
  type?: string
  allowNegative?: boolean
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-800 mb-2">{label}</span>
      <div className="relative">
        {prefix ? <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span> : null}
        <input
          type={type}
          min={type === 'number' && !allowNegative ? '0' : undefined}
          step={type === 'number' ? 'any' : undefined}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-beam-500 focus:ring-4 focus:ring-beam-500/10 ${prefix ? 'pl-8' : ''}`}
        />
      </div>
      {help ? <span className="block mt-2 text-xs leading-relaxed text-gray-500">{help}</span> : null}
    </label>
  )
}

export function EntrepreneurialInstitute() {
  const [answers, setAnswers] = useState<DayOneAnswers>(initialAnswers)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as StoredProgress
        setAnswers({ ...initialAnswers, ...(parsed.answers || {}) })
        setCompletedLessons(Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [])
        setQuizAnswers(parsed.quizAnswers || {})
      }
    } catch {
      // The lesson remains usable when browser storage is unavailable.
    } finally {
      setIsLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!isLoaded) return
    try {
      const progress: StoredProgress = { answers, completedLessons, quizAnswers }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Private browsing or a full storage quota should not block the course.
    }
  }, [answers, completedLessons, quizAnswers, isLoaded])

  const updateAnswer = (key: keyof DayOneAnswers, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }))
  }

  const toggleLesson = (id: string) => {
    setCompletedLessons((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    )
  }

  const scrollToDayOne = () => {
    document.getElementById('day-one')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const exportWorkbook = () => {
    const workbook = {
      course: 'The Entrepreneurial Institute',
      lesson: 'Day One — The Entrepreneurial Foundation',
      exportedAt: new Date().toISOString(),
      answers,
      completedLessons,
      quizAnswers,
    }
    const file = new Blob([JSON.stringify(workbook, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'entrepreneurial-institute-day-one.json'
    anchor.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const completedCount = completedLessons.length
  const progress = Math.round((completedCount / dayOneLessons.length) * 100)
  const quizScore = dayOneQuestions.reduce(
    (score, question) => score + (quizAnswers[question.id] === question.answer ? 1 : 0),
    0
  )
  const cashFlow = Number(answers.monthlyNetCashFlow)
  const founderHours = Number(answers.founderHours)
  const cashFlowPerHour =
    answers.monthlyNetCashFlow.trim() !== '' &&
    answers.founderHours.trim() !== '' &&
    Number.isFinite(cashFlow) &&
    Number.isFinite(founderHours) &&
    founderHours > 0
      ? cashFlow / founderHours
      : null

  return (
    <div className="bg-white text-gray-900">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(12,142,230,0.24),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(13,148,136,0.16),transparent_42%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.22)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-beam-200">
              <Sparkles className="w-4 h-4" />
              BEAM · Personal learning track
            </div>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
              Year I · The Entrepreneurial Institute
            </p>
            <h1 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.04] text-white">
              Build with clarity.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-200">
                Lead with judgment.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg md:text-xl leading-relaxed text-slate-300">
              A year-long, applied business education built around your real ventures. Study the principles, test them against reality, and develop the judgment to build enterprises that create lasting value.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={scrollToDayOne}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-sky-50"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Day One
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#curriculum"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore the 12-month curriculum
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl">
              {[
                ['12 months', 'Year I curriculum'],
                ['Real ventures', 'Your working case studies'],
                ['Applied work', 'Decisions, not just theory'],
                ['Day One', 'Ready to begin'],
              ].map(([value, label]) => (
                <div key={label} className="border-l border-white/20 pl-4 py-1">
                  <p className="text-lg md:text-xl font-semibold text-white">{value}</p>
                  <p className="mt-1 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Course navigation" className="sticky top-16 md:top-20 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 overflow-x-auto whitespace-nowrap">
          <a href="#overview" className="py-4 text-sm font-medium text-gray-600 hover:text-beam-700">Overview</a>
          <a href="#curriculum" className="py-4 text-sm font-medium text-gray-600 hover:text-beam-700">Year I curriculum</a>
          <a href="#day-one" className="py-4 text-sm font-semibold text-beam-700 hover:text-beam-900">Day One</a>
          <a href="#resources" className="py-4 text-sm font-medium text-gray-600 hover:text-beam-700">Study resources</a>
        </div>
      </nav>

      <section id="overview" className="scroll-mt-36 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-12 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-beam-700 mb-3">The learning model</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-950">
                A business school built around the work you are actually doing.
              </h2>
              <p className="mt-5 text-gray-600 leading-relaxed">
                MIT, Stanford, and Wharton provide intellectual reference points. Your active ventures provide the case studies. Each month moves from rigorous learning to a real decision, a measurable result, and a lesson you can carry into the next venture.
              </p>
              <p className="mt-4 text-sm text-gray-500">
                This is an independent learning program. It is not affiliated with, endorsed by, or credentialed by MIT, Stanford, or the University of Pennsylvania.
              </p>
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-gray-200 p-5">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-beam-700 flex items-center justify-center"><GraduationCap className="w-5 h-5" /></div>
                  <h3 className="mt-4 font-semibold text-gray-900">Academic rigor</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">Ground decisions in established frameworks, financial fundamentals, and evidence.</p>
                </div>
                <div className="rounded-2xl border border-gray-200 p-5">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center"><Compass className="w-5 h-5" /></div>
                  <h3 className="mt-4 font-semibold text-gray-900">Applied judgment</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">Apply each principle to live opportunities, constraints, people, and capital decisions.</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950 p-7 md:p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-sky-300 font-semibold">Your first milestone</p>
                  <h3 className="mt-2 text-2xl font-semibold">The founder baseline</h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center"><Target className="w-6 h-6 text-sky-200" /></div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Before choosing what to build next, understand what is already producing value, what is consuming attention, and what the household and enterprise actually require.
              </p>
              <div className="mt-7 space-y-4">
                {[
                  ['Know the numbers', 'Separate revenue, profit, cash, and capital.'],
                  ['Know the constraints', 'Identify time, liquidity, risk, and capacity.'],
                  ['Choose deliberately', 'Select one priority using evidence and opportunity cost.'],
                ].map(([title, description], index) => (
                  <div key={title} className="flex gap-3 items-start">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-sky-400/15 text-sky-200 flex items-center justify-center text-xs font-semibold">{index + 1}</span>
                    <div>
                      <p className="font-medium text-white">{title}</p>
                      <p className="mt-1 text-sm text-slate-400">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={scrollToDayOne} className="mt-8 w-full rounded-xl bg-sky-300 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-200">
                Begin the founder baseline <ArrowRight className="inline w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading
              eyebrow="The method"
              title="Learn. Question. Apply. Measure. Reflect. Teach."
              description="The point is not to consume more information. It is to turn knowledge into sounder decisions and repeatable capability."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {learningCycle.map((item, index) => (
                <div key={item.title} className="flex gap-4 rounded-2xl border border-gray-200 p-5">
                  <span className="text-2xl font-light text-beam-300">0{index + 1}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="curriculum" className="scroll-mt-36 bg-gray-50 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Year I · 12-month roadmap"
            title="The curriculum"
            description="A sequenced foundation in building, financing, operating, and stewarding enterprises. Day One is the first prepared lesson; the remaining months are the agreed learning roadmap."
          />
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {instituteModules.map((module) => (
              <article key={module.month} className={`rounded-2xl border p-6 transition-colors ${module.month === 1 ? 'border-beam-300 bg-white shadow-md shadow-beam-900/5' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">Month {String(module.month).padStart(2, '0')}</span>
                  {module.month === 1 ? <span className="rounded-full bg-beam-50 px-3 py-1 text-[11px] font-semibold text-beam-700">Current lesson</span> : <Lock className="w-4 h-4 text-gray-300" />}
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-gray-950">{module.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{module.focus}</p>
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">Month outcome</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{module.outcome}</p>
                </div>
                <p className="mt-4 text-sm italic leading-relaxed text-beam-800">“{module.guidingQuestion}”</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-gray-500 flex items-center gap-2"><Lock className="w-3.5 h-3.5" /> The month cards are the curriculum map. Only Day One is presented as a complete interactive lesson in this first release.</p>
        </div>
      </section>

      <section id="day-one" className="scroll-mt-36 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-beam-700 mb-3">Month 01 · Day 01</p>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-950">The Entrepreneurial Foundation</h2>
              <p className="mt-5 text-lg leading-relaxed text-gray-600">
                Establish the financial and strategic baseline from which every later decision will be made. The objective is clarity—not a perfect forecast.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-2"><Clock className="w-3.5 h-3.5" /> About 50–60 minutes</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-2"><BookOpen className="w-3.5 h-3.5" /> 5 lessons</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-2"><BarChart3 className="w-3.5 h-3.5" /> 1 founder baseline</span>
              </div>
            </div>
            <div className="w-full lg:w-72 rounded-2xl border border-gray-200 p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-gray-900">Day One progress</span>
                <span className="font-semibold tabular-nums text-beam-700">{completedCount}/{dayOneLessons.length}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
                <div className="h-full rounded-full bg-beam-600 transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-xs text-gray-500">{progress}% of lessons marked complete</p>
              <p className="mt-4 text-xs text-gray-500">{isLoaded ? 'Your progress is saved in this browser.' : 'Loading your saved progress…'}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-start">
            <aside className="lg:sticky lg:top-40 rounded-2xl border border-gray-200 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400 mb-4">Lesson contents</p>
              <div className="space-y-2">
                {dayOneLessons.map((lesson) => (
                  <a key={lesson.id} href={`#lesson-${lesson.id}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-beam-700">
                    {completedLessons.includes(lesson.id) ? <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" /> : <span className="w-4 h-4 shrink-0 rounded-full border border-gray-300" />}
                    <span>{lesson.number}. {lesson.title}</span>
                  </a>
                ))}
              </div>
              <div className="mt-6 border-t border-gray-100 pt-5">
                <p className="text-xs leading-relaxed text-gray-500">Move through the lessons in order. You can pause, return, and revise your answers at any time.</p>
              </div>
            </aside>

            <div className="space-y-5">
              {dayOneLessons.map((lesson) => (
                <article id={`lesson-${lesson.id}`} key={lesson.id} className="scroll-mt-40 rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-beam-700">
                        <span>{lesson.number}</span>
                        <span className="w-8 h-px bg-beam-200" />
                        <span>{lesson.time}</span>
                      </div>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-gray-950">{lesson.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-500">{lesson.purpose}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleLesson(lesson.id)}
                      aria-pressed={completedLessons.includes(lesson.id)}
                      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${completedLessons.includes(lesson.id) ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-700 hover:bg-beam-50 hover:text-beam-700'}`}
                    >
                      {completedLessons.includes(lesson.id) ? <CheckCircle2 className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                      {completedLessons.includes(lesson.id) ? 'Completed' : 'Mark complete'}
                    </button>
                  </div>
                  <div className="mt-6 rounded-xl bg-gray-50 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-400">Learn</p>
                    <p className="mt-2 text-sm leading-7 text-gray-700">{lesson.teaching}</p>
                  </div>
                  <div className="mt-5 rounded-xl border border-beam-100 bg-beam-50/50 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-beam-700">Apply</p>
                    <p className="mt-2 text-sm leading-7 text-gray-700">{lesson.exercise}</p>
                  </div>
                  <p className="mt-5 flex gap-3 text-sm leading-relaxed text-gray-700">
                    <Lightbulb className="w-5 h-5 shrink-0 text-amber-500" />
                    <span><strong className="text-gray-950">Principle:</strong> {lesson.takeaway}</span>
                  </p>
                  {lesson.id === 'success' ? (
                    <div className="mt-7 grid sm:grid-cols-2 gap-3">
                      {successDimensions.map((dimension, index) => {
                        const Icon = dimensionsIcons[index]
                        return (
                          <div key={dimension.number} className="flex gap-3 rounded-xl border border-gray-100 p-4">
                            <div className="w-9 h-9 shrink-0 rounded-lg bg-gray-50 flex items-center justify-center text-beam-700"><Icon className="w-4 h-4" /></div>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{dimension.number} · {dimension.title}</p>
                              <p className="mt-1 text-xs leading-relaxed text-gray-600">{dimension.description}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : null}
                </article>
              ))}

              <section className="rounded-2xl border border-gray-200 p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-slate-950 text-white flex items-center justify-center"><Wallet className="w-5 h-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-beam-700">Founder workbook</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-gray-950">Build your baseline</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">Use approximate figures if needed. Mark estimates as estimates; the goal is to see what is known and what needs verification.</p>
                  </div>
                </div>

                <div className="mt-8">
                  <label className="block">
                    <span className="block text-sm font-semibold text-gray-900 mb-2">Your definition of entrepreneurial success</span>
                    <textarea
                      value={answers.definitionOfSuccess}
                      onChange={(event) => updateAnswer('definitionOfSuccess', event.target.value)}
                      rows={3}
                      placeholder="What must a successful enterprise make possible—for you, your family, your customers, and the people involved?"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-beam-500 focus:ring-4 focus:ring-beam-500/10"
                    />
                  </label>
                </div>

                <div className="mt-8">
                  <h4 className="font-semibold text-gray-900">Household stability baseline</h4>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">Monthly figures are sufficient. Use estimates or ranges if exact numbers are not available.</p>
                  <div className="mt-4 grid sm:grid-cols-3 gap-4">
                    <Field label="Essential household need" prefix="$" type="number" value={answers.householdMonthlyNeed} onChange={(value) => updateAnswer('householdMonthlyNeed', value)} placeholder="Monthly amount" help="Core monthly expenses, not aspirational spending." />
                    <Field label="Dependable after-tax income" prefix="$" type="number" value={answers.dependableIncome} onChange={(value) => updateAnswer('dependableIncome', value)} placeholder="Monthly amount" help="Income you can reasonably rely on." />
                    <Field label="Liquid reserves" prefix="$" type="number" value={answers.liquidReserves} onChange={(value) => updateAnswer('liquidReserves', value)} placeholder="Available reserves" help="Cash or cash equivalents available without selling long-term assets." />
                  </div>
                </div>

                <div className="mt-8 border-t border-gray-100 pt-7">
                  <h4 className="font-semibold text-gray-900">Rank your highest-probability income opportunities</h4>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">Rank up to three opportunities by evidence and likelihood—not headline value. Include the next proof point, expected cash timing, capital required, and the main risk.</p>
                  <label className="block mt-4">
                    <span className="block text-sm font-medium text-gray-800 mb-2">Opportunity ranking and evidence</span>
                    <textarea
                      value={answers.opportunityRanking}
                      onChange={(event) => updateAnswer('opportunityRanking', event.target.value)}
                      rows={5}
                      placeholder={"1. Opportunity / venture — evidence — next milestone — expected cash timing — capital required — main risk\n2. ...\n3. ..."}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-beam-500 focus:ring-4 focus:ring-beam-500/10"
                    />
                  </label>
                </div>

                <div className="mt-8 border-t border-gray-100 pt-7">
                  <h4 className="font-semibold text-gray-900">Choose your primary business laboratory</h4>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">Select one venture for the first 90-day focus exercise. You can compare several before deciding.</p>
                  <div className="mt-4 grid sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-sm font-medium text-gray-800 mb-2">Primary venture</span>
                      <select
                        value={answers.primaryVenture}
                        onChange={(event) => updateAnswer('primaryVenture', event.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-beam-500 focus:ring-4 focus:ring-beam-500/10"
                      >
                        <option value="">Choose a venture</option>
                        {ventureOptions.map((venture) => <option key={venture} value={venture}>{venture}</option>)}
                      </select>
                    </label>
                    {answers.primaryVenture === 'Other' ? (
                      <Field label="Name the venture" value={answers.customVenture} onChange={(value) => updateAnswer('customVenture', value)} placeholder="Enter venture name" />
                    ) : null}
                  </div>
                </div>

                <div className="mt-8 border-t border-gray-100 pt-7">
                  <h4 className="font-semibold text-gray-900">Cash generation and founder attention</h4>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">Use the same 30-day period for both figures. Exclude loan proceeds, owner contributions, and other financing inflows from operating cash generated.</p>
                  <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Field label="Net operating cash generated" prefix="$" type="number" allowNegative value={answers.monthlyNetCashFlow} onChange={(value) => updateAnswer('monthlyNetCashFlow', value)} placeholder="Last 30 days" help="Cash collected minus operating cash outflows over that period." />
                    <Field label="Monthly fixed enterprise obligations" prefix="$" type="number" value={answers.businessFixedOutflows} onChange={(value) => updateAnswer('businessFixedOutflows', value)} placeholder="Monthly amount" help="Recurring fixed outflows; track separately for runway and do not subtract them twice." />
                    <Field label="Founder hours invested" type="number" value={answers.founderHours} onChange={(value) => updateAnswer('founderHours', value)} placeholder="Last 30 days" help="Include selling, managing, problem-solving, and oversight." />
                  </div>
                  <div className="mt-4 rounded-xl bg-slate-950 p-5 text-white">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Diagnostic · Not an accounting metric</p>
                        <p className="mt-1 text-sm text-slate-300">Operating cash generated per founder hour</p>
                      </div>
                      <p className="text-2xl font-semibold tabular-nums text-sky-200">
                        {cashFlowPerHour === null ? '—' : cashFlowPerHour.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })}
                        {cashFlowPerHour !== null ? <span className="ml-1 text-xs font-normal text-slate-400">/ hour</span> : null}
                      </p>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">A rough comparison tool only. It does not allocate shared overhead, measure risk, value future investment, or replace financial statements.</p>
                  </div>
                  <label className="block mt-5">
                    <span className="block text-sm font-medium text-gray-800 mb-2">What evidence supports the number?</span>
                    <textarea
                      value={answers.cashFlowEvidence}
                      onChange={(event) => updateAnswer('cashFlowEvidence', event.target.value)}
                      rows={3}
                      placeholder="Collected invoices, bank records, signed agreements, direct costs, time records, and any assumptions still needing verification…"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-beam-500 focus:ring-4 focus:ring-beam-500/10"
                    />
                  </label>
                </div>

                <div className="mt-8 border-t border-gray-100 pt-7">
                  <label className="block">
                    <span className="block text-sm font-semibold text-gray-900 mb-2">Your next 90-day commitment</span>
                    <textarea
                      value={answers.next90DayAction}
                      onChange={(event) => updateAnswer('next90DayAction', event.target.value)}
                      rows={3}
                      placeholder="What is the one measurable outcome that would make the next 90 days a success—and what will you stop, pause, or delegate to protect that focus?"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-beam-500 focus:ring-4 focus:ring-beam-500/10"
                    />
                  </label>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-gray-500">
                    <Lock className="w-4 h-4 shrink-0 mt-0.5" />
                    Your workbook is saved in this browser only. It is not submitted to BEAM or stored in a BEAM database.
                  </p>
                  <button type="button" onClick={exportWorkbook} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 transition hover:border-beam-300 hover:text-beam-700">
                    <Download className="w-4 h-4" /> Export my workbook
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-gray-200 p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center"><Lightbulb className="w-5 h-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Knowledge check</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-gray-950">Test your understanding</h3>
                    <p className="mt-2 text-sm text-gray-600">Three short questions. Review the explanation after each answer.</p>
                  </div>
                </div>
                <div className="mt-7 space-y-7">
                  {dayOneQuestions.map((question, index) => {
                    const selected = quizAnswers[question.id]
                    const answered = selected !== undefined
                    const correct = selected === question.answer
                    return (
                      <div key={question.id} className="border-t border-gray-100 pt-6 first:border-0 first:pt-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">Question {index + 1} of {dayOneQuestions.length}</p>
                        <h4 className="mt-2 font-semibold leading-relaxed text-gray-900">{question.question}</h4>
                        <div className="mt-4 space-y-2">
                          {question.options.map((option, optionIndex) => (
                            <label key={option} className={`flex items-start gap-3 rounded-xl border p-3.5 text-sm leading-relaxed transition cursor-pointer ${selected === optionIndex ? 'border-beam-300 bg-beam-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                              <input
                                type="radio"
                                name={question.id}
                                value={optionIndex}
                                checked={selected === optionIndex}
                                onChange={() => setQuizAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                                className="mt-0.5 accent-sky-700"
                              />
                              <span className="text-gray-700">{option}</span>
                            </label>
                          ))}
                        </div>
                        {answered ? (
                          <div className={`mt-3 rounded-xl p-4 text-sm leading-relaxed ${correct ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'}`}>
                            <p className="font-semibold">{correct ? 'Correct.' : 'Not quite. Review the principle.'}</p>
                            <p className="mt-1">{question.explanation}</p>
                          </div>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
                <div className="mt-7 rounded-xl bg-gray-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-sm font-medium text-gray-800">Knowledge check score</p>
                  <p className="text-sm font-semibold text-beam-700 tabular-nums">{quizScore} / {dayOneQuestions.length} correct</p>
                </div>
              </section>

              <section className="rounded-2xl bg-slate-950 p-7 md:p-9 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">The central question</p>
                <h3 className="mt-4 text-2xl md:text-3xl font-medium leading-relaxed tracking-tight">
                  “Which of your current ventures generates the greatest reliable net cash flow per hour of your attention, and what evidence supports that?”
                </h3>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Do not answer from excitement, projections, or the size of a potential deal. Answer from collected cash, real costs, time invested, probability, and verifiable evidence. If the answer is not yet knowable, that is the first thing to measure.
                </p>
                <div className="mt-8 border-t border-white/15 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">Day One is complete when the baseline is honest.</p>
                    <p className="mt-1 text-sm text-slate-400">Clarity first. Then deliberate action.</p>
                  </div>
                  <button
                    type="button"
                    onClick={exportWorkbook}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-50"
                  >
                    Save a copy <Download className="w-4 h-4" />
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section id="resources" className="scroll-mt-36 bg-gray-50 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Study library"
            title="Learn from the source material."
            description="A curated starting library of open and accessible teaching from the institutions that inform this program. Course access and certificate pricing are controlled by each provider."
          />
          <div className="grid md:grid-cols-2 gap-4">
            {instituteResources.map((resource) => (
              <a
                key={resource.title}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-beam-300 hover:shadow-lg hover:shadow-gray-900/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-beam-700">{resource.institution}</p>
                    <h3 className="mt-3 text-lg font-semibold text-gray-950 group-hover:text-beam-700">{resource.title}</h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 shrink-0 text-gray-400 transition group-hover:text-beam-700" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{resource.description}</p>
                <p className="mt-4 text-xs font-medium text-gray-500">{resource.access}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 p-7 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-beam-700">The next step</p>
              <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-gray-950">Build the habit of making evidence-based decisions.</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">Return to your baseline as the year progresses. Update the evidence, revisit your priorities, and let better judgment compound.</p>
            </div>
            <a href="#day-one" className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-beam-800">
              Return to Day One <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
