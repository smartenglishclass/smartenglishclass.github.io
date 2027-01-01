import { UNIT_OBJECTIVES } from './units.js';
import { UNIT_LESSONS } from './booklet.js';
import { PLAY_LESSONS, PLAY_OBJECTIVES } from './play.js';
// Starter content written for this app. NOTHING in this file comes from Ticket to English or from a booklet: booklet lessons are in booklet.js.
// Grammar topics follow the language areas named in the 2014 national exam specification (see BLUEPRINT.source).
// Lessons are labelled "reinforcement" or "optional", never "official".
import { MOCKS } from './mock.js';
export const BLUEPRINT = {
  source: 'Ministry exam specification for English, 2014, read from a public copy on alloschool.com. The papers of 2023 and 2024 that we read follow it. Not yet confirmed by a teacher.',
  total: 40,
  sections: [
    { id: 'reading', name: 'Comprehension', points: 15 },
    { id: 'language', name: 'Language', points: 15, parts: [{ id: 'vocabulary', name: 'Vocabulary', points: 4 }, { id: 'grammar', name: 'Grammar', points: 7 }, { id: 'functions', name: 'Functions', points: 4 }] },
    { id: 'writing', name: 'Writing', points: 10 },
  ],
  minutes: { arts: 180, humanities: 180, science: 120 },
  coefficient: { arts: 4, humanities: 3, science: 2 },
  words: { arts: '350 to 450', humanities: '300 to 400', science: '250 to 350' },
  confirmed: false,
};
export const OBJECTIVES = [
  ['g.tenses', 'Choose the right tense', 'grammar'], ['g.passive', 'Use the passive', 'grammar'], ['g.reported', 'Report what people say', 'grammar'],
  ['g.conditionals', 'Use conditionals and wishes', 'grammar'], ['g.modals', 'Use modals', 'grammar'], ['g.linking', 'Link ideas', 'grammar'],
  ['g.gerund', 'Choose -ing or to + verb', 'grammar'], ['g.relative', 'Use relative clauses', 'grammar'],
  ['v.words', 'Build and combine words', 'vocabulary'], ['f.social', 'Say the right thing', 'functions'],
  ['r.text', 'Understand a text', 'reading'], ['w.text', 'Write a clear text', 'writing'], ['l.short', 'Understand short recordings', 'listening'],
  ['o.mistakes', 'Avoid common mistakes', 'grammar'], ['o.everyday', 'Everyday English', 'functions'], ['o.story', 'Read for pleasure', 'reading'], ...UNIT_OBJECTIVES, ...PLAY_OBJECTIVES,
];
const C = (stage, difficulty, q, options, answer, why, x = {}) => ({ type: 'choice', stage, difficulty, data: { q, options, answer, why, ...x } });
const G = (stage, difficulty, q, text, accept, why, x = {}) => ({ type: 'gap', stage, difficulty, data: { q, text, accept, why, ...x } });
const T = (stage, difficulty, q, text, start, accept, why, x = {}) => ({ type: 'transform', stage, difficulty, data: { q, text, start, accept, why, ...x } });
const B = (stage, difficulty, accept, why, x = {}) => ({ type: 'build', stage, difficulty, data: { label: 'Sentence Builder', q: 'Put the words in order to make a correct sentence.', accept, why, ...x } });
const M = (stage, difficulty, q, pairs, why, extra) => ({ type: 'match', stage, difficulty, data: { q, pairs, extra, why } });
const D = (stage, difficulty, parts, why) => ({ type: 'errors', stage, difficulty, data: { label: 'Grammar Detective', q: 'Find the mistakes. Tap a part to correct it.', parts: parts.map(p => Array.isArray(p) ? { t: p[0], fix: p[1], why: p[2] } : { t: p }), why } });
const W = (stage, difficulty, wrong, options, answer, why) => C(stage, difficulty, 'What went wrong in this sentence?', options, answer, why, { label: 'What Went Wrong?', text: wrong });

// The first five units, then the booklet lessons of Unit 5, then the other units: this is the order in which new lessons are suggested.
const cut = PLAY_LESSONS.findIndex(l => l.id === 'u5-words');
export const LESSONS = [...PLAY_LESSONS.slice(0, cut), ...UNIT_LESSONS, ...PLAY_LESSONS.slice(cut),
{ id: 's-tenses', title: 'Past simple, present perfect and past perfect', objective: 'g.tenses', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'Three tenses talk about the past, and each one answers a different question. When did it happen? Does it matter now? What happened first?',
    objectives: ['Choose between past simple and present perfect', 'Use the past perfect for the earlier of two past actions'],
    explain: [
      { h: 'Past simple: finished time', t: 'Use it when the time is finished: yesterday, in 2019, last week, when I was ten.', ex: ['We visited Fes last spring.', 'She left at six o’clock.'] },
      { h: 'Present perfect: connected to now', t: 'Use have or has + past participle when the time is not finished or not said, and the result matters now. Look for since, for, already, yet, just, ever, never.', ex: ['I have lost my keys. (I still can’t find them.)', 'He has lived here since 2015.'] },
      { h: 'Past perfect: the earlier past', t: 'Use had + past participle for the action that happened first when you talk about two past actions.', ex: ['The film had started when we arrived.'] }],
    again: 'Draw a line for time. Put NOW at the end. If the action sits at one closed point on the line, use the past simple. If the action touches NOW, use the present perfect. If there are two past points, the one further from NOW takes had.',
    ar: 'الماضي البسيط (past simple) لحدث انتهى في وقت محدد مثل yesterday. المضارع التام (present perfect) لحدث له علاقة بالحاضر، مع since و for و already. أما had + participle فهو للحدث الذي وقع أولاً عندما يكون عندنا حدثان في الماضي.',
    summary: ['Finished time: past simple.', 'Connected to now: have or has + participle.', 'First of two past actions: had + participle.'] },
  items: [
    C('practice', 1, 'My sister ___ from university in 2021.', ['graduated', 'has graduated', 'had graduated'], 0, '“In 2021” is a finished time, so use the past simple.', { notes: { 1: 'The present perfect cannot go with a finished date.' } }),
    G('practice', 1, 'Put the verb in the correct form: (live).', 'They ___ in this street since 2010.', ['have lived', 'have been living'], '“Since 2010” starts in the past and continues to now, so use the present perfect.'),
    G('practice', 2, 'Put the verb in the correct form: (leave).', 'When I got to the station, the train ___ already. I had to wait for the next one.', ['had left'], 'The train left first and I arrived second. The earlier action takes had + participle.'),
    B('practice', 2, ['She has never travelled by plane.'], 'Never goes between has and the past participle.'),
    W('practice', 2, 'I have seen this film yesterday.', ['“Yesterday” is a finished time, so it needs “I saw”.', '“Film” needs an article.', 'The participle should be “saw”.'], 0, 'Finished time words such as yesterday go with the past simple: I saw this film yesterday.'),
    D('application', 3, ['Last summer, my cousins', ['have opened', ['opened'], 'Last summer is finished: past simple.'], 'a small library.', 'Before that, nobody', ['has offered', ['had offered', 'offered'], 'This was before last summer: the earlier past.'], 'free books in our area.', 'Since then, more than fifty children', ['joined', ['have joined'], 'Since then continues to now: present perfect.'], 'it.'], 'Check the time words: last summer, before that, since then.'),
    C('check', 2, 'We were hungry because we ___ anything since the morning.', ['didn’t eat', 'haven’t eaten', 'hadn’t eaten'], 2, 'Being hungry is in the past. Not eating came before it, so use the past perfect.'),
    G('check', 3, 'Put the verb in the correct form: (just / finish).', 'You can use the computer now. I ___ my homework.', ['have just finished', "'ve just finished"], 'Just + a result that matters now: have just finished.')] },
{ id: 's-passive', title: 'The passive', objective: 'g.passive', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'Sometimes the action matters more than the person who does it. The passive puts the action and its result first.',
    objectives: ['Form the passive in different tenses', 'Decide when to mention who did the action'],
    explain: [
      { h: 'Form', t: 'Use be + past participle. The verb be carries the tense.', ex: ['They clean the lab every day. The lab is cleaned every day.', 'They built it in 1998. It was built in 1998.', 'They will open a new school. A new school will be opened.'] },
      { h: 'With modals', t: 'Use modal + be + past participle.', ex: ['Water must be saved.'] },
      { h: 'By', t: 'Add by + person only when it is important to know who did it.', ex: ['This poem was written by a student.'] }],
    again: 'Do it in three moves. First, take the object and put it at the front. Second, look at the active verb and put “be” in the same tense. Third, add the past participle.',
    ar: 'في المبني للمجهول، المفعول به يصبح في أول الجملة. نستعمل الفعل be في نفس زمن الجملة الأصلية، ثم التصريف الثالث للفعل (past participle). نضيف by فقط إذا كان الفاعل مهماً.',
    summary: ['be + past participle', 'be takes the tense of the active verb', 'Use by only when the person matters'] },
  items: [
    C('practice', 1, 'English ___ in many countries.', ['speaks', 'is spoken', 'is speaking'], 1, 'English does not speak. People speak it, so use is + spoken.'),
    G('practice', 1, 'Put the verb in the correct passive form: (steal).', 'My bicycle ___ last night.', ['was stolen'], 'Last night is past simple, so be becomes was: was stolen.'),
    T('practice', 2, 'Rewrite the sentence in the passive.', 'They will announce the results tomorrow.', 'The results', ['The results will be announced tomorrow.', 'The results will be announced by them tomorrow.', 'The results will be announced tomorrow by them.'], 'Will + be + past participle. “By them” is not needed because it adds no information.'),
    B('practice', 2, ['The windows must be closed at night.'], 'Modal + be + past participle.'),
    W('practice', 2, 'The bridge was build in 1998.', ['The past participle of “build” is “built”.', 'It should be “is build”.', 'The sentence needs “by”.'], 0, 'After be, use the past participle: was built.'),
    T('application', 3, 'Rewrite the sentence in the passive.', 'Someone has broken the laboratory window.', 'The laboratory window', ['The laboratory window has been broken.', 'The laboratory window has been broken by someone.'], 'Has broken becomes has been broken. “By someone” can be left out.'),
    C('check', 2, 'The new sports hall ___ at the moment, so we train outside.', ['is built', 'is being built', 'was built'], 1, '“At the moment” is present continuous: is being + participle.'),
    T('check', 3, 'Rewrite the sentence in the passive.', 'You should wash the vegetables carefully.', 'The vegetables', ['The vegetables should be washed carefully.', 'The vegetables should be carefully washed.'], 'Modal + be + past participle.')] },
{ id: 's-reported', title: 'Reported speech', objective: 'g.reported', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'You often need to tell one person what another person said, asked or ordered. Reported speech lets you do it without repeating the exact words.',
    objectives: ['Report statements, questions and orders', 'Change tenses, pronouns and time words'],
    explain: [
      { h: 'Statements', t: 'After said or told, move the verb one step back in time.', ex: ['“I am busy.” He said that he was busy.', '“I will help.” She said that she would help.'] },
      { h: 'Questions', t: 'Use normal word order, with no do, does or did. For yes or no questions, use if or whether.', ex: ['“Where do you live?” She asked me where I lived.', '“Are you ready?” He asked if I was ready.'] },
      { h: 'Orders and requests', t: 'Use told or asked + person + to + verb. For negative orders, use not to.', ex: ['“Don’t shout.” She told us not to shout.'] },
      { h: 'Time words', t: 'Today becomes that day, yesterday becomes the day before, and tomorrow becomes the following day.', ex: ['“I left yesterday.” He said he had left the day before.'] }],
    again: 'Imagine you are telling the story a week later. The person is not in front of you, so I becomes he or she. The moment is over, so am becomes was. Tomorrow has already passed, so it becomes the following day.',
    ar: 'عندما ننقل كلام شخص، نغير ثلاثة أشياء: الضمير، زمن الفعل (نرجع خطوة إلى الماضي)، وكلمات الوقت. في السؤال نستعمل ترتيب الجملة العادية بدون do أو did. في الأمر نستعمل told + الشخص + to.',
    summary: ['Verb: one step back', 'Questions: normal word order', 'Orders: told someone to do it, or not to do it'] },
  items: [
    C('practice', 1, '“I am tired.” She said that she ___ tired.', ['is', 'was', 'has been'], 1, 'Am moves one step back and becomes was.'),
    T('practice', 2, 'Report the question.', '“Where do you work?” he asked her.', 'He asked her', ['He asked her where she worked.'], 'Remove “do”, keep normal word order, and change work to worked.'),
    T('practice', 2, 'Report the order.', '“Don’t open the window,” the teacher told Adam.', 'The teacher told Adam', ['The teacher told Adam not to open the window.'], 'A negative order becomes not to + verb.'),
    C('practice', 1, '“Do you like music?” He asked me ___ music.', ['if I liked', 'did I like', 'that I liked'], 0, 'A yes or no question is reported with if, and normal word order.'),
    W('practice', 2, 'She asked me where did I live.', ['The word order is still a question. It should be “where I lived”.', '“Asked” should be “said”.', '“Where” should be “if”.'], 0, 'Reported questions use normal word order, without did.'),
    T('application', 3, 'Report what was said. Change the time word too.', '“I will send the letter tomorrow,” Hassan said.', 'Hassan said', ['Hassan said that he would send the letter the following day.', 'Hassan said he would send the letter the following day.', 'Hassan said that he would send the letter the next day.', 'Hassan said he would send the letter the next day.', 'Hassan said that he would send the letter the day after.', 'Hassan said he would send the letter the day after.'], 'Will becomes would, I becomes he, and tomorrow becomes the following day.'),
    G('check', 2, 'Complete the reported sentence.', '“I have finished.” She said that she ___.', ['had finished'], 'Have finished moves back to had finished.'),
    T('check', 3, 'Report the question.', '“Are you coming to the party?” Rim asked me.', 'Rim asked me', ['Rim asked me if I was coming to the party.', 'Rim asked me whether I was coming to the party.', 'Rim asked me if I was going to the party.', 'Rim asked me whether I was going to the party.'], 'Use if or whether, normal word order, and was.')] },
{ id: 's-conditionals', title: 'Conditionals and wishes', objective: 'g.conditionals', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'If lets you talk about real plans, dreams and regrets. The verb form tells your reader which one you mean.',
    objectives: ['Tell the difference between real, imaginary and past conditions', 'Express wishes and regrets'],
    explain: [
      { h: 'Type 1: possible', t: 'If + present simple, will + verb.', ex: ['If it rains, we will stay at home.'] },
      { h: 'Type 2: imaginary now', t: 'If + past simple, would + verb. The time is now, not the past.', ex: ['If I had a car, I would drive to school.'] },
      { h: 'Type 3: too late to change', t: 'If + had + participle, would have + participle.', ex: ['If she had left earlier, she would have caught the bus.'] },
      { h: 'Wishes', t: 'Wish + past simple is about now. Wish + past perfect is a regret about the past.', ex: ['I wish I lived near the sea.', 'I wish I had listened to you.'] }],
    again: 'Ask one question: can it still happen? Yes: if + present, will. It is only a dream today: if + past, would. It is finished and you cannot change it: if + had done, would have done.',
    ar: 'النوع الأول: ممكن أن يحدث (if + present, will). النوع الثاني: خيال في الحاضر (if + past, would). النوع الثالث: شيء فات ولا يمكن تغييره (if + had + participle, would have + participle). مع wish نستعمل الماضي للحاضر، و had للندم على الماضي.',
    summary: ['Possible: if + present, will', 'Imaginary now: if + past, would', 'Past regret: if + had done, would have done'] },
  items: [
    C('practice', 1, 'If you ___ this medicine, you will feel better.', ['take', 'took', 'will take'], 0, 'Type 1 uses the present simple after if.', { notes: { 2: 'Do not use will directly after if in this structure.' } }),
    G('practice', 2, 'Put the verb in the correct form: (be).', 'I don’t have wings. If I ___ a bird, I would fly over the Atlas.', ['were', 'was'], 'Imaginary now: if + past. “Were” is the more formal choice.'),
    M('practice', 2, 'Match each condition with its result.', [['If I had known,', 'I would have told you.'], ['If I know,', 'I will tell you.'], ['If I knew,', 'I would tell you.']], 'Had known goes with would have, know goes with will, knew goes with would.', ['I had told you.']),
    W('practice', 2, 'If I would have money, I would travel.', ['After “if”, use the past simple: “If I had money”.', '“Travel” should be “travelled”.', 'The comma is wrong.'], 0, 'Would goes in the result, not after if.'),
    T('practice', 3, 'Rewrite the sentence with “wish”.', 'I am sorry I didn’t study for the test.', 'I wish', ['I wish I had studied for the test.', 'I wish that I had studied for the test.'], 'A regret about the past: wish + had + participle.'),
    T('application', 3, 'Rewrite the sentence with “if”.', 'He missed the bus because he woke up late.', 'If he', ['If he had not woken up late, he would not have missed the bus.', 'If he had woken up early, he would not have missed the bus.', 'If he had woken up earlier, he would not have missed the bus.', 'If he had woken up early, he would have caught the bus.', 'If he had woken up earlier, he would have caught the bus.', 'If he had not woken up late, he would have caught the bus.'], 'Both actions are finished, so use type 3: if + had done, would have done.'),
    C('check', 2, 'I can’t speak Spanish. I wish I ___ it.', ['speak', 'could speak', 'had spoken'], 1, 'A wish about now moves the verb back: can becomes could.'),
    G('check', 3, 'Put the verb in the correct form: (win).', 'If they had trained harder, they ___ the match.', ['would have won', "'d have won", 'could have won', 'might have won'], 'Type 3 result: would have + participle.')] },
{ id: 's-modals', title: 'Modals: advice, obligation and deduction', objective: 'g.modals', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'A small word such as must or might changes how sure, how strong or how polite you sound.',
    objectives: ['Give advice and express obligation', 'Say how sure you are, now and in the past'],
    explain: [
      { h: 'Advice and obligation', t: 'Should and ought to give advice. Must and have to show obligation. Mustn’t means it is forbidden. Don’t have to means it is not necessary.', ex: ['You should rest.', 'You mustn’t smoke here.', 'You don’t have to come on Sunday.'] },
      { h: 'How sure are you?', t: 'Must means you are almost certain. May, might and could mean it is possible. Can’t means it is impossible.', ex: ['She has two jobs. She must be tired.', 'He can’t be at home. The lights are off.'] },
      { h: 'About the past', t: 'Use modal + have + past participle.', ex: ['They must have forgotten.', 'You should have called me.'] }],
    again: 'Think of a scale. At the top is must: I am almost sure. In the middle are may and might: perhaps. At the bottom is can’t: impossible. For the past, keep the same word and add have + participle.',
    ar: 'انتبه: mustn’t تعني ممنوع، أما don’t have to فتعني غير ضروري. للاستنتاج: must شبه متأكد، might ربما، can’t مستحيل. إذا كان الكلام عن الماضي نضيف have + participle.',
    summary: ['mustn’t = forbidden', 'don’t have to = not necessary', 'Past: modal + have + participle'] },
  items: [
    C('practice', 1, 'Tomorrow is a holiday. You ___ get up early.', ['mustn’t', 'don’t have to', 'can’t'], 1, 'It is not necessary, so use don’t have to.', { notes: { 0: 'Mustn’t would mean that getting up early is forbidden.' } }),
    C('practice', 2, 'You see your friend yawning again and again. What do you say?', ['You must be tired.', 'You mustn’t be tired.', 'You should be tired.'], 0, 'You have a good reason to be almost sure: must be.', { label: 'Choose Your Grammar' }),
    G('practice', 2, 'Complete with a modal. You are almost sure.', 'The ground is wet. It ___ have rained in the night.', ['must'], 'You see the result, so you are almost certain: must have + participle.'),
    B('practice', 2, ['You should have told me the truth.'], 'Should have + participle criticises a past action.'),
    M('practice', 1, 'Match each sentence with its meaning.', [['You mustn’t park here.', 'It is forbidden.'], ['You don’t have to park here.', 'It is not necessary.'], ['You should park here.', 'It is a good idea.']], 'Mustn’t is a prohibition and don’t have to gives you a choice.', ['It is impossible.']),
    T('application', 3, 'Rewrite with a modal, keeping the meaning.', 'It is impossible that she took the money.', 'She', ["She can't have taken the money.", 'She cannot have taken the money.', "She couldn't have taken the money.", 'She could not have taken the money.'], 'Impossible in the past: can’t have + participle.'),
    C('check', 2, 'I failed the test. I ___ harder.', ['should study', 'should have studied', 'must have studied'], 1, 'A regret about the past: should have + participle.'),
    G('check', 2, 'Complete with a modal. It is forbidden.', 'Passengers ___ open the doors while the train is moving.', ["mustn't", "can't", 'must not', 'cannot', 'may not'], 'Mustn’t, can’t and may not all forbid an action.')] },
{ id: 's-linking', title: 'Linking words', objective: 'g.linking', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'Linking words show your reader how two ideas fit together. They also make your writing easier to follow.',
    objectives: ['Express contrast, cause, purpose and addition', 'Use the right structure after each linking word'],
    explain: [
      { h: 'Contrast', t: 'Although + a full clause. Despite or in spite of + noun or -ing. However starts a new sentence.', ex: ['Although it was cold, we went out.', 'Despite the cold, we went out.', 'It was cold. However, we went out.'] },
      { h: 'Cause and result', t: 'Because + clause. Because of + noun. Therefore introduces a result.', ex: ['We stayed in because of the storm.'] },
      { h: 'Purpose', t: 'To or in order to + verb. So that + clause.', ex: ['She works in the evening so that she can pay for her studies.'] },
      { h: 'Addition', t: 'In addition, moreover and furthermore start a new sentence. In addition to + noun or -ing.', ex: ['The course is free. Moreover, it is online.'] }],
    again: 'Look at what comes after the gap. If you see a subject and a verb, choose although, because or so that. If you see only a noun or an -ing form, choose despite, because of or in addition to.',
    ar: 'انظر إلى ما يأتي بعد الفراغ. إذا وجدت فاعلاً وفعلاً، استعمل although أو because. إذا وجدت اسماً أو فعلاً مع ing، استعمل despite أو because of. وكلمة however تبدأ جملة جديدة.',
    summary: ['although + clause, despite + noun or -ing', 'because + clause, because of + noun', 'so that + clause, in order to + verb'] },
  items: [
    C('practice', 1, '___ he was ill, he came to school.', ['Although', 'Despite', 'However'], 0, '“He was ill” has a subject and a verb, so use although.'),
    C('practice', 1, 'The match was cancelled ___ the heavy rain.', ['because', 'because of', 'so that'], 1, '“The heavy rain” is a noun phrase, so use because of.'),
    M('practice', 2, 'Match each linking word with its use.', [['Moreover', 'adds an idea'], ['However', 'shows a contrast'], ['Therefore', 'gives a result'], ['In order to', 'shows a purpose']], 'Each family of linking words has one job.', ['gives an example']),
    T('practice', 3, 'Rewrite the sentence with “despite”.', 'Although she was afraid, she spoke to the crowd.', 'Despite', ['Despite being afraid, she spoke to the crowd.', 'Despite her fear, she spoke to the crowd.', 'Despite the fact that she was afraid, she spoke to the crowd.'], 'After despite use a noun or -ing: her fear, being afraid.'),
    W('practice', 2, 'Despite he worked hard, he failed.', ['“Despite” cannot be followed by a full clause. Use “Although he worked hard”.', '“Failed” should be “fails”.', '“Hard” should be “hardly”.'], 0, 'Despite + noun or -ing. Although + clause.'),
    { type: 'order', stage: 'application', difficulty: 3, data: { label: 'Build a Paragraph', q: 'Put the sentences in order to make a logical paragraph.', lines: ['Many students think that studying all night is the best way to prepare for an exam.', 'However, research on sleep shows that a tired brain remembers less.', 'For this reason, short lessons over several days work better than one long night.', 'In short, plan early and sleep well.'], why: 'The topic comes first, “However” brings the contrast, “For this reason” gives the result, and “In short” closes.' } },
    C('check', 2, 'She left early ___ she wouldn’t miss the train.', ['in order to', 'so that', 'despite'], 1, 'A full clause follows, and it shows purpose: so that.'),
    G('check', 2, 'Complete with one word.', 'In ___ of the noise, the baby slept.', ['spite'], 'In spite of has the same meaning and structure as despite.')] },
{ id: 's-gerund', title: '-ing or to + verb', objective: 'g.gerund', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'After one verb, the next verb must take the right form. Some verbs take -ing and some take to.',
    objectives: ['Choose the correct form after common verbs', 'Use -ing after prepositions'],
    explain: [
      { h: 'Verbs + -ing', t: 'enjoy, avoid, finish, suggest, mind, keep, can’t help', ex: ['I enjoy cooking.'] },
      { h: 'Verbs + to', t: 'decide, hope, want, refuse, promise, manage, agree, offer', ex: ['They decided to leave.'] },
      { h: 'After a preposition', t: 'Always use -ing after a preposition: in, at, of, about, without, before, after.', ex: ['She is good at drawing.', 'He left without saying goodbye.'] },
      { h: 'Two meanings', t: 'Stop + -ing means end the activity. Stop + to means pause in order to do something else.', ex: ['He stopped smoking.', 'He stopped to drink some water.'] }],
    again: 'To often points forward to something you plan or hope to do: decide to, hope to, promise to. The -ing form often talks about an activity you already know: enjoy doing, finish doing, keep doing.',
    ar: 'بعض الأفعال يأتي بعدها ing مثل enjoy و avoid، وبعضها يأتي بعده to مثل decide و hope. القاعدة السهلة: بعد حرف الجر (in, of, at, without) نستعمل دائماً ing.',
    summary: ['enjoy, avoid, finish, suggest + -ing', 'decide, hope, refuse, manage + to', 'Preposition + -ing'] },
  items: [
    C('practice', 1, 'He enjoys ___ football with his friends.', ['to play', 'playing', 'play'], 1, 'Enjoy is followed by -ing.'),
    G('practice', 1, 'Put the verb in the correct form: (become).', 'She hopes ___ a nurse.', ['to become'], 'Hope is followed by to + verb.'),
    G('practice', 2, 'Put the verb in the correct form: (ask).', 'He took my phone without ___ me.', ['asking'], 'Without is a preposition, so use -ing.'),
    C('practice', 2, 'We were driving for hours, so we stopped ___ a coffee.', ['having', 'to have', 'have'], 1, 'They paused in order to have a coffee: stop to + verb.'),
    B('practice', 2, ['They are interested in learning Chinese.'], 'Interested in + -ing.'),
    D('application', 3, ['My brother decided', ['learning', ['to learn'], 'Decide + to.'], 'to cook.', 'At first he kept', ['to burn', ['burning'], 'Keep + -ing.'], 'the rice,', 'but he refused', ['giving up', ['to give up'], 'Refuse + to.'], '.'], 'Decide and refuse take to. Keep takes -ing.'),
    C('check', 2, 'Would you mind ___ the door?', ['closing', 'to close', 'close'], 0, 'Mind is followed by -ing.'),
    G('check', 2, 'Put the verb in the correct form: (solve).', 'After two hours, they managed ___ the problem.', ['to solve'], 'Manage is followed by to + verb.')] },
{ id: 's-relative', title: 'Relative clauses', objective: 'g.relative', skill: 'grammar', level: 2, origin: 'reinforcement',
  body: {
    intro: 'Relative clauses join two short sentences and tell your reader exactly which person, thing or place you mean.',
    objectives: ['Choose who, which, whose, where or that', 'Use commas for extra information'],
    explain: [
      { h: 'Choose the word', t: 'Who for people. Which for things. Where for places. Whose for possession. That can replace who or which in a clause without commas.', ex: ['The woman who called is my aunt.', 'The boy whose bag was stolen is here.'] },
      { h: 'Necessary information: no commas', t: 'Without the clause, we do not know which one you mean.', ex: ['Students who arrive late must wait.'] },
      { h: 'Extra information: commas', t: 'We already know who or what it is. Never use that here.', ex: ['Ibn Battuta, who was born in Tangier, travelled for many years.'] }],
    again: 'Cover the clause with your finger. If the sentence still tells you exactly who or what it is, the clause is extra: use commas. If you now ask “which one?”, the clause is necessary: no commas.',
    ar: 'who للأشخاص، which للأشياء، where للأماكن، whose للملكية. إذا كانت المعلومة إضافية فقط نضعها بين فاصلتين، ولا نستعمل that في هذه الحالة.',
    summary: ['who, which, where, whose', 'Necessary clause: no commas', 'Extra clause: commas, never that'] },
  items: [
    C('practice', 1, 'The man ___ repaired my phone was very kind.', ['which', 'who', 'whose'], 1, 'The man is a person and does the action: who.'),
    C('practice', 1, 'This is the village ___ my father was born.', ['which', 'where', 'who'], 1, 'He was born in the village: a place, so where.'),
    G('practice', 2, 'Complete with one word.', 'The girl ___ brother plays in the band sits next to me.', ['whose'], 'The brother of the girl: possession, so whose.'),
    C('practice', 2, 'Which sentence is correct?', ['Al Quaraouiyine, that is in Fes, is very old.', 'Al Quaraouiyine, which is in Fes, is very old.', 'Al Quaraouiyine which is in Fes is very old.'], 1, 'The name already tells us which one, so the clause is extra: commas and which.'),
    B('practice', 2, ['The film that we watched was boring.'], 'The clause “that we watched” comes directly after film.'),
    T('application', 3, 'Join the two sentences. Begin as shown.', 'The teacher is from Oujda. She teaches us history.', 'The teacher who', ['The teacher who teaches us history is from Oujda.'], 'Put the clause directly after teacher, and remove she.'),
    C('check', 2, 'My grandmother, ___ is eighty, still walks every morning.', ['that', 'who', 'which'], 1, 'Extra information about a person: who, with commas.'),
    G('check', 2, 'Complete with one word.', 'I need a phone ___ has a good camera.', ['that', 'which'], 'A thing, and necessary information: that or which.')] },
{ id: 's-functions', title: 'Requests, apologies, advice and opinions', objective: 'f.social', skill: 'functions', level: 2, origin: 'reinforcement',
  body: {
    intro: 'The same idea can sound friendly, polite or rude. Good communication means choosing words that fit the person and the situation.',
    objectives: ['Recognise what a speaker wants to do', 'Choose a polite and natural response'],
    explain: [
      { h: 'Requests', t: 'Could you…? is polite. Would you mind + -ing? is more formal.', ex: ['Could you open the window, please?', 'Would you mind waiting outside?'] },
      { h: 'Apologies and complaints', t: 'Say sorry, give a reason, and offer a solution. When you complain, stay polite and be exact.', ex: ['I’m sorry I’m late. The bus broke down.', 'I’m afraid there is a problem with my order.'] },
      { h: 'Advice', t: 'Use softer language when the advice is personal.', ex: ['If I were you, I would talk to her.', 'Why don’t you take a break?'] },
      { h: 'Opinions', t: 'Give your view, then show that you listened before you disagree.', ex: ['In my opinion, phones can help us learn.', 'I see your point, but I’m not sure I agree.'] }],
    again: 'Before you speak, ask two questions. What do I want to do: ask, apologise, advise or disagree? Who am I speaking to: a friend or someone I should be formal with?',
    ar: 'قبل أن تجيب اسأل نفسك: ماذا أريد أن أفعل (أطلب، أعتذر، أنصح، أعارض)؟ ومع من أتكلم؟ مع الأستاذ أو شخص لا تعرفه استعمل Could you أو Would you mind. وبعد Would you mind نستعمل ing.',
    summary: ['Would you mind + -ing', 'If I were you, I would…', 'Agree with something first, then disagree'] },
  items: [
    M('practice', 1, 'Match each expression with what the speaker is doing.', [['I’m terribly sorry.', 'apologising'], ['If I were you, I’d wait.', 'giving advice'], ['Could you help me?', 'making a request'], ['I’m not sure I agree.', 'disagreeing politely']], 'Look at the purpose of the sentence and not only its words.', ['expressing regret']),
    C('practice', 1, 'You arrive late to class. What do you say to your teacher?', ['Sorry I’m late. The bus broke down. May I come in?', 'I’m late. Open the door.', 'You started too early.'], 0, 'A good apology says sorry, gives a reason and asks politely.', { label: 'Choose the Best Response' }),
    C('practice', 2, 'Your friend says: “I failed my driving test.” What is the best response?', ['Congratulations!', 'I’m sorry to hear that. You can try again.', 'Why don’t you fail?'], 1, 'Bad news needs sympathy, and then some encouragement.', { label: 'Choose the Best Response' }),
    G('practice', 2, 'Put the verb in the correct form: (lend).', 'Would you mind ___ me your dictionary?', ['lending'], 'Would you mind + -ing.'),
    { type: 'order', stage: 'practice', difficulty: 2, data: { q: 'Put the conversation in order.', lines: ['A: Good morning. I bought this radio yesterday, but it doesn’t work.', 'B: I’m sorry about that. Do you have the receipt?', 'A: Yes, here it is.', 'B: Thank you. Would you like a new one or your money back?', 'A: A new one, please.'], why: 'The complaint comes first, then the apology and the question. “Here it is” answers the question about the receipt.' } },
    { type: 'branch', stage: 'application', difficulty: 2, data: { label: 'Real-Life Simulator', q: 'You are in a library. Your answers change the conversation.', why: 'Polite requests and a clear reason open doors. Orders and blame close them.', nodes: {
      start: { who: 'Librarian', text: 'Good afternoon. Can I help you?', choices: [{ t: 'Good afternoon. Could you tell me where the science books are, please?', to: 'kind', pts: 1, note: 'A polite, indirect question.' }, { t: 'Where are the science books?', to: 'cold', pts: 0.5, note: 'Correct English, but direct. Add “please” or “Could you tell me…”.' }, { t: 'Give me a science book.', to: 'cold', pts: 0, note: 'This is an order.' }] },
      kind: { who: 'Librarian', text: 'Of course. They are on the second floor. By the way, your last book was due on Monday.', choices: [{ t: 'I’m so sorry. I was ill. I will bring it back tomorrow.', to: 'good', pts: 1, note: 'An apology, a reason and a solution.' }, { t: 'It’s not my problem.', to: 'bad', pts: 0, note: 'This refuses responsibility.' }] },
      cold: { who: 'Librarian', text: 'Second floor. Your last book was due on Monday. Why haven’t you returned it?', choices: [{ t: 'I apologise. I completely forgot. May I return it tomorrow?', to: 'good', pts: 1, note: 'An apology and a polite request.' }, { t: 'You should have called me.', to: 'bad', pts: 0, note: 'This blames the other person.' }] },
      good: { who: 'Librarian', text: 'That’s fine. Thank you for telling me. Enjoy your reading!', end: 'You solved the problem and kept a good relationship.' },
      bad: { who: 'Librarian', text: 'I’m afraid you can’t borrow another book until it is returned.', end: 'The conversation ended badly. Try again with an apology.' } } } },
    C('check', 2, 'Which sentence complains politely?', ['This food is terrible. Take it away.', 'I’m afraid this soup is cold. Could you warm it up?', 'I wish I had more soup.'], 1, '“I’m afraid” softens the complaint and “Could you” asks for a solution.'),
    C('check', 2, 'A: “Exams should be cancelled.” You disagree politely.', ['You’re wrong.', 'I see your point, but I think exams help us to revise.', 'I totally agree with you.'], 1, 'Show that you listened, then give your view with a reason.')] },
{ id: 's-words', title: 'Word families, collocations and phrasal verbs', objective: 'v.words', skill: 'vocabulary', level: 2, origin: 'reinforcement',
  body: {
    intro: 'You do not need to learn every word one by one. Learn how words are built and which words go together.',
    objectives: ['Build nouns, adjectives and opposites', 'Use common word partners'],
    explain: [
      { h: 'Endings show the type of word', t: '-tion, -ment and -ness make nouns. -ful, -less, -able and -ive make adjectives. -ly often makes adverbs.', ex: ['educate, education, educational', 'develop, development'] },
      { h: 'Beginnings change the meaning', t: 'Un-, in-, im-, ir-, il- and dis- make opposites.', ex: ['possible, impossible', 'agree, disagree'] },
      { h: 'Collocations', t: 'Some words are natural partners.', ex: ['make a decision', 'take part in', 'do research'] },
      { h: 'Phrasal verbs', t: 'A verb and a small word can have a new meaning.', ex: ['give up = stop trying', 'carry out = do or complete'] }],
    again: 'Look at the place in the sentence. After the or a, you probably need a noun. Before a noun, you probably need an adjective. After a verb, you may need an adverb. Then choose the ending.',
    ar: 'انظر إلى مكان الكلمة في الجملة. بعد the أو a نحتاج غالباً اسماً، وقبل الاسم نحتاج صفة. ثم اختر النهاية المناسبة: tion و ment للأسماء، ful و able للصفات.',
    summary: ['-tion, -ment, -ness: nouns', '-ful, -less, -able: adjectives', 'Learn partners together: make a decision'] },
  items: [
    G('practice', 1, 'Give the correct form of the word: (educate).', 'Every child has the right to ___.', ['education'], 'After “to” meaning a right to something, you need a noun: education.'),
    M('practice', 1, 'Match the words that go together.', [['make', 'a decision'], ['take', 'part in a project'], ['do', 'research'], ['raise', 'money']], 'These are fixed partners in English.', ['a mistake of']),
    M('practice', 2, 'Match each phrasal verb with its meaning.', [['give up', 'stop trying'], ['carry out', 'do and complete'], ['look after', 'take care of'], ['put off', 'delay']], 'The small word changes the meaning of the verb.', ['search for']),
    { type: 'clue', stage: 'practice', difficulty: 2, data: { label: 'Word Detective', q: 'Find the word. Use as few clues as you can.', clues: ['It is a person.', 'This person works for others.', 'This person receives no money for the work.', 'The verb and the noun have the same form.', 'It begins with v.'], accept: ['volunteer', 'a volunteer'], why: 'A volunteer gives time and help without being paid.' } },
    C('practice', 2, 'Choose the opposite of “responsible”.', ['unresponsible', 'irresponsible', 'disresponsible'], 1, 'Many adjectives that begin with r take ir-: irregular, irresponsible.'),
    G('application', 3, 'Give the correct form of the word: (succeed).', 'Her project was very ___, and many schools copied it.', ['successful'], 'After was very, you need an adjective: successful.'),
    G('check', 2, 'Give the correct form of the word: (develop).', 'The ___ of rural areas needs better roads.', ['development'], 'Between the and of, you need a noun: development.'),
    C('check', 2, 'We need to ___ a solution quickly.', ['find', 'make', 'do'], 0, 'The natural partner is find a solution.')] },
{ id: 's-reading', title: 'Reading: the bus that carries books', objective: 'r.text', skill: 'reading', level: 2, origin: 'reinforcement',
  body: {
    intro: 'Good readers do not translate every word. They look for the main idea, find the evidence and guess new words from the context.',
    objectives: ['Find the main idea', 'Support an answer with a sentence from the text', 'Understand what the writer suggests'],
    explain: [
      { h: 'First reading', t: 'Read quickly. Ask who, where and what about.', ex: ['Do not stop at new words.'] },
      { h: 'Second reading', t: 'Read the questions, then look for the exact sentence that answers each one.', ex: ['For true or false, always find the evidence.'] },
      { h: 'Implied meaning', t: 'Writers do not always say what they think. Look at their adjectives and the details they choose.', ex: ['“Only three books” suggests that three is not enough.'] }],
    again: 'Treat the text like a place you are searching. The question tells you what you are looking for. Take one important word from it, find the same idea in the text, and read the sentence around it.',
    ar: 'لا تترجم كل كلمة. اقرأ النص بسرعة أولاً لتفهم الفكرة العامة، ثم اقرأ السؤال وابحث عن الجملة التي تجيب عنه. في صحيح أو خطأ يجب دائماً أن تجد الدليل من النص.',
    summary: ['Main idea first', 'Evidence for every answer', 'Guess words from context'] },
  passage: { title: 'The bus that carries books', sentences: ['Every Thursday morning, an old blue bus climbs the narrow road to a village in the mountains.', 'It does not carry passengers.', 'Its seats have been removed, and shelves full of books have taken their place.', 'Mrs Alaoui, a retired teacher, started the project with her own savings after she discovered that the village school had only three storybooks.', 'At first, few children came, because many of them were needed at home to help their families.', 'She did not complain.', 'Instead, she changed the time of her visits so that they could come after their work.', 'Today, more than eighty children borrow books, and some of them read aloud to their parents in the evening.', 'The bus often breaks down, and fuel is expensive.', 'Yet Mrs Alaoui smiles when people ask her if she is tired.', '“A road is only difficult,” she says, “when nobody is waiting at the end of it.”'] },
  items: [
    C('practice', 1, 'What is the text mainly about?', ['A teacher who brings books to children', 'The problems of public transport', 'A school that needs a bus'], 0, 'Most sentences describe Mrs Alaoui, the bus and the children who read.', { passage: 1, label: 'Main idea' }),
    { type: 'tf', stage: 'practice', difficulty: 2, data: { passage: 1, q: 'Is the statement true or false? Then tap the sentence that proves it.', statement: 'The government paid for the project at the beginning.', truth: false, evidence: 3, why: 'She used “her own savings”.' } },
    { type: 'evidence', stage: 'practice', difficulty: 2, data: { passage: 1, label: 'Evidence Hunter', q: 'Which sentence shows that Mrs Alaoui adapted to the children’s needs?', evidence: 6, why: 'She changed the time of her visits so that the children could come.' } },
    C('practice', 2, 'In “so that they could come after their work”, what does “they” refer to?', ['the books', 'the children', 'the visits'], 1, 'The sentence before talks about children who were needed at home.', { passage: 1, label: 'Reference' }),
    G('practice', 2, 'Find in the text a word that means “stopped working because of old age”.', 'Meaning: stopped working because of old age = ___', ['retired'], 'She is “a retired teacher”.', { passage: 1 }),
    C('application', 3, 'What does Mrs Alaoui mean by her last sentence?', ['The road to the village must be repaired.', 'The children’s interest makes the effort worth it.', 'Nobody waits for her any more.'], 1, 'Somebody is waiting for her, so the road does not feel difficult.', { passage: 1, label: 'Reading Detective' }),
    C('check', 2, 'Choose the best headline.', ['One woman, one bus, eighty readers', 'Mountain roads are dangerous', 'Why children should work at home'], 0, 'The headline must cover the person, the bus and the result.', { passage: 1, label: 'Headline Challenge' }),
    { type: 'tf', stage: 'check', difficulty: 2, data: { passage: 1, q: 'Is the statement true or false? Then tap the sentence that proves it.', statement: 'The bus has mechanical problems.', truth: true, evidence: 8, why: '“The bus often breaks down” means that it stops working.' } }] },
{ id: 's-writing', title: 'Writing a clear paragraph and an email', objective: 'w.text', skill: 'writing', level: 2, origin: 'reinforcement',
  body: {
    intro: 'A good text is planned before it is written. Decide what you want to say, put your ideas in order, then write.',
    objectives: ['Organise a paragraph', 'Write an email that fits its reader', 'Check your own work'],
    explain: [
      { h: 'A paragraph', t: 'Start with one topic sentence. Add two or three reasons, each with an example. Finish with a short conclusion.', ex: ['Volunteering changes the volunteer too. First, …'] },
      { h: 'An email', t: 'Greet the reader, say why you are writing, give the details, and close.', ex: ['Dear Amine, I’m writing to tell you about…', 'Best wishes, Lina'] },
      { h: 'Check your work', t: 'Read it three times: once for ideas, once for verbs, once for spelling and punctuation.', ex: ['Does every sentence have a subject and a verb?'] }],
    again: 'Think of a hand. The palm is your topic sentence. Each finger is one reason with an example. When you close the hand, everything comes back to the main idea.',
    ar: 'قبل الكتابة خطط: جملة رئيسية، ثم سببان أو ثلاثة مع مثال لكل سبب، ثم خاتمة قصيرة. بعد الكتابة راجع النص ثلاث مرات: الأفكار، ثم الأفعال، ثم الإملاء وعلامات الترقيم.',
    summary: ['Plan, write, check', 'One idea in each paragraph', 'Match your style to your reader'] },
  items: [
    { type: 'order', stage: 'practice', difficulty: 1, data: { label: 'Build a Paragraph', q: 'Put the sentences in order.', lines: ['Working as a volunteer teaches skills that you cannot learn from books.', 'First, you learn to listen, because people need different kinds of help.', 'Second, you learn to organise your time between your studies and your work.', 'Volunteers therefore gain as much as the people they help.'], why: 'Topic sentence, first reason, second reason, conclusion with “therefore”.' } },
    C('practice', 1, 'Which is the best topic sentence for a paragraph about the advantages of reading?', ['I read a book last week.', 'Reading every day improves both your language and your imagination.', 'Books are sometimes expensive.'], 1, 'It gives one clear idea that the paragraph can develop.'),
    { type: 'write', stage: 'practice', difficulty: 1, data: { label: 'Improve This Text', q: 'Rewrite this paragraph. Improve the grammar, the vocabulary and the organisation.', text: 'internet is good thing. it help students. students find informations. but internet is bad because students waste time. i think use internet with limit.', min: 50, max: 90, plan: ['Begin with a clear topic sentence.', 'Join ideas with linking words.', 'Check verbs, capitals and articles.'] } },
    { type: 'write', stage: 'application', difficulty: 2, data: { label: 'Writing Challenge', q: 'Your cousin wants to leave school and look for a job. Write an email to give your advice.', min: 80, max: 120, minutes: 25, plan: ['Greet your cousin and say why you are writing.', 'Show that you understand the problem.', 'Give two pieces of advice with reasons.', 'Close the email in a friendly way.'] } },
    { type: 'write', stage: 'check', difficulty: 3, data: { label: 'Opinion', q: 'Some people think that students learn better with a phone in class. Others disagree. Write a short article giving your opinion.', min: 100, max: 150, minutes: 35, plan: ['Introduce the topic.', 'Give one argument from each side.', 'Give your opinion with a reason.', 'Conclude.'] } }] },
{ id: 's-listening', title: 'Listening: short conversations and dictation', objective: 'l.short', skill: 'listening', level: 2, origin: 'reinforcement',
  body: {
    intro: 'Listen first for the situation: who is speaking, where, and why. You can listen again and change the speed.',
    objectives: ['Understand the purpose of a short conversation', 'Write what you hear'],
    explain: [{ h: 'Before you listen', t: 'Read the question and predict the kind of answer: a place, a time or a feeling.', ex: ['“What time…?” Listen for numbers.'] }, { h: 'While you listen', t: 'Catch the stressed words. They carry the meaning.', ex: ['I’d LOVE to, but I have to WORK.'] }],
    again: 'Do not try to catch every word. Listen once for the general situation and again for the one detail you need.',
    ar: 'لا تحاول فهم كل كلمة. في المرة الأولى افهم الموقف العام، وفي المرة الثانية ابحث عن المعلومة المطلوبة. يمكنك إعادة الاستماع وتغيير السرعة.',
    summary: ['Predict, listen, check', 'Stressed words carry the meaning'] },
  items: [
    C('practice', 1, 'Listen. What does the speaker want?', ['to buy a ticket', 'to change a ticket', 'to find a lost ticket'], 1, 'The speaker already has a ticket and asks to travel on Friday instead.', { say: 'Good morning. I bought a train ticket for Thursday, but I would like to travel on Friday instead. Is that possible?' }),
    C('practice', 2, 'Listen. What is the answer to the invitation?', ['yes', 'no', 'perhaps'], 1, '“I’d love to, but” is a polite way to say no.', { say: 'Thanks for asking me. I’d love to come to the cinema, but I have to look after my little brother tonight.' }),
    { type: 'dictation', stage: 'practice', difficulty: 1, data: { label: 'Dictation', q: 'Listen and write the sentence.', accept: ['She has been learning English for six years.'], why: 'Listen for the weak form of “has been”.' } },
    { type: 'dictation', stage: 'application', difficulty: 3, data: { label: 'Dictation', q: 'Listen and write the sentence.', accept: ['If I had known, I would have waited for you.'], why: 'In fast speech, “would have” sounds like “would’ve”.' } },
    C('check', 2, 'Listen. How does the speaker feel?', ['disappointed', 'excited', 'afraid'], 0, 'The speaker expected a win and was unhappy with the result.', { say: 'We trained every day for three months, and we really thought we were going to win. Well, maybe next year.' })] },
{ id: 'o-mistakes', title: 'Mistakes many learners make', objective: 'o.mistakes', skill: 'grammar', level: null, origin: 'optional',
  body: {
    intro: 'Some mistakes come from translating directly from Arabic or French. Once you notice them, they are easy to fix.',
    objectives: ['Notice common translation mistakes', 'Correct them in your own writing'],
    explain: [{ h: 'Words with no plural', t: 'Information, advice, homework and furniture have no plural form.', ex: ['some information', 'a piece of advice'] }, { h: 'Verb “be”', t: 'English needs a verb in every sentence.', ex: ['He is tall.', 'I am sixteen years old.'] }, { h: 'Verb + preposition', t: 'Some verbs take a different preposition, or none.', ex: ['listen to music', 'discuss a problem', 'depend on'] }],
    again: 'Do not translate word by word. Learn a small complete phrase, such as “I am sixteen” or “listen to music”, and use it as one block.',
    ar: 'لا تترجم كلمة بكلمة. مثلاً نقول I am sixteen وليس I have sixteen years، ونقول information بدون s. والجملة الإنجليزية تحتاج دائماً إلى فعل.',
    summary: ['information, advice: no -s', 'I am sixteen', 'listen to, depend on, discuss'] },
  items: [
    C('practice', 1, 'Choose the correct sentence.', ['I have seventeen years.', 'I am seventeen years old.', 'I am seventeen year.'], 1, 'English uses be for age.'),
    G('practice', 1, 'Complete with one word.', 'I listen ___ music every evening.', ['to'], 'Listen is followed by to.'),
    W('practice', 1, 'She gave me many informations.', ['“Information” has no plural: “a lot of information”.', '“Gave” should be “give”.', '“Many” needs “the”.'], 0, 'Information is uncountable in English.'),
    C('practice', 1, 'My father ___ a taxi driver.', ['is', 'has', '(no verb)'], 0, 'Every English sentence needs a verb.'),
    D('application', 2, ['My brother', ['have', ['has'], 'He, she and it take has.'], 'a new job.', 'He', ['work', ['works'], 'Present simple with he: add -s.'], 'in a hotel.', 'He gives me good', ['advices', ['advice'], 'Advice has no plural.'], '.'], 'Check the verb with he, and words with no plural.'),
    C('check', 1, 'We ___ the problem yesterday.', ['discussed about', 'discussed', 'discussed on'], 1, 'Discuss has no preposition.')] },
{ id: 'o-everyday', title: 'Everyday English', objective: 'o.everyday', skill: 'functions', level: null, origin: 'optional',
  body: {
    intro: 'These short expressions are useful when you travel, meet people or watch films.',
    objectives: ['Understand common expressions', 'Answer naturally'],
    explain: [{ h: 'Meeting people', t: 'Keep your answer short and ask something back.', ex: ['How’s it going? Not bad, thanks. And you?'] }, { h: 'Useful replies', t: 'These work in many situations.', ex: ['No problem.', 'It depends.', 'I’m not sure.', 'That sounds great.'] }],
    again: 'Learn each expression with the situation in which you would use it. Imagine the place and the person, then say it aloud.',
    ar: 'احفظ كل عبارة مع الموقف الذي تقال فيه. تخيل المكان والشخص ثم قلها بصوت مرتفع.',
    summary: ['Short answer, then a question', 'It depends. No problem. That sounds great.'] },
  items: [
    M('practice', 1, 'Match each question with a natural answer.', [['How’s it going?', 'Not bad, thanks. And you?'], ['Do you want to join us?', 'I’d love to.'], ['Can you do me a favour?', 'Sure. What is it?'], ['Shall we go by bus or on foot?', 'It depends on the weather.']], 'Each answer matches the purpose of the question.', ['I am fifteen.']),
    C('practice', 1, 'Someone says: “Thank you so much!” You say:', ['You’re welcome.', 'Please.', 'I thank.'], 0, 'You’re welcome is the usual reply to thank you.'),
    C('practice', 2, '“I’m broke” means:', ['I am injured.', 'I have no money.', 'My phone is broken.'], 1, 'It is an informal way to say that you have no money.'),
    { type: 'dictation', stage: 'application', difficulty: 1, data: { label: 'Dictation', q: 'Listen and write the question.', accept: ['Can you do me a favour?', 'Can you do me a favor?'], why: 'Do someone a favour means help them.' } },
    C('check', 1, 'You didn’t hear someone. You say:', ['What?', 'Sorry, could you say that again?', 'Repeat.'], 1, 'It is polite and clear.')] },
{ id: 'o-story', title: 'Story: the wrong suitcase', objective: 'o.story', skill: 'reading', level: null, origin: 'optional',
  body: {
    intro: 'Read the story and decide what happens. There is more than one ending.',
    objectives: ['Read for pleasure', 'Think about the results of a decision'],
    explain: [{ h: 'Useful words', t: 'Look at these before you begin.', ex: ['suitcase: a large bag for travelling', 'label: a small paper with a name or address', 'relieved: happy because a worry has ended'] }],
    again: 'Read each part once without stopping. Choose what you would really do.',
    ar: 'اقرأ كل جزء دون توقف ثم اختر ما ستفعله أنت. القصة لها أكثر من نهاية.', summary: ['Read, decide, compare endings'] },
  items: [{ type: 'branch', stage: 'practice', difficulty: 1, data: { label: 'Interactive Reading', q: 'You decide what happens next.', why: 'Each decision led to a different ending. Read the story again and choose another path.', nodes: {
    start: { text: 'It is late. Ilham gets off the train in Tangier, picks up her black suitcase and walks to her aunt’s flat. When she opens the suitcase, she finds a violin, some sheets of music and a photo of an old man. This is not her suitcase.', choices: [{ t: 'She looks for a name or a phone number.', to: 'label' }, { t: 'She goes straight back to the station.', to: 'station' }] },
    label: { text: 'Inside the lid there is a label with a phone number. The last two numbers are not clear. On the back of the photo, someone has written: “Concert, Friday, 8 p.m., Cervantes Street”. Today is Thursday.', choices: [{ t: 'She tries different phone numbers.', to: 'phone' }, { t: 'She decides to go to the concert.', to: 'concert' }] },
    station: { text: 'The station is almost empty. A young man is sitting on a bench with a black suitcase next to him. He looks very worried.', choices: [{ t: 'She speaks to him.', to: 'man' }, { t: 'She gives the suitcase to a station worker.', to: 'worker' }] },
    phone: { text: 'The fifth person who answers shouts with joy. It is the old man’s daughter. “My father has not eaten since this morning,” she says. “That violin is older than he is.”', end: 'Ilham is patient, and the violin is back before midnight.' },
    concert: { text: 'On Friday evening she finds the old man outside the hall. He is about to cancel the concert. When he sees the suitcase, he cannot speak. He takes her hand and leads her to a seat in the front row.', end: 'Ilham hears the violin that she carried across the city.' },
    man: { text: '“Is that yours?” she asks. He opens the suitcase next to him and sees her books. “My grandfather’s violin!” he cries. They both laugh, relieved.', end: 'Ilham finds her suitcase and makes a friend.' },
    worker: { text: 'The worker writes everything down. The next day he calls her. The owner has come, and he has left two tickets for a concert.', end: 'Ilham gets her suitcase and an invitation.' } } } }] },
];

const PASSAGE = { title: 'A garden on the roof', sentences: [
  'Two years ago, the roof of a secondary school in Salé was a place where broken chairs were thrown away.', 'Nobody was allowed to go up there.', 'Today, tomatoes, mint and peppers grow in old wooden boxes, and the roof has become the most popular place in the building.',
  'The idea came from a group of six students who had watched a short film about gardens in big cities.', 'They wanted to do something similar, but the headmaster refused at first because he was worried about safety.', 'The students did not give up.', 'They measured the roof, asked an engineer for advice and prepared a plan that showed the exact cost of a strong fence.', 'Impressed by their serious work, the headmaster changed his mind.',
  'The beginning was hard.', 'The first plants died in the summer because everyone was on holiday and nobody watered them.', 'As a result, the group organised a timetable, and each family now looks after the garden for one week in July or August.',
  'The garden does not produce enough food to feed the school, and it was never meant to.', 'Its real harvest is different.', 'Science teachers use it for their lessons, and pupils who used to be silent in class explain to visitors how the plants are grown.', 'One of them, Bilal, says that he almost left school before he joined the project.', '“I was not good at sitting,” he says, “but I am good at growing things.”',
  'Last month, students from three other schools came to see the garden.', 'They asked many questions and left with small pots of mint.', 'The six founders will take their final exam in June, but they are not anxious about the future of the garden.', 'Younger pupils have already been trained to replace them.'] };
const P = { passage: PASSAGE };
export const EXAMS = [{ id: 'exam-1', title: 'Practice paper 1: A garden on the roof', groups: ['science', 'humanities', 'arts'], data: {
  note: 'Original practice paper written for this app. It is not an official paper. The marks for each part follow the 2014 exam specification.', passage: PASSAGE,
  parts: [
    { section: 'reading', title: 'A. Choose the best title', items: [{ id: 'r1', points: 2, type: 'choice', objective: 'r.text', skill: 'reading', data: { q: 'Choose the best title for the text.', options: ['How to grow tomatoes in summer', 'A school project that grew more than plants', 'Why school roofs are dangerous'], answer: 1, why: 'The text says that the “real harvest” is what the students gained.' } }] },
    { section: 'reading', title: 'B. True or false? Justify each answer from the text', items: [
      { id: 'r2', points: 2, type: 'tf', objective: 'r.text', skill: 'reading', data: { q: 'True or false? Tap the sentence that justifies your answer.', statement: 'The headmaster accepted the idea immediately.', truth: false, evidence: 4, why: 'He “refused at first”.' } },
      { id: 'r3', points: 2, type: 'tf', objective: 'r.text', skill: 'reading', data: { q: 'True or false? Tap the sentence that justifies your answer.', statement: 'Families help to take care of the garden in summer.', truth: true, evidence: 10, why: 'Each family looks after the garden for one week.' } },
      { id: 'r4', points: 2, type: 'tf', objective: 'r.text', skill: 'reading', data: { q: 'True or false? Tap the sentence that justifies your answer.', statement: 'The garden provides all the food the school needs.', truth: false, evidence: 11, why: 'It “does not produce enough food to feed the school”.' } }] },
    { section: 'reading', title: 'C. Complete the sentences with information from the text', items: [
      { id: 'r5', points: 1, type: 'gap', objective: 'r.text', skill: 'reading', data: { q: 'Complete with one word from the text.', text: 'The first plants died because nobody ___ them.', accept: ['watered'], why: 'The text says “nobody watered them”.' } },
      { id: 'r6', points: 1, type: 'gap', objective: 'r.text', skill: 'reading', data: { q: 'Complete with one word from the text.', text: 'The students asked an ___ for advice.', accept: ['engineer'], why: 'They “asked an engineer for advice”.' } }] },
    { section: 'reading', title: 'D. Find words in the text that mean the same as', items: [
      { id: 'r7', points: 1, type: 'gap', objective: 'r.text', skill: 'reading', data: { q: 'Find one word in the text.', text: 'worried = ___ (near the end of the text)', accept: ['anxious'], why: 'They are “not anxious about the future”.' } },
      { id: 'r8', points: 1, type: 'gap', objective: 'r.text', skill: 'reading', data: { q: 'Find one word in the text.', text: 'people who started something = ___', accept: ['founders'], why: '“The six founders” are the students who started the garden.' } },
      { id: 'r9', points: 1, type: 'gap', objective: 'r.text', skill: 'reading', data: { q: 'Find one word in the text.', text: 'not speaking = ___', accept: ['silent'], why: 'Pupils who “used to be silent in class”.' } }] },
    { section: 'reading', title: 'E. What do the words refer to?', items: [
      { id: 'r10', points: 1, type: 'choice', objective: 'r.text', skill: 'reading', data: { q: '“He almost left school.” Who does “he” refer to?', options: ['the headmaster', 'Bilal', 'a visitor'], answer: 1, why: 'The sentence begins with “One of them, Bilal”.' } },
      { id: 'r11', points: 1, type: 'choice', objective: 'r.text', skill: 'reading', data: { q: '“Younger pupils have already been trained to replace them.” Who does “them” refer to?', options: ['the plants', 'the visitors', 'the six founders'], answer: 2, why: 'The founders will leave after their exam, so others will replace them.' } }] },
    { section: 'language', part: 'vocabulary', title: 'A. Give the correct form of the words in brackets', items: [
      { id: 'v1', points: 1, type: 'gap', objective: 'v.words', skill: 'vocabulary', data: { q: 'Word: (create)', text: 'The students found a ___ solution to the problem.', accept: ['creative'], why: 'Before a noun, use an adjective: creative.' } },
      { id: 'v2', points: 1, type: 'gap', objective: 'v.words', skill: 'vocabulary', data: { q: 'Word: (improve)', text: 'There has been a great ___ in her marks.', accept: ['improvement'], why: 'After an adjective, use a noun: improvement.' } }] },
    { section: 'language', part: 'vocabulary', title: 'B. Choose the correct word', items: [
      { id: 'v3', points: 1, type: 'choice', objective: 'v.words', skill: 'vocabulary', data: { q: 'The team ___ a survey to learn what pupils wanted.', options: ['carried out', 'gave up', 'put off'], answer: 0, why: 'Carry out a survey means do it.' } },
      { id: 'v4', points: 1, type: 'choice', objective: 'v.words', skill: 'vocabulary', data: { q: 'Everyone should ___ part in protecting nature.', options: ['make', 'take', 'do'], answer: 1, why: 'The fixed expression is take part in.' } }] },
    { section: 'language', part: 'grammar', title: 'C. Put the verbs in brackets in the correct form', items: [
      { id: 'g1', points: 1, type: 'gap', objective: 'g.tenses', skill: 'grammar', data: { q: 'Verb: (already / leave)', text: 'When the visitors arrived, the headmaster ___.', accept: ['had already left'], why: 'The earlier of two past actions: past perfect.' } },
      { id: 'g2', points: 1, type: 'gap', objective: 'g.conditionals', skill: 'grammar', data: { q: 'Verb: (tell)', text: 'If you had asked me, I ___ you the truth.', accept: ['would have told', "'d have told", 'could have told'], why: 'Type 3 conditional.' } },
      { id: 'g3', points: 1, type: 'gap', objective: 'g.gerund', skill: 'grammar', data: { q: 'Verb: (work)', text: 'He is looking for a job. He avoids ___ at night.', accept: ['working'], why: 'Avoid + -ing.' } }] },
    { section: 'language', part: 'grammar', title: 'D. Rewrite the sentences', items: [
      { id: 'g4', points: 1, type: 'transform', objective: 'g.passive', skill: 'grammar', data: { q: 'Begin as shown.', text: 'They have cancelled the meeting.', start: 'The meeting', accept: ['The meeting has been cancelled.', 'The meeting has been cancelled by them.'], why: 'Present perfect passive: has been + participle.' } },
      { id: 'g5', points: 1, type: 'transform', objective: 'g.reported', skill: 'grammar', data: { q: 'Begin as shown.', text: '“Where is the library?” the visitor asked.', start: 'The visitor asked', accept: ['The visitor asked where the library was.'], why: 'Normal word order, and is becomes was.' } }] },
    { section: 'language', part: 'grammar', title: 'E. Choose the correct answer', items: [
      { id: 'g6', points: 1, type: 'choice', objective: 'g.linking', skill: 'grammar', data: { q: '___ the bad weather, the trip was a success.', options: ['Although', 'Because of', 'In spite of'], answer: 2, why: 'A noun phrase and a contrast: in spite of.' } },
      { id: 'g7', points: 1, type: 'choice', objective: 'g.relative', skill: 'grammar', data: { q: 'The writer ___ novel won the prize lives in Rabat.', options: ['who', 'whose', 'which'], answer: 1, why: 'The novel of the writer: whose.' } }] },
    { section: 'language', part: 'functions', title: 'F. Match each sentence with what it expresses', items: [
      { id: 'f1', points: 4, type: 'match', objective: 'f.social', skill: 'functions', data: { q: 'Match each sentence with what it expresses.', pairs: [['I wish I hadn’t sold my bike.', 'regret'], ['Would you mind turning down the music?', 'request'], ['If I were you, I would see a doctor.', 'advice'], ['I’m afraid this phone doesn’t work.', 'complaint']], extra: ['agreement'], why: 'I wish + had: regret. Would you mind: request. If I were you: advice. I’m afraid + a problem: complaint.' } }] },
    { section: 'writing', title: 'Task 1', items: [{ id: 'w1', points: 4, type: 'write', objective: 'w.text', skill: 'writing', data: { q: 'Your school wants to start a garden. Use these notes to write a short announcement: roof garden, volunteers needed, Saturday morning, bring old boxes, contact the science club.', min: 40, max: 70, plan: ['Say what, when and where.', 'Say what people should bring.', 'Say who to contact.'] } }] },
    { section: 'writing', title: 'Task 2', items: [{ id: 'w2', points: 6, type: 'write', objective: 'w.text', skill: 'writing', data: { q: 'Write an article for your school magazine about an activity that helped you to discover what you are good at.', min: 80, max: 120, plan: ['Introduce the activity.', 'Say what happened and what you learned.', 'Conclude with advice for your readers.'] } }] },
  ] } }, ...MOCKS];
