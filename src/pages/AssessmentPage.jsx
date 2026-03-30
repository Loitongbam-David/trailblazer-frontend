import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ASSESSMENTS = {
  frontend: [
    { topic: 'HTML Fundamentals',       question: 'Can you write semantic HTML5 with forms and accessibility attributes?',    options: ['Never used HTML', 'Know basic tags', 'Comfortable with semantic HTML', 'Expert — write accessible HTML daily'] },
    { topic: 'CSS Basics',              question: 'How comfortable are you with CSS selectors and the box model?',             options: ['What is CSS?', 'Know basic styling', 'Comfortable with layouts', 'Expert — write complex CSS'] },
    { topic: 'JavaScript Fundamentals', question: 'Can you write JavaScript functions, loops, and manipulate the DOM?',       options: ['Never written JS', 'Know variables/functions', 'Comfortable with DOM', 'Expert — write complex logic'] },
    { topic: 'React Basics',            question: 'How familiar are you with React components and props?',                    options: ['Never used React', 'Seen some tutorials', 'Built small apps', 'Expert — build production apps'] },
    { topic: 'TypeScript',              question: 'Can you add type annotations and interfaces to JavaScript code?',          options: ['Never used TS', 'Know basic types', 'Use interfaces/generics', 'Expert — full TS projects'] },
  ],
  backend: [
    { topic: 'Node.js Basics',          question: 'Can you build a basic HTTP server with Node.js?',                          options: ['Never used Node', 'Ran some scripts', 'Built basic servers', 'Expert — production Node apps'] },
    { topic: 'Databases SQL',           question: 'Can you write SQL queries with JOINs and indexes?',                       options: ['Never used SQL', 'Know SELECT/INSERT', 'Write JOINs/subqueries', 'Expert — optimize complex queries'] },
    { topic: 'REST API Design',         question: 'Have you designed and built RESTful APIs?',                                options: ['Never built an API', 'Know what REST is', 'Built CRUD APIs', 'Expert — design scalable APIs'] },
    { topic: 'Authentication & Auth',   question: 'Have you implemented JWT or OAuth authentication?',                       options: ['Never done auth', 'Used libraries', 'Implemented JWT', 'Expert — built auth systems'] },
    { topic: 'Databases NoSQL',         question: 'Have you worked with MongoDB or other NoSQL databases?',                  options: ['Never used NoSQL', 'Know the concept', 'Built with MongoDB', 'Expert — design schemas'] },
  ],
  data: [
    { topic: 'Python for Data',         question: 'Can you write Python scripts for data processing?',                       options: ['Never written Python', 'Know basic syntax', 'Write scripts regularly', 'Expert — advanced Python'] },
    { topic: 'NumPy & Pandas',          question: 'Can you manipulate DataFrames and perform data cleaning?',                options: ['Never used Pandas', 'Know basic operations', 'Clean and merge data', 'Expert — complex transformations'] },
    { topic: 'Statistics & Probability',question: 'Do you understand hypothesis testing and probability distributions?',     options: ['Avoid math', 'Know basic stats', 'Apply statistical tests', 'Expert — Bayesian thinking'] },
    { topic: 'Machine Learning Basics', question: 'Have you trained ML models with scikit-learn?',                           options: ['Never touched ML', 'Done tutorials', 'Trained real models', 'Expert — production ML'] },
    { topic: 'SQL for Data Analysis',   question: 'Can you write analytical SQL with window functions and CTEs?',            options: ['Basic SQL only', 'Know GROUP BY', 'Write window functions', 'Expert — complex analytics'] },
  ],
  ai: [
    { topic: 'Python Advanced',         question: 'Are you comfortable with Python decorators, generators, and async?',      options: ['Basic Python only', 'Know OOP', 'Use advanced features', 'Expert — write libraries'] },
    { topic: 'Deep Learning Fundamentals', question: 'Do you understand neural networks and backpropagation?',              options: ['Never studied DL', 'Know the concept', 'Trained NNs', 'Expert — design architectures'] },
    { topic: 'NLP & Transformers',      question: 'Have you worked with transformer models and embeddings?',                 options: ['Never used NLP', 'Know tokenization', 'Fine-tuned models', 'Expert — build from scratch'] },
    { topic: 'LLM Engineering',         question: 'Have you built applications using LLMs and RAG pipelines?',              options: ['Never used LLMs', 'Tried ChatGPT API', 'Built LLM apps', 'Expert — production RAG'] },
    { topic: 'MLOps',                   question: 'Can you set up ML experiment tracking and model deployment pipelines?',   options: ['No MLOps experience', 'Know the concept', 'Used MLflow/DVC', 'Expert — full MLOps pipelines'] },
  ],
  devops: [
    { topic: 'Linux & Command Line',    question: 'How comfortable are you with Linux administration and shell scripting?',  options: ['Scared of terminal', 'Know basic commands', 'Write shell scripts', 'Expert — sysadmin level'] },
    { topic: 'Docker',                  question: 'Can you containerize apps and write Docker Compose files?',               options: ['Never used Docker', 'Pulled images only', 'Write Dockerfiles', 'Expert — multi-stage builds'] },
    { topic: 'Kubernetes',              question: 'Can you deploy and manage workloads on Kubernetes?',                     options: ['Never used K8s', 'Know what pods are', 'Deploy apps', 'Expert — manage clusters'] },
    { topic: 'CI/CD Pipelines',         question: 'Have you built automated build and deployment pipelines?',               options: ['No CI/CD experience', 'Used existing pipelines', 'Built GitHub Actions', 'Expert — complex pipelines'] },
    { topic: 'Cloud AWS',               question: 'How experienced are you with AWS core services?',                        options: ['Never used AWS', 'Used S3/EC2 basics', 'Deploy apps on AWS', 'Expert — architect solutions'] },
  ],
  mobile: [
    { topic: 'React Native Basics',     question: 'Have you built mobile apps with React Native?',                          options: ['Never tried mobile', 'Done a tutorial', 'Built basic apps', 'Expert — production apps'] },
    { topic: 'Mobile Navigation',       question: 'Can you implement stack, tab, and drawer navigation?',                   options: ['No RN experience', 'Know React Router', 'Used React Navigation', 'Expert — complex nav'] },
    { topic: 'Mobile APIs & Storage',   question: 'Have you integrated REST APIs and local storage in mobile apps?',        options: ['No experience', 'Used fetch in web', 'Integrated APIs in RN', 'Expert — offline-first apps'] },
    { topic: 'App Store Deployment',    question: 'Have you published an app to the App Store or Play Store?',             options: ['Never published', 'Know the process', 'Published one app', 'Expert — multiple releases'] },
    { topic: 'React Native Advanced',   question: 'Can you handle animations, gestures, and native modules?',              options: ['Basic RN only', 'Know Animated API', 'Use Reanimated', 'Expert — native modules'] },
  ],
  cybersecurity: [
    { topic: 'Networking Fundamentals', question: 'Do you understand TCP/IP, DNS, and network protocols?',                  options: ['Not sure what TCP is', 'Know basic networking', 'Analyze packets', 'Expert — network design'] },
    { topic: 'Linux Security',          question: 'Can you harden a Linux system and manage permissions?',                  options: ['Basic Linux user', 'Know chmod/users', 'Harden servers', 'Expert — security audits'] },
    { topic: 'Ethical Hacking Basics',  question: 'Have you performed reconnaissance and vulnerability scanning?',          options: ['No hacking experience', 'Read about it', 'Used Nmap/Metasploit', 'Expert — pen testing'] },
    { topic: 'Web Application Security',question:'Can you identify and exploit OWASP Top 10 vulnerabilities?',                       options: ['No web sec experience', 'Know OWASP exists', 'Found real bugs', 'Expert — bug bounty hunter'] },
    { topic: 'Cryptography',            question: 'Do you understand encryption algorithms and PKI?',                       options: ['Encryption is magic', 'Know symmetric/asymmetric', 'Implement crypto', 'Expert — design PKI'] },
  ],
  blockchain: [
    { topic: 'Blockchain Fundamentals', question: 'Do you understand how blockchain consensus and hashing works?',          options: ['Never studied blockchain', 'Know Bitcoin basics', 'Understand consensus', 'Expert — design protocols'] },
    { topic: 'Solidity Basics',         question: 'Can you write basic smart contracts in Solidity?',                       options: ['Never written Solidity', 'Read some contracts', 'Written basic contracts', 'Expert — complex contracts'] },
    { topic: 'Web3.js & Ethers.js',     question: 'Have you connected a frontend to smart contracts?',                     options: ['No Web3 experience', 'Used MetaMask', 'Connected contracts', 'Expert — build dApps'] },
    { topic: 'Smart Contract Security', question: 'Can you identify reentrancy and access control vulnerabilities?',       options: ['No security knowledge', 'Know reentrancy exists', 'Audit contracts', 'Expert — write secure contracts'] },
    { topic: 'DeFi Protocols',          question: 'Do you understand how AMMs and liquidity pools work?',                  options: ['DeFi is confusing', 'Used DeFi protocols', 'Understand mechanics', 'Expert — build protocols'] },
  ],
  cloud: [
    { topic: 'Cloud Fundamentals',      question: 'Do you understand IaaS, PaaS, SaaS, and cloud concepts?',               options: ['No cloud experience', 'Know the terms', 'Deploy to cloud', 'Expert — architect solutions'] },
    { topic: 'AWS Core Services',       question: 'Can you use EC2, S3, RDS, and Lambda effectively?',                     options: ['Never used AWS', 'Used S3 only', 'Deploy full apps', 'Expert — complex architectures'] },
    { topic: 'Cloud Networking',        question: 'Can you design VPCs with subnets, security groups, and routing?',      options: ['No networking knowledge', 'Know basic VPCs', 'Design networks', 'Expert — Transit Gateway'] },
    { topic: 'Serverless Architecture', question: 'Have you built event-driven serverless applications?',                  options: ['Never used Lambda', 'Triggered basic functions', 'Built serverless apps', 'Expert — complex event systems'] },
    { topic: 'Infrastructure as Code',  question: 'Can you provision infrastructure with Terraform?',                      options: ['No IaC experience', 'Know what Terraform is', 'Written TF configs', 'Expert — modules and state'] },
  ],
}

const SCORE_MAP = [10, 40, 75, 100]

export default function AssessmentPage({ user, careerGoal, onComplete }) {
  const career = careerGoal?.toLowerCase().replace(/\s+/g, '_').replace(/\//g, '_')
  const careerKey = Object.keys(ASSESSMENTS).find(k => career?.includes(k)) || 'frontend'
  const questions = ASSESSMENTS[careerKey] || ASSESSMENTS.frontend

  const [answers, setAnswers] = useState({})
  const [current, setCurrent] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const question = questions[current]
  const progress = ((current) / questions.length) * 100

  const handleAnswer = (optionIndex) => {
    setAnswers(prev => ({ ...prev, [question.topic]: SCORE_MAP[optionIndex] }))
    if (current < questions.length - 1) {
      setTimeout(() => setCurrent(c => c + 1), 300)
    }
  }

  const handleSubmit = async () => {
  setSubmitting(true)
  try {
    // Step 1 — generate personalized roadmap
    await fetch(`${import.meta.env.VITE_API_URL}/api/roadmap/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: user.id,
        career_goal: careerGoal,
        experience_level: Object.keys(answers).length > 0
          ? getExperienceLevel(answers)
          : 'beginner',
        weekly_hours: 10,
      })
    })

    // Step 2 — apply assessment scores
    await fetch(`${import.meta.env.VITE_API_URL}/api/roadmap/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: user.id,
        career_goal: careerGoal,
        topic_scores: answers,
      })
    })

    onComplete()
  } catch (err) {
    console.error(err)
  } finally {
    setSubmitting(false)
  }
}

// Helper to detect experience from answers
const getExperienceLevel = (answers) => {
  const scores = Object.values(answers)
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length
  if (avg >= 70) return 'advanced'
  if (avg >= 40) return 'intermediate'
  return 'beginner'
}

  const allAnswered = Object.keys(answers).length === questions.length

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg-base)', padding: '24px',
    }}>
      <div style={{ width: '100%', maxWidth: '600px', animation: 'fadeUp 0.5s ease both' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <p style={{ fontSize: '12px', fontWeight: 600, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
            Skill Assessment
          </p>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '26px', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            What do you already know?
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '6px' }}>
            Be honest — this helps us skip topics you've mastered
          </p>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Question {current + 1} of {questions.length}</span>
            <span style={{ fontSize: '12px', color: '#818cf8', fontFamily: 'JetBrains Mono, monospace' }}>{Math.round(progress)}%</span>
          </div>
          <div style={{ height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)' }}>
            <div style={{
              height: '100%', borderRadius: '2px', transition: 'width 0.4s ease',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
              boxShadow: '0 0 10px rgba(99,102,241,0.5)',
            }} />
          </div>
        </div>

        {/* Question card */}
        <div style={{
          background: 'rgba(255,255,255,0.03)', borderRadius: '24px',
          border: '1px solid rgba(255,255,255,0.08)', padding: '32px', marginBottom: '16px',
          boxShadow: '0 0 60px rgba(0,0,0,0.3)',
        }}>
          <div style={{
            display: 'inline-block', fontSize: '11px', fontWeight: 600, color: '#06b6d4',
            background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)',
            padding: '3px 10px', borderRadius: '20px', marginBottom: '16px',
            fontFamily: 'JetBrains Mono, monospace',
          }}>{question.topic}</div>

          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '18px', color: 'var(--text-primary)', marginBottom: '24px', lineHeight: 1.4 }}>
            {question.question}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {question.options.map((opt, i) => {
              const isSelected = answers[question.topic] === SCORE_MAP[i]
              return (
                <button key={i} onClick={() => handleAnswer(i)}
                  style={{
                    padding: '14px 18px', borderRadius: '14px', textAlign: 'left', cursor: 'pointer',
                    background: isSelected ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${isSelected ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'}`,
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontSize: '14px', fontFamily: 'Space Grotesk, sans-serif',
                    display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.2s',
                    boxShadow: isSelected ? '0 4px 16px rgba(99,102,241,0.15)' : 'none',
                  }}>
                  <span style={{
                    width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '11px', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace',
                    background: isSelected ? '#6366f1' : 'rgba(255,255,255,0.06)',
                    color: isSelected ? 'white' : 'var(--text-muted)',
                    border: `1px solid ${isSelected ? 'transparent' : 'rgba(255,255,255,0.1)'}`,
                    transition: 'all 0.2s',
                  }}>{String.fromCharCode(65 + i)}</span>
                  {opt}
                </button>
              )
            })}
          </div>
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => setCurrent(c => Math.max(0, c - 1))}
            disabled={current === 0}
            style={{
              padding: '12px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)',
              background: 'transparent', color: 'var(--text-muted)', cursor: current === 0 ? 'not-allowed' : 'pointer',
              fontSize: '13px', fontFamily: 'Space Grotesk, sans-serif', opacity: current === 0 ? 0.4 : 1,
            }}>← Back</button>

          {current < questions.length - 1 ? (
            <button onClick={() => setCurrent(c => c + 1)}
              disabled={!answers[question.topic]}
              className="btn-primary"
              style={{ padding: '12px 28px', fontSize: '13px', opacity: answers[question.topic] ? 1 : 0.4 }}>
              Next →
            </button>
          ) : (
            <button onClick={handleSubmit}
              disabled={!allAnswered || submitting}
              className="btn-primary"
              style={{ padding: '12px 28px', fontSize: '13px', opacity: allAnswered ? 1 : 0.4 }}>
              {submitting ? 'Applying results...' : '✓ Apply Assessment'}
            </button>
          )}
        </div>

        {/* Skip */}
        <p style={{ textAlign: 'center', marginTop: '16px' }}>
          <button onClick={onComplete}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }}>
            Skip assessment — start from the beginning
          </button>
        </p>
      </div>
    </div>
  )
}