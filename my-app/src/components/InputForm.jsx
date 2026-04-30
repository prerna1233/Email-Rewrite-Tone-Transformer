import { useState } from "react";
import "./InputForm.css";


function InputForm() {
  const [message, setMessage] = useState("");
  const [tone, setTone] = useState("professional");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const tones = ["professional", "friendly", "apologetic", "confident"];

  const handleRewrite = async () => {
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("https://email-rewrite-tone-transformer.onrender.com/ai/rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message, tone }),
      });
      const data = await res.json();
      setResult(data.rewritten || data.error || "Something went wrong");
    } catch (err) {
      setResult("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

    return (
      <div className="rewrite-bg rewrite-bg-animated">
        <div className="rewrite-heading-block">
          <h2 className="rewrite-heading-title">AI Message Rewriter</h2>
          <p className="rewrite-heading-desc">Rewrite your text in a different tone — powered by AI for clarity, professionalism, or friendliness.</p>
        </div>
        <main className="rewrite-card glassmorphism" aria-label="AI Message Rewriter">
          <form
            className="rewrite-form"
            onSubmit={e => { e.preventDefault(); handleRewrite(); }}
            autoComplete="off"
            aria-labelledby="rewrite-title"
          >
            <div className="input-label-bar">PASTE YOUR EMAIL</div>
            <textarea
              id="message"
              className="rewrite-textarea"
              placeholder="Paste your email..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={6}
              required
              aria-required="true"
              aria-label="Paste your email"
            />


            <select
              id="tone"
              className="rewrite-select"
              value={tone}
              onChange={e => setTone(e.target.value)}
              aria-label="Select tone"
            >
              {tones.map((t, i) => (
                <option key={i} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>

            <button
              className="rewrite-btn"
              type="submit"
              disabled={loading || !message.trim()}
              aria-busy={loading}
            >
              {loading ? (
                <span className="rewrite-spinner" aria-label="Loading" />
              ) : "Rewrite"}
            </button>
          </form>

          <section className="rewrite-output" aria-live="polite">
            <h3>Rewritten Output</h3>
            <div className={`rewrite-result fade-in`}>{result}</div>
          </section>
        </main>
      </div>
    );
}

export default InputForm;