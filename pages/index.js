
import { useState } from 'react';

export default function Home() {
  const [age, setAge] = useState("");
  const [hobby, setHobby] = useState("");
  const [items, setItems] = useState("");
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!age || !hobby || !items) return alert("Fill all fields");
    setLoading(true);

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ age, interests: hobby, items })
    });

    const data = await res.json();
    const blocks = (data.result || "").split("\n\n").filter(x => x.trim() !== "");
    setResult(blocks);
    setLoading(false);
  };

  return (
    <div style={{
      minHeight:"100vh",
      fontFamily:"sans-serif",
      background:"linear-gradient(-45deg, #89f7fe, #66a6ff, #fbc2eb, #fad0c4)",
      backgroundSize:"400% 400%",
      animation:"gradientMove 12s ease infinite"
    }}>
      <style>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .glass {
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .card {
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .card:hover {
          transform: scale(1.03);
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        .btn {
          padding: 12px;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
        }
        .btn:disabled { opacity: 0.6; cursor: not-allowed; }
        select, input {
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
          outline: none;
        }
        h1 {
          text-align: center;
          color: white;
          font-size: 42px;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
        }
        .sub {
          text-align:center;
          color: rgba(255,255,255,0.9);
          margin-bottom: 20px;
        }
      `}</style>

      <div style={{padding:30, maxWidth:1000, margin:"auto"}}>

        <h1>🎯 Smart Kids Routine Generator</h1>
        <div className="sub">Create fun, safe, home activities in seconds</div>

        <div className="glass" style={{padding:25, marginTop:10}}>
          <div style={{display:"grid", gap:12}}>
            <select value={age} onChange={e=>setAge(e.target.value)}>
              <option value="">Select Age</option>
              <option>3-5</option>
              <option>6-8</option>
              <option>9-12</option>
            </select>

            <select value={hobby} onChange={e=>setHobby(e.target.value)}>
              <option value="">Select Hobby</option>
              <option>Art</option>
              <option>Music</option>
              <option>Sports</option>
              <option>Storytelling</option>
            </select>

            <input placeholder="Available items (e.g., paper, spoon, ball)"
              value={items}
              onChange={e=>setItems(e.target.value)} />

            <button onClick={generate} className="btn" disabled={loading}>
              {loading ? "Generating..." : "Generate Routine"}
            </button>
          </div>
        </div>

        <div style={{marginTop:30, display:"grid", gap:20}}>
          {result.map((item, i) => (
            <div key={i} className="card">
              <img
                src={`https://source.unsplash.com/800x300/?kids,${hobby}&sig=${i}`}
                alt="activity"
                style={{width:"100%", height:220, objectFit:"cover"}}
              />
              <div style={{padding:20}}>
                <p style={{whiteSpace:"pre-wrap", lineHeight:1.6}}>{item}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
