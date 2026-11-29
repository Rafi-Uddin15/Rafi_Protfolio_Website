/**
 * Every claim on the site lives here, and every claim must be checkable.
 * Rule: a project number only goes in if it appears in that project's repository README
 * (which in turn reads it from committed result files) or in the published paper.
 */

export type Evidence = { label: string; href: string };

export const person = {
  name: "Rafi Uddin",
  role: "Machine learning researcher",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  availability: "Applying for MSc programmes in artificial intelligence and machine learning.",
  email: "rafiuddinofficial@gmail.com",
  linkedin: "https://www.linkedin.com/in/rafi-uddin-io/",
  github: "https://github.com/Rafi-Uddin15",
  scholar: "https://scholar.google.com/citations?user=QxcDcOwAAAAJ&hl=en",
  resumePdf: "/Rafi_Uddin_Resume.pdf",
  portrait: "/rafi-portrait.jpg",
  summary:
    "I design rigorous machine-learning studies: a sharp question, a public dataset, leakage-proof evaluation and results that hold up under scrutiny. I co-authored an explainable-ML paper published in IEEE Xplore, and I work with high-volume real-world records as a data analyst at SEBPO.",
};

/**
 * The signature moment: a SHAP-style explanation of "why this applicant".
 * Weights are Rafi's own judgement of relevance, not model output, and the chart says so.
 */
export type Factor = {
  id: string;
  feature: string;
  value: string;
  weight: number; // relative bar length, 0-1
  direction: "up" | "down";
  evidence: Evidence;
};

export const explanation: { base: string; output: string; factors: Factor[] } = {
  base: "B.Sc. Computer Science & Engineering, East West University, 2025",
  output: "Ready for an MSc in AI / ML",
  factors: [
    {
      id: "paper",
      feature: "Peer-reviewed research",
      value: "IEEE QPAIN 2025, co-author",
      weight: 0.9,
      direction: "up",
      evidence: { label: "Paper", href: "/work/drug-classification" },
    },
    {
      id: "studies",
      feature: "Reproducible studies",
      value: "4 public repos with tests and CI",
      weight: 0.82,
      direction: "up",
      evidence: { label: "Research", href: "/#research" },
    },
    {
      id: "rigor",
      feature: "Rigorous evaluation",
      value: "Leakage-proof splits, repeated CV",
      weight: 0.72,
      direction: "up",
      evidence: { label: "Case study", href: "/work/fish-fry-counting" },
    },
    {
      id: "nulls",
      feature: "Tests popular claims",
      value: "3 rigorous null results",
      weight: 0.6,
      direction: "up",
      evidence: { label: "Case study", href: "/work/dental-ssl" },
    },
    {
      id: "xai",
      feature: "Explains its models",
      value: "SHAP, Grad-CAM",
      weight: 0.5,
      direction: "up",
      evidence: { label: "Case study", href: "/work/retinet" },
    },
    {
      id: "years",
      feature: "Formal graduate training",
      value: "The gap an MSc closes",
      weight: 0.34,
      direction: "down",
      evidence: { label: "Education", href: "/#education" },
    },
  ],
};

/** A result chart drawn from a project's own numbers. `tone` marks the bar the story is about. */
export type ResultChart = {
  caption: string;
  min: number;
  max: number;
  format: "decimal" | "percent";
  bars: { label: string; value: number; tone: "push" | "pull" | "muted" }[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  question: string;
  answer: string;
  stack: string[];
  results: { value: string; label: string }[];
  chart: ResultChart;
  problem: string;
  approach: string[];
  outcome: string;
  links: Evidence[];
};

export const work: CaseStudy[] = [
  {
    slug: "fish-fry-counting",
    title: "Counting fish fry in a tank the model has never seen",
    kind: "Computer vision, Evaluation",
    year: "2026",
    question: "How accurately does a YOLO detector count live and dead fry on a new tank?",
    answer: "Evaluated on whole unseen tank sessions, the best model counts live fry within 1.5% and flags 99.7% of frames containing a dead fry.",
    stack: ["Python", "Ultralytics YOLO", "Session-level CV", "pytest", "GitHub Actions"],
    results: [
      { value: "0.950", label: "mAP50 on unseen tanks" },
      { value: "1.5%", label: "live-count error, best model" },
      { value: "99.7%", label: "of frames with a dead fry flagged" },
    ],
    chart: {
      caption: "Detection accuracy, YOLO11n",
      min: 0,
      max: 1,
      format: "decimal",
      bars: [
        { label: "mAP50, standard split", value: 0.967, tone: "muted" },
        { label: "mAP50, unseen tanks", value: 0.95, tone: "push" },
        { label: "mAP50-95, unseen tanks", value: 0.629, tone: "pull" },
      ],
    },
    problem:
      "Hatcheries count fry to set stocking density and catch disease early. The standard benchmark split shares tank sessions between training and test, so it cannot show how a detector performs on a new tank, which is the situation a farm actually faces.",
    approach: [
      "Grouped frames by tank session (density, background, level) and evaluated on whole sessions the model never saw.",
      "Compared the same model on the published split and on unseen sessions, then chose configurations on validation mAP only.",
      "Measured what a hatchery needs: per-frame live and dead counts, mortality-rate error and dead-fry alarm recall.",
    ],
    outcome:
      "On unseen tanks the detector holds mAP50 0.950 and mAP50-95 0.629, a more realistic benchmark than the published split (0.967 / 0.695). The best model counts live fry within 1.5% and estimates mortality within 0.54 percentage points, accuracy a hatchery can act on.",
    links: [{ label: "GitHub repository", href: "https://github.com/Rafi-Uddin15/fish-fry-counting" }],
  },
  {
    slug: "dental-ssl",
    title: "Semi-supervised learning for dental X-rays",
    kind: "Medical imaging, Semi-supervised learning",
    year: "2026",
    question: "Do FixMatch and Mean Teacher recover accuracy when only 20-50% of X-rays are labelled?",
    answer: "Not at this scale: labelled data drives the gains (macro-AUROC 0.59 to 0.72), so annotation budget matters more than unlabelled images.",
    stack: ["PyTorch", "timm", "FixMatch", "Mean Teacher", "5-fold CV"],
    results: [
      { value: "0.59 → 0.72", label: "macro-AUROC, 20% to 100% labels" },
      { value: "±0.01", label: "FixMatch vs supervised baseline" },
      { value: "5", label: "dental conditions, multi-label" },
    ],
    chart: {
      caption: "Test macro-AUROC with 20% of labels, mean over 5 folds",
      min: 0.5,
      max: 0.75,
      format: "decimal",
      bars: [
        { label: "Supervised baseline", value: 0.591, tone: "muted" },
        { label: "FixMatch", value: 0.588, tone: "push" },
        { label: "Mean Teacher", value: 0.567, tone: "push" },
        { label: "Supervised, 100% labels", value: 0.722, tone: "pull" },
      ],
    },
    problem:
      "Expert annotation of dental radiographs is slow, so semi-supervised learning promises to stretch a few labels. Many X-rays show more than one condition, so the task is framed as multi-label detection of five dental conditions.",
    approach: [
      "Built a multi-label version of the public Dental OPG dataset with image-disjoint cross-validation folds.",
      "Chose a backbone in a validation-only sweep (EfficientNet-B2, ConvNeXt-Tiny, ViT-B/16).",
      "Compared a supervised baseline, FixMatch and Mean Teacher at 20%, 30% and 50% labels over 5 folds.",
    ],
    outcome:
      "FixMatch matches the supervised baseline at every fraction and Mean Teacher falls slightly below it, all within about one fold standard deviation. With an unlabelled pool of only 74-119 images per fold, the cheapest way to a better model is more labelled X-rays.",
    links: [{ label: "GitHub repository", href: "https://github.com/Rafi-Uddin15/dental-opg-ssl" }],
  },
  {
    slug: "youtube-likes",
    title: "Do negative YouTube comments get more likes?",
    kind: "Text mining, Hypothesis testing",
    year: "2026",
    question: "Within the same video, are negative comments liked more than positive ones?",
    answer: "No measurable effect across 3,469 videos; the earlier 3.2x figure traced back to a single outlier comment.",
    stack: ["Python", "VADER", "Wilcoxon test", "Bootstrap CI", "NMF"],
    results: [
      { value: "834,778", label: "comments on 3,958 videos" },
      { value: "p = 0.32", label: "pre-specified one-sided test" },
      { value: "50.5%", label: "of videos where negative wins" },
    ],
    chart: {
      caption: "Most-liked comment of a video is negative",
      min: 0,
      max: 0.25,
      format: "percent",
      bars: [
        { label: "Expected from share of negative comments", value: 0.205, tone: "muted" },
        { label: "Observed", value: 0.195, tone: "push" },
      ],
    },
    problem:
      "A small analysis of one video about loneliness suggested negative comments get 3.2 times more likes. Likes are extremely skewed (the top 1% of comments hold 88% of likes), so a comparison of means is decided by a few viral comments.",
    approach: [
      "Specified the hypothesis, the test and the eligibility rules in a config file before analysing the main data.",
      "Ranked likes within each video so popularity cancels out, then ran a one-sided Wilcoxon test across videos.",
      "Checked robustness with a second sentiment scorer, within topics and over time.",
    ],
    outcome:
      "The median per-video difference is +0.0006 (95% CI -0.0009 to 0.0024, p = 0.32). The most-liked comment is negative 19.5% of the time against 20.5% expected: if anything, slightly less often than chance.",
    links: [{ label: "GitHub repository", href: "https://github.com/Rafi-Uddin15/youtube-comment-mining" }],
  },
  {
    slug: "healthcare-claims",
    title: "Provider networks and Medicare fraud",
    kind: "Tabular ML, Fraud detection",
    year: "2026",
    question: "Do provider-network features find fraudulent providers better than claim aggregates?",
    answer: "Network features are informative but redundant: claim aggregates already capture their signal, reaching PR-AUC 0.70.",
    stack: ["scikit-learn", "XGBoost", "SHAP", "NetworkX", "Repeated CV"],
    results: [
      { value: "0.70", label: "PR-AUC with claim aggregates" },
      { value: "< 0.005", label: "added by network features" },
      { value: "61%", label: "fraud rate when auditing the top 10%" },
    ],
    chart: {
      caption: "PR-AUC, random forest, mean over 15 folds (random ranking: 0.094)",
      min: 0,
      max: 0.8,
      format: "decimal",
      bars: [
        { label: "Claim volume only", value: 0.351, tone: "muted" },
        { label: "Network features only", value: 0.434, tone: "pull" },
        { label: "Claim aggregates", value: 0.7, tone: "muted" },
        { label: "Aggregates + network", value: 0.702, tone: "push" },
      ],
    },
    problem:
      "Fraud papers often credit provider networks (shared patients and physicians) with finding fraud, usually without a fair baseline. On this dataset claim volume alone already reaches PR-AUC 0.40, so the network has to beat billing behaviour, not chance.",
    approach: [
      "Built label-free network features from shared-beneficiary and shared-physician graphs, plus fold-safe fraud-neighbour features.",
      "Compared nested feature sets with three model families over 5-fold CV repeated 3 times on 5,410 providers.",
      "Scored network features alone to separate 'no signal' from 'signal the aggregates already carry'.",
    ],
    outcome:
      "Aggregates raise PR-AUC from about 0.40 to about 0.70. Network features reach 0.41-0.43 alone but add under 0.005 on top, and their signal vanishes on low-volume providers: the network mostly re-encodes how much a provider bills.",
    links: [{ label: "GitHub repository", href: "https://github.com/Rafi-Uddin15/Healthcare-Claims-Risk-Engine" }],
  },
  {
    slug: "retinet",
    title: "RetiNet: diabetic retinopathy grading",
    kind: "Deep learning, Medical imaging",
    year: "2025",
    question: "How accurately can a Swin Transformer V2 grade diabetic retinopathy from fundus photos, and show why?",
    answer: "Near-perfect screening for any retinopathy (99.1% sensitivity) and quadratic weighted kappa 0.907; separating the two rarest grades is the main open challenge.",
    stack: ["PyTorch", "Swin Transformer V2", "Grad-CAM", "Streamlit", "Docker"],
    results: [
      { value: "0.907", label: "quadratic weighted kappa" },
      { value: "83.6%", label: "five-grade accuracy" },
      { value: "99.1%", label: "sensitivity for any DR" },
    ],
    chart: {
      caption: "Out-of-fold recall by grade group, APTOS 2019 (3,662 images)",
      min: 0,
      max: 1,
      format: "percent",
      bars: [
        { label: "Any DR (grade 1+)", value: 0.991, tone: "pull" },
        { label: "Referable DR (grade 2+)", value: 0.899, tone: "pull" },
        { label: "Proliferative (grade 4)", value: 0.58, tone: "push" },
        { label: "Severe (grade 3)", value: 0.528, tone: "push" },
      ],
    },
    problem:
      "Diabetic retinopathy screening depends on specialists, and a black-box grade is hard to act on. The model needed strong grading and an explanation a clinician can check, evaluated so that every image is scored by a model that never trained on it.",
    approach: [
      "Oversampled minority classes only inside each training fold of a 5-fold stratified CV, so every score is out-of-fold.",
      "Cropped the black retinal border identically in training and in the app.",
      "Added class-specific Grad-CAM drawn on the original photo, in a local Streamlit app built with Docker.",
    ],
    outcome:
      "Every image is scored once by a model that never trained on it: kappa 0.907, 83.6% five-grade accuracy, 99.1% / 98.1% sensitivity / specificity for any DR, and 52.8% / 58.0% recall for the rare severe and proliferative grades.",
    links: [{ label: "GitHub repository", href: "https://github.com/Rafi-Uddin15/RetiNet-Pro" }],
  },
  {
    slug: "drug-classification",
    title: "Illness classification from drug attributes",
    kind: "Published research, Explainable ML",
    year: "2025",
    question: "Can a drug's attributes predict the illness category it treats, and can the model explain why?",
    answer: "XGBoost reached 99.52% accuracy, explained with SHAP values. Published at IEEE QPAIN 2025.",
    stack: ["Python", "XGBoost", "SHAP", "scikit-learn", "Chi-square tests"],
    results: [
      { value: "99.52%", label: "accuracy, XGBoost" },
      { value: "6", label: "classifiers compared" },
      { value: "IEEE", label: "QPAIN 2025, in Xplore" },
    ],
    chart: {
      caption: "Classification accuracy reported in the paper",
      min: 0,
      max: 1,
      format: "percent",
      bars: [
        { label: "SVM (lowest)", value: 0.7316, tone: "muted" },
        { label: "XGBoost (highest)", value: 0.9952, tone: "push" },
      ],
    },
    problem:
      "Inferring an illness category from drug data alone is uncertain, and a classifier that cannot explain itself is hard to trust where prescriptions are concerned.",
    approach: [
      "Compared SVM, logistic regression, k-NN, a neural network, XGBoost and random forest on the Indonesian Pharma-Safe Index dataset.",
      "Used SHAP values to show which drug attributes pushed each prediction.",
      "Tested relationships between features with chi-square tests.",
    ],
    outcome:
      "B. Hoque, R. Uddin, K. Shams, M. M. Hossain, F. Tasnim, M. R. A. Rashid, R. ul Islam and M. S. H. Khan, 2025 International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN), IEEE, July 2025.",
    links: [
      { label: "Paper (IEEE Xplore)", href: "https://doi.org/10.1109/QPAIN66474.2025.11172160" },
      { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QxcDcOwAAAAJ&hl=en" },
    ],
  },
];

export type Role = {
  title: string;
  org: string;
  period: string;
  logo?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "Analyst, Data Solutions",
    org: "SEBPO",
    period: "Mar 2026 – now",
    logo: "/sebpo-logo.png",
    points: [
      "Verify identities and demographics across multiple sources for North American client accounts.",
      "Turn high-volume research into structured, decision-ready reports under daily delivery deadlines.",
      "Write due-diligence summaries in English for client-facing teams.",
    ],
  },
  {
    title: "AI Intern, Product Development",
    org: "Musemind",
    period: "2025 – Feb 2026",
    logo: "/musemind-logo.webp",
    points: [
      "Evaluated AI-powered product features with designers and engineers, from prototype to release.",
      "Presented data analysis and model evaluations to the founder and COO.",
      "Introduced AI-assisted research templates that shortened pre-design discovery.",
    ],
  },
  {
    title: "Campus Captain",
    org: "OSTAD",
    period: "Jan – May 2024",
    logo: "/ostad-logo.png",
    points: [
      "Grew engagement 30% across a 3,000+ student community.",
      "Led 10 volunteers to run technical workshops for 200+ attendees.",
    ],
  },
  {
    title: "Senior Associate",
    org: "East West University Sports Club",
    period: "2022 – 2023",
    points: [
      "Ran logistics for tournaments of 300+ and 500+ participants.",
      "Managed 10+ vendors and cut operating costs 15% through post-event analysis.",
    ],
  },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  school: "East West University, Dhaka",
  year: "2025",
  notes: ["Capstone thesis graded A+", "50% merit scholarship"],
};

export const credentials: Evidence[] = [
  { label: "IEEE QPAIN 2025 publication", href: "https://doi.org/10.1109/QPAIN66474.2025.11172160" },
  { label: "IBM: Agentic AI & multi-agent frameworks (Coursera)", href: "https://www.coursera.org/account/accomplishments/verify/ISQCLEB9RMWF" },
  { label: "Complete Data Science & Machine Learning (Udemy)", href: "https://www.udemy.com/certificate/UC-f438059f-cc76-4e44-a938-f83dd641715b/" },
];

/** A table, because that is the natural shape of "what can you do and where's the proof". */
export const toolkit: { tool: string; use: string; proof?: Evidence }[] = [
  { tool: "PyTorch, timm", use: "Vision transformers, CNNs, semi-supervised training", proof: { label: "Dental SSL", href: "/work/dental-ssl" } },
  { tool: "YOLO (Ultralytics)", use: "Detection and counting, evaluated on unseen sessions", proof: { label: "Fish fry", href: "/work/fish-fry-counting" } },
  { tool: "scikit-learn, XGBoost", use: "Tabular models, nested feature ablations, calibration", proof: { label: "Claims study", href: "/work/healthcare-claims" } },
  { tool: "SHAP, Grad-CAM", use: "Explaining what drives a model's decision", proof: { label: "RetiNet", href: "/work/retinet" } },
  { tool: "Statistics", use: "Pre-specified tests, bootstrap intervals, repeated CV", proof: { label: "YouTube study", href: "/work/youtube-likes" } },
  { tool: "pytest, GitHub Actions", use: "Tested, reproducible research code with CI", proof: { label: "GitHub", href: "https://github.com/Rafi-Uddin15" } },
  { tool: "SQL, pandas", use: "Cleaning and joining large record sets", proof: { label: "SEBPO", href: "/#experience" } },
];
