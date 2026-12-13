import sourceEvents from '../../js/events.js';
import culturalEvents from './cultural.js';

export const events = [...sourceEvents, ...culturalEvents];
export const availableEvents = events.filter((event) => event.registrationLink && event.registrationLink !== '#');
export default events;
