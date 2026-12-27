// Arabic help in small letters under the English. The screens stay written in English only: this file finds each known
// sentence after it is shown and adds its translation. Texts and questions that test the student's English are left alone.
import { S, localStorageGet, localStorageSet } from './ui.js';
import { LESSON_AR } from './arabic-lessons.js';

export const table = s => s.trim().split('\n').map(l => l.split(' | ')).filter(x => x.length === 2);
const UI_AR = `
Home | الرئيسية
My programme | برنامجي
Learn | تعلّم
Practise | تدرّب
Exam | الامتحان
Improve Your English | حسّن إنجليزيتك
Improve | تحسين
My progress | تقدّمي
Profile | حسابي
More | المزيد
English practice for 1st and 2nd Bac | تمارين الإنجليزية للأولى والثانية باكالوريا
Start learning | ابدأ التعلم
Everything stays on this phone. | كل شيء يبقى في هذا الهاتف.
No account and no password. | بدون حساب وبدون كلمة سر.
Your progress stays on this phone. | تقدمك يبقى في هذا الهاتف.
A teacher sees it only if you join a class. | لا يراه الأستاذ إلا إذا انضممت إلى قسم.
First tell us your name and level. | أخبرنا أولاً باسمك ومستواك.
Then you can join your class. | بعد ذلك يمكنك الانضمام إلى قسمك.
Your first name | اسمك الشخصي
Level | المستوى
Stream | الشعبة أو المسلك
Choose | اختر
1st Bac | الأولى باكالوريا
2nd Bac | الثانية باكالوريا
Start | ابدأ
Keep the app on your phone | احتفظ بالتطبيق في هاتفك
Downloaded. | تم التحميل.
It now works without internet. | يعمل الآن بدون إنترنت.
Downloading for use without internet… | جارٍ التحميل للعمل بدون إنترنت…
Install on this phone | ثبّت التطبيق في هذا الهاتف
Get the Android file | حمّل ملف أندرويد
I have a saved copy of my progress | لدي نسخة محفوظة من تقدمي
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
Start with a short test. | ابدأ باختبار قصير.
It takes a few minutes and shows you where to begin. | يأخذ بضع دقائق ويبيّن لك من أين تبدأ.
Find my starting point | حدّد نقطة البداية
Find your starting point | حدّد نقطة البداية
Work on this | اشتغل على هذا
Review now | راجع الآن
Open the lesson | افتح الدرس
You are up to date. | أنجزت كل شيء.
Keep your English active with mixed practice. | حافظ على إنجليزيتك بتمارين متنوعة.
You missed this several times. | أخطأت في هذا عدة مرات.
See it explained another way, then try easier questions. | اقرأ شرحاً مختلفاً، ثم جرّب أسئلة أسهل.
Let’s look at it another way. | لننظر إليه بطريقة أخرى.
Your last check was below 70%. | نتيجتك في آخر اختبار أقل من 70%.
It is time to see this again, before you forget it. | حان وقت مراجعة هذا قبل أن تنساه.
A new lesson. | درس جديد.
From your teacher | من أستاذك
Work from your teacher | عمل من أستاذك
Today | اليوم
Daily challenge | تحدي اليوم
Daily challenge done | أنجزت تحدي اليوم
Come back tomorrow, or practise again. | عد غداً، أو تدرّب مرة أخرى.
Five mixed questions. | خمسة أسئلة متنوعة.
Practice chosen for you | تمارين مختارة لك
Based on what you found difficult. | حسب ما وجدته صعباً.
My dictionary | قاموسي
Save new words. | احفظ كلمات جديدة.
This week | هذا الأسبوع
Your goal | هدفك
Join my class | انضم إلى قسمي
Join a class | انضم إلى قسم
After that | بعد ذلك
Finished | مكتمل
Revise this | راجع هذا
Done | منجز
No deadline | بدون أجل
From your programme | من برنامجك
Extra practice | تمارين إضافية
General English | إنجليزية عامة
Your programme is not here yet | برنامجك غير متوفر بعد
Until then, you can work on the extra lessons. | في انتظار ذلك، يمكنك العمل على الدروس الإضافية.
They cover language areas named in the national exam specification. | تغطي جوانب لغوية مذكورة في الإطار المرجعي للامتحان الوطني.
Until then, you can work on General English. | في انتظار ذلك، يمكنك العمل على الإنجليزية العامة.
See the extra lessons | شاهد الدروس الإضافية
Open Improve Your English | افتح "حسّن إنجليزيتك"
The lessons of this unit are not ready yet. | دروس هذه الوحدة غير جاهزة بعد.
Each lesson explains, gives examples, lets you practise and ends with a short check. | كل درس يشرح ويعطي أمثلة وتمارين، وينتهي باختبار قصير.
There are no lessons for your level yet. | لا توجد دروس لمستواك بعد.
Grammar | القواعد
Vocabulary | المفردات
Reading | القراءة
Writing | الكتابة
Functions | الوظائف اللغوية
Listening | الاستماع
Comprehension | فهم النص
After this lesson you can | بعد هذا الدرس تستطيع أن
Explain it another way | اشرح بطريقة أخرى
Your turn | دورك
You get a hint and a second try. | تحصل على مساعدة ومحاولة ثانية.
Go further | تقدّم أكثر
A harder task that uses the whole lesson. | تمرين أصعب يستعمل الدرس كله.
Writing task | تمرين كتابة
Marked by your teacher | صححه أستاذك
Written | مكتوب
Handed in | تم التسليم
Check yourself | اختبر نفسك
One try for each question. | محاولة واحدة لكل سؤال.
You need 70%. | تحتاج إلى 70%.
Remember | تذكّر
Your record | نتائجك
Mastery | درجة التمكن
You have not done the check yet. | لم تنجز الاختبار بعد.
Lesson finished. | انتهى الدرس.
Practise again, then repeat the check. | تدرّب مرة أخرى، ثم أعد الاختبار.
Ask the tutor about this lesson | اسأل المساعد عن هذا الدرس
Extra practice written for this app. | تمارين إضافية كُتبت لهذا التطبيق.
It does not come from the textbook. | ليست مأخوذة من الكتاب المدرسي.
General English. | إنجليزية عامة.
Not part of the programme. | ليست جزءاً من البرنامج.
Questions change each time. | تتغير الأسئلة كل مرة.
The ones you miss come back later. | الأسئلة التي تخطئ فيها تعود لاحقاً.
Weak points first, at the right level. | نقاط الضعف أولاً، بالمستوى المناسب.
Grammar Escape Room | غرفة الهروب
Each correct answer opens a door. | كل جواب صحيح يفتح باباً.
Grammar Lab | مختبر القواعد
Grammar Detective | محقق القواعد
Find and correct the mistakes in a text. | ابحث عن الأخطاء في نص وصححها.
Sentence Builder | بناء الجمل
Put the words in order. | رتّب الكلمات.
What Went Wrong? | أين الخطأ؟
Explain someone else’s mistake. | اشرح خطأ شخص آخر.
Mixed grammar | قواعد متنوعة
All your grammar points together. | كل نقاط القواعد معاً.
Vocabulary Arena | ساحة المفردات
Vocabulary Mission | مهمة المفردات
Word families, partners and phrasal verbs. | عائلات الكلمات والمتلازمات والأفعال المركبة.
Word Detective | محقق الكلمات
Guess the word from a few clues. | خمّن الكلمة من بعض الإشارات.
Save and review your own words. | احفظ كلماتك وراجعها.
Reading and writing | القراءة والكتابة
Evidence Hunter | صائد الأدلة
Prove your answer with the text. | أثبت جوابك من النص.
Interactive Reading | قراءة تفاعلية
Your decisions change the story. | قراراتك تغيّر القصة.
Build a Paragraph | بناء فقرة
Put sentences in a logical order. | رتّب الجمل ترتيباً منطقياً.
My texts | نصوصي
Read them again or send them to your teacher. | اقرأها مرة أخرى أو أرسلها إلى أستاذك.
See feedback from your teacher. | شاهد ملاحظات أستاذك.
Speaking and listening | التحدث والاستماع
Real-Life Simulator | مواقف من الحياة
Choose the right thing to say. | اختر العبارة المناسبة.
Dictation | إملاء
Listen and write. | استمع واكتب.
Short conversations | محادثات قصيرة
Understand what speakers want. | افهم ما يريده المتكلمون.
Conversation partner | رفيق المحادثة
These activities are for pleasure and general progress. | هذه الأنشطة للمتعة والتقدم العام.
They are not part of the programme or the exam. | ليست جزءاً من البرنامج ولا من الامتحان.
Every day | كل يوم
Save words you meet in films, songs and games. | احفظ الكلمات التي تجدها في الأفلام والأغاني والألعاب.
Not switched on yet. | غير مفعّل بعد.
Start with easier questions | ابدأ بأسئلة أسهل
Read the full lesson | اقرأ الدرس كاملاً
Answer without help. | أجب بدون مساعدة.
If you don’t know, say so: a guess gives you the wrong lessons. | إذا كنت لا تعرف فقل ذلك: التخمين يعطيك دروساً غير مناسبة.
This is not a mark. | هذه ليست نقطة.
Only you can see it. | أنت فقط من يراها.
Your teacher can see which objectives you need to work on. | يستطيع أستاذك أن يرى الأهداف التي تحتاج إلى العمل عليها.
Skip for now | تجاوز الآن
Your starting point | نقطة البداية
You already know something about | لديك معرفة سابقة بـ
Begin with | ابدأ بـ
This is a first picture from a few questions. | هذه صورة أولى من أسئلة قليلة.
It becomes more exact as you practise. | تصبح أدق كلما تدرّبت.
Go to my home page | اذهب إلى صفحتي الرئيسية
Practise today to start a new streak. | تدرّب اليوم لتبدأ سلسلة أيام جديدة.
Badges | الأوسمة
Earned | حصلت عليه
First steps | الخطوات الأولى
Three days running | ثلاثة أيام متتالية
Regular | منتظم
Second chance | فرصة ثانية
Solid ground | أساس متين
Master builder | البنّاء الماهر
Collector | جامع الكلمات
Writer | كاتب
Exam ready | مستعد للامتحان
Answer 10 questions | أجب عن 10 أسئلة
Practise 3 days in a row | تدرّب 3 أيام متتالية
Practise 7 days in a row | تدرّب 7 أيام متتالية
Get 5 old mistakes right | صحّح 5 أخطاء قديمة
Master 1 objective | تمكّن من هدف واحد
Master 5 objectives | تمكّن من 5 أهداف
Save 20 words | احفظ 20 كلمة
Hand in 3 texts | سلّم 3 نصوص
Finish a full practice exam | أكمل امتحاناً تجريبياً كاملاً
Work on these first | اشتغل على هذه أولاً
Skills | المهارات
Objectives | الأهداف
Lessons | الدروس
Practice exams | امتحانات تجريبية
not started | لم يبدأ
Words you remember come back after 1, 3, 7, 16 and 35 days. | الكلمات التي تتذكرها تعود بعد 1 و3 و7 و16 و35 يوماً.
Add a word | أضف كلمة
Edit word | عدّل الكلمة
Edit | تعديل
Word | الكلمة
Meaning | المعنى
Your own sentence | جملة من تأليفك
Delete this word | احذف هذه الكلمة
Your dictionary is empty. | قاموسك فارغ.
Add the next new word you meet, with a sentence of your own. | أضف أول كلمة جديدة تصادفها، مع جملة من تأليفك.
Say the meaning and a sentence, then check. | قل المعنى وجملة، ثم تحقق.
Show the meaning | أظهر المعنى
I knew it | كنت أعرفها
Not yet | ليس بعد
You have not written a text yet. | لم تكتب نصاً بعد.
You have not handed in a text yet. | لم تسلّم نصاً بعد.
Open the writing lesson to begin. | افتح درس الكتابة لتبدأ.
Write a text | اكتب نصاً
Send to my teacher | أرسل إلى أستاذي
Exam preparation | الاستعداد للامتحان
National exam practice opens in 2nd Bac. | التدرب على الامتحان الوطني يبدأ في الثانية باكالوريا.
Practise each part alone, mix them, then take a full paper against the clock. | تدرّب على كل جزء وحده، ثم اجمعها، ثم أنجز امتحاناً كاملاً مع احتساب الوقت.
You have an exam in progress. | لديك امتحان لم ينتهِ.
Continue | تابع
How the paper is marked | كيف يُنقَّط الامتحان
This format comes from the 2014 exam specification. | هذه الصيغة مأخوذة من الإطار المرجعي لسنة 2014.
It is not confirmed yet. | لم يتم تأكيدها بعد.
1. One part at a time | 1. جزء واحد في كل مرة
Texts, evidence and reference words. | نصوص وأدلة وكلمات الإحالة.
Word formation and collocations. | اشتقاق الكلمات والمتلازمات.
Verb forms and rewriting. | صيغ الأفعال وإعادة الصياغة.
What each sentence expresses. | ما تعبّر عنه كل جملة.
Emails, articles and opinions. | رسائل ومقالات وآراء.
2. Mixed practice | 2. تمارين متنوعة
Mixed questions | أسئلة متنوعة
Different lessons and skills together. | دروس ومهارات مختلفة معاً.
3. Full practice papers | 3. امتحانات تجريبية كاملة
Your results | نتائجك
Practice paper 1: A garden on the roof | الامتحان التجريبي 1: حديقة على السطح
Original practice paper written for this app. | امتحان تجريبي أصلي كُتب لهذا التطبيق.
It is not an official paper. | ليس امتحاناً رسمياً.
The marks for each part follow the 2014 exam specification. | نقط كل جزء تتبع الإطار المرجعي لسنة 2014.
Start the exam? | هل تبدأ الامتحان؟
The clock starts now and does not stop. | يبدأ الوقت الآن ولا يتوقف.
Your answers are saved as you write. | تُحفظ أجوبتك أثناء الكتابة.
Hand in | سلّم
Hand in your exam? | هل تسلّم امتحانك؟
You cannot change your answers after this. | لا يمكنك تغيير أجوبتك بعد هذا.
Your mark out of 20 appears after that. | تظهر نقطتك على 20 بعد ذلك.
Language | اللغة
Vocabulary 4, Grammar 7, Functions 4 | المفردات 4، القواعد 7، الوظائف 4
Do not stop at new words. | لا تتوقف عند الكلمات الجديدة.
For true or false, always find the evidence. | في صحيح أو خطأ، ابحث دائماً عن الدليل.
“Only three books” suggests that three is not enough. | “Only three books” توحي بأن ثلاثة كتب لا تكفي.
Does every sentence have a subject and a verb? | هل في كل جملة فاعل وفعل؟
A. Choose the best title | أ. اختر أفضل عنوان
Choose the best title for the text. | اختر أفضل عنوان للنص.
B. True or false? Justify each answer from the text | ب. صحيح أم خطأ؟ علّل كل جواب من النص
True or false? Tap the sentence that justifies your answer. | صحيح أم خطأ؟ اضغط على الجملة التي تعلّل جوابك.
C. Complete the sentences with information from the text | ج. أكمل الجمل بمعلومات من النص
Complete with one word from the text. | أكمل بكلمة واحدة من النص.
D. Find words in the text that mean the same as | د. ابحث في النص عن كلمات لها نفس معنى
Find one word in the text. | ابحث عن كلمة واحدة في النص.
E. What do the words refer to? | هـ. على ماذا تعود الكلمات؟
A. Give the correct form of the words in brackets | أ. أعط الصيغة الصحيحة للكلمات بين قوسين
B. Choose the correct word | ب. اختر الكلمة الصحيحة
C. Put the verbs in brackets in the correct form | ج. ضع الأفعال بين قوسين في الصيغة الصحيحة
D. Rewrite the sentences | د. أعد كتابة الجمل
E. Choose the correct answer | هـ. اختر الجواب الصحيح
F. Match each sentence with what it expresses | و. صِل كل جملة بما تعبّر عنه
Match each sentence with what it expresses. | صِل كل جملة بما تعبّر عنه.
Task 1 | التمرين 1
Task 2 | التمرين 2
Read the text again | اقرأ النص مرة أخرى
Send it to your teacher. | أرسله إلى أستاذك.
Back to exam preparation | العودة إلى الاستعداد للامتحان
Waiting for your teacher | في انتظار أستاذك
No answer. | لا جواب.
Your answer: No answer. | لم تجب عن هذا السؤال.
Name | الاسم
Weekly goal (answers) | الهدف الأسبوعي (عدد الأجوبة)
Save changes | احفظ التغييرات
Changes saved. | تم حفظ التغييرات.
App | التطبيق
Repeat the starting test | أعد اختبار البداية
Arabic help | المساعدة بالعربية
Show Arabic in small letters under the English. | إظهار العربية بخط صغير تحت الإنجليزية.
Hide the Arabic | أخفِ العربية
Your information stays on this phone. | معلوماتك تبقى في هذا الهاتف.
My class | قسمي
Your results are sent when you have internet. | تُرسل نتائجك عند توفر الإنترنت.
Send my results now | أرسل نتائجي الآن
Leave this class | غادر هذا القسم
Join your class so that your teacher can follow your progress and help you. | انضم إلى قسمك ليتابع أستاذك تقدمك ويساعدك.
Keep your progress safe | احمِ تقدمك
If you lose this phone or remove the app, your progress is lost. | إذا ضاع الهاتف أو حذفت التطبيق، يضيع تقدمك.
Save a copy from time to time. | احفظ نسخة من حين لآخر.
Save a copy | احفظ نسخة
Bring back a copy | استرجع نسخة
Delete everything | احذف كل شيء
Class code from your teacher | رمز القسم من أستاذك
You need internet for this step. | تحتاج إلى الإنترنت في هذه الخطوة.
Write the class code. | اكتب رمز القسم.
First name only | الاسم الشخصي فقط
Your number in the class list | رقمك في لائحة القسم
Leave it empty if you don’t know it. | اتركه فارغاً إذا كنت لا تعرفه.
Your teacher will see | سيرى أستاذك
your first name, number, level and stream | اسمك الشخصي ورقمك ومستواك وشعبتك
your results, and the days you practise | نتائجك والأيام التي تتدرب فيها
the questions you find difficult | الأسئلة التي تجدها صعبة
Your texts and your dictionary stay on this phone. | نصوصك وقاموسك يبقيان في هذا الهاتف.
You can leave the class at any time, and your results are deleted from it. | يمكنك مغادرة القسم في أي وقت، وتُحذف نتائجك منه.
Join class | انضم إلى القسم
Leave class | غادر القسم
To change class, leave it first in Profile. | لتغيير القسم، غادره أولاً من صفحة حسابي.
Your results are deleted from the class. | تُحذف نتائجك من القسم.
Your results are sent. | تم إرسال نتائجك.
You left the class. | غادرت القسم.
Your progress is still on this phone. | تقدمك ما زال في هذا الهاتف.
This version of the app cannot join a class. | هذه النسخة لا يمكنها الانضمام إلى قسم.
Install it with the QR code. | ثبّت التطبيق برمز QR.
Write your first name. | اكتب اسمك الشخصي.
Write your number in the class list, from 1 to 99. | اكتب رقمك في لائحة القسم، من 1 إلى 99.
This class code does not work. | رمز القسم هذا لا يعمل.
Ask your teacher for a new one. | اطلب رمزاً جديداً من أستاذك.
This class is full. | هذا القسم ممتلئ.
Tell your teacher. | أخبر أستاذك.
Bring back a saved copy | استرجع نسخة محفوظة
This replaces the progress that is on this phone now. | هذا يعوّض التقدم الموجود الآن في الهاتف.
Choose the file you saved from this app. | اختر الملف الذي حفظته من هذا التطبيق.
Saved copy | النسخة المحفوظة
Bring it back | استرجعها
Choose the file first. | اختر الملف أولاً.
Your progress is back. | عاد تقدمك.
This file is not a saved copy from this app. | هذا الملف ليس نسخة محفوظة من هذا التطبيق.
Delete everything? | هل تحذف كل شيء؟
This deletes your name, answers, words and texts from this phone. | هذا يحذف اسمك وأجوبتك وكلماتك ونصوصك من الهاتف.
If you have internet, it also deletes your results from your class. | إذا كان لديك إنترنت، يحذف أيضاً نتائجك من القسم.
You cannot undo it. | لا يمكن التراجع عن ذلك.
Save a copy first if you want to keep them. | احفظ نسخة أولاً إذا أردت الاحتفاظ بها.
Write DELETE to confirm | اكتب DELETE للتأكيد
Write DELETE in capital letters. | اكتب DELETE بحروف كبيرة.
Delete | حذف
The app is already installed. | التطبيق مثبت من قبل.
Install on your phone | ثبّت التطبيق في هاتفك
Open this app in Chrome. | افتح هذا التطبيق في Chrome.
Tap the menu with three dots. | اضغط على القائمة ذات النقط الثلاث.
Tap “Install app” or “Add to Home screen”. | اضغط على "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".
Save | حفظ
Cancel | إلغاء
Close | إغلاق
You are offline | أنت غير متصل بالإنترنت
This page did not open | لم تُفتح هذه الصفحة
Try again | حاول مرة أخرى
Try again. | حاول مرة أخرى.
There is no connection. | لا يوجد اتصال.
Check your internet, then try again. | تحقق من الإنترنت، ثم حاول مرة أخرى.
This did not work. | لم ينجح هذا.
Try again in a moment. | حاول بعد قليل.
Something went wrong. | حدث خطأ.
Your phone could not save this. | لم يتمكن الهاتف من الحفظ.
Free some space, then try again. | أفرغ بعض المساحة، ثم حاول مرة أخرى.
The app is already open | التطبيق مفتوح من قبل
Write your name. | اكتب اسمك.
Choose your level. | اختر مستواك.
Choose your stream. | اختر شعبتك.
Your dictionary is full. | قاموسك ممتلئ.
Write a little more before you hand it in. | اكتب أكثر قليلاً قبل التسليم.
Fifteen words is the minimum. | الحد الأدنى خمس عشرة كلمة.
The time is over. | انتهى الوقت.
There are no exercises here yet. | لا توجد تمارين هنا بعد.
Try another activity. | جرّب نشاطاً آخر.
Go back | رجوع
You are out! | خرجت من الغرفة!
Well done | أحسنت
Good work | عمل جيد
The questions you missed will come back in your next practice. | الأسئلة التي أخطأت فيها ستعود في تدريبك القادم.
You answered every question correctly. | أجبت عن كل الأسئلة بشكل صحيح.
Look at these again | راجع هذه مرة أخرى
Practise again | تدرّب مرة أخرى
Finish | إنهاء
Stop | توقف
I don’t know | لا أعرف
Check | تحقق
Not yet. | ليس بعد.
Here is a hint. | إليك مساعدة.
Check again | تحقق مرة أخرى
Show me the answer | أظهر الجواب
The end | النهاية
Yes. | نعم.
You corrected it. | لقد صححته.
Correct | صحيح
Partly correct | صحيح جزئياً
Not correct | غير صحيح
Correct answer: | الجواب الصحيح:
Transcript: | النص المسموع:
You have mastered this objective. | تمكّنت من هذا الهدف.
A new star is complete. | اكتملت نجمة جديدة.
See my result | شاهد نتيجتي
Open the next door | افتح الباب التالي
Leave the room | غادر الغرفة
This part was already correct. | هذا الجزء كان صحيحاً.
Listen | استمع
Listen slowly | استمع ببطء
Accent | اللهجة
True | صحيح
False | خطأ
Show another clue | أظهر إشارة أخرى
Fewer clues give more points. | كلما قلّت الإشارات زادت النقط.
Tap the words in the right order. | اضغط على الكلمات بالترتيب الصحيح.
Tap the lines in the correct order. | اضغط على الجمل بالترتيب الصحيح.
Tap a line again to remove it. | اضغط على الجملة مرة أخرى لإزالتها.
Start again | ابدأ من جديد
Plan | الخطة
Text | النص
Writing Workshop | ورشة الكتابة
Check your text before you finish | راجع نصك قبل أن تنهي
Check your text before you hand it in | راجع نصك قبل تسليمه
I answered every part of the task. | أجبت عن كل أجزاء التمرين.
My ideas are in a clear order, with linking words. | أفكاري مرتبة بوضوح، مع أدوات الربط.
Every sentence has a subject and a verb. | في كل جملة فاعل وفعل.
I checked spelling, capital letters and punctuation. | راجعت الإملاء والحروف الكبيرة وعلامات الترقيم.
Save my text | احفظ نصي
Hand in my text | سلّم نصي
Sending | جارٍ الإرسال
Your text is saved | تم حفظ نصك
Your text is handed in | تم تسليم نصك
The app cannot mark a text by itself. | لا يستطيع التطبيق تنقيط النص وحده.
Send it to your teacher, or compare it with the points below. | أرسله إلى أستاذك، أو قارنه بالنقاط أسفله.
How your text is marked | كيف يُنقَّط نصك
Task achievement | إنجاز المطلوب
Organisation and coherence | التنظيم والترابط
Grammar accuracy | صحة القواعد
Vocabulary range and choice | تنوع المفردات واختيارها
Spelling and punctuation | الإملاء وعلامات الترقيم
Copied. | تم النسخ.
Paste it in a message to your teacher. | ألصقه في رسالة إلى أستاذك.
Copy your text | انسخ نصك
This phone cannot read text aloud. | هذا الهاتف لا يستطيع قراءة النص بصوت.
The sound did not play. | لم يشتغل الصوت.
Check that an English voice is installed on your phone. | تأكد من وجود صوت إنجليزي في هاتفك.
No connection. | لا يوجد اتصال.
Your answers will be saved when it returns. | ستُحفظ أجوبتك عند عودته.
Read the whole sentence again and look for the word that decides the answer. | اقرأ الجملة كاملة مرة أخرى وابحث عن الكلمة التي تحدد الجواب.
Check each verb and the words around it. | تحقق من كل فعل ومن الكلمات حوله.
Start with the pair you are most sure about. | ابدأ بالزوج الذي أنت متأكد منه أكثر.
Find the sentence that introduces the topic, then follow the linking words. | ابحث عن الجملة التي تقدّم الموضوع، ثم اتبع أدوات الربط.
Look for the same idea in other words, not for the same words. | ابحث عن الفكرة نفسها بكلمات أخرى، لا عن الكلمات نفسها.
Listen again at the slow speed and check the small words. | استمع ببطء مرة أخرى وانتبه إلى الكلمات الصغيرة.
You solved the problem and kept a good relationship. | حللت المشكلة وحافظت على علاقة جيدة.
The conversation ended badly. | انتهت المحادثة بشكل سيئ.
Try again with an apology. | حاول مرة أخرى مع اعتذار.
`;
const AR = new Map([...table(LESSON_AR), ...table(UI_AR)]), or = t => tr(t) || t;
// Counting in Arabic: one, two, a few (3 to 10), many.
const N = { answer: ['جواب واحد', 'جوابان', 'أجوبة', 'جواباً'], exercise: ['تمرين واحد', 'تمرينان', 'تمارين', 'تمريناً'], word: ['كلمة واحدة', 'كلمتان', 'كلمات', 'كلمة'], day: ['يوم واحد', 'يومان', 'أيام', 'يوماً'], point: ['نقطة واحدة', 'نقطتان', 'نقط', 'نقطة'], hour: ['ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'], minute: ['دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'], question: ['سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالاً'], mistake: ['خطأ واحد', 'خطآن', 'أخطاء', 'خطأً'] };
export const count = (n, w) => { const f = N[w]; n = +n; return n === 1 ? f[0] : n === 2 ? f[1] : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? f[2] : f[3]}`; };
const PATTERNS = [
  [/^Word: (\(.+\))$/, (_, w) => `الكلمة: ${w}`], [/^Verb: (\(.+\))$/, (_, v) => `الفعل: ${v}`],
  [/^Good (morning|afternoon|evening), (.+)$/, (_, p, n) => `${p === 'morning' ? 'صباح الخير' : 'مساء الخير'} ${n}`],
  [/^Your next step: (.+?)\. ((?:You missed|Your last|\d+ of|It is time|A new).+)$/, (_, t, w) => `خطوتك التالية: ${or(t)}. ${tr(w) || ''}`],
  [/^(\d+) of (\d+) exercises done\.$/, (_, a, b) => `أنجزت ${a} من ${b} من التمارين.`],
  [/^(\d+) of (\d+) done$/, (_, a, b) => `أنجزت ${a} من ${b}`],
  [/^(\d+) of (\d+) stars? complete\.$/, (_, a, b) => `اكتملت ${a} من ${b} نجمة.`],
  [/^Each star is one objective\.$/, () => 'كل نجمة تمثل هدفاً.'], [/^Tap one to practise it\.$/, () => 'اضغط على نجمة لتتدرب على هدفها.'],
  [/^(\d+) of (\d+) answers$/, (_, a, b) => `${a} من ${b} جواباً`],
  [/^(\d+) exercises?$/, (_, n) => count(n, 'exercise')], [/^(\d+) words? to review$/, (_, n) => `${count(n, 'word')} للمراجعة`], [/^Review (\d+) words?$/, (_, n) => `راجع ${count(n, 'word')}`],
  [/^(1st|2nd) Bac, (.+)$/, (_, l, s) => `${tr(l + ' Bac')}، ${or(s)}`],
  [/^The textbook units for (1st|2nd) Bac are not in the app yet\.$/, (_, l) => `وحدات الكتاب المدرسي لمستوى ${tr(l + ' Bac')} غير موجودة في التطبيق بعد.`],
  [/^Last check: (\d+)%\.$/, (_, n) => `آخر اختبار: ${n}%.`], [/^(\d+)% correct(?:, (\d+) XP earned)?$/, (_, n, x) => `${n}% صحيح${x ? `، ربحت ${x} نقطة خبرة` : ''}`],
  [/^Level (\d+)\.$/, (_, n) => `المستوى ${n}.`], [/^(\d+) XP\.$/, (_, n) => `${n} نقطة خبرة.`], [/^(\d+) XP to the next level\.$/, (_, n) => `${n} نقطة خبرة للمستوى التالي.`], [/^You earned (\d+) XP\.$/, (_, n) => `ربحت ${n} نقطة خبرة.`],
  [/^(\d+) days? in a row\.$/, (_, n) => `${count(n, 'day')} على التوالي.`], [/^(\d+) answers? this week\.$/, (_, n) => `${count(n, 'answer')} هذا الأسبوع.`],
  [/^(.+): (\d+) of (\d+)$/, (_, t, a, b) => tr(t) && `${tr(t)}: ${a} من ${b}`],
  [/^(\d+) finished, (\d+) to revise, (\d+) started\.$/, (_, a, b, c) => `${a} مكتملة، ${b} للمراجعة، ${c} قيد الإنجاز.`],
  [/^Total (\d+), which is then changed to a mark out of 20\.$/, (_, n) => `المجموع ${n}، ثم يُحوَّل إلى نقطة على 20.`], [/^Time for your stream: (.+)\.$/, (_, t) => `المدة لشعبتك: ${time(t)}.`], [/^You have (\d+ (?:hours?|minutes?))\.$/, (_, t) => `لديك ${time(t)}.`],
  [/^(\d+) questions? without an answer\.$/, (_, n) => `${count(n, 'question')} بدون جواب.`],
  [/^The app cannot mark your writing \((\d+) points\)\.$/, (_, n) => `لا يستطيع التطبيق تنقيط كتابتك (${count(n, 'point')}).`], [/^Not marked, (\d+) points$/, (_, n) => `غير منقّط، ${count(n, 'point')}`],
  [/^(\d+) out of (\d+) points\.$/, (_, a, b) => `${a} من ${b} نقطة.`], [/^(.+): 4 points$/, (_, t) => tr(t) && `${tr(t)}: 4 نقط`], [/^Your answer: /, () => 'هذا جوابك'],
  [/^(\d+) words?\. Write between (\d+) and (\d+) words\.$/, (_, n, a, b) => `${+n ? count(n, 'word') : '0 كلمة'}. اكتب ما بين ${a} و${b} كلمة.`],
  [/^There (?:is|are) (\d+) mistakes?\.$/, (_, n) => `يوجد ${count(n, 'mistake')}.`], [/^Begin with: /, () => 'ابدأ بهذه الكلمات'],
  [/^The answer has (\d+) words? and begins with “(.)”\.$/, (_, n, c) => `الجواب من ${count(n, 'word')} ويبدأ بحرف “${c}”.`], [/^The correct sentence begins with “(.+)”\.$/, (_, t) => `الجملة الصحيحة تبدأ بـ “${t}”.`],
  [/^You are (?:already )?in (.+?)\.$/, (_, c) => `أنت في ${c}.`], [/^Your class: (.+)$/, (_, c) => `قسمك: ${c}`], [/^Last sent: not yet\.$/, () => 'آخر إرسال: ليس بعد.'], [/^Last sent: (.+)\.$/, (_, t) => `آخر إرسال: ${t}.`],
  [/^Join (.+)$/, (_, c) => `انضم إلى ${c}`], [/^Leave (.+)\?$/, (_, c) => `هل تغادر ${c}؟`], [/^You joined (.+)\.$/, (_, c) => `انضممت إلى ${c}.`], [/^You are no longer in (.+?)\.$/, (_, c) => `لم تعد في ${c}.`], [/^You are already in (.+?)\.$/, (_, c) => `أنت من قبل في ${c}.`],
  [/^Put the verb in the correct form: (\(.+?\))\.(?: (.+))?$/, (_, v, r) => `ضع الفعل في الصيغة الصحيحة: ${v}.${r ? ' ' + (tr(r) || '') : ''}`], [/^Put the verb in the correct passive form: (\(.+?\))\.$/, (_, v) => `ضع الفعل في صيغة المبني للمجهول: ${v}.`], [/^Give the correct form of the word: (\(.+?\))\.$/, (_, v) => `أعط الصيغة الصحيحة للكلمة: ${v}.`],
  [/^The object “(.+)” becomes the subject\. Use (.+?) \+ the past participle “(.+?)”\. The tense/, (_, o, a, p) => `المفعول به “${o}” يصبح في أول الجملة. استعمل ${a} مع التصريف الثالث “${p}”. زمن be هو زمن الفعل الأصلي.`],
  [/^After a past reporting verb, .+?: “(.+?)” becomes “(.+?)”\. The pronoun changes from I to (\w+)\.$/, (_, a, b, p) => `بعد فعل نقل في الماضي، يرجع الفعل خطوة إلى الماضي: “${a}” تصبح “${b}”. ويتغير الضمير من I إلى ${p}.`],
  [/^This is an imaginary past \(type 3\).+: “(.+?)”\.$/, (_, a) => `هذا ماضٍ متخيَّل (النوع 3): if + had + التصريف الثالث، ثم would have + التصريف الثالث: “${a}”.`],
  [/^This is an imaginary present \(type 2\).+So “(.+?)” becomes “(.+?)”\.$/, (_, a, b) => `هذا حاضر متخيَّل (النوع 2): if + الماضي البسيط، ثم would + الفعل المجرد. إذن “${a}” تصبح “${b}”.`],
  [/^“(.+?)” is followed by the -ing form: (.+)\.$/, (_, v, g) => `بعد “${v}” نستعمل صيغة ing: ${g}.`], [/^“(.+?)” is followed by to \+ verb: (.+)\.$/, (_, v, g) => `بعد “${v}” نستعمل to + الفعل: ${g}.`],
];
const time = t => { const [n, w] = t.split(' '); return count(n, w.replace(/s$/, '')); };
const clean = t => t.replace(/\s+/g, ' ').trim();
const one = t => { if (AR.has(t)) return AR.get(t); for (const [re, f] of PATTERNS) { const m = t.match(re); if (m) { const r = f(...m); if (r) return r; } } return null; };
// A paragraph is translated when every sentence in it is known. Longer known passages win over single sentences.
export function tr(text) {
  const t = clean(text); if (!/[a-z]/i.test(t)) return null; const parts = t.split(/(?<=[.!?…])\s+(?=[A-Z“\d-])/), out = [];
  for (let i = 0; i < parts.length;) { let r = null, k = parts.length; for (; k > i; k--) if ((r = one(parts.slice(i, k).join(' ')))) break; if (!r) return null; out.push(r); i = k; }
  return out.join(' ');
}

const SKIP = '.ar,.ar2,.opts,.passage,.sent,.slot,.chips,.pairs,.chat,.exam,.code,.timer,.xp,.sr,.ex,.brand,pre,textarea,input,svg,script,style,q,s,[data-noar]', INLINE = /^(STRONG|B|EM|SPAN|SMALL|BR|I|A|S)$/;
const textOf = n => n.nodeType === 3 ? n.data : n.nodeType !== 1 || n.classList.contains('ar2') ? '' : n.tagName === 'BR' ? ' ' : [...n.childNodes].map(textOf).join('');
// English words inside an Arabic line keep their own direction, so that quotes and brackets stay in place.
const LATIN = /(“[^“”؀-ۿ]*[A-Za-z][^“”؀-ۿ]*”|\([^()؀-ۿ]*[A-Za-z][^()؀-ۿ]*\)|-?[A-Za-z](?:[^“”()؀-ۿ]*[A-Za-z])?)/;
const small = t => { const s = document.createElement('span'); s.className = 'ar2'; s.lang = 'ar'; s.dir = 'rtl'; t.split(LATIN).forEach((x, i) => { if (i % 2) { const b = document.createElement('bdi'); b.dir = 'ltr'; b.textContent = x; s.append(b); } else s.append(x); }); return s; };
const simple = e => [...e.childNodes].every(c => c.nodeType !== 1 || c.classList.contains('ar2') || (INLINE.test(c.tagName) && getComputedStyle(c).display === 'inline' && simple(c)));
export const arabicOn = () => localStorageGet('arabic') !== 'off' && (!S.user || S.user.role === 'student');
export function dress(e) {
  if (e.nodeType !== 1 || e.matches(SKIP)) return;
  if (e.tagName === 'OPTION') return e.parentElement?.closest('select') ? dress(e.closest('select')) : undefined;
  if (e.tagName === 'SELECT') { if (/^(level|stream)$/.test(e.name)) for (const o of e.options) { const t = AR.get(o.textContent); if (t) o.textContent += ` – ${t}`; } return; }
  if (simple(e) && !e.querySelector(SKIP.replace('.ar2,', ''))) { const t = tr(textOf(e)); if (t) { if (e.lastElementChild?.className !== 'ar2') e.append(small(t)); return; } }
  for (const c of [...e.childNodes]) {
    if (c.nodeType === 1) dress(c);
    else if (c.nodeType === 3 && c.data.trim() && c.nextSibling?.className !== 'ar2') { const t = tr(c.data); if (t) c.after(small(t)); }
  }
}
export function startArabic() {
  new MutationObserver(list => { if (!arabicOn()) return; for (const m of list) for (const n of m.addedNodes) { if (!n.isConnected || n.className === 'ar2') continue; const e = n.nodeType === 3 ? n.parentElement : n; if (e && !e.closest(SKIP)) dress(e); } }).observe(document.body, { childList: true, subtree: true });
}
export const setArabic = on => { localStorageSet('arabic', on ? null : 'off'); if (!on) document.querySelectorAll('.ar2').forEach(e => e.remove()); };
