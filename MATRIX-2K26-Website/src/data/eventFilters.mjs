export function eventDay(event) {
  if (event.day) return String(event.day);
  if (event.category === 'technical') return '29';
  return 'tba';
}

function matchesDepartment(event, department) {
  if (!department || department === 'all') return true;
  if (department === 'sports' || department === 'cultural') return event.category === department;
  if (department === 'general') return event.subCategory === 'general' || event.eligibleBranches === 'All Branches';
  return event.subCategory === department;
}

export function filterEvents(events, filters = {}) {
  const { category = 'all', day = 'all', department = 'all', query = '' } = filters;
  const normalizedQuery = String(query).trim().toLocaleLowerCase();

  return events.filter((event) => {
    const searchText = [event.name, event.description, event.eligibleBranches, event.subCategory]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase();

    return (category === 'all' || event.category === category)
      && (day === 'all' || eventDay(event) === day)
      && matchesDepartment(event, department)
      && searchText.includes(normalizedQuery);
  });
}
