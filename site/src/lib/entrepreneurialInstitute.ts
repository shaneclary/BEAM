export type InstituteModule = {
  month: number
  title: string
  focus: string
  outcome: string
  guidingQuestion: string
}

export type InstituteResource = {
  title: string
  institution: string
  href: string
  access: string
  description: string
}

export const instituteModules: InstituteModule[] = [
  {
    month: 1,
    title: 'The Entrepreneurial Foundation',
    focus: 'Founder judgment, financial fluency, personal stability, and strategic focus.',
    outcome: 'A founder baseline and a clear, evidence-based priority for the next 90 days.',
    guidingQuestion: 'Which of your current ventures creates the strongest combination of reliable cash flow, durable value, and meaningful impact?',
  },
  {
    month: 2,
    title: 'Customer & Market Intelligence',
    focus: 'Customer discovery, market structure, demand validation, and opportunity sizing.',
    outcome: 'A defined customer, validated problem, beachhead market, and evidence-backed opportunity estimate.',
    guidingQuestion: 'Who has the problem, how are they solving it now, and what evidence shows they will pay for a better solution?',
  },
  {
    month: 3,
    title: 'Business Models & Unit Economics',
    focus: 'Value creation, pricing, margins, acquisition costs, and cash conversion.',
    outcome: 'A business model that explains how one customer and one transaction create economic value.',
    guidingQuestion: 'Does the underlying unit economics improve as the business grows?',
  },
  {
    month: 4,
    title: 'Sales & Value Creation',
    focus: 'Positioning, offers, sales conversations, distribution, and customer acquisition.',
    outcome: 'A measurable go-to-market experiment with a defined customer, offer, channel, and conversion target.',
    guidingQuestion: 'What is the clearest path from a real customer problem to a paid transaction?',
  },
  {
    month: 5,
    title: 'Operations & Systems',
    focus: 'Process design, quality, constraints, capacity, and repeatable delivery.',
    outcome: 'A mapped core workflow, operating scorecard, and prioritized bottleneck improvement.',
    guidingQuestion: 'What currently limits reliable delivery, and what would remove that constraint?',
  },
  {
    month: 6,
    title: 'Strategy & Competitive Advantage',
    focus: 'Industry structure, differentiation, capabilities, trade-offs, and durable advantage.',
    outcome: 'A concise strategy that identifies where to compete, how to win, and what not to pursue.',
    guidingQuestion: 'What can this enterprise do exceptionally well that is difficult for competitors to reproduce?',
  },
  {
    month: 7,
    title: 'Negotiation & Deal Architecture',
    focus: 'Interests, leverage, counterparties, diligence, terms, and transaction sequencing.',
    outcome: 'A negotiation brief and a clearly structured agreement with evidence and conditions.',
    guidingQuestion: 'What must be true, documented, and verified before either side takes risk?',
  },
  {
    month: 8,
    title: 'Leadership & Human Potential',
    focus: 'Recruiting, delegation, accountability, decision rights, and team development.',
    outcome: 'A practical role map and a delegation plan that increases the capacity of the team.',
    guidingQuestion: 'What should only the founder do, and what should the founder make possible for others to do?',
  },
  {
    month: 9,
    title: 'Finance & Capital Formation',
    focus: 'Financial statements, valuation, capital structure, financing, and capital allocation.',
    outcome: 'An investment model with base, downside, and upside cases and explicit capital requirements.',
    guidingQuestion: 'Where does the next dollar of capital produce the strongest risk-adjusted return?',
  },
  {
    month: 10,
    title: 'Risk, Ethics & Governance',
    focus: 'Fiduciary duties, conflicts, controls, compliance, reputation, and risk management.',
    outcome: 'A ranked risk register, governance map, and decision-rights framework.',
    guidingQuestion: 'What could impair the enterprise, its stakeholders, or its credibility—and how would we know early?',
  },
  {
    month: 11,
    title: 'Enterprise Architecture',
    focus: 'Portfolio design, holding structures, shared services, governance, and capital flows.',
    outcome: 'A coherent map of the enterprise, its ventures, ownership, shared capabilities, and controls.',
    guidingQuestion: 'How can several ventures reinforce one another without creating unnecessary complexity or risk?',
  },
  {
    month: 12,
    title: 'The Generative Entrepreneur',
    focus: 'Stewardship, mentorship, institutional knowledge, and developing other builders.',
    outcome: 'A practical framework for transferring judgment, opportunity, and capability to others.',
    guidingQuestion: 'What can you build that continues creating value and developing people beyond your direct involvement?',
  },
]

export const successDimensions = [
  {
    number: '01',
    title: 'Personal stability',
    description: 'The enterprise supports a life worth living: health, family, security, freedom, and meaningful relationships.',
  },
  {
    number: '02',
    title: 'Customer value',
    description: 'The business solves a real problem for a clearly understood customer—and earns the right to be paid.',
  },
  {
    number: '03',
    title: 'Financial resilience',
    description: 'The economics are understood, cash is managed, obligations are met, and the business can withstand setbacks.',
  },
  {
    number: '04',
    title: 'Operational independence',
    description: 'The work can be delivered reliably through sound systems, capable people, and clear decision rights.',
  },
  {
    number: '05',
    title: 'Contribution and compounding',
    description: 'The enterprise builds durable value, develops people, and contributes something worthwhile beyond the transaction.',
  },
]

export const dayOneLessons = [
  {
    id: 'success',
    number: '01',
    title: 'Define entrepreneurial success',
    time: '8 minutes',
    purpose: 'Establish the standard by which you will evaluate opportunities and make trade-offs.',
    teaching: 'Revenue and valuation are incomplete measures of success. A business can grow while weakening the founder’s financial security, family life, health, or freedom. Evaluate the whole enterprise and the life it supports.',
    exercise: 'Write a short definition of success that gives each of the five dimensions a place. Identify which dimension is currently strongest and which deserves more attention.',
    takeaway: 'A useful ambition must serve the life and contribution it is meant to create.',
  },
  {
    id: 'financial-fluency',
    number: '02',
    title: 'Understand revenue, profit, and cash flow',
    time: '12 minutes',
    purpose: 'Learn to distinguish sales activity, accounting performance, and actual liquidity.',
    teaching: 'Revenue is what a business earns from sales under its accounting rules. Profit is revenue less recognized expenses. Cash flow tracks money actually entering and leaving the business over time. A sale can create revenue before the customer pays; a profitable business can still run out of cash when collections lag, inventory grows, debt comes due, or capital spending accelerates.',
    exercise: 'Choose one venture. Write down one recent sale, when it was recognized as revenue, when cash was or will be collected, the direct costs, and any cash obligations that arrive before collection.',
    takeaway: 'Revenue is not profit. Profit is not cash. Timing can determine whether a business survives.',
  },
  {
    id: 'separation',
    number: '03',
    title: 'Separate personal and enterprise finances',
    time: '10 minutes',
    purpose: 'Make the economic health of the business visible without confusing it with household finances.',
    teaching: 'Keep business and household accounts, records, and obligations distinct. Track owner compensation and distributions explicitly. Identify tax reserves, debt service, working capital, and cash that is committed to future obligations. A business bank balance is not automatically available personal income.',
    exercise: 'List the accounts and records you use for one venture. Note where personal and business transactions are cleanly separated and where reconciliation or professional bookkeeping support is needed.',
    takeaway: 'Clear separation produces better decisions and makes diligence, tax preparation, and governance more reliable.',
  },
  {
    id: 'focus',
    number: '04',
    title: 'Treat attention as invested capital',
    time: '12 minutes',
    purpose: 'Compare opportunities by evidence, risk, time, and the cost of what you cannot do instead.',
    teaching: 'A founder’s attention is scarce capital. A large potential transaction can still be a poor near-term priority if the counterparty is unverified, the timeline is speculative, capital requirements are excessive, or the founder’s time is consumed without progress. Compare opportunities using evidence of demand, probability of closing, cash timing, risk, capital required, and hours of founder attention.',
    exercise: 'Rank your highest-probability income opportunities. For each, record the evidence, next milestone, expected cash timing, capital required, key risk, and your estimated hours of attention.',
    takeaway: 'Prioritize the strongest evidence-adjusted opportunity—not simply the largest headline number.',
  },
  {
    id: 'baseline',
    number: '05',
    title: 'Establish your founder baseline',
    time: '12 minutes',
    purpose: 'Create a starting point against which future decisions and progress can be measured.',
    teaching: 'A baseline is not a forecast or a promise. It is a transparent snapshot of what is known, what is estimated, and what remains unknown. Separate essential household needs from dependable after-tax income. For each venture, distinguish collected cash from pipeline, committed capital, and hoped-for transactions.',
    exercise: 'Complete the private baseline worksheet below. Ranges are acceptable. Mark estimates clearly and identify the records you would use to verify them.',
    takeaway: 'You cannot manage what you have not made visible. Start with honest numbers, not optimistic assumptions.',
  },
]

export const dayOneQuestions = [
  {
    id: 'q1',
    question: 'A company reports growing revenue but cannot consistently pay suppliers on time. What should you examine first?',
    options: [
      'Its social media reach and brand awareness',
      'Cash conversion, receivables, working capital, and payment timing',
      'Whether it should immediately launch another product',
    ],
    answer: 1,
    explanation: 'Revenue recognition and cash collection are different. Working-capital pressure can create a liquidity crisis even when reported sales are growing.',
  },
  {
    id: 'q2',
    question: 'Which is the strongest basis for prioritizing a venture over the next 90 days?',
    options: [
      'The largest potential transaction value',
      'The idea that feels most exciting',
      'The strongest evidence-adjusted combination of demand, cash potential, risk, capital needs, and founder attention',
    ],
    answer: 2,
    explanation: 'A sound allocation decision weighs evidence, uncertainty, time, capital, and opportunity cost—not headline size or enthusiasm alone.',
  },
  {
    id: 'q3',
    question: 'What is the purpose of a founder financial baseline?',
    options: [
      'To make a transparent starting point for planning and measurement',
      'To guarantee that a business will succeed',
      'To value every venture using the same assumptions',
    ],
    answer: 0,
    explanation: 'A baseline makes the current position visible. It improves planning but cannot eliminate risk or guarantee an outcome.',
  },
]

export const instituteResources: InstituteResource[] = [
  {
    title: 'Introduction to Financial Accounting',
    institution: 'The Wharton School · University of Pennsylvania',
    href: 'https://www.coursera.org/learn/wharton-accounting',
    access: 'Free enrollment option; certificate may be paid',
    description: 'A practical foundation in financial statements, revenue recognition, balance sheets, and cash flow.',
  },
  {
    title: 'New Enterprises · 15.390',
    institution: 'MIT Sloan · OpenCourseWare',
    href: 'https://ocw.mit.edu/courses/15-390-new-enterprises-spring-2013/',
    access: 'Free open course materials',
    description: 'Market opportunity, venture concept, business planning, and the process of starting a new enterprise.',
  },
  {
    title: 'Nuts and Bolts of New Ventures · 15.393',
    institution: 'MIT Sloan · OpenCourseWare',
    href: 'https://ocw.mit.edu/courses/15-393-nuts-and-bolts-of-new-ventures-january-iap-2025/',
    access: 'Free open course materials',
    description: 'Customer identification, business models, projections, legal and operational issues, and financing alternatives.',
  },
  {
    title: 'Stanford eCorner',
    institution: 'Stanford Technology Ventures Program',
    href: 'https://ecorner.stanford.edu/',
    access: 'Free videos, articles, and podcasts',
    description: 'Founder and investor perspectives on innovation, leadership, strategy, company culture, and building ventures.',
  },
]
