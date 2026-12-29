import React, { useEffect, useState } from 'react';
import { findLesson, levels } from './data/course.js';

const initialProgress = { levelId: 'A1', completedLessonIds: [] };
function readProgress() {
  const saved = window.localStorage.getItem('turntalk-progress');
  if (!saved) return initialProgress;
  const parsed = JSON.parse(saved);
  const validLevel = levels.some((level) => level.id === parsed?.levelId);
  const completed = Array.isArray(parsed?.completedLessonIds) ? parsed.completedLessonIds.filter((id) => findLesson(id)) : [];
  return { levelId: validLevel ? parsed.levelId : 'A1', completedLessonIds: [...new Set(completed)] };
}
const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home' },
  { id: 'learn', label: 'Learn', icon: 'book' },
  { id: 'progress', label: 'Progress', icon: 'chart' },
];

function Icon({ name, size = 20 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/><path d="M17 6h3v3"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
function Brand() { return <div className="brand-lockup"><span className="brand-mark"><img src="/turntalk-logo.jpeg" alt=""/></span><span className="brand-name">turntalk<span>.</span></span></div>; }

export default function App() {
  const [progress, setProgress] = useState(readProgress);
  const [screen, setScreen] = useState('dashboard');
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [lessonComplete, setLessonComplete] = useState(false);
  useEffect(() => { window.localStorage.setItem('turntalk-progress', JSON.stringify(progress)); }, [progress]);

  const selectedLevel = levels.find((level) => level.id === progress.levelId) ?? levels[0];
  const activeLessonData = activeLessonId ? findLesson(activeLessonId) : null;
  const completedCount = progress.completedLessonIds.length;
  const totalLessons = levels.reduce((total, level) => total + level.lessons.length, 0);
  const selectedLevelCompleted = selectedLevel.lessons.filter((lesson) => progress.completedLessonIds.includes(lesson.id)).length;
  const nextLesson = selectedLevel.lessons.find((lesson) => !progress.completedLessonIds.includes(lesson.id)) ?? selectedLevel.lessons[0];
  function openLesson(id) { setActiveLessonId(id); setSelectedAnswer(null); setLessonComplete(false); }
  function completeLesson() {
    if (activeLessonId && !progress.completedLessonIds.includes(activeLessonId)) {
      setProgress((current) => ({ ...current, completedLessonIds: [...current.completedLessonIds, activeLessonId] }));
    }
    setLessonComplete(true);
  }
  function closeLesson() { setActiveLessonId(null); setSelectedAnswer(null); setLessonComplete(false); }
  function chooseLevel(levelId) { setProgress((current) => ({ ...current, levelId })); }

  return <div className="app-shell">
    <aside className="sidebar"><Brand/><p className="nav-caption">YOUR SPACE</p><nav className="primary-nav" aria-label="Main navigation">{navigation.map((item) => <button key={item.id} className={`nav-item ${screen === item.id ? 'active' : ''}`} onClick={() => setScreen(item.id)} aria-current={screen === item.id ? 'page' : undefined}><Icon name={item.icon}/><span>{item.label}</span>{item.id === 'learn' && <span className="nav-dot"/>}</button>)}</nav><div className="sidebar-bottom"><div className="sidebar-note"><span className="note-spark"><Icon name="spark" size={17}/></span><strong>Small steps,<br/>big conversations.</strong><p>A little practice goes a long way.</p></div><div className="profile-row"><span className="profile-avatar">A</span><span><strong>Language learner</strong><small>Spanish · {selectedLevel.id}</small></span><span className="profile-menu">•••</span></div></div></aside>
    <div className="main-column"><header className="mobile-header"><Brand/><span className="mobile-level">🇪🇸 <span>Spanish</span></span></header><main className="content">
      {screen === 'dashboard' && <Dashboard level={selectedLevel} nextLesson={nextLesson} completed={completedCount} total={totalLessons} levelCompleted={selectedLevelCompleted} onLearn={() => setScreen('learn')} onStart={() => openLesson(nextLesson.id)}/>}
      {screen === 'learn' && <LearningScreen selectedLevel={selectedLevel} completedIds={progress.completedLessonIds} onChooseLevel={chooseLevel} onStart={openLesson}/>}
      {screen === 'progress' && <ProgressScreen completedIds={progress.completedLessonIds} completedCount={completedCount} total={totalLessons} onLearn={() => setScreen('learn')} onStart={openLesson}/>}
    </main></div>
    <nav className="mobile-nav" aria-label="Main navigation">{navigation.map((item) => <button key={item.id} className={`mobile-nav-item ${screen === item.id ? 'active' : ''}`} onClick={() => setScreen(item.id)} aria-current={screen === item.id ? 'page' : undefined}><Icon name={item.icon} size={21}/><span>{item.label}</span></button>)}</nav>
    {activeLessonData && <LessonModal lesson={activeLessonData.lesson} level={activeLessonData.level} selectedAnswer={selectedAnswer} setSelectedAnswer={setSelectedAnswer} complete={lessonComplete} onComplete={completeLesson} onClose={closeLesson}/>}
  </div>;
}

function ScreenHeading({ eyebrow, title, description, right }) { return <div className="screen-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="heading-description">{description}</p>}</div>{right}</div>; }
function Dashboard({ level, nextLesson, completed, total, levelCompleted, onLearn, onStart }) {
  const percent = Math.round(completed / total * 100);
  return <>
    <ScreenHeading eyebrow="YOUR LANGUAGE PRACTICE" title="Your next conversation starts here." description="A few minutes today can make speaking feel a little easier tomorrow."/>
    <section className="welcome-card"><div className="welcome-content"><span className="welcome-tag"><span className="live-dot"/> YOUR SPANISH JOURNEY</span><h2>Hola, learner <span>👋</span></h2><p>Learn languages. Speak with confidence.</p><button className="button button-white" onClick={onStart}>Continue learning <Icon name="arrow" size={18}/></button></div><div className="welcome-art" aria-hidden="true"><div className="bubble bubble-back">¡Hola!</div><div className="bubble bubble-front"><span className="bubble-speck"/>¡Vamos!</div><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><span className="art-star star-one">✦</span><span className="art-star star-two">✧</span></div></section>
    <div className="section-title-row"><div><p className="eyebrow">YOUR LEARNING SNAPSHOT</p><h2>A little progress adds up</h2></div><button className="text-button" onClick={onLearn}>View learning path <Icon name="arrow" size={16}/></button></div>
    <section className="stats-grid" aria-label="Learning progress"><article className="stat-card"><span className="stat-icon stat-blue"><Icon name="book" size={19}/></span><div><strong>{completed}<span>/{total}</span></strong><p>lessons completed</p></div><div className="tiny-progress"><span style={{ width: `${percent}%` }}/></div></article><article className="stat-card"><span className="stat-icon stat-violet"><Icon name="spark" size={19}/></span><div><strong>{level.name}</strong><p>your current level</p></div><span className="level-pill">{level.id}</span></article><article className="stat-card path-stat"><span className="stat-icon stat-peach">🇪🇸</span><div><strong>Spanish</strong><p>{levelCompleted} of {level.lessons.length} lessons in {level.id}</p></div><button className="round-arrow" aria-label="Open learning path" onClick={onLearn}><Icon name="arrow" size={16}/></button></article></section>
    <section className="next-section"><div className="section-title-row"><div><p className="eyebrow">UP NEXT</p><h2>Your next small win</h2></div><span className="soft-label"><Icon name="clock" size={15}/> 5–6 min</span></div><LessonCard lesson={nextLesson} level={level} completed={false} onStart={onStart} featured/></section>
  </>;
}
function LearningScreen({ selectedLevel, completedIds, onChooseLevel, onStart }) {
  const done = selectedLevel.lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
  const percent = Math.round(done / selectedLevel.lessons.length * 100);
  return <>
    <ScreenHeading eyebrow="YOUR LEARNING PATH" title="Learn at your own pace." description="Choose a level and build confidence one useful phrase at a time." right={<span className="language-chip">🇪🇸 <span>Spanish</span><span className="chip-chevron">⌄</span></span>}/>
    <section className="level-selector" aria-label="Choose your Spanish level">{levels.map((level, index) => {const count = level.lessons.filter((lesson) => completedIds.includes(lesson.id)).length; return <button key={level.id} className={`level-option ${selectedLevel.id === level.id ? 'selected' : ''}`} onClick={() => onChooseLevel(level.id)} aria-pressed={selectedLevel.id === level.id}><span className="level-index">0{index + 1}</span><span className="level-copy"><strong>{level.id}</strong><small>{level.name}</small></span><span className="level-count">{count}/{level.lessons.length}</span></button>;})}</section>
    <section className="level-overview"><div className="level-overview-top"><div><p className="eyebrow">{selectedLevel.id} · {selectedLevel.name.toUpperCase()}</p><h2>{selectedLevel.headline}</h2><p>{selectedLevel.description}</p></div><span className="level-medallion">{selectedLevel.id}</span></div><div className="level-progress-row"><div className="progress-track"><span style={{ width: `${percent}%` }}/></div><span>{done} of {selectedLevel.lessons.length} lessons</span></div></section>
    <div className="section-title-row lesson-list-heading"><div><p className="eyebrow">LESSONS</p><h2>Your path, step by step</h2></div><span className="soft-label">{selectedLevel.lessons.length} lessons</span></div>
    <section className="lesson-list">{selectedLevel.lessons.map((lesson, index) => <LessonCard key={lesson.id} lesson={lesson} level={selectedLevel} completed={completedIds.includes(lesson.id)} number={index + 1} onStart={() => onStart(lesson.id)}/>)}</section><p className="local-note"><Icon name="lock" size={15}/> Your learning progress is saved on this device.</p>
  </>;
}
function LessonCard({ lesson, level, completed, number, onStart, featured = false }) {
  return <article className={`lesson-card ${featured ? 'featured-lesson' : ''}`}><span className={`lesson-number ${completed ? 'done' : ''}`}>{completed ? <Icon name="check" size={17}/> : number ?? '✦'}</span><div className="lesson-copy"><span className="lesson-category">{lesson.category} <span>·</span> {level.id}</span><h3>{lesson.title}</h3><span className="lesson-time"><Icon name="clock" size={14}/> {lesson.time}</span></div><button className={`lesson-action ${completed ? 'completed-action' : ''}`} onClick={onStart}>{completed ? 'Review' : featured ? 'Start lesson' : 'Start'} <Icon name="arrow" size={16}/></button></article>;
}
function ProgressScreen({ completedIds, completedCount, total, onLearn, onStart }) {
  const percent = Math.round(completedCount / total * 100);
  const finished = completedIds.map(findLesson).filter(Boolean);
  return <>
    <ScreenHeading eyebrow="YOUR MOMENTUM" title="Look how far you’ve come." description="Every lesson is one more step toward speaking with confidence."/>
    <section className="progress-hero"><div className="progress-circle" style={{ '--progress': `${percent}%` }}><div><strong>{percent}%</strong><small>complete</small></div></div><div><p className="eyebrow">YOUR OVERALL PATH</p><h2>{completedCount === 0 ? 'Your story starts with one lesson.' : 'You’re building a real habit.'}</h2><p>{completedCount} of {total} lessons completed across all levels.</p><button className="button button-primary" onClick={onLearn}>{completedCount ? 'Keep going' : 'Explore your lessons'} <Icon name="arrow" size={17}/></button></div></section>
    <div className="section-title-row progress-level-heading"><div><p className="eyebrow">YOUR COURSE</p><h2>Spanish, step by step</h2></div></div><section className="progress-level-list">{levels.map((level) => {const count = level.lessons.filter((lesson) => completedIds.includes(lesson.id)).length; const pct = Math.round(count / level.lessons.length * 100); return <article className="progress-level" key={level.id}><span className="level-medallion small-medallion">{level.id}</span><div className="progress-level-copy"><div><strong>{level.name}</strong><span>{count}/{level.lessons.length} lessons</span></div><div className="progress-track"><span style={{ width: `${pct}%` }}/></div></div><span className="level-progress-percent">{pct}%</span></article>;})}</section>
    <div className="section-title-row history-heading"><div><p className="eyebrow">YOUR RECENT LEARNING</p><h2>Completed lessons</h2></div></div>{finished.length ? <section className="lesson-list">{finished.map(({ lesson, level }) => <LessonCard key={lesson.id} lesson={lesson} level={level} completed onStart={() => onStart(lesson.id)}/>)}</section> : <div className="empty-state"><span className="empty-icon"><Icon name="spark" size={22}/></span><div><strong>Your completed lessons will show up here.</strong><p>Start with a short introduction and take it from there.</p></div></div>}
  </>;
}
function LessonModal({ lesson, level, selectedAnswer, setSelectedAnswer, complete, onComplete, onClose }) {
  const answered = selectedAnswer !== null;
  const correct = selectedAnswer === lesson.answer;
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="lesson-title"><div className="modal-top"><span className="modal-brand"><span className="modal-logo"><Icon name="spark" size={15}/></span> turntalk<span className="brand-dot">.</span></span><button className="icon-button" onClick={onClose} aria-label="Close lesson"><Icon name="close"/></button></div>{complete ? <div className="lesson-result"><span className="result-icon"><Icon name="check" size={29}/></span><p className="eyebrow">LESSON COMPLETE</p><h2>That’s a great step forward.</h2><p>You finished “{lesson.title}”. Keep showing up and the words will come more naturally.</p><button className="button button-primary result-button" onClick={onClose}>Back to learning <Icon name="arrow" size={17}/></button></div> : <><div className="lesson-modal-progress"><span style={{ width: answered ? '100%' : '52%' }}/></div><div className="lesson-body"><div className="lesson-label-row"><span className="soft-label">{level.id} · {level.name}</span><span className="soft-label"><Icon name="clock" size={14}/> {lesson.time}</span></div><p className="eyebrow">{lesson.category}</p><h2 id="lesson-title">{lesson.title}</h2><div className="question-card"><span className="question-badge">QUICK CHECK</span><p>{lesson.prompt}</p></div><div className="answer-list" role="group" aria-label="Choose an answer">{lesson.options.map((option, index) => {const isSelected = selectedAnswer === index; const reveal = answered && index === lesson.answer; return <button key={option} className={`answer-option ${isSelected ? (correct ? 'answer-correct' : 'answer-wrong') : ''} ${reveal ? 'answer-reveal' : ''}`} onClick={() => !answered && setSelectedAnswer(index)} disabled={answered}><span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}{reveal && <Icon name="check" size={18}/>}</button>;})}</div>{answered && <p className={`answer-feedback ${correct ? 'feedback-correct' : 'feedback-wrong'}`}>{correct ? lesson.explanation : 'Not quite — the correct answer is highlighted above.'}</p>}<button className="button button-primary modal-continue" disabled={!answered} onClick={correct ? onComplete : () => setSelectedAnswer(null)}>{!answered ? 'Check your answer' : correct ? 'Finish lesson' : 'Try another answer'} <Icon name="arrow" size={17}/></button></div></>}</section></div>;
}
