const KEY = "memory_vault";

export function loadMemories() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function saveMemories(memories) {
  localStorage.setItem(KEY, JSON.stringify(memories));
}
