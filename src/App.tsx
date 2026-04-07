import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced Plus';
const TEST_UNIT = '6';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences.\nb Can the verb in brackets be singular, plural, or both? Tick (✓) A, B, or C.',
      questions: [
        { id: 'g1', text: ['1. ________ athletics your favourite class at school?'], options: ['Were', 'Are', 'Was'], correct: 2, explanation: 'Nouns ending in "-ics" like "athletics", "mathematics", and "physics" are treated as singular nouns, so they take a singular verb ("Was").' },
        { id: 'g2', text: ['2. Do you think you’ll be ready to go to the station ________?'], options: ['perhaps', 'yet', 'soon'], correct: 2, explanation: '"Soon" is an adverb of time referring to the near future. "Yet" is used for actions expected up to now, and "perhaps" is an adverb of certainty/probability.' },
        { id: 'g3', text: ['3. My work involves designing ________ for the university literature department.'], options: ['curricula', 'curriculae', 'curriculas'], correct: 0, explanation: '"Curricula" is the correct irregular plural form of the Latin noun "curriculum".' },
        { id: 'g4', text: ['4. ________, the majority of people respect the rules of the National Park.'], options: ['Especially', 'Usually', 'Fortunately'], correct: 2, explanation: '"Fortunately" is a sentence adverb used to express a positive attitude or comment on the whole sentence.' },
        { id: 'g5', text: ['5. You know what they say. Good news _______ fast!'], options: ['travel', 'travels', 'travelling'], correct: 1, explanation: '"News" is an uncountable noun and therefore always takes a singular verb ("travels").' },
        { id: 'g6', text: ['6. The police ________ looking for another suspect.'], options: ['are', 'is', 'was'], correct: 0, explanation: 'The noun "police" is always treated as a plural noun in English, requiring a plural verb ("are").' },
        { id: 'g7', text: ['7. ________ if you had asked me sooner, I could have helped you out.'], options: ['Actually', 'Perhaps', 'Particularly'], correct: 0, explanation: '"Actually" is used to emphasize a fact or a truth, often to introduce a slight correction or contrary piece of information.' },
        { id: 'g8', text: ['8. ________ a few people completed the survey, but the answers they gave were helpful.'], options: ['Mainly', 'Only', 'Though'], correct: 1, explanation: '"Only" is used as a focusing adverb to limit or restrict the noun phrase "a few people", highlighting the small number.' },
        { id: 'g9', text: ['9. Much of their natural habitat was destroyed. ________, this has affected their numbers.'], options: ['Definitely', 'Already', 'Consequently'], correct: 2, explanation: '"Consequently" is a linking adverb used to introduce a result or effect of the preceding statement.' },
        { id: 'g10', text: ['10. What I really dislike about my job ________the night shifts.'], options: ['are', 'is', 'is to do'], correct: 1, explanation: 'In a cleft sentence starting with "What...", the verb "to be" usually agrees with the singular "What clause", even if the complement ("the night shifts") is plural.' },
        { id: 'g11', text: ['11. I’ve never seen this pattern before. Is it caused by a natural ________?'], options: ['phenomena', 'phenomenons', 'phenomenon'], correct: 2, explanation: '"Phenomenon" is the correct singular form of this noun of Greek origin. "Phenomena" is the plural form.' },
        { id: 'g12', text: ['12. I love abstract expressionist art, the works of Jackson Pollock ________.'], options: ['in particular', 'even', 'usually'], correct: 0, explanation: '"In particular" is a focusing adverbial phrase used to single out a specific example from a broader category.' },
        { id: 'g13', text: ['13. Each one of you _____ (be) responsible for your own schedule.'], options: ['singular', 'plural', 'both'], correct: 0, explanation: 'The pronoun "Each" (even when followed by "of" + plural noun/pronoun) strictly takes a singular verb.' },
        { id: 'g14', text: ['14. Neither Ray nor Simon _____ (have) been able to finish their assignment yet.'], options: ['singular', 'plural', 'both'], correct: 0, explanation: 'When two singular subjects are joined by "Neither... nor", the verb agrees with the subject closest to it, which is singular ("Simon").' },
        { id: 'g15', text: ['15. A considerable number of people _____ (have) made inquiries about the study.'], options: ['singular', 'plural', 'both'], correct: 1, explanation: 'The phrase "A number of..." is treated as plural and always takes a plural verb.' },
        { id: 'g16', text: ['16. This particular species _____ (be) of great interest to researchers.'], options: ['singular', 'plural', 'both'], correct: 0, explanation: '"Species" has the same form for singular and plural. Here, "This particular" indicates it is singular.' },
        { id: 'g17', text: ['17. The orchestra _____ (have) recently been practising for their European tour.'], options: ['singular', 'plural', 'both'], correct: 2, explanation: 'Collective nouns like "orchestra", "team", or "family" can take either a singular or plural verb depending on whether the speaker is thinking of the group as a single unit or a collection of individuals.' },
        { id: 'g18', text: ['18. The press _____ (have) been relentless in pursuing that particular story.'], options: ['singular', 'plural', 'both'], correct: 2, explanation: 'Like "orchestra", "the press" is a collective noun and can be followed by either a singular or plural verb.' },
        { id: 'g19', text: ['19. Deer tend to be very wary as they _____ (be) a prey animal species.'], options: ['singular', 'plural', 'both'], correct: 1, explanation: '"Deer" has the same form for singular and plural. In this sentence, "they" clearly indicates a plural subject.' },
        { id: 'g20', text: ['20. I’d say economics _____ (be) probably my best subject when I was at school.'], options: ['singular', 'plural', 'both'], correct: 0, explanation: 'Nouns ending in "-ics" referring to academic subjects (economics, physics, mathematics) are uncountable and take a singular verb.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Complete the idioms and expressions in the sentences. Tick (✓) A, B, or C.\nb Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. We’re still miles ____ from where we need to be. We’re going to be late!'], options: ['away', 'out', 'extra'], correct: 0, explanation: '"Miles away" is a colloquial idiom meaning very far from a destination or from achieving a goal.' },
        { id: 'v2', text: ['2. Sorry, but I wouldn’t trust Marcia _____.'], options: ['an inch', 'a mile', 'a centimetre'], correct: 0, explanation: '"Not trust someone an inch" is an idiom meaning you do not trust them at all.' },
        { id: 'v3', text: ['3. Thank you so much – you always _____ the extra mile to help me.'], options: ['do', 'give', 'go'], correct: 2, explanation: '"Go the extra mile" is an idiom meaning to make more effort than is expected of you.' },
        { id: 'v4', text: ['4. The teacher was so angry – he came down on us like a _____of bricks!'], options: ['gallon', 'mile', 'ton'], correct: 2, explanation: '"Come down on someone like a ton of bricks" is an idiom meaning to punish or scold someone very severely.' },
        { id: 'v5', text: ['5. The ship spilled thousands of _____ of oil into the sea, causing widespread pollution.'], options: ['tons', 'gallons', 'volume'], correct: 1, explanation: '"Gallons" is the correct unit for measuring large volumes of liquid like oil or water.' },
        { id: 'v6', text: ['6. Being the only people at the party in fancy dress, we _____ a mile!'], options: ['looked out', 'missed out', 'stood out'], correct: 2, explanation: '"Stand out a mile" is an idiom meaning to be very obvious or conspicuous.' },
        { id: 'v7', text: ['7. You’ll need to put on lots of layers of clothing – it’s ________ cold this morning!'], options: ['fiercely', 'categorically', 'bitterly'], correct: 2, explanation: '"Bitterly" is an adverb of degree that strongly collocates with the adjective "cold".' },
        { id: 'v8', text: ['8. The car won’t start in this cold weather – we’ll have to ________ it to get it going.'], options: ['unblock', 'jump-start', 'fix'], correct: 1, explanation: 'To "jump-start" a car means to start its engine by connecting its battery to another vehicle\'s battery.' },
        { id: 'v9', text: ['9. Before you can enter the country, you are _____ required to fill out these forms.'], options: ['legally', 'reasonably', 'actively'], correct: 0, explanation: '"Legally required" is a strong, formal collocation indicating a law or official rule must be followed.' },
        { id: 'v10', text: ['10. You measure the _____ of a circle from the centre to the outer edge.'], options: ['radius', 'volume', 'diameter'], correct: 0, explanation: 'The "radius" is a straight line from the center to the circumference of a circle or sphere. The diameter goes all the way across.' },
        { id: 'v11', text: ['11. Oops! I think I’ve put the decimal ______ in the wrong place in this answer!'], options: ['fraction', 'percentage', 'point'], correct: 2, explanation: 'A "decimal point" is the dot placed after the figure representing units in a decimal fraction.' },
        { id: 'v12', text: ['12. It’s ________ that you’re annoyed with me, but I don’t know why.'], options: ['quite right', 'quite clear', 'quite difficult'], correct: 1, explanation: 'When "quite" means "completely" or "absolutely," it collocates well with "clear" to mean something is very obvious.' },
        { id: 'v13', text: ['13. How many ________ of liquid does this container hold?'], options: ['grams', 'millimetres', 'millilitres'], correct: 2, explanation: '"Millilitres" is the metric unit of volume used to measure liquids.' },
        { id: 'v14', text: ['14. We wanted to go on holiday in July, but the prices were ________ expensive.'], options: ['prohibitively', 'painfully', 'violently'], correct: 0, explanation: '"Prohibitively" is an adverb that collocates strongly with "expensive" to mean the cost is so high it prevents you from buying it.' },
        { id: 'v15', text: ['15. The _____ of females to males on the course is approximately 3:1.'], options: ['radius', 'percentage', 'ratio'], correct: 2, explanation: 'A "ratio" shows the quantitative relationship between two amounts showing the number of times one value contains or is contained within the other (e.g., 3:1).' },
        { id: 'v16', text: ['16. We use a ________ to show the relationships between two or three items.'], options: ['bar chart', 'Venn Diagram', 'pie chart'], correct: 1, explanation: 'A "Venn Diagram" uses overlapping circles or other shapes to illustrate the logical relationships between sets of items.' },
        { id: 'v17', text: ['17. Politicians would gain more public trust if they _____ admitted their mistakes.'], options: ['freely', 'flatly', 'quietly'], correct: 0, explanation: '"Freely admitted" is a strong collocation meaning to admit something openly and willingly, without being forced.' },
        { id: 'v18', text: ['18. I’m actually ________ at playing the cello, but I still have a lot of practising to do!'], options: ['quite all right', 'quite good', 'quite brilliant'], correct: 1, explanation: 'When modifying a gradable adjective like "good", "quite" means "fairly" or "rather", fitting the modest tone of the sentence.' },
        { id: 'v19', text: ['19. If you think I’m going to believe that story you’re _____ mistaken!'], options: ['sadly', 'highly', 'firmly'], correct: 0, explanation: '"Sadly mistaken" is a fixed collocation meaning very wrong in your belief or judgment.' },
        { id: 'v20', text: ['20. Make sure you ____ those screws carefully so they don’t come out.'], options: ['tighten', 'set up', 'loosen'], correct: 0, explanation: 'To "tighten" means to make something firmly fixed in place, which prevents screws from coming out.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the correctly stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['e<b>Q</b>uals', '<b>C</b>ubic', 'pri<b>C</b>ed'], correct: 2, explanation: 'The "c" in "priced" makes a soft /s/ sound. The "q" in "equals" and "c" in "cubic" make a hard /k/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['<b>S</b>quared', '<b>C</b>entimetre', 'expre<b>SS</b>ion'], correct: 2, explanation: 'The "ss" in "expression" makes a /ʃ/ (sh) sound. The "s" in "squared" and "c" in "centimetre" make a clear /s/ sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['minu<b>S</b>', 'number<b>S</b>', '<b>S</b>quare'], correct: 1, explanation: 'The "s" in "numbers" makes a voiced /z/ sound. The "s" in "minus" and "square" makes an unvoiced /s/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['<b>CH</b>art', 'stoma<b>CH</b>', 'congra<b>T</b>ulate'], correct: 1, explanation: 'The "ch" in "stomach" makes a hard /k/ sound. The "ch" in "chart" and "t" in "congratulate" make a /tʃ/ (ch) sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['fra<b>C</b>tion', 'ra<b>T</b>io', '<b>SH</b>ort'], correct: 0, explanation: 'All three bolded consonant clusters actually make the /ʃ/ (sh) sound. This question might be flawed in its original design, but in standard RP English, "fraction", "ratio", and "short" all feature the /ʃ/ phoneme. If forced to pick the "oddest" spelling-to-sound relationship, some dialects might subtly alter "ratio" towards /s/ or /t/ more than the others, but standardly they are the same.' },
        { id: 'p6', text: ['6. Which is the correctly stressed syllable?'], options: ['con|<b>GRAT</b>|u|late', 'con|grat|<b>U</b>|late', 'con|grat|u|<b>LATE</b>'], correct: 0, explanation: 'The word "congratulate" is stressed on the second syllable (con-GRAT-u-late).' },
        { id: 'p7', text: ['7. Which is the correctly stressed syllable?'], options: ['<b>PAIN</b>|ful|ly', 'pain|<b>FUL</b>|ly', 'pain|ful|<b>LY</b>'], correct: 0, explanation: 'The word "painfully" is stressed on the first syllable (PAIN-ful-ly).' },
        { id: 'p8', text: ['8. Which is the correctly stressed syllable?'], options: ['MATH|<b>E</b>|mat|i|cal', 'math|e|<b>MAT</b>|i|cal', 'math|e|mat|<b>I</b>|cal'], correct: 1, explanation: 'The word "mathematical" is stressed on the third syllable (math-e-MAT-i-cal).' },
        { id: 'p9', text: ['9. Which is the correctly stressed syllable?'], options: ['<b>AT</b>|tached', 'at|<b>TACHED</b>', 'Both are acceptable'], correct: 1, explanation: 'The word "attached" is stressed on the second syllable (at-TACHED).' },
        { id: 'p10', text: ['10. Which is the correctly stressed syllable?'], options: ['<b>AP</b>|pre|ci|ate', 'ap|<b>PRE</b>|ci|ate', 'ap|pre|<b>CI</b>|ate'], correct: 1, explanation: 'The word "appreciate" is stressed on the second syllable (ap-PRE-ci-ate).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}