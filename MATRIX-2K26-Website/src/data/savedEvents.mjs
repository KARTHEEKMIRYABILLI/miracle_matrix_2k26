export function toggleSavedId(savedIds, eventId) {
  return savedIds.includes(eventId)
    ? savedIds.filter((id) => id !== eventId)
    : [...savedIds, eventId];
}

export function resolveSavedEvents(savedIds, events) {
  const byId = new Map(events.map((event) => [event.id, event]));
  return savedIds.map((id) => byId.get(id)).filter(Boolean);
}
