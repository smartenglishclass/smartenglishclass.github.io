// Streams offered at sign-up. `group` decides which national exam specification applies.
// An administrator should check this list against the current school offer.
export const STREAMS = [
  { id: 'arts', name: 'Arts', group: 'arts', levels: [2] },
  { id: 'humanities', name: 'Humanities', group: 'humanities', levels: [2] },
  { id: 'arts-hum', name: 'Arts and Humanities', group: 'arts', levels: [1] },
  { id: 'exp-sci', name: 'Experimental Sciences', group: 'science', levels: [1] },
  { id: 'math', name: 'Mathematical Sciences', group: 'science', levels: [1] },
  { id: 'math-a', name: 'Mathematical Sciences A', group: 'science', levels: [2] },
  { id: 'math-b', name: 'Mathematical Sciences B', group: 'science', levels: [2] },
  { id: 'physics', name: 'Physical Sciences', group: 'science', levels: [2] },
  { id: 'life-earth', name: 'Life and Earth Sciences', group: 'science', levels: [2] },
  { id: 'agri', name: 'Agricultural Sciences', group: 'science', levels: [2] },
  { id: 'eco', name: 'Economics and Management', group: 'science', levels: [1, 2] },
  { id: 'tech-mech', name: 'Mechanical Technologies', group: 'science', levels: [1, 2] },
  { id: 'tech-elec', name: 'Electrical Technologies', group: 'science', levels: [1, 2] },
  { id: 'applied-arts', name: 'Applied Arts', group: 'science', levels: [1, 2] },
  { id: 'original', name: 'Original Education', group: 'science', levels: [1, 2] },
  { id: 'other', name: 'Another stream', group: 'science', levels: [1, 2] },
];
export const streamGroup = id => STREAMS.find(s => s.id === id)?.group || 'science';
