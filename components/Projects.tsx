"use client";

const projects = [
    {
        title: "Semi-Supervised Dental X-ray Classification",
        subtitle: "FixMatch and Mean Teacher on panoramic X-rays",
        role: "Research project",
        description:
            "Tested whether semi-supervised learning recovers accuracy when only 20-50% of dental panoramic X-rays are labelled, with leak-free 5-fold evaluation. It does not: FixMatch and Mean Teacher match or trail the supervised baseline, while more labels raise macro-AUROC from 0.59 to 0.72.",
        tools: ["PyTorch", "timm", "FixMatch", "Mean Teacher"],
        link: "https://github.com/Rafi-Uddin15/dental-opg-ssl",
        gradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
        icon: "🦷",
        illustration: {
            bg: "linear-gradient(135deg, #0c4a6e, #1e1b4b)",
            elements: ["neural", "shield"],
        },
    },
    {
        title: "Fish Fry Counting on Unseen Tanks",
        subtitle: "An honest YOLO benchmark",
        role: "Research project",
        description:
            "Showed that the public Fish Fry Dataset split leaks near-identical frames, then benchmarked YOLO detectors on whole tank sessions they never saw. Counting error rises by about 30% on unseen sessions; the best model counts live fry within 1.5% and flags 99.7% of frames with a dead fry.",
        tools: ["Ultralytics YOLO", "Python", "Session-level CV"],
        link: "https://github.com/Rafi-Uddin15/fish-fry-counting",
        gradient: "linear-gradient(135deg, #0891b2, #22d3ee)",
        icon: "🐟",
        illustration: {
            bg: "linear-gradient(135deg, #083344, #164e63)",
            elements: ["sensor", "bar-chart"],
        },
    },
    {
        title: "Do Negative YouTube Comments Get More Likes?",
        subtitle: "A within-video study on 834,778 comments",
        role: "Research project",
        description:
            "Tested a claim that negative comments get 3.2 times more likes, on 3,958 trending videos with a within-video test fixed in advance. Negative comments rank no higher than positive ones; the original figure came from a single comment.",
        tools: ["Python", "VADER", "NMF", "Wilcoxon test"],
        link: "https://github.com/Rafi-Uddin15/youtube-comment-mining",
        gradient: "linear-gradient(135deg, #dc2626, #f97316)",
        icon: "💬",
        illustration: {
            bg: "linear-gradient(135deg, #450a0a, #7c2d12)",
            elements: ["line-chart", "bar-chart"],
        },
    },
    {
        title: "Healthcare Claims Risk Engine",
        subtitle: "Medicare provider fraud under an audit budget",
        role: "Research project",
        description:
            "Asked whether provider-network features (shared beneficiaries and physicians) find fraudulent providers better than claim aggregates, using leakage-safe repeated CV on 5,410 providers. Aggregates reach PR-AUC about 0.70; network features carry signal alone but add under 0.005 on top.",
        tools: ["scikit-learn", "XGBoost", "SHAP", "NetworkX"],
        link: "https://github.com/Rafi-Uddin15/Healthcare-Claims-Risk-Engine",
        gradient: "linear-gradient(135deg, #6366f1, #3b82f6)",
        icon: "📊",
        illustration: {
            bg: "linear-gradient(135deg, #1e1b4b, #312e81)",
            elements: ["bar-chart", "shield"],
        },
    },
    {
        title: "RetiNet AI Suite",
        subtitle: "Diabetic retinopathy grading with Grad-CAM",
        role: "AI Engineer",
        description:
            "Graded fundus photographs on the five-level DR scale with a Swin Transformer V2 and Grad-CAM, packaged as a local Streamlit app in Docker. Leakage-free 5-fold out-of-fold results on APTOS 2019: quadratic weighted kappa 0.907 and 83.6% five-grade accuracy.",
        tools: ["PyTorch", "Swin Transformer", "Docker", "Streamlit"],
        link: "https://github.com/Rafi-Uddin15/RetiNet-Pro",
        gradient: "linear-gradient(135deg, #7c3aed, #a78bfa)",
        icon: "🧠",
        illustration: {
            bg: "linear-gradient(135deg, #2e1065, #4c1d95)",
            elements: ["eye", "neural"],
        },
    },
    {
        title: "Illness Classification from Drug Attributes",
        subtitle: "IEEE QPAIN 2025 paper",
        role: "Co-author",
        description:
            "Compared six classifiers for predicting illness categories from drug attributes on the Indonesian Pharma-Safe Index dataset; XGBoost reached 99.52% accuracy, explained with SHAP values and chi-square tests. Published at IEEE QPAIN 2025.",
        tools: ["Python", "XGBoost", "SHAP", "scikit-learn"],
        link: "https://doi.org/10.1109/QPAIN66474.2025.11172160",
        gradient: "linear-gradient(135deg, #059669, #34d399)",
        icon: "💊",
        illustration: {
            bg: "linear-gradient(135deg, #064e3b, #065f46)",
            elements: ["line-chart", "pill"],
        },
    },
    {
        title: "Air Quality Advisor",
        subtitle: "Arduino indoor air monitor",
        role: "IoT project",
        description:
            "An Arduino logger (MQ-135 gas sensor, DHT11 temperature and humidity) streaming to a Streamlit dashboard with live gauges and rule-based ventilation advice.",
        tools: ["Python", "Arduino", "Streamlit"],
        link: "https://github.com/Rafi-Uddin15/Air-Quality-Advisor",
        gradient: "linear-gradient(135deg, #06b6d4, #22d3ee)",
        icon: "🌱",
        illustration: {
            bg: "linear-gradient(135deg, #083344, #164e63)",
            elements: ["sensor", "leaf"],
        },
    },
];

function ProjectIllustration({ project }: { project: typeof projects[0] }) {
    return (
        <div
            style={{
                background: project.illustration.bg,
                padding: "40px 32px 32px",
                position: "relative",
                overflow: "hidden",
                minHeight: 180,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
            }}
        >
            {/* Decorative floating elements */}
            <div
                style={{
                    position: "absolute",
                    top: 20,
                    right: 20,
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    top: 50,
                    right: 60,
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    bottom: -20,
                    left: -20,
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.03)",
                }}
            />

            {/* Mini chart illustration */}
            <div
                style={{
                    position: "absolute",
                    top: 24,
                    left: 28,
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 4,
                    height: 50,
                    opacity: 0.3,
                }}
            >
                {[35, 55, 25, 70, 45, 60, 80, 50].map((h, i) => (
                    <div
                        key={i}
                        style={{
                            width: 6,
                            height: `${h}%`,
                            background: "rgba(255,255,255,0.5)",
                            borderRadius: 2,
                        }}
                    />
                ))}
            </div>

            {/* Dotted grid pattern */}
            <div
                style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    width: 60,
                    height: 60,
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 8,
                    opacity: 0.15,
                }}
            >
                {Array(16)
                    .fill(0)
                    .map((_, i) => (
                        <div
                            key={i}
                            style={{
                                width: 3,
                                height: 3,
                                borderRadius: "50%",
                                background: "#fff",
                            }}
                        />
                    ))}
            </div>

            <span style={{ fontSize: "2.5rem", position: "relative", zIndex: 2 }}>
                {project.icon}
            </span>
            <h3
                style={{
                    fontSize: "1.3rem",
                    fontWeight: 800,
                    color: "#fff",
                    marginTop: 12,
                    position: "relative",
                    zIndex: 2,
                }}
            >
                {project.title}
            </h3>
            <p
                style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.7)",
                    fontWeight: 500,
                    marginTop: 4,
                    position: "relative",
                    zIndex: 2,
                }}
            >
                {project.subtitle}
            </p>
        </div>
    );
}

export default function Projects() {
    return (
        <section
            id="projects"
            style={{
                padding: "100px clamp(1.5rem, 5vw, 6rem)",
                maxWidth: 1100,
                margin: "0 auto",
            }}
        >
            <p className="section-heading reveal">Projects</p>
            <h2 className="section-title reveal">Featured Work</h2>
            <p
                className="reveal"
                style={{
                    color: "#6b7280",
                    fontSize: "0.95rem",
                    marginBottom: 40,
                    maxWidth: 600,
                }}
            >
                Reproducible studies on public data, each with tests, CI and results reported as
                measured, plus a published paper and two smaller builds.
            </p>

            <div
                className="projects-grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 28,
                }}
            >
                {projects.map((project, i) => (
                    <a
                        key={i}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`glass-card reveal reveal-delay-${Math.min(i + 1, 4)}`}
                        style={{
                            padding: 0,
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            textDecoration: "none",
                            cursor: "pointer",
                        }}
                    >
                        {/* Visual illustration header */}
                        <ProjectIllustration project={project} />

                        {/* Project body */}
                        <div
                            style={{
                                padding: "24px 32px 28px",
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <p
                                style={{
                                    fontSize: "0.8rem",
                                    fontWeight: 600,
                                    color: "#818cf8",
                                    textTransform: "uppercase",
                                    letterSpacing: "1px",
                                    marginBottom: 12,
                                }}
                            >
                                Role: {project.role}
                            </p>
                            <p
                                style={{
                                    fontSize: "0.9rem",
                                    color: "#9ca3af",
                                    lineHeight: 1.75,
                                    flex: 1,
                                }}
                            >
                                {project.description}
                            </p>

                            {/* Tools */}
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 8,
                                    marginTop: 20,
                                }}
                            >
                                {project.tools.map((tool, j) => (
                                    <span key={j} className="skill-tag">
                                        {tool}
                                    </span>
                                ))}
                            </div>

                            {/* Link indicator */}
                            <div
                                style={{
                                    marginTop: 20,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    color: "#818cf8",
                                    fontSize: "0.85rem",
                                    fontWeight: 600,
                                }}
                            >
                                View on GitHub
                                <span
                                    style={{
                                        transition: "transform 0.3s",
                                        display: "inline-block",
                                    }}
                                >
                                    →
                                </span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            <style jsx>{`
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
