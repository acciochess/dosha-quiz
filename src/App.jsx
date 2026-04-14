import { useState, useEffect, useRef } from "react";

const questions = [
  {
    category: "Body Frame",
    icon: "🦴",
    question: "How would you describe your natural body frame and build?",
    options: [
      { text: "Thin, light-boned, tall or short for my age — I find it hard to gain weight", dosha: "vata" },
      { text: "Medium, athletic build with good muscle tone — I maintain weight fairly easily", dosha: "pitta" },
      { text: "Sturdy, solid frame — I gain weight easily but have trouble losing it", dosha: "kapha" },
    ],
  },
  {
    category: "Skin & Hair",
    icon: "✨",
    question: "What best describes your skin and hair?",
    options: [
      { text: "Dry, rough, or cool skin; thin, dry, or frizzy hair", dosha: "vata" },
      { text: "Warm, sensitive, or reddish skin prone to rashes; fine, soft hair that may grey early", dosha: "pitta" },
      { text: "Smooth, oily, moist skin; thick, lustrous, wavy hair", dosha: "kapha" },
    ],
  },
  {
    category: "Appetite & Digestion",
    icon: "🍽️",
    question: "How would you describe your appetite and digestion?",
    options: [
      { text: "Irregular — sometimes ravenous, sometimes not hungry at all; I often feel bloated or gassy", dosha: "vata" },
      { text: "Strong and sharp — I get irritable or lightheaded if I miss a meal; prone to acidity", dosha: "pitta" },
      { text: "Steady but slow — I can skip meals without much discomfort; digestion feels heavy", dosha: "kapha" },
    ],
  },
  {
    category: "Sleep Patterns",
    icon: "🌙",
    question: "What best describes your sleep?",
    options: [
      { text: "Light and easily disrupted — I often wake in the night or have trouble falling asleep", dosha: "vata" },
      { text: "Moderate — I sleep soundly for shorter periods and wake up alert", dosha: "pitta" },
      { text: "Deep and heavy — I love long sleep and find it hard to wake up in the morning", dosha: "kapha" },
    ],
  },
  {
    category: "Temperature",
    icon: "🌡️",
    question: "How do you respond to temperature and climate?",
    options: [
      { text: "I feel cold easily — cold hands and feet; I dislike wind and dry weather", dosha: "vata" },
      { text: "I run warm — I overheat quickly and prefer cool environments", dosha: "pitta" },
      { text: "I tolerate most temperatures but dislike cold, damp weather; I rarely feel too hot", dosha: "kapha" },
    ],
  },
  {
    category: "Energy & Activity",
    icon: "⚡",
    question: "How does your energy typically flow through the day?",
    options: [
      { text: "Energy comes in bursts — very active then suddenly fatigued; I move quickly", dosha: "vata" },
      { text: "Steady, intense energy — I push hard and can burn out; focused and driven", dosha: "pitta" },
      { text: "Slow and sustained — takes time to get going but I have great endurance", dosha: "kapha" },
    ],
  },
  {
    category: "Mind & Learning",
    icon: "🧠",
    question: "How do you learn and process information?",
    options: [
      { text: "I learn quickly but forget easily — my mind jumps between ideas rapidly", dosha: "vata" },
      { text: "I'm sharp, analytical, and focused — I grasp concepts clearly and remember details", dosha: "pitta" },
      { text: "I learn slowly but have excellent long-term memory — steady and methodical", dosha: "kapha" },
    ],
  },
  {
    category: "Emotional Nature",
    icon: "💭",
    question: "What emotions do you most tend toward when life gets challenging?",
    options: [
      { text: "Anxiety, worry, fear — I tend to overthink and feel nervous", dosha: "vata" },
      { text: "Irritability, frustration, anger — I become impatient and critical", dosha: "pitta" },
      { text: "Withdrawal, sadness, resistance to change — I become lethargic or attached", dosha: "kapha" },
    ],
  },
  {
    category: "Stress Response",
    icon: "🫧",
    question: "When faced with a stressful situation, your instinct is to…",
    options: [
      { text: "\"What did I do wrong?\" — I blame myself, panic, and feel scattered", dosha: "vata" },
      { text: "\"What did YOU do wrong?\" — I confront the issue head-on, sometimes aggressively", dosha: "pitta" },
      { text: "\"I don't want to deal with it\" — I withdraw and avoid confrontation", dosha: "kapha" },
    ],
  },
  {
    category: "Social & Lifestyle",
    icon: "🌿",
    question: "What best describes your social nature and daily habits?",
    options: [
      { text: "I love variety, new experiences, meeting people — my routine is spontaneous and ever-changing", dosha: "vata" },
      { text: "I'm goal-oriented and competitive — I like structure with purpose and enjoy leadership", dosha: "pitta" },
      { text: "I'm calm, nurturing, and loyal — I prefer familiar routines and close relationships", dosha: "kapha" },
    ],
  },
  {
    category: "Communication",
    icon: "🗣️",
    question: "How would others describe your communication style?",
    options: [
      { text: "Fast, enthusiastic, and talkative — I jump between topics and love to share ideas", dosha: "vata" },
      { text: "Direct, articulate, and persuasive — I speak with conviction and sometimes intensity", dosha: "pitta" },
      { text: "Calm, thoughtful, and warm — I listen more than I speak and choose words carefully", dosha: "kapha" },
    ],
  },
  {
    category: "Exercise",
    icon: "🏃",
    question: "What type of physical activity appeals to you most?",
    options: [
      { text: "Dance, walking, yoga — I enjoy movement that's creative and not too strenuous", dosha: "vata" },
      { text: "Competitive sports, intense workouts, swimming — I love a challenge", dosha: "pitta" },
      { text: "Gentle hikes, strength training at my pace — I need motivation but have great stamina", dosha: "kapha" },
    ],
  },
];

const doshaInfo = {
  vata: {
    title: "Vata",
    subtitle: "Air & Space",
    symbol: "🌬️",
    color: "#7B68EE",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    traits: ["Creative & imaginative", "Quick-thinking & adaptable", "Enthusiastic & energetic", "Loves change & new experiences"],
    balance: ["Eat warm, nourishing meals at regular times", "Follow a calming daily routine", "Practice grounding yoga & meditation", "Favour sweet, sour & salty tastes", "Keep warm — sesame oil self-massage (Abhyanga)"],
    watch: ["Anxiety & restlessness", "Irregular digestion & bloating", "Dry skin & constipation", "Insomnia or light sleep"],
  },
  pitta: {
    title: "Pitta",
    subtitle: "Fire & Water",
    symbol: "🔥",
    color: "#E8580C",
    gradient: "linear-gradient(135deg, #f5af19 0%, #f12711 100%)",
    traits: ["Sharp intellect & focused mind", "Natural leader & decision-maker", "Ambitious & determined", "Strong digestion & metabolism"],
    balance: ["Eat cooling foods — cucumbers, coconut, leafy greens", "Avoid excess spicy, sour & oily foods", "Practice calming breathwork (Sitali pranayama)", "Favour sweet, bitter & astringent tastes", "Spend time in nature — moonlit walks, near water"],
    watch: ["Irritability & anger", "Heartburn & acid reflux", "Skin rashes & inflammation", "Burnout from overwork"],
  },
  kapha: {
    title: "Kapha",
    subtitle: "Water & Earth",
    symbol: "🌍",
    color: "#16A34A",
    gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    traits: ["Calm, patient & compassionate", "Excellent stamina & strength", "Loyal & nurturing nature", "Strong long-term memory"],
    balance: ["Eat light, warm, dry foods — favour pungent, bitter & astringent tastes", "Exercise vigorously and regularly", "Rise before 6 AM — embrace a stimulating morning routine", "Seek variety and new experiences", "Dry brushing & lighter oil massage"],
    watch: ["Weight gain & sluggishness", "Lethargy & oversleeping", "Congestion & fluid retention", "Resistance to change"],
  },
};

function ProgressBar({ current, total }) {
  const pct = ((current) / total) * 100;
  return (
    <div style={{ width: "100%", height: 6, borderRadius: 3, background: "rgba(120,100,80,0.12)", overflow: "hidden", marginBottom: 8 }}>
      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 3, background: "linear-gradient(90deg, #B8860B, #DAA520)", transition: "width 0.5s cubic-bezier(.4,0,.2,1)" }} />
    </div>
  );
}

function DoshaBar({ label, score, total, color, gradient }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontFamily: "'Crimson Pro', serif", fontSize: 16, fontWeight: 600, color: "#3E2C1C" }}>{label}</span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 14, color: "#8B7355" }}>{score}/{total} ({pct}%)</span>
      </div>
      <div style={{ width: "100%", height: 14, borderRadius: 7, background: "rgba(120,100,80,0.08)", overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 7, background: gradient, transition: "width 1.2s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
}

export default function DoshaQuiz() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setFadeIn(false);
    const t = setTimeout(() => setFadeIn(true), 50);
    return () => clearTimeout(t);
  }, [currentQ, started, finished]);

  const handleSelect = (idx) => {
    setSelectedIdx(idx);
    const dosha = questions[currentQ].options[idx].dosha;
    const updated = { ...answers, [currentQ]: dosha };
    setAnswers(updated);

    setTimeout(() => {
      setSelectedIdx(null);
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        setFinished(true);
      }
    }, 400);
  };

  const getResults = () => {
    const scores = { vata: 0, pitta: 0, kapha: 0 };
    Object.values(answers).forEach((d) => scores[d]++);
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    return { scores, dominant: sorted[0][0], sorted };
  };

  const restart = () => {
    setStarted(false);
    setCurrentQ(0);
    setAnswers({});
    setFinished(false);
    setSelectedIdx(null);
  };

  const wrapStyle = {
    fontFamily: "'Crimson Pro', serif",
    minHeight: "100vh",
    background: "linear-gradient(170deg, #FDF8F0 0%, #F5EDE0 40%, #EDE4D3 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 16px",
    position: "relative",
    overflow: "hidden",
  };

  const cardStyle = {
    background: "rgba(255,252,247,0.88)",
    backdropFilter: "blur(12px)",
    borderRadius: 20,
    border: "1px solid rgba(180,160,130,0.25)",
    boxShadow: "0 12px 48px rgba(100,80,50,0.08), 0 2px 8px rgba(100,80,50,0.04)",
    maxWidth: 600,
    width: "100%",
    padding: "36px 32px",
    opacity: fadeIn ? 1 : 0,
    transform: fadeIn ? "translateY(0)" : "translateY(12px)",
    transition: "opacity 0.45s ease, transform 0.45s ease",
  };

  // Welcome screen
  if (!started) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <div style={wrapStyle}>
          {/* decorative circles */}
          <div style={{ position: "absolute", top: -80, right: -80, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(218,165,32,0.08), transparent 70%)" }} />
          <div style={{ position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,115,85,0.06), transparent 70%)" }} />
          <div style={cardStyle}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>🕉️</div>
              <h1 style={{ fontSize: 32, fontWeight: 700, color: "#3E2C1C", margin: 0, letterSpacing: "-0.5px", lineHeight: 1.2 }}>
                Discover Your Dosha
              </h1>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, textTransform: "uppercase", letterSpacing: 2, color: "#B8860B", margin: "10px 0 0" }}>
                Ayurvedic Constitution Quiz
              </p>
              <div style={{ width: 40, height: 2, background: "#DAA520", margin: "20px auto", borderRadius: 1 }} />
              <p style={{ fontSize: 17, color: "#6B5744", lineHeight: 1.7, maxWidth: 460, margin: "0 auto 8px" }}>
                In Ayurveda, your unique mind-body constitution — called <em>Prakriti</em> — is shaped by three vital energies: <strong>Vata</strong> (Air & Space), <strong>Pitta</strong> (Fire & Water), and <strong>Kapha</strong> (Water & Earth).
              </p>
              <p style={{ fontSize: 15, color: "#8B7355", lineHeight: 1.6, maxWidth: 440, margin: "0 auto 28px" }}>
                Answer 12 questions about your natural, long-term tendencies — not temporary states. Choose what feels <em>most true most of the time</em>.
              </p>
              <button
                onClick={() => setStarted(true)}
                style={{
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: 17,
                  fontWeight: 600,
                  padding: "14px 44px",
                  border: "none",
                  borderRadius: 50,
                  color: "#FDF8F0",
                  background: "linear-gradient(135deg, #8B6914, #B8860B)",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(184,134,11,0.25)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  letterSpacing: 0.3,
                }}
                onMouseOver={(e) => { e.target.style.transform = "scale(1.04)"; e.target.style.boxShadow = "0 6px 28px rgba(184,134,11,0.35)"; }}
                onMouseOut={(e) => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 4px 20px rgba(184,134,11,0.25)"; }}
              >
                Begin the Quiz →
              </button>
              <p style={{ fontSize: 12, color: "#A89880", marginTop: 20, fontFamily: "'DM Mono', monospace" }}>
                12 questions · ~3 minutes
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Results screen
  if (finished) {
    const { scores, dominant, sorted } = getResults();
    const info = doshaInfo[dominant];
    const total = questions.length;

    const secondary = sorted[1][1] > 0 && sorted[1][1] >= total * 0.33 ? sorted[1][0] : null;

    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <div style={wrapStyle}>
          <div style={{ ...cardStyle, maxWidth: 640, padding: "36px 28px" }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 52, marginBottom: 8 }}>{info.symbol}</div>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, textTransform: "uppercase", letterSpacing: 2.5, color: "#B8860B", margin: "0 0 6px" }}>Your Dominant Dosha</p>
              <h2 style={{ fontSize: 38, fontWeight: 700, color: "#3E2C1C", margin: 0, letterSpacing: -0.5 }}>{info.title}</h2>
              <p style={{ fontSize: 16, color: "#8B7355", margin: "4px 0 0", fontStyle: "italic" }}>{info.subtitle}</p>
              {secondary && (
                <p style={{ fontSize: 14, color: "#A89880", marginTop: 8 }}>
                  with secondary <strong style={{ color: "#6B5744" }}>{doshaInfo[secondary].title}</strong> influence
                </p>
              )}
            </div>

            <div style={{ width: "100%", height: 1, background: "rgba(180,160,130,0.2)", margin: "0 0 24px" }} />

            {/* Score breakdown */}
            <div style={{ marginBottom: 28 }}>
              <h3 style={{ fontSize: 14, fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: 1.5, color: "#B8860B", marginBottom: 14 }}>Score Breakdown</h3>
              {sorted.map(([key, score]) => (
                <DoshaBar key={key} label={`${doshaInfo[key].symbol} ${doshaInfo[key].title}`} score={score} total={total} color={doshaInfo[key].color} gradient={doshaInfo[key].gradient} />
              ))}
            </div>

            {/* Traits */}
            <div style={{ background: "rgba(184,134,11,0.04)", borderRadius: 14, padding: "20px 22px", marginBottom: 20, border: "1px solid rgba(184,134,11,0.1)" }}>
              <h3 style={{ fontSize: 14, fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: 1.5, color: "#B8860B", margin: "0 0 12px" }}>Your Strengths</h3>
              {info.traits.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                  <span style={{ color: "#DAA520", fontSize: 14, marginTop: 2 }}>✦</span>
                  <span style={{ fontSize: 15, color: "#4A3728", lineHeight: 1.5 }}>{t}</span>
                </div>
              ))}
            </div>

            {/* Balance tips */}
            <div style={{ background: "rgba(22,163,74,0.03)", borderRadius: 14, padding: "20px 22px", marginBottom: 20, border: "1px solid rgba(22,163,74,0.1)" }}>
              <h3 style={{ fontSize: 14, fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: 1.5, color: "#16A34A", margin: "0 0 12px" }}>Tips to Stay Balanced</h3>
              {info.balance.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                  <span style={{ color: "#16A34A", fontSize: 14, marginTop: 2 }}>→</span>
                  <span style={{ fontSize: 15, color: "#4A3728", lineHeight: 1.5 }}>{t}</span>
                </div>
              ))}
            </div>

            {/* Watch for */}
            <div style={{ background: "rgba(220,80,20,0.03)", borderRadius: 14, padding: "20px 22px", marginBottom: 28, border: "1px solid rgba(220,80,20,0.08)" }}>
              <h3 style={{ fontSize: 14, fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: 1.5, color: "#C05621", margin: "0 0 12px" }}>Signs of Imbalance</h3>
              {info.watch.map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                  <span style={{ color: "#C05621", fontSize: 14, marginTop: 2 }}>⚠</span>
                  <span style={{ fontSize: 15, color: "#4A3728", lineHeight: 1.5 }}>{t}</span>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 13, color: "#A89880", lineHeight: 1.6, textAlign: "center", marginBottom: 24, fontStyle: "italic" }}>
              Note: This quiz provides a general indication based on self-assessment. For a precise constitutional analysis, consult a qualified Ayurvedic practitioner.
            </p>

            <div style={{ textAlign: "center" }}>
              <button
                onClick={restart}
                style={{
                  fontFamily: "'Crimson Pro', serif",
                  fontSize: 16,
                  fontWeight: 600,
                  padding: "12px 36px",
                  border: "2px solid rgba(184,134,11,0.3)",
                  borderRadius: 50,
                  color: "#8B6914",
                  background: "transparent",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  letterSpacing: 0.3,
                }}
                onMouseOver={(e) => { e.target.style.background = "rgba(184,134,11,0.06)"; e.target.style.borderColor = "rgba(184,134,11,0.5)"; }}
                onMouseOut={(e) => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(184,134,11,0.3)"; }}
              >
                ↻ Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Question screen
  const q = questions[currentQ];
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <div style={wrapStyle}>
        <div style={{ position: "absolute", top: -80, left: -80, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(218,165,32,0.06), transparent 70%)" }} />
        <div style={cardStyle} ref={containerRef}>
          {/* header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#B8860B" }}>
              {q.icon} {q.category}
            </span>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#A89880" }}>
              {currentQ + 1} / {questions.length}
            </span>
          </div>
          <ProgressBar current={currentQ + 1} total={questions.length} />

          <h2 style={{ fontSize: 22, fontWeight: 600, color: "#3E2C1C", margin: "20px 0 24px", lineHeight: 1.45, letterSpacing: -0.2 }}>
            {q.question}
          </h2>

          {/* options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {q.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  style={{
                    fontFamily: "'Crimson Pro', serif",
                    fontSize: 15.5,
                    lineHeight: 1.55,
                    textAlign: "left",
                    padding: "16px 20px",
                    border: isSelected ? "2px solid #B8860B" : "1.5px solid rgba(180,160,130,0.22)",
                    borderRadius: 14,
                    background: isSelected ? "rgba(184,134,11,0.06)" : "rgba(255,252,247,0.6)",
                    color: "#3E2C1C",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    transform: isSelected ? "scale(0.98)" : "scale(1)",
                    boxShadow: isSelected ? "0 2px 12px rgba(184,134,11,0.12)" : "0 1px 4px rgba(100,80,50,0.04)",
                  }}
                  onMouseOver={(e) => {
                    if (selectedIdx === null) {
                      e.currentTarget.style.borderColor = "rgba(184,134,11,0.4)";
                      e.currentTarget.style.background = "rgba(184,134,11,0.03)";
                      e.currentTarget.style.boxShadow = "0 2px 12px rgba(184,134,11,0.08)";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = "rgba(180,160,130,0.22)";
                      e.currentTarget.style.background = "rgba(255,252,247,0.6)";
                      e.currentTarget.style.boxShadow = "0 1px 4px rgba(100,80,50,0.04)";
                    }
                  }}
                >
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#B8860B", marginRight: 10 }}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opt.text}
                </button>
              );
            })}
          </div>

          {/* back button */}
          {currentQ > 0 && (
            <button
              onClick={() => { setCurrentQ(currentQ - 1); setSelectedIdx(null); }}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 12,
                marginTop: 20,
                padding: "8px 16px",
                border: "none",
                borderRadius: 8,
                background: "transparent",
                color: "#A89880",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseOver={(e) => e.target.style.color = "#6B5744"}
              onMouseOut={(e) => e.target.style.color = "#A89880"}
            >
              ← Previous question
            </button>
          )}
        </div>
      </div>
    </>
  );
}
