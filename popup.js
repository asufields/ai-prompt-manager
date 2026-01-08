// Premium Prompts Library - 100+ Time-Saving Prompts
// Copy these into your popup.js defaultPrompts array

const premiumPrompts = [
  // WRITING & CONTENT (20 prompts)
  {
    id: 101,
    title: "SEO Article Framework",
    category: "Writing",
    text: "Write an SEO-optimized article about [TOPIC] that: 1) Targets the keyword '[KEYWORD]' naturally, 2) Includes H2 and H3 subheadings, 3) Answers common questions, 4) Is 1500-2000 words, 5) Includes a meta description (155 chars max). Structure: Introduction with hook → Problem statement → Solution sections → Conclusion with CTA.",
    tags: ["seo", "content", "blog", "writing"]
  },
  {
    id: 102,
    title: "LinkedIn Post Viral Format",
    category: "Writing",
    text: "Create a LinkedIn post about [TOPIC] using this proven format: 1) Start with a bold statement or question, 2) Share a personal story or case study (3-4 sentences), 3) Break down 3-5 key lessons with line breaks, 4) End with an engaging question. Keep it under 1300 characters. Use short paragraphs and strategic line breaks for readability.",
    tags: ["linkedin", "social", "viral", "engagement"]
  },
  {
    id: 103,
    title: "Product Description Converter",
    category: "Writing",
    text: "Transform these product features into compelling benefits-focused copy: [PASTE FEATURES]. For each feature, explain: 1) What problem it solves, 2) How it makes the customer's life better, 3) Use sensory and emotional language, 4) Include a mini story if possible. End with a strong CTA.",
    tags: ["copywriting", "ecommerce", "sales", "marketing"]
  },
  {
    id: 104,
    title: "Email Subject Line Generator",
    category: "Writing",
    text: "Generate 10 email subject lines for [CAMPAIGN/TOPIC] that: 1) Are under 50 characters, 2) Create curiosity or urgency, 3) Include power words, 4) Are personalized where possible, 5) Avoid spam triggers. Provide a mix of styles: question-based, benefit-driven, curiosity-driven, and urgent.",
    tags: ["email", "marketing", "subject-lines", "copywriting"]
  },
  {
    id: 105,
    title: "Meeting Notes Summarizer",
    category: "Writing",
    text: "Summarize these meeting notes into a professional format: [PASTE NOTES]. Include: 1) Meeting date and attendees, 2) Key decisions made, 3) Action items with owners and deadlines, 4) Open questions or blockers, 5) Next steps. Format for easy scanning.",
    tags: ["meetings", "productivity", "business", "summary"]
  },
  {
    id: 106,
    title: "Press Release Template",
    category: "Writing",
    text: "Write a press release about [NEWS/ANNOUNCEMENT] following AP style: 1) Compelling headline (under 80 chars), 2) Dateline and strong lead paragraph with who/what/when/where/why, 3) Quote from key executive, 4) Supporting details and context, 5) Second quote from customer or partner, 6) Boilerplate about company, 7) Media contact info.",
    tags: ["pr", "press", "news", "business"]
  },
  {
    id: 107,
    title: "Thread Creator (Twitter/X)",
    category: "Writing",
    text: "Turn this idea into a viral Twitter/X thread: [TOPIC/IDEA]. Create 8-12 tweets that: 1) Start with a hook that promises value, 2) Use the '1/' numbering format, 3) Include one key point per tweet, 4) Add relevant emojis strategically, 5) End with a CTA (follow, retweet, or link), 6) Keep each tweet under 280 characters.",
    tags: ["twitter", "threads", "social", "viral"]
  },
  {
    id: 108,
    title: "Job Description Writer",
    category: "Writing",
    text: "Create a compelling job description for [JOB TITLE] that includes: 1) Exciting company overview (2-3 sentences), 2) Role mission and impact, 3) Key responsibilities (5-7 bullets), 4) Must-have qualifications, 5) Nice-to-have skills, 6) Benefits and perks, 7) Salary range (if applicable), 8) How to apply. Use inclusive language and avoid jargon.",
    tags: ["hr", "recruiting", "hiring", "business"]
  },
  {
    id: 109,
    title: "Newsletter Content Planner",
    category: "Writing",
    text: "Create a 4-week newsletter content calendar for [NICHE/AUDIENCE]. For each week provide: 1) Main topic and angle, 2) Subject line (50 chars max), 3) 3-4 content sections with descriptions, 4) CTA for that week, 5) Suggested images or graphics. Focus on providing value and building engagement.",
    tags: ["newsletter", "content-planning", "email", "strategy"]
  },
  {
    id: 110,
    title: "Video Script Framework",
    category: "Writing",
    text: "Write a video script for [VIDEO TOPIC] (target length: [X] minutes) with this structure: 1) Hook (first 3 seconds), 2) Introduction (who you are, what they'll learn), 3) Main content in 3-5 sections with clear transitions, 4) Practical examples or demonstrations, 5) Recap of key points, 6) CTA and outro. Include [VISUAL CUES] in brackets.",
    tags: ["video", "script", "youtube", "content"]
  },
  {
    id: 111,
    title: "Landing Page Copywriter",
    category: "Writing",
    text: "Write high-converting landing page copy for [PRODUCT/SERVICE]. Include: 1) Attention-grabbing headline with clear value prop, 2) Subheadline explaining who it's for, 3) Problem agitation section, 4) Solution presentation (3 key benefits), 5) How it works (3-4 steps), 6) Social proof section, 7) Pricing, 8) FAQ (5 questions), 9) Final CTA with urgency.",
    tags: ["landing-page", "conversion", "copywriting", "sales"]
  },
  {
    id: 112,
    title: "Proposal Executive Summary",
    category: "Writing",
    text: "Create an executive summary for this proposal: [PASTE PROPOSAL DETAILS]. In 250-300 words, cover: 1) Client's key challenge, 2) Proposed solution overview, 3) Expected outcomes and ROI, 4) Timeline and investment, 5) Why we're the right partner. Write for C-level executives who need to make quick decisions.",
    tags: ["proposal", "business", "executive", "sales"]
  },
  {
    id: 113,
    title: "Case Study Template",
    category: "Writing",
    text: "Write a customer case study about [CLIENT/PROJECT] following this structure: 1) Client background (2-3 sentences), 2) The Challenge (specific problem with metrics), 3) The Solution (what you implemented, why it worked), 4) The Results (quantifiable outcomes with % improvements), 5) Client testimonial quote, 6) Key takeaways (3-4 bullets). Use storytelling and specific numbers.",
    tags: ["case-study", "marketing", "sales", "proof"]
  },
  {
    id: 114,
    title: "Instagram Caption Formula",
    category: "Writing",
    text: "Write an Instagram caption for [POST TOPIC/IMAGE] that: 1) Starts with a relatable hook (not emoji overload), 2) Tells a mini-story or shares value (3-5 sentences), 3) Uses strategic line breaks for readability, 4) Includes 3-5 relevant hashtags at the end, 5) Ends with a question to boost engagement. Keep authentic and conversational.",
    tags: ["instagram", "social", "captions", "engagement"]
  },
  {
    id: 115,
    title: "White Paper Outline",
    category: "Writing",
    text: "Create a detailed outline for a white paper on [TOPIC] that: 1) Starts with executive summary, 2) Defines the problem with data/research, 3) Analyzes current solutions and gaps, 4) Presents your approach/solution, 5) Includes case examples, 6) Provides implementation framework, 7) Conclusion with next steps. Target length: 10-15 pages.",
    tags: ["white-paper", "b2b", "thought-leadership", "research"]
  },
  {
    id: 116,
    title: "Thank You Email After Meeting",
    category: "Writing",
    text: "Write a professional thank-you email after meeting about [MEETING TOPIC] with [PERSON/COMPANY]. Include: 1) Appreciation for their time, 2) Brief recap of key discussion points, 3) Confirmation of agreed action items, 4) Any promised follow-up materials, 5) Clear next steps with timeline, 6) Professional but warm closing. Keep under 150 words.",
    tags: ["email", "business", "follow-up", "networking"]
  },
  {
    id: 117,
    title: "FAQ Section Generator",
    category: "Writing",
    text: "Create an FAQ section for [PRODUCT/SERVICE/TOPIC] with 10-12 questions that address: 1) Basic functionality questions, 2) Common objections, 3) Pricing and payment concerns, 4) Technical requirements, 5) Support and guarantees. For each question, provide a clear, concise answer (2-4 sentences) that builds confidence and reduces friction.",
    tags: ["faq", "support", "content", "conversion"]
  },
  {
    id: 118,
    title: "Testimonial Request Email",
    category: "Writing",
    text: "Write an email requesting a testimonial from [CLIENT NAME] about [PROJECT/SERVICE]. Make it easy for them by: 1) Expressing gratitude for their business, 2) Providing 3-4 specific questions to answer (about problem, solution, results), 3) Offering to draft it for their review, 4) Suggesting where it will be used, 5) Keeping it brief and appreciative. Include a one-click response option.",
    tags: ["testimonial", "email", "social-proof", "marketing"]
  },
  {
    id: 119,
    title: "Cold Outreach DM Template",
    category: "Writing",
    text: "Write a cold outreach message for [PLATFORM] to [TARGET AUDIENCE] about [OFFER/VALUE]. Structure: 1) Personalized opening (reference their work/post), 2) Quick credibility builder (1 sentence), 3) Specific value you can provide (not vague), 4) Soft ask (not pushy), 5) Easy out. Max 100 words. Focus on giving value first.",
    tags: ["outreach", "dm", "networking", "sales"]
  },
  {
    id: 120,
    title: "Webinar Promotion Email",
    category: "Writing",
    text: "Create a promotional email for webinar: [WEBINAR TITLE] on [DATE/TIME]. Include: 1) Subject line with curiosity + benefit, 2) Compelling opening that highlights pain point, 3) What attendees will learn (3-5 bullets), 4) Speaker credibility, 5) Date/time/duration clearly displayed, 6) Registration CTA (appears twice), 7) P.S. with urgency or bonus.",
    tags: ["webinar", "email", "promotion", "marketing"]
  },

  // BUSINESS & STRATEGY (20 prompts)
  {
    id: 201,
    title: "SWOT Analysis Generator",
    category: "Business",
    text: "Conduct a comprehensive SWOT analysis for [COMPANY/PROJECT/IDEA]. For each quadrant, provide 5-7 specific items: STRENGTHS (internal advantages), WEAKNESSES (internal limitations), OPPORTUNITIES (external possibilities), THREATS (external risks). Then suggest 3-5 strategic actions based on the analysis. Be specific and actionable.",
    tags: ["strategy", "analysis", "planning", "business"]
  },
  {
    id: 202,
    title: "Competitive Analysis Report",
    category: "Business",
    text: "Analyze competitors for [PRODUCT/SERVICE] in [MARKET]. For each top 5 competitors, research and document: 1) Core offering and positioning, 2) Pricing strategy, 3) Key strengths, 4) Weaknesses or gaps, 5) Target audience, 6) Marketing channels. Then provide: Competitive advantages we can leverage, Market gaps we can fill, Recommendations for differentiation.",
    tags: ["competitive", "analysis", "strategy", "research"]
  },
  {
    id: 203,
    title: "ROI Calculator Builder",
    category: "Business",
    text: "Create an ROI analysis for [INVESTMENT/PROJECT] that includes: 1) Total investment required (one-time + recurring), 2) Expected benefits (quantified monthly), 3) Payback period calculation, 4) 3-year projected ROI, 5) Risk factors and assumptions, 6) Best case / worst case scenarios. Present in clear table format with explanations.",
    tags: ["roi", "finance", "analysis", "business-case"]
  },
  {
    id: 204,
    title: "One-Pager Template",
    category: "Business",
    text: "Create a one-page business overview for [COMPANY/PROJECT] that includes: 1) Bold headline (value proposition), 2) The Problem (2-3 sentences), 3) Our Solution (2-3 sentences), 4) Key Benefits (3-4 bullets), 5) How It Works (3 steps), 6) Traction/Proof (metrics or testimonials), 7) Team highlights, 8) CTA. Designed to be understood in 60 seconds.",
    tags: ["one-pager", "pitch", "business", "summary"]
  },
  {
    id: 205,
    title: "OKR Framework Builder",
    category: "Business",
    text: "Create quarterly OKRs (Objectives and Key Results) for [TEAM/DEPARTMENT/COMPANY]. Generate 3-4 objectives that are ambitious and inspirational. For each objective, provide 3-4 measurable key results with: current baseline, target number, and success metric. Ensure objectives align with [COMPANY GOAL] and are achievable but stretching.",
    tags: ["okr", "goals", "planning", "management"]
  },
  {
    id: 206,
    title: "Pricing Strategy Analyzer",
    category: "Business",
    text: "Develop a pricing strategy for [PRODUCT/SERVICE]. Analyze: 1) Cost structure (fixed + variable), 2) Competitor pricing benchmarks, 3) Value-based pricing calculation, 4) Psychological pricing tactics, 5) Tiered pricing options (if applicable). Recommend optimal pricing with rationale, expected margins, and positioning implications.",
    tags: ["pricing", "strategy", "finance", "revenue"]
  },
  {
    id: 207,
    title: "Go-To-Market Plan",
    category: "Business",
    text: "Create a go-to-market plan for launching [PRODUCT/SERVICE]. Include: 1) Target customer profile (ICP), 2) Value proposition and positioning, 3) Marketing channels and tactics (prioritized), 4) Sales strategy and process, 5) Success metrics (KPIs), 6) 90-day launch timeline, 7) Budget allocation, 8) Risk mitigation. Make it actionable and specific.",
    tags: ["gtm", "launch", "strategy", "marketing"]
  },
  {
    id: 208,
    title: "Customer Journey Mapper",
    category: "Business",
    text: "Map the customer journey for [PRODUCT/SERVICE] across these stages: Awareness → Consideration → Decision → Retention → Advocacy. For each stage identify: 1) Customer goals and questions, 2) Touchpoints and channels, 3) Potential friction points, 4) Content and messaging needed, 5) Success metrics. Highlight opportunities for improvement.",
    tags: ["customer-journey", "ux", "strategy", "marketing"]
  },
  {
    id: 209,
    title: "Partnership Proposal",
    category: "Business",
    text: "Draft a partnership proposal for [PARTNER COMPANY] about [PARTNERSHIP IDEA]. Structure: 1) Opening (mutual benefit statement), 2) Background on both companies, 3) Partnership vision and goals, 4) Specific collaboration model, 5) Benefits for each party, 6) Resource commitments, 7) Success metrics, 8) Proposed timeline, 9) Next steps. Professional but enthusiastic tone.",
    tags: ["partnership", "proposal", "business-development", "collaboration"]
  },
  {
    id: 210,
    title: "Quarterly Business Review",
    category: "Business",
    text: "Create a QBR (Quarterly Business Review) for [QUARTER/YEAR] covering: 1) Executive summary (wins, challenges, outlook), 2) Key metrics vs targets (with variance analysis), 3) Major accomplishments and milestones, 4) Challenges faced and lessons learned, 5) Market/competitive developments, 6) Next quarter priorities, 7) Resource needs, 8) Risks and mitigation. Use data and be honest.",
    tags: ["qbr", "reporting", "business", "analysis"]
  },
  {
    id: 211,
    title: "Process Documentation",
    category: "Business",
    text: "Document the process for [TASK/WORKFLOW] in a clear, replicable format: 1) Purpose and when to use this process, 2) Required tools and access, 3) Step-by-step instructions (numbered, with screenshots if needed), 4) Decision points and branching logic, 5) Common mistakes to avoid, 6) Troubleshooting tips, 7) Owner and last updated date. Write for someone doing this for the first time.",
    tags: ["documentation", "process", "operations", "sop"]
  },
  {
    id: 212,
    title: "Stakeholder Communication Plan",
    category: "Business",
    text: "Create a stakeholder communication plan for [PROJECT/INITIATIVE]. For each stakeholder group, define: 1) Information needs and concerns, 2) Communication frequency and timing, 3) Preferred channels/formats, 4) Key messages to emphasize, 5) Person responsible for communication. Include a schedule for major updates and decision points.",
    tags: ["communication", "stakeholders", "project-management", "planning"]
  },
  {
    id: 213,
    title: "Budget Justification",
    category: "Business",
    text: "Write a budget justification for [EXPENSE/INVESTMENT] requesting [AMOUNT]. Include: 1) Clear statement of need (what problem this solves), 2) Detailed cost breakdown, 3) Expected ROI or value (quantified), 4) Alternative options considered (and why rejected), 5) Risks of not approving, 6) Implementation timeline, 7) Success metrics. Make it compelling but realistic.",
    tags: ["budget", "finance", "proposal", "business-case"]
  },
  {
    id: 214,
    title: "Change Management Plan",
    category: "Business",
    text: "Develop a change management plan for [ORGANIZATIONAL CHANGE]. Address: 1) Vision for change (why it's needed), 2) Impact assessment (who's affected, how), 3) Resistance analysis and mitigation, 4) Communication strategy, 5) Training and support plans, 6) Timeline with key milestones, 7) Success metrics, 8) Quick wins to build momentum. Use a structured change framework.",
    tags: ["change-management", "leadership", "transformation", "planning"]
  },
  {
    id: 215,
    title: "Vendor Evaluation Matrix",
    category: "Business",
    text: "Create a vendor evaluation scorecard for [PRODUCT/SERVICE CATEGORY]. Establish: 1) 8-12 evaluation criteria with weights (must total 100%), 2) Scoring system (1-5 scale with clear definitions), 3) Must-have requirements (pass/fail), 4) Nice-to-have features, 5) Scoring template for 3-5 vendors. Include categories like: functionality, cost, support, scalability, security, reputation.",
    tags: ["vendor", "evaluation", "procurement", "decision-making"]
  },
  {
    id: 216,
    title: "Crisis Communication Template",
    category: "Business",
    text: "Draft a crisis communication response for [CRISIS SITUATION]. Create: 1) Initial holding statement (acknowledge, express concern, commit to transparency), 2) Key messages (3-5 main points), 3) FAQ with answers to anticipated questions, 4) Internal communication to employees, 5) Customer communication, 6) Media statement, 7) Social media responses. Be empathetic, honest, and action-oriented.",
    tags: ["crisis", "communication", "pr", "reputation"]
  },
  {
    id: 217,
    title: "Board Presentation Outline",
    category: "Business",
    text: "Create a board presentation outline for [TOPIC] (target: 15-20 slides). Structure: 1) Executive summary (key asks and recommendations), 2) Business context and metrics review, 3) Deep dive on [MAIN TOPIC], 4) Strategic options analysis, 5) Recommendation with rationale, 6) Implementation plan and timeline, 7) Financial implications, 8) Risks and mitigation, 9) Q&A preparation. Focus on insights, not just data.",
    tags: ["board", "presentation", "executive", "strategy"]
  },
  {
    id: 218,
    title: "Performance Review Framework",
    category: "Business",
    text: "Write a performance review for [EMPLOYEE NAME/TITLE] covering [REVIEW PERIOD]. Structure: 1) Overall assessment summary, 2) Key accomplishments with specific examples, 3) Assessment against goals/OKRs, 4) Core competencies evaluation (5-7 areas), 5) Areas for development with specific suggestions, 6) Goals for next period, 7) Career development discussion. Balance positive and constructive feedback.",
    tags: ["performance", "review", "hr", "management"]
  },
  {
    id: 219,
    title: "Customer Churn Analysis",
    category: "Business",
    text: "Analyze customer churn for [PRODUCT/SERVICE] and create action plan. Examine: 1) Churn rate trends (monthly/quarterly), 2) Common characteristics of churned customers, 3) Primary churn reasons (categorized), 4) Revenue impact calculation, 5) Early warning indicators, 6) Retention initiatives to test (prioritized), 7) Success metrics for retention program. Include specific, actionable recommendations.",
    tags: ["churn", "retention", "analysis", "strategy"]
  },
  {
    id: 220,
    title: "Market Sizing Estimate",
    category: "Business",
    text: "Calculate market size for [PRODUCT/SERVICE] in [GEOGRAPHY]. Use bottom-up approach: 1) Define target customer profile precisely, 2) Estimate total addressable market (TAM) - all potential customers, 3) Calculate serviceable addressable market (SAM) - customers you can reach, 4) Determine serviceable obtainable market (SOM) - realistic capture in 1-3 years. Show calculations and assumptions clearly. Cite data sources.",
    tags: ["market-sizing", "strategy", "analysis", "tam"]
  },

  // DEVELOPMENT & TECHNICAL (15 prompts)
  {
    id: 301,
    title: "Code Debugger",
    category: "Development",
    text: "Debug this code and explain the issues: [PASTE CODE]. Provide: 1) Identification of all bugs/errors with line numbers, 2) Explanation of why each error occurs, 3) Fixed version of the code with comments, 4) Best practices to prevent similar issues, 5) Any performance or security concerns. Be thorough and educational.",
    tags: ["debugging", "code", "error", "fix"]
  },
  {
    id: 302,
    title: "API Documentation Writer",
    category: "Development",
    text: "Create comprehensive API documentation for [ENDPOINT/API]. Include: 1) Endpoint description and purpose, 2) HTTP method and URL, 3) Authentication requirements, 4) Request parameters (path, query, body) with types and validation rules, 5) Request example in JSON, 6) Response format with field descriptions, 7) Response examples (success and error cases), 8) Error codes and messages, 9) Rate limits.",
    tags: ["api", "documentation", "technical-writing", "rest"]
  },
  {
    id: 303,
    title: "SQL Query Builder",
    category: "Development",
    text: "Write a SQL query to [DESCRIBE WHAT YOU NEED]. The database has these tables: [DESCRIBE SCHEMA/TABLES]. Requirements: 1) Include proper JOINs if multiple tables, 2) Add WHERE clauses for filtering, 3) Use appropriate GROUP BY and aggregations, 4) Add ORDER BY for results, 5) Include comments explaining complex logic, 6) Optimize for performance (use indexes where relevant). Provide the query and explain the logic.",
    tags: ["sql", "database", "query", "data"]
  },
  {
    id: 304,
    title: "Git Commit Message",
    category: "Development",
    text: "Write a clear git commit message for changes that: [DESCRIBE CHANGES]. Follow conventional commits format: 1) Type (feat/fix/docs/style/refactor/test/chore), 2) Scope (optional), 3) Subject (concise summary under 50 chars), 4) Body (detailed explanation of what and why, not how), 5) Footer (breaking changes, issue references). Example: 'feat(auth): add OAuth2 support for Google login'",
    tags: ["git", "commit", "version-control", "development"]
  },
  {
    id: 305,
    title: "Code Review Checklist",
    category: "Development",
    text: "Review this pull request/code for [LANGUAGE/FRAMEWORK]: [PASTE CODE]. Check for: 1) Functionality (does it solve the problem correctly?), 2) Code quality (readability, maintainability, naming), 3) Performance implications, 4) Security vulnerabilities, 5) Test coverage adequacy, 6) Documentation completeness, 7) Edge cases handled, 8) Best practices followed. Provide specific, actionable feedback with examples.",
    tags: ["code-review", "quality", "development", "best-practices"]
  },
  {
    id: 306,
    title: "Regex Pattern Generator",
    category: "Development",
    text: "Create a regex pattern to [DESCRIBE WHAT TO MATCH]. Provide: 1) The regex pattern with proper escaping, 2) Explanation of each part of the pattern, 3) Test cases showing what matches and what doesn't, 4) Common edge cases to consider, 5) Language-specific syntax if needed (JavaScript, Python, etc.). Make it as simple as possible while being accurate.",
    tags: ["regex", "pattern", "validation", "code"]
  },
  {
    id: 307,
    title: "Docker Configuration",
    category: "Development",
    text: "Create a Dockerfile for [APPLICATION/STACK]. Include: 1) Base image selection with justification, 2) Dependencies installation (efficient layering), 3) Environment variables, 4) Port exposure, 5) Health check configuration, 6) Security best practices (non-root user, etc.), 7) Multi-stage build if applicable. Also provide docker-compose.yml if multiple services. Add comments explaining key decisions.",
    tags: ["docker", "devops", "containerization", "deployment"]
  },
  {
    id: 308,
    title: "README.md Generator",
    category: "Development",
    text: "Create a comprehensive README.md for [PROJECT NAME]. Include: 1) Project title and description, 2) Badges (build status, version, license), 3) Features list, 4) Prerequisites and dependencies, 5) Installation instructions (step-by-step), 6) Usage examples with code snippets, 7) Configuration options, 8) Contributing guidelines, 9) License, 10) Contact/support info. Use proper markdown formatting.",
    tags: ["readme", "documentation", "github", "markdown"]
  },
  {
    id: 309,
    title: "Unit Test Generator",
    category: "Development",
    text: "Write comprehensive unit tests for this function/component: [PASTE CODE]. Create tests for: 1) Happy path (expected behavior), 2) Edge cases (empty inputs, boundaries, null/undefined), 3) Error cases (invalid inputs, exceptions), 4) Integration points (mocked dependencies). Use [TESTING FRAMEWORK] syntax. Include descriptive test names and arrange-act-assert pattern. Aim for 80%+ coverage.",
    tags: ["testing", "unit-test", "quality", "tdd"]
  },
  {
    id: 310,
    title: "Database Schema Designer",
    category: "Development",
    text: "Design a database schema for [APPLICATION/FEATURE]. Define: 1) Tables with fields (name, type, constraints), 2) Primary keys and indexes, 3) Foreign key relationships, 4) Normalization level and justification, 5) Common queries this schema will support efficiently. Provide SQL CREATE statements and an ER diagram description. Consider scalability and performance from the start.",
    tags: ["database", "schema", "design", "sql"]
  },
  {
    id: 311,
    title: "Error Handling Pattern",
    category: "Development",
    text: "Implement comprehensive error handling for [SCENARIO/FUNCTION] in [LANGUAGE]. Include: 1) Try-catch blocks with specific error types, 2) Logging strategy (what to log, where), 3) User-friendly error messages, 4) Graceful degradation or fallback behavior, 5) Recovery mechanisms if possible, 6) Error reporting to monitoring service. Show both the error-prone code and the properly handled version.",
    tags: ["error-handling", "reliability", "best-practices", "code"]
  },
  {
    id: 312,
    title: "Performance Optimization Guide",
    category: "Development",
    text: "Optimize this code for performance: [PASTE CODE]. Analyze and provide: 1) Current performance bottlenecks identified, 2) Time/space complexity analysis, 3) Specific optimization recommendations (with priority), 4) Refactored code with improvements, 5) Expected performance gains, 6) Trade-offs or considerations. Use profiling insights if available. Focus on impactful changes.",
    tags: ["performance", "optimization", "speed", "efficiency"]
  },
  {
    id: 313,
    title: "CI/CD Pipeline Setup",
    category: "Development",
    text: "Create a CI/CD pipeline configuration for [PROJECT] using [TOOL: GitHub Actions/GitLab CI/Jenkins]. Pipeline should: 1) Run on [TRIGGER EVENTS], 2) Install dependencies, 3) Run linters and formatters, 4) Execute test suite, 5) Build artifacts, 6) Run security scans, 7) Deploy to [ENVIRONMENT] if tests pass. Include environment variables handling and rollback strategy. Provide YAML config with comments.",
    tags: ["cicd", "devops", "automation", "deployment"]
  },
  {
    id: 314,
    title: "Architecture Decision Record",
    category: "Development",
    text: "Document an architectural decision for [TECHNICAL DECISION]. Use ADR format: 1) Title (decision summary), 2) Status (proposed/accepted/deprecated), 3) Context (what's the issue we're addressing?), 4) Decision (what we're doing about it), 5) Consequences (positive and negative impacts), 6) Alternatives considered (and why rejected), 7) References. Be clear about trade-offs and reasoning.",
    tags: ["architecture", "adr", "documentation", "decision"]
  },
  {
    id: 315,
    title: "Security Audit Checklist",
    category: "Development",
    text: "Perform a security audit on [APPLICATION/CODE]. Check for: 1) Authentication and authorization flaws, 2) Input validation and SQL injection risks, 3) XSS vulnerabilities, 4) CSRF protection, 5) Sensitive data exposure, 6) API security (rate limiting, authentication), 7) Dependency vulnerabilities, 8) Insecure configurations. Provide severity ratings (Critical/High/Medium/Low) and specific remediation steps for each finding.",
    tags: ["security", "audit", "vulnerability", "compliance"]
  },

  // ANALYTICS & DATA (15 prompts)
  {
    id: 401,
    title: "Google Analytics Report",
    category: "Analytics",
    text: "Analyze this Google Analytics data and create a summary report for [TIME PERIOD]: [PASTE DATA/METRICS]. Include: 1) Key performance metrics (sessions, users, bounce rate, conversion rate), 2) Traffic source analysis (organic, paid, social, direct), 3) Top performing pages/content, 4) User behavior insights, 5) Mobile vs desktop comparison, 6) Trends and anomalies, 7) 3-5 actionable recommendations. Focus on business impact.",
    tags: ["analytics", "ga4", "reporting", "metrics"]
  },
  {
    id: 402,
    title: "A/B Test Analysis",
    category: "Analytics",
    text: "Analyze this A/B test result: Control [METRIC: VALUE] vs Variant [METRIC: VALUE] with [SAMPLE SIZE]. Provide: 1) Statistical significance calculation (p-value, confidence interval), 2) Practical significance (is the difference meaningful?), 3) Winner declaration (or inconclusive), 4) Expected impact if rolled out to 100%, 5) Recommendations (ship it, iterate, or kill it), 6) Suggested follow-up tests. Use proper statistical methods.",
    tags: ["ab-testing", "statistics", "experimentation", "optimization"]
  },
  {
    id: 403,
    title: "Dashboard KPI Selector",
    category: "Analytics",
    text: "Design a KPI dashboard for [ROLE/DEPARTMENT] to track [OBJECTIVE]. Select 8-12 key metrics that: 1) Directly measure progress toward goals, 2) Are actionable (can influence them), 3) Cover leading and lagging indicators, 4) Avoid vanity metrics. For each KPI provide: metric name, definition, target/benchmark, update frequency, and why it matters. Organize into logical sections.",
    tags: ["kpi", "dashboard", "metrics", "reporting"]
  },
  {
    id: 404,
    title: "Cohort Analysis Template",
    category: "Analytics",
    text: "Perform a cohort analysis for [USER/CUSTOMER BEHAVIOR] segmented by [COHORT DEFINITION]. Analyze: 1) Cohort definitions and size, 2) Retention rates by cohort over time, 3) Patterns and trends (improving/declining), 4) High-performing vs low-performing cohorts, 5) Hypotheses for differences, 6) Actionable insights for product/marketing. Present in table format with visualization description.",
    tags: ["cohort", "retention", "analysis", "user-behavior"]
  },
  {
    id: 405,
    title: "Funnel Drop-off Analysis",
    category: "Analytics",
    text: "Analyze this conversion funnel: [LIST FUNNEL STEPS WITH NUMBERS]. For each step, calculate: 1) Conversion rate to next step, 2) Drop-off rate and volume lost, 3) Cumulative conversion from top to bottom, 4) Biggest friction points (prioritized by impact), 5) Benchmark comparison if available, 6) Hypotheses for drop-offs, 7) Specific optimization recommendations for top 3 drop-off points. Include expected impact estimates.",
    tags: ["funnel", "conversion", "optimization", "cro"]
  },
  {
    id: 406,
    title: "Survey Data Analyzer",
    category: "Analytics",
    text: "Analyze this survey data: [PASTE RESPONSES/DATA]. Provide: 1) Response rate and sample demographics, 2) Key findings (top 5-7 insights), 3) Quantitative analysis (means, distributions, correlations), 4) Qualitative themes from open responses, 5) Segmentation insights (differences by group), 6) Statistical significance of differences, 7) Actionable recommendations based on findings. Use charts/tables where helpful.",
    tags: ["survey", "research", "analysis", "insights"]
  },
  {
    id: 407,
    title: "Churn Prediction Model",
    category: "Analytics",
    text: "Build a churn prediction framework for [CUSTOMER TYPE]. Define: 1) Churn definition (what qualifies as churned), 2) Key predictor variables (usage, engagement, support tickets, etc.), 3) Early warning signals (leading indicators), 4) Risk scoring methodology, 5) Intervention strategies by risk level, 6) Success metrics for retention efforts. Focus on actionable, implementable approach without requiring ML if possible.",
    tags: ["churn", "prediction", "retention", "modeling"]
  },
  {
    id: 408,
    title: "Marketing Attribution Model",
    category: "Analytics",
    text: "Create an attribution model for [MARKETING CHANNELS] to allocate credit for conversions. Compare: 1) Last-click attribution, 2) First-click attribution, 3) Linear attribution, 4) Time-decay attribution, 5) Position-based (40-20-40) attribution. For your situation with [SALES CYCLE LENGTH], recommend the most appropriate model and explain why. Show example calculation with a sample customer journey.",
    tags: ["attribution", "marketing", "analytics", "roi"]
  },
  {
    id: 409,
    title: "Customer Lifetime Value Calculator",
    category: "Analytics",
    text: "Calculate Customer Lifetime Value (CLV) for [CUSTOMER SEGMENT] using: Average purchase value: [$X], Purchase frequency: [Y times per period], Customer lifespan: [Z months/years], Gross margin: [%]. Provide: 1) CLV calculation with formula, 2) Segmented CLV (if applicable), 3) CLV to CAC ratio, 4) Sensitivity analysis (how changes in inputs affect CLV), 5) Strategies to increase CLV. Show your work clearly.",
    tags: ["clv", "ltv", "metrics", "finance"]
  },
  {
    id: 410,
    title: "Competitive Metrics Benchmarking",
    category: "Analytics",
    text: "Research and create a benchmark report for [METRIC/KPI] in [INDUSTRY]. Find: 1) Industry average/median for this metric, 2) Top quartile performance, 3) Data sources and recency, 4) How your [CURRENT VALUE] compares, 5) Factors that explain variance (company size, business model, etc.), 6) Realistic target to set based on benchmarks. Cite sources and note any data limitations.",
    tags: ["benchmarking", "competitive", "metrics", "research"]
  },
  {
    id: 411,
    title: "Data Quality Assessment",
    category: "Analytics",
    text: "Audit data quality for [DATASET/TABLE]. Check for: 1) Completeness (missing values, null rates), 2) Accuracy (spot check samples, outliers), 3) Consistency (duplicates, conflicting data), 4) Timeliness (data freshness, update lag), 5) Validity (data types, format adherence), 6) Uniqueness (primary key violations). Provide: severity rating for each issue, impact on analysis, and remediation recommendations with priority.",
    tags: ["data-quality", "validation", "governance", "audit"]
  },
  {
    id: 412,
    title: "Segment Discovery Analysis",
    category: "Analytics",
    text: "Identify meaningful customer segments in [CUSTOMER BASE] based on [BEHAVIORS/ATTRIBUTES]. Propose 3-5 segments that: 1) Are distinct from each other, 2) Are sizable enough to matter, 3) Show different behavior patterns, 4) Are actionable for marketing/product. For each segment provide: size, key characteristics, behaviors, value (CLV or revenue), and recommended strategies. Use clustering or rule-based approach.",
    tags: ["segmentation", "customer", "clustering", "analysis"]
  },
  {
    id: 413,
    title: "Email Campaign Analytics",
    category: "Analytics",
    text: "Analyze this email campaign performance: Sent: [X], Opens: [Y], Clicks: [Z], Conversions: [W]. Calculate: 1) Open rate, click rate, click-to-open rate, conversion rate, 2) Comparison to benchmarks and previous campaigns, 3) Best performing links/CTAs, 4) Optimal send time (if multiple), 5) Subject line effectiveness, 6) Device and client analysis, 7) 5 specific recommendations for next campaign. Include what to test next.",
    tags: ["email", "campaign", "analytics", "marketing"]
  },
  {
    id: 414,
    title: "Product Usage Analysis",
    category: "Analytics",
    text: "Analyze product usage patterns for [FEATURE/PRODUCT]. Examine: 1) Adoption rate (% of users who tried it), 2) Engagement depth (frequency, duration), 3) User segments (power users vs casual), 4) Feature correlation (what features are used together), 5) Progression patterns (user journey), 6) Abandonment points, 7) Power user characteristics. Identify opportunities to increase adoption and engagement.",
    tags: ["product", "usage", "engagement", "analytics"]
  },
  {
    id: 415,
    title: "Forecasting Model Builder",
    category: "Analytics",
    text: "Create a forecast for [METRIC] over [TIME PERIOD] based on historical data: [PASTE DATA]. Use appropriate method (trend + seasonality). Provide: 1) Forecasted values with confidence intervals, 2) Methodology explanation, 3) Assumptions and limitations, 4) Accuracy metrics on historical data, 5) Key drivers and sensitivities, 6) Best/worst case scenarios, 7) When to update the forecast. Be transparent about uncertainty.",
    tags: ["forecasting", "prediction", "time-series", "modeling"]
  },

  // MARKETING & SALES (15 prompts)
  {
    id: 501,
    title: "Sales Email Sequence",
    category: "Marketing",
    text: "Create a 5-email outreach sequence for [PROSPECT TYPE] about [PRODUCT/SERVICE]. Each email should: Email 1: Personalized intro with value hook (not a pitch), Email 2: Share relevant case study or insight, Email 3: Address common objection proactively, Email 4: Provide specific value (free resource/audit), Email 5: Last attempt with scarcity/urgency. Space 3-4 days apart. Keep each under 150 words. Include subject lines.",
    tags: ["sales", "email", "sequence", "outreach"]
  },
  {
    id: 502,
    title: "Value Proposition Creator",
    category: "Marketing",
    text: "Craft a compelling value proposition for [PRODUCT/SERVICE] targeting [CUSTOMER SEGMENT]. Use this format: We help [target customer] who [have this problem] [achieve this outcome] [unlike alternatives]. Then expand to: 1) Headline (10 words max), 2) Subheadline (2-3 sentences), 3) 3 key benefits with proof points, 4) Visual suggestion. Make it clear, specific, and customer-focused, not feature-focused.",
    tags: ["value-prop", "messaging", "positioning", "marketing"]
  },
  {
    id: 503,
    title: "Customer Persona Builder",
    category: "Marketing",
    text: "Create a detailed customer persona for [PRODUCT/SERVICE]. Include: 1) Demographics (age, location, income, education), 2) Job title and career level, 3) Goals and motivations, 4) Pain points and challenges (ranked), 5) Buying behavior and influences, 6) Content preferences and channels, 7) Objections to address, 8) Quote capturing their mindset. Give persona a name and make them feel real.",
    tags: ["persona", "customer", "targeting", "research"]
  },
  {
    id: 504,
    title: "Content Calendar Planner",
    category: "Marketing",
    text: "Build a 30-day content calendar for [PLATFORM/CHANNEL] targeting [AUDIENCE]. For each week provide: 1) Theme/topic cluster, 2) 5-7 specific content ideas with formats (blog, video, infographic), 3) Key messages and angles, 4) Relevant keywords to target, 5) CTAs and conversion goals, 6) Distribution plan. Balance educational, entertaining, and promotional content (70-20-10 split).",
    tags: ["content-calendar", "planning", "social", "content"]
  },
  {
    id: 505,
    title: "Sales Call Script",
    category: "Marketing",
    text: "Create a discovery call script for [PRODUCT/SERVICE] with [PROSPECT TYPE]. Structure: 1) Opening (rapport building, 30 sec), 2) Set agenda and timeline, 3) Qualification questions (5-7 open-ended), 4) Pain exploration (follow-up questions), 5) Current solution discussion, 6) Budget and timeline qualification, 7) Next steps and closing. Include handling common objections. Focus on listening, not pitching.",
    tags: ["sales", "script", "discovery", "calling"]
  },
  {
    id: 506,
    title: "Objection Handler Library",
    category: "Marketing",
    text: "Create responses to common objections for [PRODUCT/SERVICE]. For each objection below, provide: 1) Empathy statement (acknowledge concern), 2) Clarifying question to understand deeper, 3) Reframe or address the concern, 4) Proof point or example, 5) Trial close. Objections: 'Too expensive', 'Need to think about it', 'Using competitor', 'Not the right time', 'Need to talk to [decision maker]', 'Send me information'. Make responses feel natural.",
    tags: ["sales", "objections", "script", "closing"]
  },
  {
    id: 507,
    title: "Webinar Funnel Builder",
    category: "Marketing",
    text: "Design a complete webinar funnel for [TOPIC/OFFER]. Include: 1) Landing page elements (headline, bullets, registration form), 2) Confirmation email sequence (3 emails: immediate, 24hr before, 1hr before), 3) Webinar structure (intro, content, pitch, Q&A timing), 4) Slide outline (max 30 slides for 60 min), 5) CTA and offer details, 6) Follow-up sequence (watched vs no-show), 7) Success metrics. Focus on conversion at each stage.",
    tags: ["webinar", "funnel", "conversion", "marketing"]
  },
  {
    id: 508,
    title: "Referral Program Designer",
    category: "Marketing",
    text: "Design a referral program for [PRODUCT/SERVICE] that: 1) Offers [INCENTIVE] for referrer and referee, 2) Has clear mechanics (how to refer, how to claim), 3) Includes messaging templates (email, social), 4) Sets qualification rules (valid referral definition), 5) Tracks attribution properly, 6) Creates urgency or gamification, 7) Projects ROI (estimated referrals, CAC reduction). Make it simple and compelling for both parties.",
    tags: ["referral", "growth", "incentive", "program"]
  },
  {
    id: 509,
    title: "Ad Copy Variations",
    category: "Marketing",
    text: "Write 10 ad copy variations for [PRODUCT/SERVICE] on [PLATFORM]. Each should: 1) Be within character limits, 2) Have attention-grabbing hook, 3) Include key benefit or unique angle, 4) End with clear CTA, 5) Match a different angle: problem-focused, benefit-focused, social proof, urgency, curiosity, comparison, emotional, rational, aspirational, fear of missing out. Include headline and description for each.",
    tags: ["ad-copy", "ppc", "advertising", "testing"]
  },
  {
    id: 510,
    title: "Competitive Positioning Map",
    category: "Marketing",
    text: "Create a competitive positioning analysis for [PRODUCT/SERVICE] vs [TOP 3-5 COMPETITORS]. Map on two key axes: [AXIS 1] and [AXIS 2] (e.g., price vs features, ease-of-use vs power). For each competitor, note: 1) Position on map, 2) Key differentiators, 3) Target customer, 4) Pricing, 5) Strengths we can't match, 6) Weaknesses we can exploit. Identify your unique positioning and white space opportunities.",
    tags: ["positioning", "competitive", "strategy", "differentiation"]
  },
  {
    id: 511,
    title: "Retargeting Campaign Planner",
    category: "Marketing",
    text: "Design a retargeting strategy for [WEBSITE/FUNNEL]. Create audience segments: 1) Visited homepage only, 2) Viewed product/pricing page, 3) Added to cart but didn't purchase, 4) Started signup but didn't complete, 5) Past customers (upsell). For each segment provide: ad messaging angle, offer/incentive, ad creative direction, frequency cap, and conversion goal. Include budget allocation recommendations.",
    tags: ["retargeting", "remarketing", "ads", "conversion"]
  },
  {
    id: 512,
    title: "Win/Loss Analysis Template",
    category: "Marketing",
    text: "Conduct a win/loss analysis for [SALES PERIOD] across [X] opportunities. Analyze: 1) Win rate overall and by segment, 2) Common factors in wins (recurring themes), 3) Common reasons for losses (categorized), 4) Competitor losses vs. no-decision losses, 5) Sales cycle length for wins vs losses, 6) Deal size patterns, 7) 5 actionable recommendations to improve win rate. Include specific quotes from prospects if available.",
    tags: ["win-loss", "sales", "analysis", "optimization"]
  },
  {
    id: 513,
    title: "Launch Announcement Copy",
    category: "Marketing",
    text: "Write a product launch announcement for [PRODUCT/FEATURE] going live [DATE]. Create: 1) Teaser post (build anticipation), 2) Launch day announcement (excitement + details), 3) Email to existing customers (what's new, why they'll love it), 4) Email to prospects (first intro), 5) Press release summary, 6) FAQ covering common questions. Emphasize benefits over features. Create FOMO without being pushy.",
    tags: ["launch", "announcement", "copywriting", "product"]
  },
  {
    id: 514,
    title: "Sales Battlecard",
    category: "Marketing",
    text: "Create a sales battlecard for competing against [COMPETITOR]. Include: 1) Their elevator pitch and positioning, 2) Their key strengths (be honest), 3) Their weaknesses (where we win), 4) Head-to-head feature comparison, 5) Pricing comparison, 6) How to position against them (talk track), 7) Landmines (topics to avoid), 8) Traps (questions to ask that expose their weaknesses), 9) Proof points (case studies, testimonials). Make it actionable for reps.",
    tags: ["battlecard", "competitive", "sales-enablement", "strategy"]
  },
  {
    id: 515,
    title: "Customer Success Email Templates",
    category: "Marketing",
    text: "Write 5 customer success email templates: 1) Welcome/onboarding email (set expectations, quick wins), 2) Check-in at 30 days (gather feedback, offer help), 3) Feature adoption nudge (unused feature they'd benefit from), 4) Renewal reminder (60 days before, emphasize value delivered), 5) At-risk intervention (low usage, offer support). Each should be personal, helpful, and focused on their success, not your product.",
    tags: ["customer-success", "email", "retention", "lifecycle"]
  },

  // PRODUCTIVITY & OPERATIONS (15 prompts)
  {
    id: 601,
    title: "Meeting Agenda Template",
    category: "Business",
    text: "Create an effective meeting agenda for [MEETING TYPE/PURPOSE] with [DURATION]. Include: 1) Meeting objective (what success looks like), 2) Pre-read materials (if any), 3) Agenda items with time allocations, 4) Decision points highlighted, 5) Roles (facilitator, note-taker, timekeeper), 6) Parking lot for off-topic items, 7) Next steps section. Front-load most important topics. Ensure adequate time for decisions and action items.",
    tags: ["meeting", "agenda", "productivity", "collaboration"]
  },
  {
    id: 602,
    title: "Project Plan Builder",
    category: "Business",
    text: "Create a project plan for [PROJECT NAME] to achieve [GOAL] by [DEADLINE]. Include: 1) Project scope and deliverables, 2) Key milestones with dates, 3) Task breakdown (major phases and tasks), 4) Dependencies and critical path, 5) Resource allocation (who does what), 6) Risks and mitigation plans, 7) Success metrics, 8) Communication plan, 9) Budget (if applicable). Use clear format that's easy to update.",
    tags: ["project-management", "planning", "execution", "timeline"]
  },
  {
    id: 603,
    title: "Weekly Status Update",
    category: "Business",
    text: "Write a concise weekly status update for [PROJECT/TEAM]. Use this format: 1) Executive summary (2-3 sentences on overall status), 2) Accomplishments this week (3-5 bullets with outcomes), 3) In progress for next week (priorities), 4) Blockers or risks (with severity), 5) Metrics update (key numbers), 6) Help needed (specific asks). Use RAG status (Red/Amber/Green). Keep it scannable for busy executives.",
    tags: ["status-update", "reporting", "communication", "project"]
  },
  {
    id: 604,
    title: "Decision Framework Matrix",
    category: "Business",
    text: "Create a decision matrix to choose between [OPTIONS] for [DECISION]. Define: 1) 6-8 evaluation criteria with clear definitions, 2) Weights for each criterion (totaling 100%), 3) Scoring scale (1-5 with descriptions), 4) Score each option against criteria, 5) Calculate weighted scores, 6) Sensitivity analysis (what if weights change), 7) Qualitative factors not captured in scores, 8) Final recommendation with rationale.",
    tags: ["decision-making", "framework", "analysis", "strategy"]
  },
  {
    id: 605,
    title: "Delegation Template",
    category: "Business",
    text: "Delegate this task effectively: [TASK DESCRIPTION]. Provide the assignee with: 1) Context (why this matters), 2) Specific deliverable (what done looks like), 3) Deadline and priority level, 4) Resources and access needed, 5) Decision authority (what they can decide vs escalate), 6) Check-in points, 7) Success criteria, 8) How to reach you for questions. Use clear, empowering language that sets them up for success.",
    tags: ["delegation", "management", "productivity", "leadership"]
  },
  {
    id: 606,
    title: "Retrospective Facilitator",
    category: "Business",
    text: "Facilitate a team retrospective for [SPRINT/PROJECT/PERIOD]. Use this structure: 1) Set the stage (purpose, ground rules - 5 min), 2) Gather data (what happened? - 10 min), 3) Generate insights (what went well, what didn't, interesting observations - 15 min), 4) Decide what to do (3 action items max - 15 min), 5) Close (appreciation, commitment - 5 min). Provide specific prompts for each phase. Focus on actionable improvements.",
    tags: ["retrospective", "agile", "team", "improvement"]
  },
  {
    id: 607,
    title: "Email Batch Response",
    category: "Business",
    text: "I have [NUMBER] emails to respond to about [GENERAL TOPIC]. Create templates for common scenarios: 1) Acknowledgment with timeline for full response, 2) Polite decline with alternative suggestion, 3) Request for more information (specific), 4) Positive response with next steps, 5) Following up on no response. Each template should be warm, professional, and require minimal customization. Include subject line guidelines.",
    tags: ["email", "templates", "productivity", "communication"]
  },
  {
    id: 608,
    title: "Standard Operating Procedure",
    category: "Business",
    text: "Document an SOP for [PROCESS NAME] that occurs [FREQUENCY]. Include: 1) Purpose and scope, 2) Roles and responsibilities, 3) Required tools/systems, 4) Step-by-step procedure (numbered with screenshots/examples), 5) Decision trees for variations, 6) Quality checks, 7) Troubleshooting common issues, 8) Revision history. Write for someone doing it for the first time. Test clarity by having someone else follow it.",
    tags: ["sop", "process", "documentation", "operations"]
  },
  {
    id: 609,
    title: "Priority Matrix (Eisenhower)",
    category: "Business",
    text: "Organize these tasks using the Eisenhower Matrix: [LIST TASKS]. Categorize each into: 1) Urgent & Important (do first), 2) Important but Not Urgent (schedule), 3) Urgent but Not Important (delegate), 4) Neither (eliminate). For each task explain the categorization reasoning. Then create an action plan: what to do today, this week, and what to delegate or drop. Help me focus on high-impact work.",
    tags: ["prioritization", "time-management", "productivity", "planning"]
  },
  {
    id: 610,
    title: "Onboarding Checklist",
    category: "Business",
    text: "Create a comprehensive onboarding checklist for new [ROLE] covering first [30/60/90] days. Include: 1) Pre-start (paperwork, equipment), 2) Day 1 (welcomes, setup, first meetings), 3) Week 1 (training, key introductions), 4) Month 1 (core responsibilities, shadowing), 5) Month 2 (taking ownership, first projects), 6) Month 3 (full productivity, performance check-in). Assign owners to each item. Make it feel welcoming and organized.",
    tags: ["onboarding", "hr", "training", "employee"]
  },
  {
    id: 611,
    title: "Risk Register",
    category: "Business",
    text: "Create a risk register for [PROJECT/INITIATIVE]. Identify 8-12 risks across categories: technical, resource, schedule, budget, scope, external. For each risk document: 1) Description, 2) Probability (L/M/H), 3) Impact (L/M/H), 4) Risk score (P×I), 5) Early warning signs, 6) Mitigation strategy, 7) Contingency plan, 8) Owner. Prioritize by risk score. Update regularly as project progresses.",
    tags: ["risk", "project-management", "planning", "mitigation"]
  },
  {
    id: 612,
    title: "Feedback Conversation Guide",
    category: "Business",
    text: "Prepare to give feedback about [SITUATION/BEHAVIOR] to [PERSON/ROLE]. Use SBI model: 1) Situation (when and where, specific), 2) Behavior (what you observed, factual), 3) Impact (effect on you, team, project), 4) Open question to understand their perspective, 5) Collaborative solution discussion, 6) Agreement on next steps. Script both positive reinforcing feedback and constructive feedback. Be specific, timely, and focused on behavior, not character.",
    tags: ["feedback", "management", "communication", "development"]
  },
  {
    id: 613,
    title: "Template Library Organizer",
    category: "Business",
    text: "Create a template library for [TEAM/FUNCTION] to standardize common work. Identify 10-15 most frequent tasks/documents. For each create: 1) Template name, 2) When to use it, 3) Editable template with [BRACKETED PLACEHOLDERS], 4) Instructions for customization, 5) Examples of good usage, 6) Version number. Organize by category. Make templates easy to find and use. This saves hours of recreating from scratch.",
    tags: ["templates", "efficiency", "standardization", "operations"]
  },
  {
    id: 614,
    title: "Quarterly Planning Framework",
    category: "Business",
    text: "Plan next quarter for [TEAM/FUNCTION]. Follow this structure: 1) Previous quarter review (achievements, misses, lessons), 2) Strategic priorities for coming quarter (top 3-5), 3) Key results/metrics for each priority, 4) Major initiatives and projects, 5) Resource allocation, 6) Dependencies on other teams, 7) Risks and mitigation, 8) Team capacity assessment. Ensure alignment with company goals. Make it inspiring but realistic.",
    tags: ["planning", "quarterly", "okr", "strategy"]
  },
  {
    id: 615,
    title: "Handoff Documentation",
    category: "Business",
    text: "Create handoff documentation for [PROJECT/RESPONSIBILITY] being transferred to [PERSON/TEAM]. Include: 1) Overview and purpose, 2) Current state summary, 3) Key contacts and stakeholders, 4) Access and credentials needed, 5) Ongoing tasks and cadences, 6) Known issues and workarounds, 7) Important context and history, 8) Resources and documentation links, 9) Open questions. Make it complete enough that they can operate independently after reading.",
    tags: ["handoff", "documentation", "transition", "knowledge-transfer"]
  }
];

// Total: 115 prompts across 6 categories
// Export for use in your extension
export default premiumPrompts;