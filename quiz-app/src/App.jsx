import { useState } from "react";

const questions = [
  { q: "What does HTML stand for?", options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Multi Language"], ans: 1 },

  { q: "Which language is used for styling web pages?", options: ["HTML", "JQuery", "CSS", "XML"], ans: 2 },

  { q: "Which is not a JavaScript framework?", options: ["React", "Angular", "Vue", "Django"], ans: 3 },

  { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Control Processing Unit"], ans: 0 },

  { q: "Which database is NoSQL?", options: ["MySQL", "MongoDB", "Oracle", "PostgreSQL"], ans: 1 },
];
export default function App() {
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const score = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.ans ? 1 : 0), 0
  );

  if (done) return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Result: {score}/{questions.length}</h2>
        {questions.map((q, i) => {
          const correct = answers[i] === q.ans;
          return (
            <div key={i} style={{ marginBottom: 12 }}>
              <p style={{ fontWeight: 600 }}>{q.q}</p>
              <p style={{ color: correct ? "green" : "red" }}>
                Your answer: {q.options[answers[i]] ?? "—"} {correct ? "✓" : `✗ (${q.options[q.ans]})`}
              </p>
            </div>
          );
        })}
        <button style={styles.btn} onClick={() => { setAnswers({}); setDone(false); }}>
          Retry
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Knowledge Quiz</h1>
        <p style={{ color: "#6b7280", marginBottom: 20 }}>
          {Object.keys(answers).length}/{questions.length} answered · Score: {score}
        </p>
        {questions.map((q, i) => (
          <div key={i} style={{ marginBottom: 20 }}>
            <p style={{ fontWeight: 600, marginBottom: 8 }}>{i + 1}. {q.q}</p>
            {q.options.map((opt, j) => (
              <label key={j} style={styles.option}>
                <input
                  type="radio"
                  name={`q${i}`}
                  checked={answers[i] === j}
                  onChange={() => setAnswers({ ...answers, [i]: j })}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}
        <button
          style={{ ...styles.btn, opacity: Object.keys(answers).length < questions.length ? 0.5 : 1 }}
          disabled={Object.keys(answers).length < questions.length}
          onClick={() => setDone(true)}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f3f4f6", display: "flex", justifyContent: "center", padding: "2rem 1rem" },
  card: { background: "#fff", borderRadius: 12, padding: 24, maxWidth: 600, width: "100%", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" },
  title: { fontSize: 22, fontWeight: 700, marginBottom: 12 },
  option: { display: "flex", gap: 8, alignItems: "center", marginBottom: 6, cursor: "pointer" },
  btn: { marginTop: 12, padding: "10px 24px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600 },
};
