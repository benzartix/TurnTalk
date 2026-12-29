export const levels = [
  { id: 'A1', name: 'Beginner', headline: 'Start speaking Spanish', description: 'Build a strong foundation with everyday words and simple conversations.', lessons: [
    { id: 'a1-introductions', title: 'First introductions', category: 'Useful phrases', time: '5 min', prompt: 'How do you say “Nice to meet you” in Spanish?', options: ['Hasta luego', 'Mucho gusto', 'Por favor'], answer: 1, explanation: '“Mucho gusto” is a friendly way to say “Nice to meet you.”' },
    { id: 'a1-greetings', title: 'Greetings & goodbyes', category: 'Everyday Spanish', time: '4 min', prompt: 'Which phrase means “Good morning”?', options: ['Buenas noches', 'Hola', 'Buenos días'], answer: 2, explanation: '“Buenos días” means “Good morning.”' },
    { id: 'a1-coffee', title: 'Order a coffee', category: 'At the café', time: '6 min', prompt: 'How would you politely ask for a coffee?', options: ['Un café, por favor', '¿Dónde está?', 'Me llamo café'], answer: 0, explanation: '“Un café, por favor” means “A coffee, please.”' },
  ] },
  { id: 'A2', name: 'Elementary', headline: 'Make everyday plans', description: 'Grow your vocabulary and feel more at ease in familiar situations.', lessons: [
    { id: 'a2-weekend', title: 'Talk about your weekend', category: 'Daily life', time: '6 min', prompt: '“El sábado visité a mis amigos” means…', options: ['On Saturday I visited my friends', 'My friends are visiting today', 'I will call my friends'], answer: 0, explanation: '“El sábado” is “on Saturday” and “visité” is “I visited.”' },
    { id: 'a2-directions', title: 'Find your way around', category: 'Getting around', time: '5 min', prompt: 'What does “gira a la derecha” mean?', options: ['Go straight ahead', 'Turn left', 'Turn right'], answer: 2, explanation: '“A la derecha” means “to the right.”' },
  ] },
  { id: 'B1', name: 'Intermediate', headline: 'Share your point of view', description: 'Connect ideas, tell stories, and express what matters to you.', lessons: [
    { id: 'b1-opinions', title: 'Share an opinion', category: 'Conversation skills', time: '7 min', prompt: '“Desde mi punto de vista” is closest to…', options: ['In my opinion', 'At this exact moment', 'From one place to another'], answer: 0, explanation: '“Desde mi punto de vista” means “From my point of view.”' },
    { id: 'b1-stories', title: 'Tell a little story', category: 'Past experiences', time: '8 min', prompt: '“De repente” means…', options: ['As usual', 'Suddenly', 'The next day'], answer: 1, explanation: '“De repente” is the natural Spanish expression for “suddenly.”' },
  ] },
];

export const findLesson = (lessonId) => {
  for (const level of levels) {
    const lesson = level.lessons.find((item) => item.id === lessonId);
    if (lesson) return { lesson, level };
  }
  return null;
};
