// One new word, one saying and one fact each day, stored in the app so that they work without internet. Every student sees the same ones on the same day.
// General English, not part of the programme. Written for this app. Quotations and facts were looked up in January 2027; the sources are in docs/daily-sources.md. The teacher should review the lists.
// word | kind | meaning | example | Arabic
const W = `
achieve | verb | to succeed in doing something after hard work | She achieved her dream of becoming a pilot. | يحقّق
aware | adjective | knowing that something exists or is important | Are you aware of the dangers of smoking? | واعٍ، مدرك
brave | adjective | ready to do something dangerous or difficult | The brave girl told the truth. | شجاع
challenge | noun | something new and difficult that tests you | Speaking in public is a real challenge for me. | تحدٍّ
commitment | noun | a promise to work hard on something | His commitment to the club never changed. | التزام
confident | adjective | sure that you can do something well | I feel confident before the exam. | واثق من نفسه
curious | adjective | wanting to know or learn more | Curious students ask good questions. | فضولي
deadline | noun | the last day or hour to finish something | The deadline for the project is Friday. | آخر أجل
diversity | noun | many different types of people or things together | Our country is proud of its diversity. | تنوّع
effort | noun | the energy you use to do something | You can improve with a little effort every day. | مجهود
empower | verb | to give someone the power to act for themselves | Education empowers young people. | يمكّن
encourage | verb | to give someone hope or confidence | My parents encourage me to read. | يشجّع
environment | noun | the air, water and land around us | Plastic bags harm the environment. | بيئة
equality | noun | having the same rights and chances | They work for equality between men and women. | مساواة
fair | adjective | treating everyone in the right way | It is not fair to blame him alone. | عادل، منصف
generous | adjective | happy to give more than people expect | Our neighbours are generous with their time. | كريم
goal | noun | something you want to reach | My goal is to speak English well. | هدف
grateful | adjective | wanting to say thank you | I am grateful for your help. | ممتنّ
habit | noun | something you do often, almost without thinking | Reading before bed is a good habit. | عادة
honest | adjective | telling the truth | To be honest, I forgot my homework. | صادق
improve | verb | to become or make better | Your writing has improved a lot. | يتحسّن، يحسّن
independent | adjective | able to do things without help | She wants to be independent and earn her own money. | مستقل
influence | noun | the power to change how people think or act | Friends have a big influence on teenagers. | تأثير
inspire | verb | to make someone want to do something good | Her story inspired the whole class. | يلهم
journey | noun | a trip from one place to another | The journey to Tangier took five hours. | رحلة
knowledge | noun | what you know and understand | Travel gives you knowledge that books cannot. | معرفة
lack | noun | not having enough of something | Lack of sleep makes it hard to learn. | نقص، قلّة
loyal | adjective | always supporting a friend, a team or a country | He is a loyal supporter of his team. | وفيّ
manage | verb | to succeed in doing something difficult | We managed to catch the last bus. | يتمكّن من
memory | noun | something you remember, or the power to remember | I have a happy memory of that summer. | ذكرى، ذاكرة
neglect | verb | to give too little care to someone or something | Do not neglect your health. | يُهمل
opportunity | noun | a chance to do something | The scholarship is a great opportunity. | فرصة
overcome | verb | to win against a problem or a fear | He overcame his fear of water. | يتغلّب على
patient | adjective | able to wait without getting angry | A good teacher is patient. | صبور
polite | adjective | behaving with respect for others | It is polite to say “please”. | مهذّب
prevent | verb | to stop something before it happens | Clean hands prevent many diseases. | يمنع، يقي من
progress | noun | movement towards something better | You are making good progress. | تقدّم
proud | adjective | pleased with something you or your family did | My parents were proud of my results. | فخور
purpose | noun | the reason for doing something | What is the purpose of this meeting? | غاية، هدف
reliable | adjective | that you can trust or depend on | We need a reliable car for the trip. | موثوق، يُعتمد عليه
remind | verb | to help someone remember | Please remind me to call the doctor. | يذكّر
respect | noun | the feeling that someone is important and deserves care | Respect for old people is part of our culture. | احترام
responsible | adjective | having a duty to take care of something | You are responsible for your choices. | مسؤول
reward | noun | something good you get for your work | The prize was a reward for years of study. | مكافأة
share | verb | to use or have something together with others | We share our meals during Ramadan. | يتقاسم
skill | noun | the ability to do something well | Cooking is a useful skill. | مهارة
solve | verb | to find the answer to a problem | Shouting does not solve problems. | يحلّ
stranger | noun | a person you do not know | Never give your address to a stranger. | شخص غريب
struggle | verb | to try very hard because something is difficult | Many families struggle to pay the rent. | يكافح، يعاني
support | noun | help that you give to someone | I passed thanks to the support of my friends. | دعم، مساندة
talented | adjective | naturally good at something | The school has many talented musicians. | موهوب
threat | noun | something that could cause harm | Pollution is a threat to sea life. | تهديد
tradition | noun | a custom that a group has kept for a long time | Sharing mint tea is an old tradition. | تقليد
trust | verb | to believe that someone is honest and good | I trust my sister with all my secrets. | يثق بـ
unite | verb | to join together for one goal | Sport can unite people from different countries. | يوحّد، يتّحد
useful | adjective | helping you to do something | This dictionary is very useful. | مفيد
value | noun | an idea about what is right and important | Honesty is a value we learn at home. | قيمة
volunteer | noun | a person who works for free to help others | The volunteers cleaned the beach. | متطوّع
waste | verb | to use more of something than you need | Do not waste water. | يبذّر
wisdom | noun | good judgement that comes from experience | My grandmother is full of wisdom. | حكمة
`;
// kind | words | meaning or source | Arabic
const S = `
Proverb | Actions speak louder than words. | What you do is more important than what you say. | الأفعال أبلغ من الأقوال.
Idiom | a piece of cake | something very easy | شيء سهل جداً
Quote | Education is the most powerful weapon we can use to change the world. | Nelson Mandela, Johannesburg, 2003 | التعليم أقوى سلاح يمكننا استعماله لتغيير العالم.
Proverb | Practice makes perfect. | If you do something many times, you become very good at it. | الممارسة طريق الإتقان.
Idiom | to break the ice | to say or do something that helps shy people start talking | يكسر حاجز الصمت
Proverb | Better late than never. | It is better to do something late than not to do it at all. | أن تصل متأخراً خير من ألا تصل أبداً.
Idiom | once in a blue moon | very rarely | نادراً جداً
Proverb | Where there is a will, there is a way. | If you really want to do something, you will find how to do it. | حيث توجد الإرادة توجد الطريقة.
Quote | One child, one teacher, one pen and one book can change the world. | Malala Yousafzai, United Nations, 2013 | طفل واحد ومعلم واحد وقلم واحد وكتاب واحد يمكنهم تغيير العالم.
Idiom | to hit the books | to study hard | يجتهد في الدراسة
Proverb | Don’t judge a book by its cover. | Do not decide what someone is like only from how they look. | لا تحكم على الناس من مظهرهم.
Idiom | to be on the same page | to agree about something | يتّفقون في الرأي
Proverb | The early bird catches the worm. | The person who starts early has the best chance. | من بكّر فاز.
Idiom | to cost an arm and a leg | to be very expensive | يكلّف ثمناً باهظاً
Quote | Injustice anywhere is a threat to justice everywhere. | Martin Luther King Jr., Letter from Birmingham Jail, 1963 | الظلم في أي مكان تهديد للعدل في كل مكان.
Proverb | Two heads are better than one. | Two people can solve a problem better than one person alone. | رأيان خير من رأي واحد.
Idiom | to be under the weather | to feel a little ill | يشعر بتوعّك
Proverb | Rome was not built in a day. | Important work needs time. | الأعمال العظيمة تحتاج إلى وقت.
Idiom | to keep an eye on something | to watch something carefully | يراقب شيئاً بعناية
Proverb | A friend in need is a friend indeed. | A real friend helps you when you have a problem. | الصديق وقت الضيق.
Quote | To err is human; to forgive, divine. | Alexander Pope, An Essay on Criticism, 1711 | الخطأ من طبع البشر، والعفو من شيم الكرام.
Idiom | to let the cat out of the bag | to tell a secret by mistake | يفشي سرّاً دون قصد
Proverb | Look before you leap. | Think about the dangers before you act. | فكّر قبل أن تقفز.
Idiom | to see eye to eye | to agree completely with someone | يتّفق تماماً مع شخص ما
Proverb | Prevention is better than cure. | It is easier to stop a problem than to repair it. | الوقاية خير من العلاج.
Idiom | to call it a day | to stop working for today | ينهي عمله لهذا اليوم
Quote | The only thing we have to fear is fear itself. | Franklin D. Roosevelt, first speech as president, 1933 | الشيء الوحيد الذي يجب أن نخاف منه هو الخوف نفسه.
Proverb | Don’t put off until tomorrow what you can do today. | Do your work now, not later. | لا تؤجّل عمل اليوم إلى الغد.
Idiom | to get cold feet | to become too nervous to do something you planned | يتراجع خوفاً في آخر لحظة
Proverb | Knowledge is power. | The more you know, the more you can do. | المعرفة قوة.
Idiom | to kill two birds with one stone | to do two things with one action | يصيب عصفورين بحجر واحد
Proverb | Every cloud has a silver lining. | There is something good in every bad situation. | في كل محنة منحة.
Quote | All the world’s a stage. | William Shakespeare, As You Like It | الدنيا كلها مسرح.
Idiom | to learn something by heart | to learn something so that you can say it without reading | يحفظ عن ظهر قلب
Proverb | Haste makes waste. | When you do things too quickly, you make mistakes. | في العجلة الندامة.
Idiom | to be all ears | to listen with great attention | كلّه آذان صاغية
Proverb | Honesty is the best policy. | It is always better to tell the truth. | الصدق منجاة.
Idiom | to turn over a new leaf | to start behaving in a better way | يفتح صفحة جديدة
Quote | Ask not what your country can do for you – ask what you can do for your country. | John F. Kennedy, first speech as president, 1961 | لا تسأل عمّا يمكن أن يقدّمه لك وطنك، بل اسأل عمّا يمكنك أن تقدّمه لوطنك.
Proverb | Many hands make light work. | A job is easy when many people help. | العمل يسهل حين تكثر الأيدي.
Idiom | to burn the midnight oil | to study or work late at night | يسهر في الدراسة أو العمل
Proverb | When in Rome, do as the Romans do. | Follow the customs of the place you visit. | في بلد الناس، افعل كما يفعل أهله.
Idiom | to give someone a hand | to help someone | يمدّ يد المساعدة
Proverb | All that glitters is not gold. | Something beautiful is not always valuable. | ليس كل ما يلمع ذهباً.
Quote | If I have seen further, it is by standing on the shoulders of giants. | Isaac Newton, in a letter to Robert Hooke (modern spelling) | إن كنت قد رأيت أبعد من غيري فلأنني وقفت على أكتاف العمالقة.
Idiom | to be in hot water | to be in trouble | في ورطة
Proverb | You reap what you sow. | What happens to you is the result of what you do. | كما تزرع تحصد.
Idiom | to go the extra mile | to do more than people expect | يبذل جهداً إضافياً
Proverb | It is never too late to learn. | You can learn at any age. | لا يفوت أوان التعلّم أبداً.
Idiom | to think outside the box | to find new and creative ideas | يفكّر بطريقة مبتكرة
Quote | Better three hours too soon than a minute too late. | William Shakespeare, The Merry Wives of Windsor | أن تسبق بثلاث ساعات خير من أن تتأخر دقيقة.
Proverb | Slow and steady wins the race. | Regular work brings better results than quick work. | من سار على مهل وبثبات وصل.
Idiom | to have your head in the clouds | to dream and not pay attention | شارد الذهن
Proverb | There is no place like home. | Home is the best place of all. | لا مكان يشبه البيت.
`;
// fact | Arabic
const F = `
The words “sugar”, “cotton” and “algebra” came into English from Arabic, often through other languages. | دخلت كلمات sugar و cotton و algebra إلى الإنجليزية من العربية، غالباً عبر لغات أخرى.
A tangerine is named after the Moroccan city of Tangier, because the fruit was sent to Britain from there. | سُمّيت فاكهة tangerine على اسم مدينة طنجة، لأنها كانت تُشحن منها إلى بريطانيا.
The English word “zero” comes from the Arabic word “sifr”. | كلمة zero الإنجليزية أصلها الكلمة العربية «صفر».
Morocco recognised the United States in 1777. It was the first country to do so. | اعترف المغرب بالولايات المتحدة سنة 1777، وكان أول بلد يفعل ذلك.
Most people who speak English learned it as a second language, just like you. About 1.1 billion people do this, and about 370 million speak it from birth. | معظم المتحدثين بالإنجليزية تعلّموها لغةً ثانية مثلك تماماً: حوالي 1.1 مليار شخص، مقابل حوالي 370 مليوناً يتحدثونها منذ الولادة.
“The quick brown fox jumps over the lazy dog” uses every letter of the English alphabet. | هذه الجملة تحتوي على كل حروف الأبجدية الإنجليزية.
Big Ben is the name of the bell, not the tower. The tower is called the Elizabeth Tower. | «بيغ بن» هو اسم الجرس وليس البرج. اسم البرج هو برج إليزابيث.
British people drink about 100 million cups of tea every day. | يشرب البريطانيون حوالي 100 مليون كوب شاي كل يوم.
“OK” began as a joke. In 1839, a Boston newspaper used it for “oll korrect”, a funny spelling of “all correct”. | بدأت كلمة OK كمزحة: سنة 1839 استعملتها جريدة في بوسطن اختصاراً لعبارة all correct مكتوبة بأخطاء مضحكة.
The United Kingdom has four parts: England, Scotland, Wales and Northern Ireland. | تتكوّن المملكة المتحدة من أربعة أجزاء: إنجلترا واسكتلندا وويلز وأيرلندا الشمالية.
Wednesday is named after Woden, and Thursday after Thor, two old gods of northern Europe. | سُمّي الأربعاء على اسم Woden والخميس على اسم Thor، وهما من آلهة شمال أوروبا القديمة.
The word “goodbye” is a short form of “God be with ye”. “Ye” is an old word for “you”. | كلمة goodbye اختصار لعبارة God be with ye، أي «الله معك». و ye كلمة قديمة تعني you.
In Britain, people drive on the left side of the road. | في بريطانيا يقود الناس سياراتهم على يسار الطريق.
The first English dictionary with only English words was printed in 1604. It explained about 2,500 words. | طُبع أول قاموس مخصّص للكلمات الإنجليزية وحدها سنة 1604، وكان يشرح حوالي 2500 كلمة.
In 1893, New Zealand became the first country to give women the right to vote in national elections. | سنة 1893 أصبحت نيوزيلندا أول بلد يمنح النساء حق التصويت في الانتخابات الوطنية.
The London Underground opened in 1863. It is the oldest underground railway in the world. | افتُتح مترو لندن سنة 1863، وهو أقدم مترو في العالم.
“Queue” is pronounced exactly like its first letter: Q. The other four letters are silent. | تُنطق كلمة queue تماماً مثل حرفها الأول Q، والحروف الأربعة الأخرى لا تُنطق.
The letters of “almost” are in alphabetical order. | حروف كلمة almost مرتّبة ترتيباً أبجدياً.
“Rhythm” has no a, e, i, o or u. | لا تحتوي كلمة rhythm على أي من الحروف a و e و i و o و u.
British people say “lift”, “flat” and “holiday”. Americans say “elevator”, “apartment” and “vacation”. | يقول البريطانيون lift و flat و holiday، ويقول الأمريكيون elevator و apartment و vacation.
The word “alphabet” comes from “alpha” and “beta”, the first two letters of the Greek alphabet. | كلمة alphabet مأخوذة من alpha و beta، أول حرفين في الأبجدية اليونانية.
The American flag has 50 stars, one for each state, and 13 stripes, one for each of the first 13 colonies. | في العلم الأمريكي 50 نجمة، واحدة لكل ولاية، و13 خطاً بعدد المستعمرات الأولى.
Canada has two official languages: English and French. | لكندا لغتان رسميتان: الإنجليزية والفرنسية.
William Shakespeare was born in Stratford-upon-Avon in 1564. People still act in his plays all over the world. | وُلد وليام شكسبير في ستراتفورد سنة 1564، وما زالت مسرحياته تُعرض في كل أنحاء العالم.
After 1066, many French words came into English. The animal kept its old English name, “cow”, but its meat took a French name, “beef”. | بعد سنة 1066 دخلت كلمات فرنسية كثيرة إلى الإنجليزية. احتفظ الحيوان باسمه الإنجليزي القديم cow، وأخذ لحمه اسماً فرنسياً هو beef.
The “k” in “knife” was pronounced hundreds of years ago. The spelling stayed, but the sound disappeared. | كان حرف k في knife يُنطق قبل مئات السنين. بقيت الكتابة واختفى الصوت.
The word “robot” comes from a Czech play first performed in 1921. It is based on “robota”, a Czech word for forced work. | كلمة robot مأخوذة من مسرحية تشيكية عُرضت أول مرة سنة 1921، وأصلها كلمة robota التشيكية التي تعني العمل القسري.
Tim Berners-Lee, a British scientist, invented the World Wide Web in 1989. | اخترع العالم البريطاني تيم بيرنرز لي شبكة الويب سنة 1989.
Hundreds of years ago, “nice” meant “foolish”. Words can change their meaning completely. | قبل مئات السنين كانت كلمة nice تعني «أحمق». قد يتغيّر معنى الكلمات تماماً.
“Checkmate” comes from the words “shah mat” in Persian and Arabic, often explained as “the king is dead”. | كلمة checkmate أصلها «شاه مات» من الفارسية والعربية، وتُفسَّر غالباً بأنها «مات الملك».
July is named after Julius Caesar, and August after the emperor Augustus. | سُمّي شهر July على اسم يوليوس قيصر، و August على اسم الإمبراطور أغسطس.
English has more than one plural for some animals: one mouse, two mice, but one sheep, two sheep. | لبعض الحيوانات جمع غير عادي في الإنجليزية: one mouse, two mice لكن one sheep, two sheep.
Queen Elizabeth II was queen for 70 years, from 1952 to 2022. No other British king or queen ruled for so long. | حكمت الملكة إليزابيث الثانية 70 سنة، من 1952 إلى 2022، ولم يحكم أي ملك بريطاني آخر هذه المدة.
E is the most common letter in English. Look at this sentence and count. | حرف E هو الأكثر استعمالاً في الإنجليزية. انظر إلى الجملة الإنجليزية وعُدّ.
`;
const rows = s => s.trim().split('\n').map(l => l.split(' | '));
export const WORDS = rows(W).map(([word, kind, meaning, example, ar]) => ({ word, kind, meaning, example, ar })), SAYINGS = rows(S).map(([kind, text, note, ar]) => ({ kind, text, note, ar })), FACTS = rows(F).map(([text, ar]) => ({ text, ar }));
// day: '2027-01-02'
export const today = day => { const n = Math.round(Date.parse(day + 'T00:00:00Z') / 86400000), at = l => l[((n % l.length) + l.length) % l.length]; return { word: at(WORDS), saying: at(SAYINGS), fact: at(FACTS) }; };
