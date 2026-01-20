import { useState } from "react";

function MemoryForm({ onAdd }) {
  const [text, setText] = useState("");
  const [tag, setTag] = useState("idea");

  const submit = () => {
    if (!text.trim()) return;
    onAdd({ text, tag, date: new Date().toISOString() });
    setText("");
  };

  return (
    <div className="form">
      <textarea
        placeholder="Capture a thought..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <div className="actions">
        <select onChange={e => setTag(e.target.value)}>
          <option value="idea">Idea</option>
          <option value="learning">Learning</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
        </select>
        <button onClick={submit}>Save</button>
      </div>
    </div>
  );
}

export default MemoryForm;
