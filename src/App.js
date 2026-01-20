import { useState, useEffect } from "react";
import Header from "./components/Header";
import MemoryForm from "./components/MemoryForm";
import MemoryCard from "./components/MemoryCard";
import SearchBar from "./components/SearchBar";
import { loadMemories, saveMemories } from "./utils/storage";

function App() {
  const [memories, setMemories] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMemories(loadMemories());
  }, []);

  useEffect(() => {
    saveMemories(memories);
  }, [memories]);

  const addMemory = memory => {
    setMemories([memory, ...memories]);
  };

  const filtered = memories.filter(m =>
    m.text.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <SearchBar onSearch={setQuery} />
      <MemoryForm onAdd={addMemory} />

      <div className="list">
        {filtered.map((m, i) => (
          <MemoryCard key={i} memory={m} />
        ))}
      </div>
    </div>
  );
}

export default App;
