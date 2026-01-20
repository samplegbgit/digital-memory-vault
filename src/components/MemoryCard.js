function MemoryCard({ memory }) {
  return (
    <div className="memory">
      <span className={`tag ${memory.tag}`}>{memory.tag}</span>
      <p>{memory.text}</p>
      <small>{new Date(memory.date).toLocaleString()}</small>
    </div>
  );
}

export default MemoryCard;
