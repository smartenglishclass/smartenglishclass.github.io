// The objectives in Arabic, behind a small tab. English is always the first thing shown. Each line also works after “أستطيع” (I can).
import { h } from './ui.js';
import { arabicOn } from './arabic.js';
const AR = new Map(`
Talk about school life | التحدث عن الحياة المدرسية
Give and answer opinions | إبداء الرأي والرد على آراء الآخرين
Use the past simple and reflexive pronouns | استعمال الماضي البسيط والضمائر المنعكسة
Read a text and write a paragraph | قراءة نص وكتابة فقرة
Talk about social problems | التحدث عن المشاكل الاجتماعية
Complain politely | تقديم شكوى بأدب
Use “used to” and articles | استعمال “used to” وأدوات التعريف والتنكير
Read a text and write a then-and-now paragraph | قراءة نص وكتابة فقرة تقارن بين الماضي والحاضر
Talk about health | التحدث عن الصحة
Ask for and give advice | طلب النصيحة وتقديمها
Make deductions and use the present perfect | الاستنتاج واستعمال المضارع التام
Read a text and write a letter asking for advice | قراءة نص وكتابة رسالة لطلب النصيحة
Talk about the environment | التحدث عن البيئة
Make and answer suggestions | تقديم الاقتراحات والرد عليها
Use prepositions, too and enough | استعمال حروف الجر و “too” و “enough”
Read a text and write an opinion paragraph | قراءة نص وكتابة فقرة للتعبير عن الرأي
Talk about free time | التحدث عن وقت الفراغ
Show interest or indifference | إظهار الاهتمام أو عدم الاهتمام
Tell a story with two past tenses | حكاية قصة باستعمال زمنين من أزمنة الماضي
Read a text and write a film review | قراءة نص وكتابة مراجعة لفيلم
Talk about the media | التحدث عن وسائل الإعلام
Express feelings and surprise | التعبير عن المشاعر والمفاجأة
Use the passive | استعمال المبني للمجهول
Read a text and write an informal e-mail | قراءة نص وكتابة بريد إلكتروني غير رسمي
Talk about celebrations | التحدث عن الاحتفالات
Apologise and accept apologies | الاعتذار وقبول الاعتذار
Use relative clauses | استعمال جمل الوصل
Read a text and write a letter describing a celebration | قراءة نص وكتابة رسالة تصف احتفالاً
Talk about heritage and values | التحدث عن التراث والقيم
Say how possible something is | التعبير عن مدى احتمال وقوع شيء ما
Use phrasal verbs and conditionals | استعمال الأفعال المركبة والجمل الشرطية
Read a text and write a biography | قراءة نص وكتابة سيرة شخصية
Talk about rights and freedoms | التحدث عن الحقوق والحريات
Express hopes and wishes | التعبير عن الآمال والأمنيات
Imagine situations and report speech | تخيّل مواقف ونقل كلام الآخرين
Read a text and write a formal letter | قراءة نص وكتابة رسالة رسمية
Talk about travel | التحدث عن السفر
Express surprise and make promises | التعبير عن المفاجأة وتقديم الوعود
Talk about the future | التحدث عن المستقبل
Read a text and write a letter about your hometown | قراءة نص وكتابة رسالة عن مدينتي
Talk about youth and the generation gap | التحدث عن الشباب والفجوة بين الأجيال
Give opinions, agree and disagree | إبداء الرأي والموافقة والاعتراض
Choose -ing or to + verb | الاختيار بين “-ing” و “to” مع الفعل
Read a text and write a descriptive paragraph | قراءة نص وكتابة فقرة وصفية
Answer exam questions about the language of this unit | الإجابة عن أسئلة الامتحان الخاصة بلغة هذه الوحدة
Write a text on a topic from a past paper | كتابة نص في موضوع من امتحان سابق
Talk about humour | التحدث عن الفكاهة
Ask for clarification and make requests | طلب التوضيح وتقديم الطلبات
Use modals | استعمال الأفعال الناقصة (modals)
Read a text and write a narrative paragraph | قراءة نص وكتابة فقرة سردية
Talk about types of education | التحدث عن أنواع التعليم
Say why people do things | التعبير عن الهدف من الأفعال
Use the past perfect | استعمال الماضي التام
Read a text and write a report | قراءة نص وكتابة تقرير
Talk about sustainable development | التحدث عن التنمية المستدامة
Explain causes and effects | شرح الأسباب والنتائج
Use the future perfect | استعمال المستقبل التام
Talk about women and power | التحدث عن النساء والسلطة
Add ideas and show a contrast | إضافة الأفكار وإظهار التعارض
Read a text and write a film or book review | قراءة نص وكتابة مراجعة لفيلم أو كتاب
Talk about cultural values | التحدث عن القيم الثقافية
Complain and apologise | تقديم الشكوى والاعتذار
Use phrasal verbs | استعمال الأفعال المركبة
Read a text and write an informal letter | قراءة نص وكتابة رسالة غير رسمية
Talk about citizenship | التحدث عن المواطنة
Report what people say | نقل كلام الآخرين
Read a text and write an article | قراءة نص وكتابة مقال
Talk about international organisations | التحدث عن المنظمات الدولية
Respond to news | الرد على الأخبار السارة والسيئة
Link ideas: purpose, contrast, cause | الربط بين الأفكار: الهدف والتعارض والسبب
Read a text and write a formal email | قراءة نص وكتابة بريد إلكتروني رسمي
Talk about science and technology | التحدث عن العلوم والتكنولوجيا
Express certainty and uncertainty | التعبير عن اليقين والشك
Use conditionals and wishes | استعمال الجمل الشرطية وصيغ التمني
Talk about brain drain | التحدث عن هجرة الأدمغة
Express regret | التعبير عن الندم
Read a text and write an essay | قراءة نص وكتابة مقال إنشائي
Choose between past simple and present perfect | الاختيار بين الماضي البسيط والمضارع التام
Use the past perfect for the earlier of two past actions | استعمال الماضي التام للحدث الأسبق من حدثين في الماضي
Form the passive in different tenses | تكوين المبني للمجهول في أزمنة مختلفة
Decide when to mention who did the action | معرفة متى يُذكر من قام بالفعل
Report statements, questions and orders | نقل الجمل الخبرية والأسئلة والأوامر
Change tenses, pronouns and time words | تغيير الأزمنة والضمائر وظروف الزمان
Tell the difference between real, imaginary and past conditions | التمييز بين الشرط الحقيقي والخيالي والشرط في الماضي
Express wishes and regrets | التعبير عن الأمنيات والندم
Give advice and express obligation | تقديم النصيحة والتعبير عن الإلزام
Say how sure you are, now and in the past | التعبير عن درجة اليقين، في الحاضر والماضي
Express contrast, cause, purpose and addition | التعبير عن التعارض والسبب والهدف والإضافة
Use the right structure after each linking word | استعمال التركيب الصحيح بعد كل أداة ربط
Choose the correct form after common verbs | اختيار الصيغة الصحيحة بعد الأفعال الشائعة
Use -ing after prepositions | استعمال “-ing” بعد حروف الجر
Choose who, which, whose, where or that | الاختيار بين who و which و whose و where و that
Use commas for extra information | استعمال الفواصل مع المعلومات الإضافية
Recognise what a speaker wants to do | فهم ما يقصده المتكلم
Choose a polite and natural response | اختيار رد مهذب وطبيعي
Build nouns, adjectives and opposites | تكوين الأسماء والصفات والأضداد
Use common word partners | استعمال الكلمات التي تأتي معاً عادة
Find the main idea | إيجاد الفكرة الرئيسية
Support an answer with a sentence from the text | تبرير الجواب بجملة من النص
Understand what the writer suggests | فهم ما يلمّح إليه الكاتب
Organise a paragraph | تنظيم فقرة
Write an email that fits its reader | كتابة بريد إلكتروني يناسب من سيقرؤه
Check your own work | مراجعة عملي بنفسي
Understand the purpose of a short conversation | فهم الهدف من محادثة قصيرة
Write what you hear | كتابة ما أسمعه
Notice common translation mistakes | الانتباه إلى أخطاء الترجمة الشائعة
Correct them in your own writing | تصحيحها في كتابتي
Understand common expressions | فهم التعابير الشائعة
Answer naturally | الرد بشكل طبيعي
Read for pleasure | القراءة من أجل المتعة
Think about the results of a decision | التفكير في نتائج قرار ما
`.trim().split('\n').map(l => l.split(' | ')));
export const SKILL_AR = { grammar: 'القواعد', vocabulary: 'المفردات', functions: 'الوظائف اللغوية', reading: 'القراءة والكتابة', writing: 'الكتابة', listening: 'الاستماع' };
export const objectiveAr = t => AR.get(t);
// The two languages of one line. The tab above decides which one is visible. Without a translation the line stays in English.
export const both = (en, ar) => ar && arabicOn() ? h`<span class="t-en">${en}</span><span class="t-ar" lang="ar" dir="rtl">${ar}</span>` : en;
export const tabs = (list, inner) => arabicOn() && (list === true || list.some(t => AR.has(t))) ? h`<div class="bi" data-lang="en"><div class="twotabs" role="group" aria-label="Language"><button type="button" data-two="en" aria-pressed="true">English</button><button type="button" data-two="ar" aria-pressed="false" lang="ar">العربية</button></div>${inner}</div>` : inner;
document.addEventListener('click', e => { const b = e.target.closest?.('[data-two]'); if (!b) return; const box = b.closest('.bi'); box.dataset.lang = b.dataset.two; box.querySelectorAll('[data-two]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
