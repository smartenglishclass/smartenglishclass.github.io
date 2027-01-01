// Arabic help in small letters: under the buttons and menus, and next to difficult words and expressions.
// Everything else stays in English. The screens are written in English only: this file adds the Arabic after they are shown.
import { S, localStorageGet, localStorageSet } from './ui.js';
import { WORDS, LINES } from './arabic-words.js';

const table = s => s.trim().split('\n').map(l => l.split(' | '));
const BUTTONS = new Map(table(`
Home | الرئيسية
See the objectives | شاهد الأهداف
See my weak points | شاهد نقاط ضعفي
My weak points | نقاط ضعفي
Mock exam | امتحان تجريبي
Show only my mistakes | أظهر أخطائي فقط
Show all the answers | أظهر كل الأجوبة
My programme | برنامجي
Programme | البرنامج
Start this unit | ابدأ هذه الوحدة
Continue this unit | واصل هذه الوحدة
See all the units | شاهد كل الوحدات
Review this unit | راجع هذه الوحدة
All the lessons | كل الدروس
Advice | نصائح
Unit reviews | مراجعة الوحدات
Real papers | امتحانات حقيقية
Practice exam | امتحان تجريبي
Practise these questions | تدرّب على هذه الأسئلة
Open the paper | افتح ورقة الامتحان
Write a text from this paper | اكتب نصاً من هذا الامتحان
Learn | تعلّم
Practise | تدرّب
Exam | الامتحان
Improve Your English | حسّن إنجليزيتك
Improve | تحسين
My progress | تقدّمي
Profile | حسابي
More | المزيد
Start | ابدأ
Install on this phone | ثبّت التطبيق في هذا الهاتف
Get the Android file | حمّل ملف أندرويد
I have a saved copy of my progress | لدي نسخة محفوظة من تقدمي
Find my starting point | حدّد نقطة البداية
Work on this | اشتغل على هذا
Review now | راجع الآن
Open the lesson | افتح الدرس
Join my class | انضم إلى قسمي
Join a class | انضم إلى قسم
Practice chosen for you | تمارين مختارة لك
My dictionary | قاموسي
My texts | نصوصي
Daily challenge | تحدي اليوم
Daily challenge done | أنجزت تحدي اليوم
See the extra lessons | شاهد الدروس الإضافية
Open Improve Your English | افتح "حسّن إنجليزيتك"
Explain it another way | اشرح بطريقة أخرى
Go further | تقدّم أكثر
Check yourself | اختبر نفسك
Writing task | تمرين كتابة
Grammar | القواعد
Vocabulary | المفردات
Reading | القراءة
Writing | الكتابة
Functions | الوظائف اللغوية
Listening | الاستماع
Comprehension | فهم النص
Grammar Escape Room | غرفة الهروب
Grammar Detective | محقق القواعد
Sentence Builder | بناء الجمل
What Went Wrong? | أين الخطأ؟
Mixed grammar | قواعد متنوعة
Vocabulary Mission | مهمة المفردات
Word Detective | محقق الكلمات
Evidence Hunter | صائد الأدلة
Interactive Reading | قراءة تفاعلية
Build a Paragraph | بناء فقرة
Real-Life Simulator | مواقف من الحياة
Dictation | إملاء
Short conversations | محادثات قصيرة
Conversation partner | رفيق المحادثة
Mixed questions | أسئلة متنوعة
Start with easier questions | ابدأ بأسئلة أسهل
Read the full lesson | اقرأ الدرس كاملاً
Skip for now | تجاوز الآن
Go to my home page | اذهب إلى صفحتي الرئيسية
Add a word | أضف كلمة
Edit | تعديل
Delete this word | احذف هذه الكلمة
Show the meaning | أظهر المعنى
I knew it | كنت أعرفها
Not yet | ليس بعد
Write a text | اكتب نصاً
Send to my teacher | أرسل إلى أستاذي
Choose my unit | اختر وحدتي
Change my unit | غيّر وحدتي
See all my progress | شاهد كل تقدمي
Continue | تابع
Hand in | سلّم
Back to exam preparation | العودة إلى الاستعداد للامتحان
Save changes | احفظ التغييرات
Repeat the starting test | أعد اختبار البداية
Hide the Arabic | أخفِ العربية
Send my results now | أرسل نتائجي الآن
Leave this class | غادر هذا القسم
Save a copy | احفظ نسخة
Bring back a copy | استرجع نسخة
Delete everything | احذف كل شيء
Join class | انضم إلى القسم
Leave class | غادر القسم
Bring it back | استرجعها
Delete | حذف
Save | حفظ
Cancel | إلغاء
Save word | احفظ الكلمة
Close | إغلاق
Try again | حاول مرة أخرى
Go back | رجوع
Practise again | تدرّب مرة أخرى
Finish | إنهاء
Stop | توقف
I don’t know | لا أعرف
Check | تحقق
Check again | تحقق مرة أخرى
Show me the answer | أظهر الجواب
See my result | شاهد نتيجتي
Open the next door | افتح الباب التالي
Leave the room | غادر الغرفة
Listen | استمع
Listen slowly | استمع ببطء
Show another clue | أظهر إشارة أخرى
Start again | ابدأ من جديد
Save my text | احفظ نصي
Hand in my text | سلّم نصي
Ask the tutor about this lesson | اسأل المساعد عن هذا الدرس
Writing Challenge | تحدي الكتابة
Improve This Text | حسّن هذا النص
Opinion | الرأي
Open the lessons | افتح الدروس
Compare | قارن
Show the Arabic | أظهر العربية
Phone games | ألعاب الهاتف
Games by unit | ألعاب كل وحدة
Swipe | اسحب البطاقة
Word Rain | مطر الكلمات
Phone Chat | دردشة
Stairway Climb | صعود الدرج
Play again | العب مرة أخرى
Next game | اللعبة التالية
Next unit | الوحدة التالية
Keep climbing | واصل الصعود
`)), CHOICES = new Map(table(`
Choose | اختر
1st Bac | الأولى باكالوريا
2nd Bac | الثانية باكالوريا
Arts | الآداب
Humanities | العلوم الإنسانية
Arts and Humanities | الآداب والعلوم الإنسانية
Experimental Sciences | العلوم التجريبية
Mathematical Sciences | العلوم الرياضية
Mathematical Sciences A | العلوم الرياضية أ
Mathematical Sciences B | العلوم الرياضية ب
Physical Sciences | العلوم الفيزيائية
Life and Earth Sciences | علوم الحياة والأرض
Agricultural Sciences | العلوم الزراعية
Economics and Management | الاقتصاد والتدبير
Mechanical Technologies | العلوم والتكنولوجيات الميكانيكية
Electrical Technologies | العلوم والتكنولوجيات الكهربائية
Applied Arts | الفنون التطبيقية
Original Education | التعليم الأصيل
Another stream | مسلك آخر
`)), EXAMPLES = new Map(table(LINES)), WORD = new Map(table(WORDS).map(([e, a]) => [e.toLowerCase(), a]));
const CAPITALS = new Set(table(WORDS).map(x => x[0]).filter(e => /^[A-Z]/.test(e)).map(e => e.toLowerCase())); // “Yet” at the start of a sentence is not the “yet” of the present perfect
const FIND = new RegExp(`\\b(${[...WORD.keys()].sort((a, b) => b.length - a.length).join('|')})\\b`, 'gi');
const reviews = n => `راجع ${n === 1 ? 'كلمة واحدة' : n === 2 ? 'كلمتين' : n % 100 >= 3 && n % 100 <= 10 ? `${n} كلمات` : `${n} كلمة`}`;
const button = t => BUTTONS.get(t) || (/^Open Unit \d+$/.test(t) ? `افتح الوحدة ${t.slice(10)}` : null) || (/^Review \d+ words?$/.test(t) ? reviews(parseInt(t.slice(7), 10)) : null);

const PRESS = '.btn,.link,.nav a span,.tile h3,.item strong', TEXTS = '.chat,.fb,[data-gloss]', EXAMPLE = '[data-gloss] .panel li';
const NOT = '[data-read],.exam,.ar,.ar2,ruby,h1,h2,h3,.tag,.btn,.link,.item,.meter,.opts,.sent,.bub.me,pre,textarea,input,select,[data-noar]';
const small = (tag, t) => { const s = document.createElement(tag); s.className = 'ar2'; s.lang = 'ar'; s.dir = 'rtl'; s.textContent = t; return s; };
const find = (root, sel) => [...(root.matches(sel) ? [root] : []), ...root.querySelectorAll(sel)];
export const arabicOn = () => localStorageGet('arabic') !== 'off' && (!S.user || S.user.role === 'student');

function dress(root) {
  for (const e of find(root, PRESS)) if (!e.closest('[data-noar]') && !e.querySelector('.ar2')) { const t = button(e.textContent.trim()); if (t) e.append(small('span', t)); }
  for (const o of find(root, 'select[name=level] option,select[name=stream] option')) { const t = CHOICES.get(o.textContent); if (t) o.textContent += ` – ${t}`; }
  for (const e of find(root, EXAMPLE)) { const t = EXAMPLES.get(e.textContent.trim()); if (t && !e.querySelector('.ar2')) e.append(small('span', t)); }
  for (const area of find(root, TEXTS)) if (!area.parentElement.closest(TEXTS) && !area.closest('.exam,[data-read]')) gloss(area);
}
// Reading texts are left alone: there the student taps a word (tap.js). Elsewhere each difficult word gets its Arabic once in a text, the first time it appears.
function gloss(area) {
  const seen = new Set([...area.querySelectorAll('ruby')].map(r => r.dataset.w)), nodes = [], w = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const e = w.currentNode.parentElement; if (!e.closest(NOT) && !e.closest('li')?.querySelector('.ar2')) nodes.push(w.currentNode); }
  for (const n of nodes) {
    const parts = n.data.split(FIND); if (parts.length < 2) continue; const out = [];
    parts.forEach((x, i) => { const k = x.toLowerCase(); if (i % 2 && !seen.has(k) && (/^[A-Z]/.test(x) || !CAPITALS.has(k))) { seen.add(k); const r = document.createElement('ruby'); r.dataset.w = k; r.append(x, small('rt', WORD.get(k).replace(/ً$/, ''))); out.push(r); } else if (x) out.push(x); });
    if (out.some(x => x.nodeType)) n.replaceWith(...out);
  }
}
export function startArabic() {
  new MutationObserver(list => {
    if (!arabicOn()) return;
    for (const m of list) for (const n of m.addedNodes) { if (!n.isConnected || n.className === 'ar2' || n.tagName === 'RUBY') continue; const e = n.nodeType === 3 ? n.parentElement : n; if (e?.nodeType === 1 && !e.closest('.ar2,ruby')) dress(n.nodeType === 3 ? e : e.closest(TEXTS) || e); }
  }).observe(document.body, { childList: true, subtree: true });
}
export const setArabic = on => localStorageSet('arabic', on ? null : 'off');
