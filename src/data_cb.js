/* ============================================================ FUNDAMENTALS OF CONSUMER BEHAVIOR DATA (Prof. Dr. Franziska Krause, Fall Term 2026) ============================================================ */
// Plain text (no KaTeX: never use the dollar sign, write USD). Summary markup: "- " bullets, "Term :: Description" vocab rows, "=> A (desc) → B" flows, **bold**.
// Topics: lectures (kind 'lec', id cb-N) and the assigned readings (kind 'read', id cb-rN = reading for lecture session N).
// Readings are exam-relevant ("Readings & company presentations are relevant and will be included in the exam").
// New lecture slides: add a topic cb-N, its areas to CB_AREAS, items to CB_MC / CB_OPEN and set `topic` in CB_SESSIONS.
const PLAN_EXAM_CB = new Date(2026,11,16); // written exam 16.12.2026 (slot 13:30–16:00, shared with Basic Principles of Marketing)

const CB_SESSIONS = [
  {n:1, date:'Mon 19 Oct', title:'LS 1 · Consumer Decision Making 1', topic:'cb-1'},
  {n:2, date:'21–23 Oct', title:'Experiment part I on campus (no class) — Burg, Room Bangalore; part II online 2–15 Nov'},
  {n:3, date:'Mon 26 Oct', title:'LS 2 · Irrational Decision Making 2, Personas & Customer Journeys', topic:'cb-2', reading:'cb-r2'},
  {n:4, date:'Fri 30 Oct', title:'LS 3 · Perception & Sensory Marketing', topic:'cb-3', reading:'cb-r3'},
  {n:5, date:'Wed 4 Nov', title:'LS 4 · Marketing Analytics', topic:'cb-4', reading:'cb-r4'},
  {n:'6+7', date:'Tue 10 Nov', title:'Guest talk: "The Power of A and B testing" — Florian Knieß, co-founder & CRO/CMO, Aybee · ONLINE ONLY (moved 4 Nov), about 2–2.5 h, cameras on, QR code + student number for the points; link comes Mon/Tue'},
  {n:8, date:'Wed 11 Nov', title:'LS 5 · Consumer Learning', topic:'cb-5', reading:'cb-r5'},
  {n:9, date:'Tue 17 Nov', title:'Guest talk: "The Case of Gaming: Using Customer Data to Define Strategy" — Hendrik Walter, Andreas Teller, Matthias Mück, OC&C (Schloss Forum)'},
  {n:10, date:'Wed 18 Nov', title:'LS 6 · Affect, Attitudes & Motivation', topic:'cb-6', reading:'cb-r6'},
  {n:'11+12', date:'Mon 23 Nov', title:'Guest talk: "The Impact of Technology & AI on Consumer Behavior" — Dr. Philip Bradonjic, Oracle (Schloss Forum)', topic:'cb-g3'},
  {n:13, date:'Wed 2 Dec', title:'LS 7 · Intersection of Technology & Consumer Choice', reading:'cb-r7'},
  {n:14, date:'Tue 8 Dec', title:'LS 8 · Exam prep & Q&A session (sample questions, what is not in the exam)', topic:'cb-8'},
  {n:15, date:'Wed 16 Dec', title:'WRITTEN EXAM'}
];

const CB_AREAS = [
  {id:'why', lec:'cb-1', label:'Influences, segmentation & why CB matters'},
  {id:'types', lec:'cb-1', label:'Types of decision making'},
  {id:'heur', lec:'cb-1', label:'Heuristics (habitual shortcuts)'},
  {id:'bias', lec:'cb-1', label:'Biases'},
  {id:'illu', lec:'cb-2', label:'Cognitive illusions & defaults'},
  {id:'choice', lec:'cb-2', label:'Hyperchoice & asymmetric dominance'},
  {id:'cj', lec:'cb-2', label:'Customer journey & CJD'},
  {id:'pers', lec:'cb-2', label:'Personas & synthetic personas'},
  {id:'mra', lec:'cb-4', label:'Marketing research & research types'},
  {id:'caus', lec:'cb-4', label:'Correlation vs causation'},
  {id:'abx', lec:'cb-4', label:'Experiments & A/B test design'},
  {id:'irr', lec:'cb-r2', label:'Beliefs, goals & pressures'},
  {id:'sens', lec:'cb-r3', label:'Sensory marketing'},
  {id:'ab', lec:'cb-r4', label:'A/B tests & targeting'},
  {id:'star', lec:'cb-r5', label:'Loyalty & learning (Starbucks)'},
  {id:'emo', lec:'cb-r6', label:'Emotional motivators'},
  {id:'ai', lec:'cb-r7', label:'AI vs human recommendations'},
  {id:'perc', lec:'cb-3', label:'Perception: sensation & three stages'},
  {id:'senses', lec:'cb-3', label:'Sight, smell, touch, sound'},
  {id:'multi', lec:'cb-3', label:'Multi-sensory, Lambda hypothesis & thresholds'},
  {id:'dig', lec:'cb-4', label:'Analytics types, data & digital analytics'},
  {id:'aig', lec:'cb-g3', label:'Guest talk: AI & consumers (Oracle)'},
  {id:'learn', lec:'cb-5', label:'Behavioral vs cognitive learning'},
  {id:'soc', lec:'cb-5', label:'Consumer socialization'},
  {id:'loy', lec:'cb-5', label:'Brand loyalty: true vs spurious'},
  {id:'aff', lec:'cb-6', label:'Affect, emotions & mood'},
  {id:'meas', lec:'cb-6', label:'Measuring affect'},
  {id:'motiv', lec:'cb-6', label:'Motivation, drive theory & Maslow'},
  {id:'exam', lec:'cb-8', label:'Exam format & rules (8 Dec)'}
];

const CB_TOPICS = [
/* ------------------------------------------------------------ LS 1 ------------------------------------------------------------ */
{id:'cb-1', kind:'lec', ch:1, title:'Consumer Decision Making 1', date:'19 Oct 2026',
examWeight:'Definition of consumer behaviour, why it matters (interchangeable brands), the three types of decision making, the impulsive-to-extensive continuum, the five cognitive stages, heuristics and biases — plus the course and grading facts',
summary:R`**Learning outcomes of session 1:**
- Factors :: consumers are influenced by multiple factors, and marketers need to understand them when segmenting the market
- Process :: consumers walk through a decision-making process with three categories: cognitive, habitual, affective
- Cognitive decisions :: the outcome of a series of stages that ends with selecting one product over competing products
- Shortcuts :: we cannot always go through complex decision processes, so we use shortcuts
- Heuristics :: knowing them makes it easier to make smart decisions
- Biases :: many biases exist, and they can lead to better or worse decisions

**Why do people buy a Porsche?** Ferdinand Porsche: "We build cars that nobody needs but everybody wants." The purchase is not explained by need — consumer behaviour is about the desires, meanings and motives behind a choice.

**What influences consumer behaviour?** The classic answers are demographic and socio-economic: income, age, lifestyle, social class, family structure, geography, gender. Marketers use these to split the market into groups — **market segmentation**.

**Same market segment?** King Charles III and Ozzy Osbourne are both male, born in 1948, raised in the UK, married twice, live in a castle and are wealthy and famous. On demographics they are identical — yet they buy, live and consume completely differently. Demographics alone do not explain behaviour.

That is why the course adds the **psychological factors**: learning, preferences, motivation, attitudes, perception, and the problems and challenges a consumer faces.

**Why is this important?**
- There is an increasing need to understand consumers
- Creating customer insight is essential
- Product similarity is driving marketing communication

**Interchangeability of brands and products.**
- Fact I :: about 85% of all products tested by Stiftung Warentest are rated "good"
- Fact II :: 64% of German consumers perceive brands as interchangeable (Stiftung Warentest, 2022)
- Examples :: smartphones of different brands look almost the same; coffee packs of different brands look and promise almost the same

**Transformation of competition.** When products are interchangeable, consumers show lower interest in product information, lower loyalty and become price-oriented. Competition therefore shifts **from product competition to communication competition**: brands win through how they communicate and which meaning they create, not through product features.

**Definition.** Consumer behaviour is the process whereby individuals decide **what, when, where, how and from whom** to purchase goods or services.

**Focus of the course:** the interaction between the **individual** (consumer) and the **company** — both directions, with an academic and an applied focus.

**Learning outcomes of the course:** improve your understanding of consumer behaviour; learn about internal and external influences on consumers; extend your theoretical knowledge for making descriptive and prognostic statements on consumer behaviour.

**Basics of consumer behaviour (model).** The consumer is exposed to stimuli, which pass a filter into the person:
=> Stimuli (emotional, cognitive, physical) → Filter (only part of the stimuli gets through) → Inner processes (cognitive and activating) → Decision process → Behaviour
- Cognitive processes :: reception, perception and evaluation, learning, memory and retrieval (short-term and long-term memory)
- Activating processes :: emotion, motivation, attitude

**Additional contents of the course:** customer journeys, the personas concept, consumer learning, social media, customer analytics.

**Three types of consumer decision making:**
- Cognitive :: deliberate, rational, sequential
- Habitual :: behavioural, unconscious, automatic
- Affective :: emotional, instantaneous

**Different types of decisions (Katona 1960, Krugman 1967).** Katona orders four decision types by the extent of cognitive control; Krugman’s involvement runs from low to high along the same axis:
- Impulsive decisions :: lowest cognitive control, e.g. a chocolate bar at the checkout
- Habitualised decisions :: e.g. the usual coffee brand, the usual petrol station
- Limited decisions :: some deliberate comparison, e.g. perfume, sunglasses
- Extensive decisions :: highest cognitive control and involvement, e.g. a smartphone, a car

Limited and extensive decisions are the **cognitive buying decisions**.

**From impulsive to extensive buying decisions.** Four dimensions decide where a purchase lies:
- Perceived product differences :: low → impulsive · high → extensive
- Frequency of the same buying decision :: high → impulsive · low → extensive
- Time pressure during the buying process :: high → impulsive · low → extensive
- Involvement :: low → impulsive · high → extensive

**Cognitive decision making** runs through five stages:
=> Recognition of need → Information search → Evaluation of alternatives → Purchase decision → Post-purchase evaluation

**Habitual decision making.** We cannot go through this process for each decision — we would spend our entire lives deciding. Habitual choices are made with little or no conscious effort, using shortcuts:
- Heuristics :: mental rules of thumb that lead to a speedy decision
- Usually helpful :: most of the time heuristics are extremely useful
- But :: they can also lead to errors in judgment = irrational decisions

**Typical heuristics on the slides:**
- Covariation :: the perceived association between events that may or may not actually influence one another — consumers infer quality from one cue, e.g. a solid-feeling car interior or the sound of the door is taken as a sign of a well-built car
- Country of origin :: the origin works as a quality signal — "High quality, made in Germany"
- Familiar brand names :: a known brand is chosen because it is familiar and therefore feels safe; well-known logos act as a shortcut for trust
- Higher prices :: price is used as a signal for quality ("higher price = better product", price-quality inference)

**Biases in decision making:**
- Loss aversion :: losses weigh more than equal gains — losing USD 10 on the street hurts more than finding USD 10 pleases (the value curve is steeper for losses)
- Mere exposure effect :: the more often we are exposed to something, the more we like it — familiarity alone increases liking ("not sure if attractive or mere exposure")
- Sunk cost fallacy :: we continue something because of what we already invested, although it no longer makes sense — staying in a terrible movie because the tickets were expensive

**Course facts.**
- Grading :: 90 points: written exam 75 (multiple choice 60 + open questions 15) + experiment participation 7.5 + guest lecture participation 7.5
- MC part :: 24 questions with 5 statements each, 2.5 points per question, 1–5 statements can be correct · 5/5 → 2.5, 4/5 → 1.5, 3/5 → 1, 2/5 → 0.5, 1/5 → 0.25, 0/5 → 0
- Exam :: 16.12.2026, recap and Q&A on 08.12.2026 · readings and company presentations are exam-relevant
- Literature :: most chapters from Michael R. Solomon, "Consumer Behavior: Buying, Having, and Being" (12th edition, 2018)
- Readings :: must be prepared before each session (McKinsey, two Harvard cases, two HBR articles, one California Management Review article)

**Reading for next week:** McKinsey report by Cummings, Dhar and Welch, "Irrational consumption: How consumers really make decisions".`,
cards:[
{q:R`Definition of consumer behaviour`, a:R`The process whereby individuals decide what, when, where, how and from whom to purchase goods or services.`},
{q:R`Why are King Charles III and Ozzy Osbourne on the slide?`, a:R`Identical demographics (male, born 1948, raised in the UK, married twice, castle, wealthy and famous) but completely different behaviour → demographics alone are not enough; psychological factors matter.`},
{q:R`Interchangeability: the two facts`, a:R`About 85% of products tested by Stiftung Warentest are rated "good"; 64% of German consumers perceive brands as interchangeable (2022).`},
{q:R`Transformation of competition`, a:R`Interchangeable products → lower interest in product information, lower loyalty, price-oriented consumers → shift from product competition to communication competition.`},
{q:R`Three types of decision making`, a:R`Cognitive (deliberate, rational, sequential) · habitual (behavioural, unconscious, automatic) · affective (emotional, instantaneous).`},
{q:R`Katona’s four decision types`, a:R`Impulsive, habitualised, limited, extensive — ordered by increasing cognitive control (Krugman: involvement low → high). Limited + extensive = cognitive buying decisions.`},
{q:R`Four dimensions: impulsive vs extensive buying decision`, a:R`Perceived product differences (low → high), frequency of the same decision (high → low), time pressure (high → low), involvement (low → high).`},
{q:R`Five stages of cognitive decision making`, a:R`Recognition of need → information search → evaluation of alternatives → purchase decision → post-purchase evaluation.`},
{q:R`Heuristics`, a:R`Mental rules of thumb used in habitual decisions; usually helpful, but they can cause errors in judgment (irrational decisions). Examples: covariation, country of origin, familiar brand names, higher prices.`},
{q:R`Loss aversion · mere exposure · sunk cost fallacy`, a:R`Losses weigh more than equal gains · repeated exposure alone increases liking · continuing because of past investment (staying in a bad movie because tickets were expensive).`},
{q:R`Basics model: cognitive vs activating processes`, a:R`Cognitive: reception, perception and evaluation, learning, memory and retrieval. Activating: emotion, motivation, attitude. Stimuli (emotional, cognitive, physical) → filter → processes → decision → behaviour.`},
{q:R`Grading of the course`, a:R`90 points: exam 75 (MC 60 = 24 × 2.5, open 15) + experiment 7.5 (both parts, no partial credit) + 3 guest lectures × 2.5 (in person, QR code).`}
],
quiz:[
{q:R`Which definition of consumer behaviour does the course use?`, opts:[R`The process whereby individuals decide what, when, where, how and from whom to purchase goods or services`,R`The sum of all purchases a household makes in one year, measured in money and grouped by product class`,R`The way companies plan their prices, products and promotion to reach the target group in the market`,R`The study of how people react to advertising, measured through recall and recognition after exposure`], correct:0, exp:R`Consumer behaviour is the process whereby individuals decide what, when, where, how and from whom to purchase goods or services. The other options describe spending statistics, the marketing mix and advertising research.`, area:'why'},
{q:R`What does the King Charles III vs Ozzy Osbourne slide show?`, opts:[R`Celebrities are the most effective endorsers for products that are bought by older male consumers in the UK`,R`Identical demographics can go with completely different behaviour, so demographics alone fall short`,R`Wealthy consumers always choose the same brands, which makes them an easy segment`,R`Consumers born in the same year form one generation with shared buying habits`], correct:1, exp:R`Both are male, born in 1948, raised in the UK, married twice, live in a castle and are wealthy and famous — yet they consume completely differently. Psychological factors (learning, motivation, attitudes, perception …) are needed.`, area:'why'},
{q:R`According to Stiftung Warentest (2022), what share of German consumers perceive brands as interchangeable?`, opts:[R`85%`,R`52%`,R`64%`,R`37%`], correct:2, exp:R`64% perceive brands as interchangeable. 85% is the share of tested products rated "good".`, area:'why'},
{q:R`Interchangeable products lead to a transformation of competition. Which one?`, opts:[R`From price competition to quality competition, because consumers now read more tests`,R`From national to global competition, because brands sell through the same online shops`,R`From communication competition to product competition, because features decide again`,R`From product competition to communication competition, because products no longer differ`], correct:3, exp:R`Lower interest in product information, lower loyalty and price-oriented consumers → competition moves from the product to communication.`, area:'why'},
{q:R`Which pair describes habitual decision making?`, opts:[R`Behavioural, unconscious, automatic`,R`Deliberate, rational, sequential`,R`Emotional and instantaneous`,R`Planned, compared and documented`], correct:0, exp:R`Habitual = behavioural, unconscious, automatic. Cognitive = deliberate, rational, sequential. Affective = emotional, instantaneous.`, area:'types'},
{q:R`In Katona’s classification, which decision types together form the "cognitive buying decisions"?`, opts:[R`Impulsive and habitualised decisions`,R`Habitualised and limited decisions`,R`Limited and extensive decisions`,R`Impulsive and extensive decisions`], correct:2, exp:R`Limited and extensive decisions involve deliberate thinking and form the cognitive buying decisions; cognitive control rises from impulsive to extensive.`, area:'types'},
{q:R`Which situation pushes a purchase towards an extensive buying decision?`, opts:[R`High time pressure and a decision the consumer makes every week`,R`Low involvement and products that look and work almost the same`,R`Big perceived differences, a rare decision, little time pressure, high involvement`,R`A familiar brand at the checkout that is picked up quickly, without comparing it to any of the alternatives`], correct:2, exp:R`Extensive decisions: high perceived product differences, low frequency of the same decision, low time pressure, high involvement. The other options describe impulsive or habitual buying.`, area:'types'},
{q:R`What is the correct order of the cognitive decision process?`, opts:[R`Information search → recognition of need → evaluation → purchase → post-purchase evaluation`,R`Recognition of need → information search → evaluation of alternatives → purchase → post-purchase evaluation`,R`Recognition of need → evaluation of alternatives → information search → purchase → post-purchase evaluation`,R`Recognition of need → information search → purchase → evaluation of alternatives → post-purchase evaluation`], correct:1, exp:R`Need recognition starts the process; information is searched, alternatives are evaluated, the purchase is made and evaluated afterwards.`, area:'types'},
{q:R`In the basics model, which processes are "activating" processes?`, opts:[R`Reception, perception and evaluation`,R`Learning, memory and retrieval`,R`Emotion, motivation and attitude`,R`Filter, decision and behaviour`], correct:2, exp:R`Activating processes: emotion, motivation, attitude. Cognitive processes: reception, perception and evaluation, learning, memory and retrieval.`, area:'types'},
{q:R`A buyer judges a used car as well built because the door closes with a solid sound. Which heuristic is this?`, opts:[R`Covariation`,R`Country of origin`,R`Mere exposure`,R`Sunk cost`], correct:0, exp:R`Covariation: a perceived association between cues that may or may not be related — one cue (door sound, interior feel) is taken as a sign of overall quality.`, area:'heur'},
{q:R`"High quality — made in Germany" is used as a shortcut. Which heuristic?`, opts:[R`Familiar brand names`,R`Country of origin`,R`Higher prices`,R`Loss aversion`], correct:1, exp:R`The country of origin works as a quality signal, so the consumer does not need to check the product in detail.`, area:'heur'},
{q:R`Why can heuristics lead to irrational decisions?`, opts:[R`Because consumers apply them only to expensive products where mistakes are costly`,R`Because they are rules of thumb that save effort but can cause errors in judgment`,R`Because they are always wrong and should be avoided in every buying situation`,R`Because companies are legally required to make them visible on the package`], correct:1, exp:R`Heuristics are mental rules of thumb; most of the time they are extremely helpful, but they can also lead to errors in judgment.`, area:'heur'},
{q:R`Finding USD 10 feels less good than losing USD 10 feels bad. Which bias?`, opts:[R`Mere exposure effect`,R`Sunk cost fallacy`,R`Loss aversion`,R`Covariation`], correct:2, exp:R`Loss aversion: losses weigh more heavily than equal gains — the value curve is steeper on the loss side.`, area:'bias'},
{q:R`You stay in a terrible movie because the tickets were expensive. Which bias?`, opts:[R`Loss aversion`,R`Mere exposure effect`,R`Country of origin`,R`Sunk cost fallacy`], correct:3, exp:R`Sunk cost fallacy: past investments that cannot be recovered keep you going, although only future costs and benefits should count.`, area:'bias'},
{q:R`A song you disliked at first grows on you after hearing it on the radio many times. Which bias?`, opts:[R`Mere exposure effect`,R`Loss aversion`,R`Sunk cost fallacy`,R`Higher-price heuristic`], correct:0, exp:R`Mere exposure: repeated exposure alone increases liking.`, area:'bias'},
{q:R`How many points does the written exam carry, and how is the MC part scored?`, opts:[R`90 points; each MC question has 4 options and exactly one is right`,R`75 points; 24 MC questions with 5 statements, partial points`,R`60 points; every wrong tick gives minus points so that students stop guessing`,R`75 points; only all-correct answers earn points, otherwise zero`], correct:1, exp:R`Exam 75 = MC 60 (24 × 2.5, partial points 1.5/1/0.5/0.25, no minus points) + open questions 15. Experiment 7.5 and guest lectures 7.5 make the total of 90.`, area:'why'}
]},

/* ------------------------------------------------------------ LS 2 ------------------------------------------------------------ */
{id:'cb-2', kind:'lec', ch:2, title:'Irrational Decision Making, Customer Journeys & Personas', date:'26 Oct 2026',
examWeight:'Cognitive illusions and the default effect (organ donations, experts), hyperchoice (6 vs 24 flavours), asymmetric dominance (Rome/Paris, Economist, Tom & Jerry), customer journeys with their phases, touchpoints and the three CJD dimensions, and personas incl. synthetic personas',
summary:R`**Learning outcomes of session 2:**
- Cognitive illusions :: consumers face cognitive illusions and limitations; their "vision" is not always correct and they are often influenced by decisions of others
- Hyperchoice :: consumers cannot handle hyperchoice, they feel overwhelmed when there are too many options
- Irrational process :: consumer decision making is highly irrational and complex, and marketers can use this, for example through nudges
- Customer journeys :: consumers go through customer journeys; companies need to understand them and consider all possible touchpoints to reach their target groups
- Personas :: the basis of customer journeys are personas, distilled essences of real users

**Are we in control of our decisions?** The session builds on the TED talk by Dan Ariely with the same title.

**Visual illusions as a metaphor for rationality.**
- Table illusion :: the vertical line on the left table looks much longer than the horizontal line on the right table, yet both are the same length
- Colour illusion :: two tiles on a cube (one in the light, one in the shadow) look clearly different, yet the colours are identical
- Why this matters :: vision is one of the best things we can do, a huge part of the brain is dedicated to it, we use it more hours a day than anything else and we are evolutionarily designed for it — and still we make predictable, repeatable mistakes

**From visual to cognitive illusions.** If we make predictable mistakes in vision, what happens in areas we are not even good at, such as financial decisions? With cognitive illusions we probably make even more mistakes, and they are harder to see, because unlike visual illusions the error cannot simply be demonstrated. We think we make our decisions, but often others make them for us — we are not always in the driver’s seat.

**Organ donations — the default effect.** The share of drivers who agree to donate organs differs hugely between similar countries: Denmark 4%, Netherlands 28%, United Kingdom 17%, Germany 12% versus Austria 100%, Belgium 98%, France, Hungary, Poland and Portugal 100% and Sweden 86%. The reason is not culture but the form:
- Opt-in (countries on the left) :: "Check the box if you **want** to participate in the organ donor program" — people don’t check the box and therefore **don’t join**
- Opt-out (countries on the right) :: "Check the box if you **don’t want** to participate" — people don’t check the box and therefore **join**
- Lesson :: in both cases most people simply accept the pre-set option; whoever designs the form (the default) effectively makes the decision

**Default bias for experts?** Experts are not immune.
- One medicine :: a doctor has already referred a patient to surgery and then realises he forgot to try one medicine (ibuprofen) — he chooses option 1 and tries the medicine
- Two medicines :: when he realises he forgot two types of medicine (ibuprofen and piroxicam), choosing between them becomes harder — and he sticks with option 2, the surgery
- Lesson :: more options make the decision harder, so even experts fall back on the option already in place

**Consumer hyperchoice.** Barry Schwartz ("The Paradox of Choice — Why More Is Less", 2005) describes the tasting experiment: Group I tried 6 different flavours, Group II tried 24. In the group with 6 flavours, 30% bought a product; in the group with 24 flavours, only 3% did. Too many options can lead to worse outcomes for marketers than a smaller number of choices — consumers feel overwhelmed and do not decide at all.

**Asymmetric dominance (decoy effect).** Adding an option that is clearly worse than one alternative (but not clearly worse than the other) makes the dominating option more attractive.
- Rome vs Paris :: two weekend trips are hard to compare because each is better on a different attribute; adding "Rome without coffee at breakfast" makes **Rome** more popular — not only compared to the worse Rome offer but also compared to Paris
- The Economist :: web only USD 59 / print only USD 125 / print & web USD 125. MIT students (N=100) chose 16% web, 0% print, 84% print & web. Without the print-only option nobody wanted, the shares became 68% web and 32% print & web (52 percentage points shift). The "useless" middle option helped people understand what they wanted and pushed them to the expensive bundle
- Tom & Jerry :: with a slightly uglier version of Jerry (Jerry’) next to Tom and Jerry, people prefer Jerry; with an uglier Tom (Tom’), they prefer Tom — "bring an ugly version of you to a party"

**Behavioural economics and cognitive illusions.**
- Physical world :: when we build the physical world, we understand our limitations
- Designed systems :: when we design stock markets, health care systems and retirement plans, we forget that we are limited
- Better design :: if we understood our cognitive limitations the way we understand our physical ones, we could design a better world

Book recommendations on biases in decision making: "Thinking, Fast and Slow" (Daniel Kahneman) and "Predictably Irrational" (Dan Ariely). The reading for this session is the McKinsey report "Irrational consumption: How consumers really make decisions" (see Reading LS 2), discussed with two questions: what is its key message, and how does it align with the topics of the course so far?

**Customer journey.**
- Long journey :: the purchase is only one step of a long journey, and one negative experience can easily lead to a lost customer
- Touchpoints :: customers have several touchpoints with the brand throughout the whole journey — before, during and after the purchase
- Journey map :: a customer journey map visualises all touchpoints a user experiences; it tells the story of a customer’s experience

**Definition:** the customer journey is the complete sum of experiences that customers go through when interacting with a company or brand. Instead of looking at just one part of a transaction, it documents the full experience of being a customer. It is a practical tool for marketers, combines the offline and online setting and gives a good overview of the customer’s interaction with the brand.

**Digitisation** changed the customer journey and made the sum of experiences more complex: touchpoints now include advertising, influencer marketing, emails, websites, social media and loyalty rewards.

**Phases and touchpoints of the customer journey:**
=> Awareness (pre-sales: online display, PR, word of mouth, radio, TV, print, outdoor) → Consideration (pre-sales: search, paid content, email, website, social media, 3rd-party sites, direct mail) → Purchase (sales: web shop, app/mobile site, store, agent/broker) → After sales / services (web self-service, community, chat, social media, call centre) → Loyalty / expansion (email/newsletter, loyalty program, survey, mailings, offers in invoice, offers to customers)

Touchpoints are digital or physical, and either **managed** (controlled by the firm, e.g. a newsletter) or **earned** (not controlled, e.g. word of mouth, social media, 3rd-party sites). The customer’s mood goes up and down along the journey.

**Effective customer journey design (CJD) and its dimensions.** Kühnl, Jozic and Homburg (2019) identified three dimensions:
- Thematic cohesion of touchpoints :: touchpoints share a common brand theme
- Consistency of touchpoints :: uniform design of the brand across touchpoints
- Context sensitivity of touchpoints :: touchpoints are responsive to users’ activity and goals

**How to identify the scenarios for a customer journey:**
- Internal analysis :: e.g. an internal company project → creation of a persona that represents the target group
- User research :: customer interviews (in person, on the phone, via email or live chat)
- Analytics :: website analytics show patterns that point to an area worth investigating (e.g. a sudden drop-off in conversions during checkout)

**Personas.** Not every customer goes through the same customer journey, and personas help firms understand customer needs and goals.
- Distilled essence :: personas are distilled essences of real users; they represent a target group of the company and can be seen as "ideal customers"
- Fictional characters :: designers use them to reflect user types — who they are and what they do with products in relevant contexts
- Created from data :: designers build personas from user data or internal analysis to understand characteristics, needs and goals and gain insight into user journeys
- Number :: usually at least 2–5 personas are created

**Persona template:** name, quote, age, gender, city, occupation, job title, yearly income, highest level of education, hobbies & interests, goals & motivations, pain points & obstacles, requirements on the product / solution, shopping behaviour & factors influencing purchasing.

**Areas to consider when designing a persona:**
- Demographics :: age, gender, income, education and location
- Psychographics :: values, interests, motivations and lifestyle
- Behaviour patterns :: online behaviour, purchase habits and brand interactions
- Pain points :: challenges or problems customers face
- Goals and needs :: what customers aim to achieve or solve
- Motivation :: what motivates the person
- Preferred communication channels :: how customers like to receive information (social media, email, etc.)
- Buying decision factors :: what influences their purchasing decisions
- Customer journey :: the steps from awareness to purchase

**Why personas? Benefits in marketing:**
- Shared understanding :: all teams understand the target customer
- Content :: they help create personalised, relevant content
- Products :: teams use them to develop customer-focused products
- Efficiency :: they save time and resources by targeting the right audience
- Focus :: marketing efforts concentrate on key audience segments
- Alignment :: better fit between customer needs and marketing strategies

**When? Development stages of personas:**
- Early design stage (research & discovery) :: understand the target audience and guide design decisions; define user needs, motivations and goals before concept development, so the design is user-centred from the start
- Ideation and prototyping :: evaluate how well design ideas meet the needs of different user types
- Testing & iteration :: reference to check that the design matches real user expectations
- Ongoing :: personas are often adjusted based on new data, user feedback, testing or market changes

**Synthetic personas** are data-driven, algorithmically generated user archetypes that simulate real user behaviours, needs and characteristics without representing any actual individual. Unlike traditional personas (often based on interviews or qualitative observation), they are derived from large datasets using machine learning, clustering and simulation.

**Common use cases:**
- UX design (Microsoft) :: testing user journeys with synthetic populations — design and testing of Cortana, its AI assistant, to fine-tune responses, anticipate needs and adjust tone across user segments
- Marketing (Amazon) :: targeting simulated audiences before a campaign — testing recommendation algorithms and simulating user journeys across thousands of scenarios, optimising personalisation without relying on real customer data
- Product development (Unilever) :: predicting feature adoption — simulating how demographic and psychographic groups would respond to new hygiene products, useful where consumer research is limited or sensitive
- AI training (Walmart) :: generating synthetic datasets — testing user journeys across e-commerce interfaces by simulating low-income shoppers, last-minute buyers or brand-loyal customers, enabling micro-segmentation for interface design and promotions

**Why synthetic personas are exciting:**
- Scalability & automation :: created quickly and at scale from vast behavioural or demographic datasets
- Data-driven objectivity :: grounded in quantifiable patterns instead of the subjective biases of traditional personas
- Scenario simulation :: simulate how user types react to new features, UI changes or pricing models, especially with agent-based modelling
- Hyper-personalisation :: in recommender systems they help fine-tune personalisation by identifying nuanced segments
- Privacy-respecting :: they do not correspond to real individuals, so they avoid many privacy and GDPR issues while staying behaviourally realistic

Reading for the next session: "Note on Sensory Marketing: Shaping Consumer Perception and Behavior" (Krishna) — see Reading LS 3.`,
cards:[
{q:R`Default effect (organ donations)`, a:R`Opt-in countries (Denmark 4%, Germany 12%) vs opt-out countries (Austria 100%, Belgium 98%): people don’t check the box in either form, so the default decides.`},
{q:R`Default bias for experts`, a:R`One forgotten medicine → the doctor tries it; two forgotten medicines → the harder choice makes him stick with the surgery already planned.`},
{q:R`Hyperchoice experiment`, a:R`6 flavours → 30% bought; 24 flavours → 3% bought. Too many options overwhelm consumers.`},
{q:R`Asymmetric dominance`, a:R`A decoy that is clearly worse than one option makes that option more attractive — also against the other alternative (Rome without coffee makes Rome win over Paris).`},
{q:R`The Economist offer`, a:R`Web 59 / print 125 / print & web 125 → 16% / 0% / 84%. Without the print-only decoy: 68% web, 32% print & web.`},
{q:R`Customer journey (definition)`, a:R`The complete sum of experiences that customers go through when interacting with a company or brand — before, during and after purchase, online and offline.`},
{q:R`Phases of the customer journey`, a:R`Awareness → consideration (pre-sales) → purchase (sales) → after sales/services → loyalty/expansion (after-sales).`},
{q:R`Three dimensions of effective CJD`, a:R`Thematic cohesion (common brand theme) · consistency (uniform design) · context sensitivity (responsive to users’ activity and goals).`},
{q:R`Persona`, a:R`A fictional character that is the distilled essence of real users and represents a target group ("ideal customer"); usually at least 2–5 are created.`},
{q:R`Synthetic personas`, a:R`Algorithmically generated archetypes from large datasets (machine learning, clustering, simulation) that represent no real individual. Benefits: scale, objectivity, simulation, hyper-personalisation, privacy.`}
],
quiz:[
{q:R`What does the table illusion in session 2 stand for?`, opts:[R`Consumers judge products mainly by their shape, so packaging matters more than the price on the shelf`,R`We make predictable mistakes even in vision, our best skill — so likely more in cognitive decisions`,R`Visual illusions only affect people who are tired, so marketers should advertise in the morning`,R`Most consumers see colours differently, which is why brands test their logos in many countries`], correct:1, exp:R`Vision is one of the best things we can do and still we fail predictably. In areas we are worse at, like financial decisions, cognitive illusions are likely even stronger and harder to see.`, area:'illu'},
{q:R`Why do far more drivers in Austria or France donate organs than in Germany or Denmark?`, opts:[R`Their citizens are more religious, and their religions encourage organ donation`,R`Their health systems pay donors a fee, which raises the share of people who sign up`,R`Their forms are opt-out: people who don’t check the box are donors by default`,R`They run large TV campaigns every year that remind drivers to sign the donor card`], correct:2, exp:R`In opt-in countries people don’t check the box and don’t join; in opt-out countries people don’t check the box and join. The default decides.`, area:'illu'},
{q:R`Which share of drivers donate organs in Germany according to the slide?`, opts:[R`4%`,R`12%`,R`28%`,R`86%`], correct:1, exp:R`Germany 12%, Denmark 4%, Netherlands 28%, UK 17% (opt-in); Sweden 86%, Austria 100% (opt-out).`, area:'illu'},
{q:R`In the doctor example, what happens when the doctor realises he forgot to check two medicines instead of one?`, opts:[R`He tries both medicines one after the other before he sends the patient to surgery`,R`He asks the patient to choose, because the decision is now too complex for him`,R`He picks the cheaper medicine, because price becomes the deciding factor`,R`He sticks with the surgery, because choosing between two medicines is harder`], correct:3, exp:R`With one forgotten medicine he tries it; with two, the harder choice pushes him back to the option already in place. Experts fall for the default too.`, area:'illu'},
{q:R`What were the results of the hyperchoice experiment with 6 vs 24 flavours?`, opts:[R`6 flavours: 30% bought · 24 flavours: 3% bought`,R`6 flavours: 3% bought · 24 flavours: 30% bought`,R`6 flavours: 30% bought · 24 flavours: 60% bought`,R`Both groups bought about the same, around 30%`], correct:0, exp:R`More choice led to far fewer purchases: too many options overwhelm consumers.`, area:'choice'},
{q:R`What is asymmetric dominance?`, opts:[R`One brand dominates a market so strongly that consumers no longer compare it with any competitor`,R`A worse decoy that is dominated by one option makes that option more attractive than the others`,R`Consumers choose the option with the most attributes, even if they need only a few of them`,R`Prices of premium options are raised so that the cheaper options look like bargains to the buyer`], correct:1, exp:R`The decoy is clearly worse than one option (Rome without coffee vs Rome), which makes this option win — also against the other alternative (Paris).`, area:'choice'},
{q:R`In the Economist example, what happened when the print-only offer was removed?`, opts:[R`Nothing changed, because nobody had chosen the print-only offer in the first place`,R`Print & web rose from 84% to 100%, since students no longer had any distraction`,R`Web only rose from 16% to 68%, and print & web fell from 84% to 32%`,R`Web only fell to 0%, because the bundle now looked like the clearly better deal`], correct:2, exp:R`The print-only decoy (USD 125, same as the bundle) made print & web look like a bargain. Without it, the shares shifted by 52 percentage points to web only.`, area:'choice'},
{q:R`What is the lesson of the Tom & Jerry example?`, opts:[R`People prefer faces they have seen before, so repetition makes a person more attractive`,R`Attractiveness is judged only on absolute standards and does not depend on any context`,R`Asking people whom they want to date creates social desirability in their answers`,R`A slightly uglier version of one person makes that person the preferred choice`], correct:3, exp:R`With Jerry’ (uglier Jerry) people prefer Jerry, with Tom’ they prefer Tom — asymmetric dominance: "bring an ugly version of you to a party".`, area:'choice'},
{q:R`How does the course define the customer journey?`, opts:[R`The complete sum of experiences customers go through when interacting with a company or brand`,R`The route a customer takes through a store, measured from the entrance to the checkout`,R`The sequence of ads a customer sees before buying, planned in advance by the media agency`,R`The steps of the cognitive decision process, from need recognition to the purchase`], correct:0, exp:R`It documents the full experience of being a customer, not just one part of a transaction, and combines online and offline.`, area:'cj'},
{q:R`Which touchpoints belong to the purchase phase of the customer journey?`, opts:[R`PR, word of mouth and outdoor advertising`,R`Web shop, app, store and agent/broker`,R`Loyalty program, survey and newsletter`,R`Call centre, chat and web self-service`], correct:1, exp:R`Purchase (sales): web shop, app/mobile site, store, agent/broker. PR and W-O-M = awareness; call centre and chat = after sales; loyalty program and newsletter = loyalty/expansion.`, area:'cj'},
{q:R`A brand uses the same colours, logo and tone on its app, store and ads. Which CJD dimension is this?`, opts:[R`Thematic cohesion`,R`Context sensitivity`,R`Consistency`,R`Hyper-personalisation`], correct:2, exp:R`Consistency = uniform design of the brand across touchpoints. Thematic cohesion = a common brand theme; context sensitivity = responsive to users’ activity and goals.`, area:'cj'},
{q:R`Which method identifies customer journey scenarios through a sudden drop-off in checkout conversions?`, opts:[R`Internal analysis`,R`User research`,R`Persona workshops`,R`Website analytics`], correct:3, exp:R`Analytics show patterns that point to areas to investigate, such as a drop-off during checkout. User research = interviews; internal analysis = e.g. creating a persona.`, area:'cj'},
{q:R`What is a persona?`, opts:[R`A real customer who is interviewed for every new product the company launches`,R`A fictional character that is the distilled essence of real users of a target group`,R`A celebrity who represents the brand in advertising and on social media channels`,R`The statistical average of all customers in the company’s CRM database`], correct:1, exp:R`Personas are fictional characters built from user data or internal analysis; they represent a target group, an "ideal customer". Usually at least 2–5 are created.`, area:'pers'},
{q:R`What distinguishes synthetic personas from traditional personas?`, opts:[R`They are generated from large datasets with machine learning and represent no real individual`,R`They are always based on in-depth interviews with a small number of real loyal customers`,R`They describe only one single customer in great detail, including the real name and address`,R`They can only be used in the early design stage, never later in testing or in iteration`], correct:0, exp:R`Synthetic personas are data-driven, algorithmically generated archetypes (machine learning, clustering, simulation). Traditional personas often come from interviews or observation.`, area:'pers'},
{q:R`Which company used synthetic personas to design and test its AI assistant Cortana?`, opts:[R`Amazon`,R`Walmart`,R`Microsoft`,R`Unilever`], correct:2, exp:R`Microsoft (UX design). Amazon: recommendation algorithms (marketing); Unilever: hygiene products (product development); Walmart: e-commerce interfaces (AI training).`, area:'pers'}
]},

/* ------------------------------------------------------------ LS 4 ------------------------------------------------------------ */
{id:'cb-3', kind:'lec', ch:3, title:'Perception & Sensory Marketing', date:'30 Oct 2026',
examWeight:'Perception vs sensation, the three stages exposure → attention → interpretation, how each sense works in marketing (mechanisms + examples), multi-sensory marketing and the Lambda hypothesis, the three perception levels, — NOT in the exam (Krause, 8 Dec): the product-claims / front-of-pack part — goes together with the reading "Sensory Marketing"',
summary:R`**Source:** slides of LS 3 (uploaded on Canvas). Goes with the reading "Note on Sensory Marketing: Shaping Consumer Perception and Behavior" (Krishna).

**Learning outcomes:**
- Perception is a three-stage process :: exposure → attention → interpretation
- Perception translates raw stimuli into meaning
- Sensory cues :: sensations shape the product experience, and sensory marketing specifically targets positive sensations
- Product claims :: consumers are influenced by different front-of-package (FOP) labels, and their design shapes how products are perceived

**Perception** is the process by which people select, organize and interpret sensations.
- Sensation :: the immediate response of our sensory receptors (eyes, ears, nose, mouth, fingers, skin) to basic stimuli such as light, colour or sound
- Perception :: adds meaning to these raw sensations; the brain receives external stimuli (sensory inputs) on several channels

**The stages of perception.** Sensory stimuli (sights, sounds, smells, tastes, textures) reach our sensory receptors (eyes, ears, nose, mouth, skin), then:
=> Exposure (stimulus comes within range of the receptors) → Attention (how much processing is devoted to it) → Interpretation (the meaning we assign to it)

**Sensory marketing.** Companies think carefully about how sensations shape the product experience, because our senses help us decide which products to choose. All five senses can play a role, some are generally more important than others, and their importance depends on boundary conditions such as the product type.

**Reading discussion questions (group work):** why do companies use sensory marketing and how does it create value for marketers and consumers; which senses targeted you in two own experiences and how did that change your perception or behaviour; can sensory marketing backfire?

**Sight — the power of visual cues.**
- Mechanisms :: colours, shapes and visual design steer attention and product perceptions; visual cues create expectations about quality, taste and brand personality; distinctive visual elements make brands easier to recognise and recall
- Examples :: Coca-Cola’s red and bottle shape, Tiffany Blue, Apple’s minimalist product and store design; the colour-psychology slide links colours to common associations of familiar brands
- Takeaway :: visual design does not just make products attractive, it shapes what consumers expect from them

**Smell — the emotional power of scent.**
- Mechanisms :: scents evoke emotions and autobiographical memories; ambient scent influences store evaluations and the shopping experience; signature scents build a distinctive brand identity
- Examples :: Abercrombie & Fitch store fragrance, Singapore Airlines’ signature scent, hotel lobby fragrances
- Takeaway :: scents influence consumers even when they are not the focus of attention

**Touch — how physical sensations shape judgments.**
- Mechanisms :: weight, texture and material influence perceived quality; handling a product increases psychological ownership; touch reduces uncertainty about product attributes
- Examples :: Apple Stores let customers freely handle the products (→ psychological ownership); fabric texture drives evaluations in fashion retail
- Takeaway :: consumers judge products not only by how they look but by how they feel

**Sound — how music shapes behaviour.**
- Mechanisms :: music tempo influences the pace of behaviour; genre activates associations and influences choices; sonic logos strengthen recognition and memory
- Examples :: Intel’s five-note sonic logo, Netflix’s "ta-dum", supermarket background music
- Takeaway :: sound shapes emotions, brand perceptions and behaviour, often without consumers noticing

**Multi-sensory marketing** combines at least two senses. More senses are usually associated with more impact: higher intensity and longer attention.

**But more is not always better — the Lambda hypothesis.** Consumer response (enjoyment, time in store, purchase likelihood) follows an inverted U over the level of sensory stimulation (intensity, complexity, number of cues):
- Too little stimulation (boredom) :: low arousal → less attention, lower engagement, weaker memory — e.g. a plain, uninviting store with minimal cues and short visits
- Optimal stimulation :: a moderate level maximises positive responses → high attention and engagement, positive emotions, better recall and preferences — e.g. a carefully curated, coherent atmosphere
- Too much stimulation (overstimulation) :: excessive or incongruent cues → distraction and discomfort, higher cognitive load, less enjoyment, possible avoidance — e.g. very bright colours, loud music, strong scents and crowds

**Sensory stimuli and perception thresholds.** Marketing stimuli differ in their sensory qualities; many compete for attention and most are not noticed or understood. A stimulus must reach a certain intensity before receptors can detect it, and people differ in their thresholds. Three levels:
- No perception :: the stimulus is not detected or processed — a scent below the physiological detection threshold
- Conscious perception :: the consumer consciously notices the stimulus — the distinctive scent when entering a store
- Unconscious perception :: the information is processed without awareness — a briefly shown visual cue that is processed but not consciously recognised

**NOT IN THE EXAM (Krause, recap 8 Dec):** "I now decided that we will not have questions on that" — the whole product-claims / front-of-pack part below is background only.

**From sensory cues to product claims: front-of-packaging (FOP).** Care products such as shampoos carry many claims on the front of the pack.

**Label credibility.** Consumers judge credibility from explicit and implicit factors, which are individual and sometimes even contradictory; each can enhance or diminish credibility and they change over repeated exposure (iterations over time):
- Explicit factors :: claim-induced, packaging-induced, brand-induced
- Implicit factors :: beliefs about market players, about marketing strategies and about the category

**Categorisation of labels and claims** (two types, each with two dimensions):
- Effectiveness claims :: promotion-focused vs prevention-focused, and before vs after use — "preserves skin’s moisture", "moisturizing" (promotion) vs "anti dry skin", "non-drying" (prevention)
- Ingredient claims :: presence-focus vs absence-focus, and artificial vs natural ingredient — "with hyaluronic acid", "with aloe vera" (presence) vs "free from silicones", "free from essential oils" (absence)

**Key finding:** absence- and prevention-focused labels have the **highest impact on buying intention and purchase behaviour**. Why? Four psychological mechanisms:
- Loss aversion :: people are more motivated to avoid negative outcomes than to gain comparable positive ones — "non-drying" stresses preventing dry skin rather than gaining moisture
- Negativity bias :: potentially harmful ingredients or negative outcomes get more attention than positive attributes — "free from silicones" suggests silicones are undesirable or harmful
- Framing effect :: the same benefit is evaluated differently depending on how it is presented — "moisturizing" (promotion) vs "non-drying" (prevention)
- Heuristics :: consumers rely on simple label cues for quick judgments instead of evaluating all information — "free from silicones" is read as "safer" or "healthier"

**Four archetypes of product labeling** perform significantly differently in real consumer ratings, so marketers must pick the right (number of) claims for their product:
- Humble bargain :: cheap product with few claims (slide example 2.35 €)
- Labeling peacock :: many prominent labels and claims (3.95 €)
- Claim champion :: claims and seals as the core of the pack (4.45 €)
- Quiet premium :: expensive product with almost no claims (9.95 €)

**Three stakeholders from practice:**
- Consumers :: FOP claims play a vital role in in-store decisions — in front of a drugstore shampoo shelf, consumers face 711 products with 1,686 individual claims and labels
- Policy :: the EU Green Claims Directive (2023) aims at transparency — about 230 sustainability labels and 100 green energy labels exist in the EU with very different transparency, and 53 % of green claims are vague, misleading or unfounded
- Industry :: the global cosmetics and personal care market is worth about 575 billion €; L’Oréal, Unilever and P&G make 19–30 % of their revenue in the EU, so using FOP labels effectively and in line with regulation is crucial; sustainability and ESG have become a strong influence`,
cards:[
{q:R`Sensation vs perception`, a:R`Sensation: immediate response of the sensory receptors to basic stimuli (light, colour, sound). Perception: selecting, organizing and interpreting sensations — it adds meaning.`},
{q:R`Three stages of perception`, a:R`Exposure (stimulus within range of the receptors) → attention (processing devoted to it) → interpretation (meaning assigned).`},
{q:R`Sight in sensory marketing`, a:R`Colours, shapes, design steer attention and create expectations about quality, taste, brand personality; aid recognition and recall (Coca-Cola red, Tiffany Blue, Apple). Design shapes expectations.`},
{q:R`Smell in sensory marketing`, a:R`Evokes emotions and autobiographical memories, shapes store evaluations, builds a signature identity (Abercrombie & Fitch, Singapore Airlines, hotel lobbies). Works even without attention.`},
{q:R`Touch in sensory marketing`, a:R`Weight, texture, material → perceived quality; handling → psychological ownership; reduces uncertainty (Apple Stores, fabric in fashion).`},
{q:R`Sound in sensory marketing`, a:R`Tempo sets the pace of behaviour, genre activates associations, sonic logos aid recognition (Intel, Netflix "ta-dum", supermarket music). Often unnoticed.`},
{q:R`Lambda hypothesis`, a:R`Inverted U: too little stimulation → boredom (less attention, engagement, memory); moderate → optimal (attention, positive emotions, recall); too much/incongruent → overstimulation (discomfort, cognitive load, avoidance).`},
{q:R`Three levels of perception`, a:R`No perception (below detection threshold), conscious perception (noticed), unconscious perception (processed without awareness).`},
{q:R`Effectiveness vs ingredient claims`, a:R`Effectiveness: promotion- vs prevention-focused × before vs after use ("moisturizing" vs "non-drying"). Ingredient: presence vs absence focus × artificial vs natural ("with aloe vera" vs "free from silicones").`},
{q:R`Why do absence-/prevention-focused labels work best?`, a:R`Loss aversion, negativity bias, framing effect, heuristics ("free from" = safer/healthier).`},
{q:R`Four labeling archetypes`, a:R`Humble bargain, labeling peacock, claim champion, quiet premium — they perform differently, so pick the right (number of) claims.`}
],
quiz:[
{q:R`What does perception add to sensation?`, opts:[R`A stronger signal at the sensory receptors`,R`Meaning, through selecting, organizing and interpreting sensations`,R`A faster and stronger reaction of the eyes, ears, nose and skin to light and sound`,R`A higher detection threshold for weak stimuli`], correct:1, exp:R`Sensation = raw receptor response; perception adds the meaning.`, area:'perc'},
{q:R`Which is the correct order of the perception stages?`, opts:[R`Attention → exposure → interpretation (attention comes first)`,R`Exposure → interpretation → attention`,R`Exposure → attention → interpretation (meaning is assigned last)`,R`Interpretation → attention → exposure`], correct:2, exp:R`A stimulus first comes into range (exposure), then gets processing (attention), then meaning (interpretation).`, area:'perc'},
{q:R`"The extent to which processing activity is devoted to a particular stimulus" defines …`, opts:[R`attention`,R`exposure`,R`interpretation`,R`sensation`], correct:0, exp:R`Attention = processing devoted to a stimulus.`, area:'perc'},
{q:R`Apple Stores let customers freely handle the devices. Which mechanism does this mainly use?`, opts:[R`A sonic logo that strengthens memory`,R`Psychological ownership through touch`,R`Ambient scent that evokes memories`,R`Unconscious perception of brief visual cues`], correct:1, exp:R`Physical interaction increases psychological ownership and reduces uncertainty.`, area:'senses'},
{q:R`Which takeaway belongs to scent?`, opts:[R`It shapes what consumers expect from a product`,R`It sets the pace of shopping behaviour`,R`It influences consumers even when they do not focus on it`,R`It reduces uncertainty about product attributes such as weight and material`], correct:2, exp:R`Scent works even when it is not the main focus of attention.`, area:'senses'},
{q:R`Netflix’s "ta-dum" and Intel’s five notes are examples of …`, opts:[R`ambient music that slows shoppers down`,R`sonic logos that strengthen recognition and memory`,R`multi-sensory overstimulation that raises the cognitive load of listeners`,R`prevention-focused claims`], correct:1, exp:R`Sonic logos strengthen brand recognition and memory.`, area:'senses'},
{q:R`According to the Lambda hypothesis, what happens with very bright colours, loud music and strong scents at once?`, opts:[R`Optimal experience with the best recall`,R`Boredom and low arousal`,R`No change at all, because more senses always mean more impact and longer attention`,R`Overstimulation with discomfort and possible avoidance`], correct:3, exp:R`Excessive or incongruent cues → sensory overload, higher cognitive load, less enjoyment, avoidance.`, area:'multi'},
{q:R`A scent below the physiological detection threshold leads to …`, opts:[R`no perception, because the receptors do not detect it at all`,R`unconscious perception`,R`conscious perception`,R`interpretation without exposure`], correct:0, exp:R`Below threshold = not detected at all. Unconscious perception = processed without awareness.`, area:'multi'},
]},
{id:'cb-4', kind:'lec', ch:4, title:'Marketing Analytics & A/B Testing', date:'4 Nov 2026',
examWeight:'Goals and criteria of good marketing research, objectivity, reliability and validity, the three research types (exploratory, descriptive, causal) and their methods, correlation vs causation (third variable, spurious correlations), what makes a real experiment / A/B test and its limits — Google Analytics is NOT exam-relevant',
summary:R`**Source:** built from the lecture recording (slides not uploaded yet). Prepares the guest talk on A/B testing (10 Nov) and goes with the reading "When A/B Testing Doesn’t Tell You the Whole Story".

**Why marketing analytics?** Firms spend a lot on marketing, so analytics should improve decisions: pricing, segmentation and targeting, personas, campaign design and communication, positioning and product development. "What gets measured gets managed" (Peter Drucker). Analytics is mostly quantitative but can also be qualitative or use unstructured data.

**What good marketing research is.** Marketing research identifies, collects, analyses and interprets information to improve decisions. It is:
- Systematic :: planned in advance — what to measure, how, and how to analyse it
- Objective :: free from personal bias; tricky when the people who built a product also evaluate it
- Problem-defined :: a **management decision problem** ("Should the ad campaign be changed?") must be translated into a measurable **marketing research problem** ("Determine the effectiveness of the current campaign, e.g. with an A/B test")
- Decision-oriented :: it ends in recommendations and ideas for improvement

**Prerequisites of research.**
- Objectivity :: results do not depend on the researcher, in collection, analysis and interpretation
- Reliability :: the measurement is consistent and the study can be replicated with the same results; running a test several times is a good sign, not a weakness
- External validity :: findings hold in the real world, e.g. the sample represents the target group
- Internal validity :: what we manipulated really caused the effect, not a confounding (third) variable

**Types of analytics.**
- Descriptive :: what is happening (sales figures)
- Diagnostic :: why did it happen
- Predictive :: what will happen
- Prescriptive :: so what — what should we do now

**Primary vs secondary data.** Primary data are collected by the researcher for the question at hand (survey, experiment). Secondary data were collected by someone else (published reports, competitor data, old internal studies).

**Three research types.** The problem gets more specific from left to right.
- Exploratory :: ambiguous problem, no hypotheses ("sales are falling — why?"); expert talks, pilot surveys, secondary data, qualitative interviews, case studies
- Descriptive :: problem is known, structured data; surveys, panels, observation (e.g. conversion rose after five new products — but nothing was manipulated)
- Causal :: explicit problem with hypotheses ("Will buyers purchase more during a promotion?"); does X cause Y? The only method: **experiments**

**Correlation is not causation.**
- Third variable problem :: ice cream sales and sunburn rise together because both are driven by sun and heat; an unmeasured third variable is a confounding variable
- Spurious correlations :: number of storks and population in Oldenburg, mozzarella consumption and PhDs awarded — high correlation, no causation
- Lesson :: in real business data the difference is much harder to see, so causal claims need experiments

**Experiments.** Manipulate the independent variable (e.g. price, button colour) on at least two levels — a control condition and a treatment condition — and measure the dependent variable (e.g. sales, conversion). Example outside marketing: alcohol (none vs a lot) on walking ability. The **A/B test** is the simplest experiment with two groups, cheap and easy, so firms run them daily (button colour → conversion rate).

**Netflix.** Tests nearly all product changes with controlled A/B experiments: recommendation algorithms, user interface, content promotion, title scheduling, streaming algorithms, sign-up and payment. If every member is in about 20 experiments with three variants each, that gives 3.5 billion Netflix experiences — every user sees a unique Netflix. These are field experiments with real users; labs are used e.g. to pre-test new products. Krause’s own field study: telling customers who mixed their own cereal that no one had ever created this combination made them buy more often and spend more.

**Upside-down homepage case.** Version A (normal) ran in the first half of the month, version B (upside down) in the second half; B showed higher engagement (clicks).
- Possible explanations :: confusion creates more clicks (engagement is not always positive), novelty only works short-term, and third variables in the second half — a hit series, a campaign, holidays such as Christmas or Halloween, weather, more people staying home at the end of the month
- Problem :: tests that do not run at the same time are **observation, not experiment**
- Rules :: run the variants **simultaneously**, assign people **randomly**, use **large groups** so the groups are similar (age, gender, interests)
- Correct result :: run in parallel, A performed better than B over the whole month

**Limits of A/B testing** (also in the reading).
- Short-term focus :: we see only one specific short-term outcome, never all the information (clicks vs time spent on the platform)
- Missing metrics :: one metric can mislead, so use several
- Averages hide heterogeneity :: customer groups react differently; a small average gain can hurt some segments
- Baseline :: we test interventions but often miss the benchmark of what customers would do without them
- No "why" :: experiments show that something works, not why — combine with other methods
- Sample size :: with tiny traffic (10 views each) no conclusion is possible; at least about 50–80 people per group. Adding thousands more barely changes a large test

**Evaluation.** t-tests or ANOVAs; the p-value shows how likely a result this strong would be by pure chance; below 0.05 the result is considered significant (the chance of being wrong is under 5%).

**Online vs offline.** Online, randomisation is easy (show low and high prices to random visitors). In physical stores it is nearly impossible to show different prices to different customers at the same time, so firms test in different weeks and try to control confounding variables.

**Google Analytics (not exam-relevant).** Free industry standard with four reports: audience (users, sessions, time on page, bounce rate, new vs returning), acquisition (organic, referral, direct), behaviour (how people navigate the site) and conversion (custom goals and funnels, e.g. where people drop out of the checkout).

**Checked against the LS 4 slides (uploaded on Canvas) — additional slide content:**

**Learning outcomes on the slides:** marketing research is the systematic and objective identification, collection, analysis, dissemination and use of information; it must be objective, reliable and valid; it improves decisions in areas like product development, segmentation and pricing; insights come from exploratory, descriptive and causal research (experiments are a common tool in consumer behaviour); companies use A/B tests and continuous experimentation because it has economic value; Google Analytics is a powerful tool for customer insights and reports.

**Why marketing analytics is important (slide list):**
- Shows the picture of the company’s marketing efforts (budget, spending)
- Maximises ROI and identifies areas of improvement
- Shows the impact of marketing activities
- Portrays customer insights and improves customer understanding (target audience identification)
- Helps to understand and monitor trends over time
- Facilitates marketing decisions and future actions (e.g. changing the market proposition)

**Definition of marketing research:** the identification, collection, analysis, dissemination and use of information to improve decision making about the identification and solution of problems and opportunities in marketing. Four characteristics:
- Systematic :: systematic planning at all stages of the research process
- Objective :: free from personal or political biases — "Find it and tell it like it is!"
- Uses information :: define the problem, determine the information needed, identify sources, choose collection and analysis methods
- Assists decision making :: findings, implications and recommendations in a useful format

**Management decision problem vs marketing research problem:**
- Management decision problem :: what the decision maker has to do · action oriented · focuses on symptoms
- Marketing research problem :: what information is needed and how to obtain it · information oriented · focuses on underlying causes
- Examples :: "Should a new product be introduced?" → determine preferences and purchase intentions · "Should the campaign be changed?" → determine its effectiveness (A/B testing) · "Should the price be increased?" → determine price elasticity and the impact of price levels on sales and profits

**Data.** Information, especially facts or numbers, collected to be examined and used to help decision makers.
- Data types :: structured (e.g. Excel) vs unstructured (e.g. pictures)
- Metric / numerical :: ratio (age, income) and interval (IQ scores)
- Non-metric / categorical :: ordinal (purchase frequency) and nominal (gender, regions)
- Data analytics :: examining datasets to draw conclusions, increasingly with specialised software

**Requirements as defined on the slides:**
- Objectivity :: results independent of the researcher — in data collection, analysis and interpretation
- Reliability :: formal accuracy; results replicable and free from measurement error; errors arise when environmental conditions change or the measurement tool is imprecise
- Validity :: substantial accuracy; internal validity = exclusion of confounding factors, external validity = representative results

**Key moments for market insights:**
- Past (looking back) :: past behaviour, consumption patterns over time, historical market data, statistics and trends
- Present (real time) :: tracking consumer behaviour in real time
- Future (looking forward) :: predicting behaviour, trend forecasting, statistical modelling

The four analytics types run from information to insight to action: descriptive (what happened?), diagnostic (why is it happening?), predictive (what is likely to happen?), prescriptive (what to do, what is required?).

**Primary vs secondary research:**
- Primary :: collected by the company itself or a research firm for a specific purpose — experimental or non-experimental (quantitative vs qualitative)
- Secondary :: already compiled and often widely available, not collected for this purpose — usually more time- and cost-effective; internal or external data

**Research types on the slides (Malhotra):**
- Exploratory :: objective = discovering ideas and insights; flexible, versatile, front end of the research design; methods: expert surveys, pilot surveys, qualitative secondary data, qualitative research
- Descriptive :: objective = describing market characteristics or functions; prior specific hypotheses, preplanned and structured; methods: quantitative secondary data, surveys, panels, observations, case studies
- Causal :: objective = cause-and-effect relationships; prior hypotheses, manipulation of one or more independent variables, control of other mediating variables; method: experiment

**Causality vs correlation (slide definitions):**
- Causality :: cause-and-effect — one variable directly leads to a change in another, "A causes B" (directional); smoking → higher lung-cancer risk; "if x, then y" (more advertising → more sales; user experience → conversion; price change → revenue)
- Correlation :: a statistical association that measures the degree of relationship but does not imply causation; ice cream sales and drowning both rise because of hot weather
- Consequences of wrong insights :: financial risk — budgets in ineffective channels or target groups, lost market share through wrong advertising or pricing, fines after data-security breaches

**Experiments** deliberately manipulate the environment or impose a treatment to measure the effect of one variable on another (e.g. testing different promotional strategies). **A/B testing** compares two or more versions of a webpage or app in real time to see which performs better, to optimise user experience and key metrics: conversion rate, click-through rate, lower bounce rate, lower cart abandonment. Netflix also uses A/B tests in software deployment to catch bugs quickly.

**Reading discussion — when does A/B testing not tell the whole story?**
- Customer heterogeneity :: an average positive effect can hide negative effects in some segments
- Short-term focus :: immediate conversions may not reflect long-term customer value
- Wrong metrics :: more clicks do not necessarily mean higher satisfaction or profitability
- No "why" :: tests show which version performs better, not why
- Unintended consequences :: one KPI improves while other outcomes suffer

**Digital analytics** (definition): measuring, collecting, analysing and reporting the behaviour of website visitors to understand and optimise web usage. Use cases: performance measurement (traffic, leads, sales), user insights (preferences, demographics, segmentation), campaign effectiveness (channels, content), trend identification and ROI analysis — needed for optimised strategies and budget allocation; many touchpoints of the customer journey can be measured.

**Google Analytics details from the slides** (the lecture said GA is not exam-relevant): free, industry standard (98 % of sites), simple, customisable, integrates with other Google products. Audience report: users (unique users with at least one session), session (interactions in a time frame, ends after about 30 minutes of inactivity), pageviews, pages per session, average session duration, bounce rate (left from the entrance page with only one pageview), new vs returning visitors. Acquisition: organic, referral, direct. Behaviour: which pages and actions, how visitors move. Conversion: goal completions and funnels (where do people drop out?). Also demographics (age, gender, interests) as a basis for segmentation.`,
cards:[
{q:R`Management decision problem vs marketing research problem`, a:R`Management: broad and not directly measurable ("Should the ad campaign be changed?"). Research: translated into something measurable ("Determine the effectiveness of the current campaign, e.g. via A/B test").`},
{q:R`Reliability vs validity`, a:R`Reliability: consistent, replicable results. Validity: external = holds in the real world (representative sample); internal = the manipulation really caused the effect (no confounding variable).`},
{q:R`Four types of analytics`, a:R`Descriptive (what happens), diagnostic (why), predictive (what will happen), prescriptive (so what — what should we do).`},
{q:R`Three research types and their methods`, a:R`Exploratory (no hypotheses; expert talks, pilot surveys, secondary data, qualitative interviews, case studies) · descriptive (surveys, panels, observation) · causal (hypotheses; experiments only).`},
{q:R`Third variable problem`, a:R`Two variables correlate because an unmeasured third (confounding) variable drives both — ice cream and sunburn both rise with sun.`},
{q:R`What makes a valid experiment / A/B test?`, a:R`Independent variable on at least two levels (control vs treatment), variants run at the same time, random assignment, large enough groups (about 50–80+ per group); evaluate with t-test/ANOVA, p < 0.05.`},
{q:R`Upside-down Netflix case: what went wrong?`, a:R`A and B ran in different halves of the month → observation, not experiment; third variables (new series, holidays, campaigns) could explain the result. Run them in parallel.`},
{q:R`Limits of A/B testing`, a:R`Short-term focus, missing metrics, averages hide customer heterogeneity, missing baseline, no explanation of why, too little data.`}
],
quiz:[
{q:R`Which criterion of good marketing research is at risk when the product developers evaluate their own product?`, opts:[R`Objectivity`,R`Reliability`,R`External validity`,R`Decision orientation`], correct:0, exp:R`Research must be free from personal bias; the people who built the product want it to succeed.`, area:'mra'},
{q:R`A firm runs the same A/B test five times and gets the same result each time. What does this show?`, opts:[R`High reliability`,R`High external validity`,R`Low objectivity`,R`A third-variable problem`], correct:0, exp:R`Replicable results = reliability. Repeating a test is a strength, not a weakness.`, area:'mra'},
{q:R`"Should the price of the product be reduced?" is an example of …`, opts:[R`a marketing research problem that can be measured directly`,R`a management decision problem that must be translated first`,R`a causal hypothesis that is ready to be tested in a lab`,R`a descriptive finding taken from a customer panel`], correct:1, exp:R`Management questions are broad; research has to turn them into something measurable, e.g. testing the effect of two price levels on sales.`, area:'mra'},
{q:R`Which analytics type answers "so what — what should we do now?"`, opts:[R`Descriptive`,R`Diagnostic`,R`Predictive`,R`Prescriptive`], correct:3, exp:R`Descriptive = what happens, diagnostic = why, predictive = what will happen, prescriptive = what to do.`, area:'mra'},
{q:R`Sales are falling and nobody knows why. The firm talks to experts and runs open interviews. Which research type is this?`, opts:[R`Causal`,R`Descriptive`,R`Exploratory`,R`Prescriptive`], correct:2, exp:R`Ambiguous problem, no hypotheses, qualitative methods = exploratory.`, area:'mra'},
{q:R`Why do ice cream sales and sunburn rates correlate?`, opts:[R`Eating ice cream makes the skin more sensitive to the sun`,R`A third variable, sun and heat, drives both of them`,R`People with sunburn buy ice cream to cool down`,R`It is a spurious correlation without any common cause`], correct:1, exp:R`Third variable problem: the sun is the actual cause of both. Storks and babies would be a spurious correlation.`, area:'caus'},
{q:R`Which method can establish cause and effect?`, opts:[R`A large representative survey`,R`A consumer panel over several years`,R`Observation of website conversions`,R`An experiment that manipulates X`], correct:3, exp:R`Only experiments manipulate the independent variable on at least two levels; surveys, panels and observation only show correlations.`, area:'caus'},
{q:R`Netflix shows version A in the first half of the month and version B in the second half. Why is this not an experiment?`, opts:[R`The groups were too small for statistics`,R`The variants did not run at the same time`,R`Netflix did not measure the conversion rate`,R`Only two variants were compared with each other`], correct:1, exp:R`Tests that do not run simultaneously are observation; new series, holidays or campaigns in the second half could cause the difference.`, area:'abx'},
{q:R`Which is NOT a limit of A/B testing named in the lecture?`, opts:[R`Averages hide differences between customers`,R`It shows that something works, not why`,R`It can never be randomised in online settings`,R`It focuses on short-term outcomes`], correct:2, exp:R`Online is where randomisation is easiest; in physical stores it is hard.`, area:'abx'},
{q:R`According to Krause, when is an A/B test result usually considered trustworthy?`, opts:[R`When the treatment group is larger than the control group`,R`When the p-value is below 0.05 and each group is large enough`,R`When the test ran in two different months with similar weather`,R`When at least one group showed more clicks than the other one`], correct:1, exp:R`Evaluate with t-test or ANOVA; p < 0.05 and at least about 50–80 people per group.`, area:'abx'}
]},

/* ------------------------------------------------------------ LS 5 ------------------------------------------------------------ */
{id:'cb-5', kind:'lec', ch:5, title:'Consumer Learning & Brand Loyalty', date:'11 Nov 2026',
examWeight:'Learning definition, behavioral (classical + instrumental conditioning) vs cognitive learning (observational learning, four conditions), consumer socialization and its agents, brand loyalty as the outcome of learning: definition, true vs spurious loyalty, Aaker pyramid, benefits, satisfaction-loyalty-profit chain — Krause (8 Dec): "focus on consumer learning, the learning theories and brand loyalty with the different types" · CRM is NOT in the exam',
summary:R`**Source:** slides of LS 5 (uploaded on Canvas) plus the recap in the exam-prep session on 8 Dec. Goes with the reading "Starbucks’s Loyalty Reigns" (cb-r5).

**Krause in the recap (8 Dec):** be able to give **one example for each of the two learning theories**. Focus on consumer learning, the learning theories and the types of brand loyalty. **No questions on CRM.** Typical MC: "Which of the following **best** defines brand loyalty?" (only one answer correct).

**Learning outcomes:**
- Learning :: an ongoing process; there are behavioral and cognitive learning theories
- Consumer socialization :: the process by which we learn to be consumers
- Brand loyalty :: the outcome of consumer learning → customer retention and higher willingness to pay, so marketers try to boost it
- CRM :: the strategic interaction with customers to increase brand loyalty (not in the exam)

**Learning** = a (relatively) permanent change in behaviour caused by experience. It is an ongoing process that is constantly revised; even our tastes are learned.

**Consumer learning** = the process by which individuals acquire the purchase and consumption knowledge (information about products and services) that they apply to their future buying and consumption behaviour.

**Two learning theories:**
- Behavioral learning :: learning as a result of responses to external events; the mind is a **black box**; main approaches: classical and instrumental (operant) conditioning; e.g. a consumer who gets a compliment on a product choice is more likely to buy the brand again
- Cognitive learning :: learning as internal mental processes; people are problem-solvers who actively use information from the world around them; main approach: **observational learning** (modeling = imitating the behaviour of others)

**Classical conditioning** pairs a stimulus that already triggers a response with a neutral stimulus until the neutral one triggers the response on its own.
=> Unconditioned stimulus (UCS: popular music) → unconditioned response (UCR: positive emotions)
=> UCS + conditioned stimulus (CS: Volkswagen brand) shown together repeatedly
=> CS (Volkswagen) alone → conditioned response (CR: positive emotions)

**Instrumental (operant) conditioning:** we learn to perform behaviours that produce positive outcomes and avoid those that yield negative outcomes. Three ways:
- Positive reinforcement :: a reward (bonus points, a free coffee)
- Negative reinforcement :: avoiding something unpleasant (buy the deodorant to avoid embarrassment)
- Punishment :: receiving a penalty or losing a privilege (late fee, losing status)
- Marketing application :: loyalty programmes with status levels, e.g. Qantas Frequent Flyer Bronze → Silver → Gold → Platinum → Platinum One; Starbucks Stars and Gold status

**Cognitive learning** = internal mental process, consumers as problem-solvers. Whether they can learn cognitively depends on their familiarity with the information, its relevance, their interest in it and their ability to process the form in which it is provided.

**Observational learning:** the consumer acquires and performs a behaviour earlier demonstrated by a model. Four conditions must be met:
=> Attention (focuses on the model’s behaviour) → Retention (keeps it in memory) → Production processes (is able to perform it) → Motivation (a situation arises in which the behaviour is useful)

**Consumer socialization** = the (lifelong) process in which (future or current) consumers acquire skills, knowledge and attitudes relevant to their performance as consumers in the marketplace (socialization theory explains how young consumers learn to shop; Quintal et al., 2016). Agents that influence us:
- Family & parents :: early role models, values, consumption norms (biggest influence at a young age)
- Peers :: social norms, advice, status, trends
- Social media & influencers :: trends, reviews, role models, communities
- AI & algorithms (e.g. ChatGPT) :: information, recommendations, personalised offers, new ideas
- Education & schools :: consumer knowledge such as financial literacy, sustainability
- Products & packaging :: design, information, claims, cues at the point of sale
- Brands & advertising :: persuasion, brand values, aspirational lifestyles
- Media :: TV, streaming, online news, reviews, user-generated content

**Why consumer learning?** For marketers the main reason is to develop ("learn") brand loyalty: brand loyalty = customer retention = sales growth.

**Brand loyalty** = the degree to which a consumer constantly purchases the same brand within a particular product class. It is the (positive) outcome of consumer learning — we memorise exceptional brand experiences. High loyalty goes with **low** price sensitivity.

**Loyalty pyramid (Aaker, 1996)**, bottom to top:
=> Switcher (price sensitive, indifferent, no brand loyalty) → Habitual buyer (no reason to change) → Satisfied buyer with switching costs → Likes the brand → Committed to the brand

**True vs spurious brand loyalty:**
- Attitudinal components → true brand loyalty :: satisfaction, emotional bonding, trust, risk reduction, history with the brand = high relative brand attitude
- Behavioral components → spurious brand loyalty :: lack of viable alternatives, habit, convenience, vendor lock-in = mostly situational constraints
- Example (Krause) :: you buy at the only drugstore nearby; if a second drugstore opened, you would switch — repurchase that looks like loyalty but is not
- Measurement problem :: if loyalty is measured only as repurchase behaviour, it partly captures spurious loyalty

**Benefits of (true) brand loyalty:**
- Acceptance of product extensions
- Willingness to pay higher prices, lower sensitivity to price increases
- Longer tenure as a customer; existing customers cost much less to serve
- Defence against competitors cutting prices; barriers to entry for new competitors
- New customers through word of mouth

**Satisfaction-loyalty-profit chain** (Anderson & Mittal 2000): product, service and employee performance → customer satisfaction (value for the customer) → retention / loyalty → revenue / profit (value from the customer).

**How to boost brand loyalty:**
- Deliver (exceptional) value
- Encourage reviews and customer success stories = word of mouth and trust
- Run integrated promotion campaigns
- Segment loyalty levels and reward accordingly = use consumer learning
- Use technologies such as predictive AI to personalise experiences and offers

**Reading discussion (Starbucks):** how does Starbucks create loyalty, and which types of learning are involved? Rewards and Stars = instrumental conditioning (positive reinforcement), status levels, convenience of the app (habit), personalisation — see cb-r5. Krause: in the exam she may ask for examples of brand loyalty that connect to the case, but any fitting example counts.

**CRM (not in the exam):** learning explains how loyalty develops; CRM is how firms systematically manage and strengthen it with customer data — practices, strategies and technologies to manage and analyse customer interactions and data across the customer lifecycle. Cycle: customer interactions (app use, purchases) → customer data & insights (history, preferences, frequency) → tailored CRM activities (personalised offers, recommendations, Stars) → loyalty & value (repeat purchases, higher spending) → back to interactions.`,
cards:[
{q:R`Learning vs consumer learning`, a:R`Learning: a relatively permanent change in behaviour caused by experience. Consumer learning: the process by which people acquire purchase and consumption knowledge that they apply to future buying and consumption behaviour.`},
{q:R`Behavioral vs cognitive learning`, a:R`Behavioral: responses to external events, mind = black box, classical and instrumental conditioning. Cognitive: internal mental processes, consumers as problem-solvers, observational learning (modeling).`},
{q:R`Classical conditioning with the VW example`, a:R`UCS popular music → UCR positive emotions. Pair the music repeatedly with the CS Volkswagen. Later VW alone → CR positive emotions.`},
{q:R`Three forms of instrumental conditioning`, a:R`Positive reinforcement (reward), negative reinforcement (avoid something unpleasant), punishment (penalty or loss of a privilege). Application: loyalty programmes such as Qantas Frequent Flyer tiers.`},
{q:R`Four conditions of observational learning`, a:R`Attention → retention → production processes (able to perform) → motivation (behaviour becomes useful).`},
{q:R`Consumer socialization + two agents`, a:R`The lifelong process in which consumers acquire skills, knowledge and attitudes relevant to their performance as consumers. Agents: family & parents, peers, social media & influencers, media, brands & advertising, AI & algorithms, schools, products & packaging.`},
{q:R`Brand loyalty (definition)`, a:R`The degree to which a consumer constantly purchases the same brand within a particular product class; the positive outcome of consumer learning.`},
{q:R`True vs spurious brand loyalty`, a:R`True: attitudinal — satisfaction, emotional bonding, trust, risk reduction, history = high relative attitude. Spurious: behavioral, situational — no alternatives, habit, convenience, vendor lock-in (the only drugstore nearby).`},
{q:R`Aaker loyalty pyramid`, a:R`Switcher → habitual buyer → satisfied with switching costs → likes the brand → committed to the brand.`},
{q:R`Benefits of brand loyalty`, a:R`Acceptance of extensions, higher willingness to pay / lower price sensitivity, longer tenure, cheaper to serve, defence against price cuts, entry barriers, word of mouth.`}
],
quiz:[
{q:R`A consumer keeps buying the same washing powder because it is the only brand sold in the one supermarket in the village. This is …`, opts:[R`True brand loyalty based on emotional bonding`,R`Spurious brand loyalty based on situational constraints`,R`Classical conditioning of the brand name`,R`Observational learning from a model`], correct:1, exp:R`Repurchase caused by lack of alternatives = behavioral component = spurious loyalty.`, area:'loy'},
{q:R`In the Volkswagen example, what is the conditioned stimulus?`, opts:[R`The popular music`,R`The positive emotions`,R`The Volkswagen brand`,R`The TV channel`], correct:2, exp:R`Music = UCS, emotions = UCR/CR, VW = CS that alone triggers the emotions after pairing.`, area:'learn'},
{q:R`An airline lets frequent flyers climb from Silver to Gold status with extra perks. Which learning principle is used?`, opts:[R`Classical conditioning`,R`Observational learning`,R`Positive reinforcement (instrumental conditioning)`,R`Negative reinforcement`], correct:2, exp:R`Repeated flying is rewarded = positive reinforcement.`, area:'learn'},
{q:R`Which is NOT one of the four conditions of observational learning?`, opts:[R`Attention`,R`Retention`,R`Repetition of a reward`,R`Motivation`], correct:2, exp:R`The four: attention, retention, production processes, motivation. Rewards belong to instrumental conditioning.`, area:'learn'},
{q:R`Which statement on consumer socialization is correct?`, opts:[R`It ends when a person turns 18`,R`It is a lifelong process influenced by agents such as family, peers and social media`,R`It only describes how advertising persuades children`,R`It is a synonym for brand loyalty`], correct:1, exp:R`Parents matter most early on; later peers, social media, media, AI etc.`, area:'soc'},
{q:R`High brand loyalty usually goes with …`, opts:[R`high price sensitivity`,R`low price sensitivity`,R`a preference for comparing brands on price`,R`more brand switching`], correct:1, exp:R`Loyal customers accept higher prices; Krause used this to rule out the price-comparison option in her sample question.`, area:'loy'},
{q:R`Which level sits at the top of Aaker’s loyalty pyramid?`, opts:[R`Likes the brand`,R`Satisfied with switching costs`,R`Committed to the brand`,R`Habitual buyer`], correct:2, exp:R`Switcher → habitual → satisfied with switching costs → likes the brand → committed.`, area:'loy'}
]},

/* ------------------------------------------------------------ LS 6 ------------------------------------------------------------ */
{id:'cb-6', kind:'lec', ch:6, title:'Affect & Motivation', date:'18 Nov 2026',
examWeight:'Why emotions matter (evaluations, judgements, decisions; affect-as-information heuristic), affect vs emotion vs mood, measuring affect — self-reported (PANAS, affective slider) vs automatic (fMRI, facial expression analysis, skin conductance) with pros and cons, motivation (needs, wants, goals), drive theory, motivation process, intrinsic vs extrinsic, utilitarian vs hedonic, Maslow — Krause (8 Dec): the most important part is HOW to measure affective responses',
summary:R`**Source:** slides of LS 6 (uploaded on Canvas) plus the recap in the exam-prep session on 8 Dec. Goes with the reading "The New Science of Customer Emotions" (cb-r6).

**Krause in the recap (8 Dec):** "Most important from my perspective is how we actually are able to measure affective response — I would definitely focus on that." Have one or two examples per measurement category and know their advantages and disadvantages. You do not need to explain in detail how fMRI or facial expression analysis works technically.

**Learning outcomes:**
- Emotions affect evaluations, judgements and decisions
- Emotions are important but hard to measure; there are many approaches
- Motivation is based on needs, wants and goals; drive theory is one of the most important theories
- Individual needs shape consumption; Maslow’s hierarchy affects decision making
- Emotions and emotional motivators are different and must be assessed differently

**Why emotions matter (examples):**
- When evaluating brands, consumers primarily use emotions (personal feelings and experiences) rather than information (attributes, features, facts)
- The emotional response to an ad influences purchase intention far more than the ad’s content
- Positive emotions towards a brand influence loyalty far more than trust and other attribute-based judgements
- Affect-as-information (Schwarz 2000; Clore & Parrott 1991) :: feelings serve as information when weighing pros and cons — a heuristic: "How do I feel when choosing X over Y?"

**Terms:**
- Affect :: raw emotional responses, positive or negative, made up of emotions **and** mood
- Emotions :: more intense than mood, linked to a specific triggering event (receiving a gift), can change in a second; co-occurring emotions make up affect
- Mood :: a temporary positive or negative affective state with low to moderate arousal, longer-lasting
- Ekman’s six basic emotions :: happiness (positive); anger, disgust, fear, sadness (negative); surprise

**Measuring affect** — how do we measure something consumers feel but cannot always articulate?
- Self-reported measures :: what consumers consciously report feeling; e.g. **PANAS** (Positive and Negative Affect Schedule: 20 emotions on a 5-point Likert scale, longer versions up to 60, often a short form), discrete emotion scales, **affective slider** (valence: how pleasant? and arousal: how activated?)
- Automatic / non-self-report measures :: physiological and behavioural responses; e.g. **fMRI** (brain activity via blood flow: an active brain area gets more blood; which areas belong to which emotion is still researched), heart rate, skin conductance, **facial expression analysis** (FaceReader: unobtrusive, can measure over time; detects happy, sad, angry, surprised, scared, disgusted, neutral and calculates affect)
- AI-based text analysis :: infers valence and arousal from written or spoken language; LIWC (Linguistic Inquiry and Word Count) is a dictionary-based baseline, LLMs capture semantic and contextual cues; used for customer feedback, social media monitoring, open survey answers

**Self-reported vs automatic (comparison slide):**
- What is measured :: subjective experience (what people consciously feel) vs physiological or behavioural responses (arousal, facial activity)
- Conscious self-assessment :: usually yes vs usually no
- Continuous measurement :: possible but intrusive (repeated ratings) vs often possible (ongoing skin conductance, heart rate)
- Identifying specific emotions :: possible with suitable scales (joy, anger, nostalgia) vs often difficult (many signals are not emotion-specific)
- Limitations :: recall bias, social desirability, limited awareness vs ambiguous interpretation, measurement artefacts, context dependence
- Consumer example :: "This ad made me anxious." vs higher skin conductance during the ad (higher arousal)

**Motivation** is based on needs, wants and goals (often used interchangeably).

**Drive theory:** a very basic theory built on biological needs. A need produces an unpleasant state of arousal, which motivates us to reduce it; drive = the degree of arousal.
=> Need (food, water) → drive (hunger, thirst) → drive-reducing behaviour (eating, drinking)

**Motivation process model:**
=> Unfulfilled needs, wants and goals → tension → drive (shaped by personality, perception, learning, attitudes) → behaviour → need fulfilment → tension reduction

**Intrinsic vs extrinsic motivation:** intrinsic = enjoyment, purpose, growth, curiosity, passion, self-expression, fun; extrinsic = promotions, benefits, price reductions. Intrinsic motivation is often most important but hard to influence.

**Utilitarian vs hedonic motivation:**
- Utilitarian :: functionality of shopping — most convenient lunch place, a tank of gas, retailers seen as useful and easy, air freshener to cover a smell, gift shopping out of obligation
- Hedonic :: enjoyment of the shopping experience itself — a trendy new restaurant, driving fast on a curvy road, retailers seen as fun, air freshener because you like the smell, enjoying the act of giving

**Maslow’s hierarchy of needs** (lower-level needs must be fulfilled to some extent before higher ones matter), with products and ad examples:
- Physiological (water, sleep, food) :: medicines, staples, generics — Quaker Oat Bran
- Safety (security, shelter, protection) :: insurance, alarm systems, investments — Allstate "You’re in good hands"
- Belongingness (love, friendship, acceptance) :: clothing, grooming, clubs, drinks — Pepsi generation
- Ego needs (prestige, status, accomplishment) :: cars, credit cards, liquors — Royal Salute Scotch
- Self-actualization (self-fulfilment, enriching experiences) :: hobbies, travel, education — U.S. Army "Be all you can be"
- Marketer usage :: Volvo moves the car from the ego level down to **safety** ("We invented seatbelts!"); firms also target the focus on lower-level needs

**Needs and buying behaviour:** needs are individual and change quickly; consumers struggle to articulate them, have latent needs they do not know about and often do not know what they want until they see it; it is impossible to know all needs, but evaluating needs helps segmentation.

**Reading insights (Magids et al.):** an emotion ("I feel anxious") differs from an emotional motivator ("I want to feel secure"). Motivators reflect deep needs (belonging, freedom, identity); emotional connection predicts repeat purchases, loyalty and advocacy; fully connected customers are worth on average +52% vs highly satisfied ones — but motivators are hard to identify because customers may not be aware of them. Question on the slide: do consumers buy because of how they feel, or because of how they **want** to feel?`,
cards:[
{q:R`Affect vs emotion vs mood`, a:R`Affect: raw positive/negative response made of emotions and mood. Emotion: intense, linked to a specific trigger, short. Mood: temporary state, low to moderate arousal, longer-lasting.`},
{q:R`Affect-as-information`, a:R`Feelings serve as information when weighing a decision — a heuristic: "How do I feel when choosing X over Y?" (Schwarz; Clore & Parrott).`},
{q:R`Self-reported measures of affect`, a:R`PANAS (20 emotions, 5-point Likert), discrete emotion scales, affective slider (valence + arousal). Pro: specific emotions identifiable. Con: recall bias, social desirability, limited awareness, intrusive when repeated.`},
{q:R`Automatic measures of affect`, a:R`fMRI (blood flow in brain areas), facial expression analysis / FaceReader, heart rate, skin conductance. Pro: no conscious self-assessment, continuous. Con: signals not emotion-specific, ambiguous interpretation, artefacts, context dependence.`},
{q:R`Drive theory`, a:R`Biological need → unpleasant arousal (drive, e.g. hunger) → drive-reducing behaviour (eating). Drive = degree of arousal.`},
{q:R`Utilitarian vs hedonic motivation`, a:R`Utilitarian: functionality of shopping (gas, convenient lunch). Hedonic: enjoyment of the experience itself (trendy restaurant, fun retailer).`},
{q:R`Maslow levels bottom → top`, a:R`Physiological → safety → belongingness → ego (status) → self-actualization. Volvo "We invented seatbelts" targets safety.`},
{q:R`Emotion vs emotional motivator`, a:R`Emotion: "I feel anxious." Motivator: "I want to feel secure." Fully connected customers are worth +52% vs highly satisfied ones.`}
],
quiz:[
{q:R`Which statement about affect is correct?`, opts:[R`Affect refers to mood and excludes specific emotions`,R`Affect is a combination of emotions and mood`,R`Affect only describes negative feelings`,R`Affect is the same as motivation`], correct:1, exp:R`Krause’s sample MC: "affect excludes emotions" is wrong.`, area:'aff'},
{q:R`A company records viewers’ faces with a webcam while they watch an ad and lets software classify happy, sad or surprised. This is …`, opts:[R`a self-reported measure`,R`an automatic measure (facial expression analysis)`,R`PANAS`,R`an affective slider`], correct:1, exp:R`FaceReader-type analysis works without conscious self-assessment.`, area:'meas'},
{q:R`Which is a typical limitation of self-reported measures?`, opts:[R`Measurement artefacts from sensors`,R`Social desirability and recall bias`,R`They cannot identify specific emotions`,R`They require an MRI scanner`], correct:1, exp:R`Artefacts and non-specific signals are limits of automatic measures.`, area:'meas'},
{q:R`The affective slider measures …`, opts:[R`20 emotions on a Likert scale`,R`valence and arousal`,R`blood flow in the brain`,R`skin conductance`], correct:1, exp:R`Valence = how pleasant, arousal = how activated. 20 emotions = PANAS.`, area:'meas'},
{q:R`According to drive theory, what motivates behaviour?`, opts:[R`The wish for status and prestige`,R`Reducing an unpleasant state of arousal caused by a biological need`,R`Rewards from loyalty programmes`,R`Imitating role models`], correct:1, exp:R`Need → drive (arousal) → drive-reducing behaviour.`, area:'motiv'},
{q:R`Volvo’s ad "Fact: We invented seatbelts!" addresses which Maslow level?`, opts:[R`Physiological`,R`Safety`,R`Belongingness`,R`Self-actualization`], correct:1, exp:R`It moves a car (usually ego/status) to the safety level.`, area:'motiv'},
{q:R`Going to a trendy new restaurant just for the experience is an example of …`, opts:[R`utilitarian motivation`,R`hedonic motivation`,R`extrinsic motivation through price reductions`,R`negative reinforcement`], correct:1, exp:R`Enjoyment of the experience itself = hedonic.`, area:'motiv'}
]},

/* ------------------------------------------------------------ LS 8 · EXAM PREP ------------------------------------------------------------ */
{id:'cb-8', kind:'lec', ch:8, title:'Exam Prep & Q&A — what Krause said', date:'8 Dec 2026',
examWeight:'Exam format and answer sheet, what is (not) asked per session, how open questions are graded (name / describe / explain + points), and Krause’s 6 sample MC + 6 sample open questions — she uploads these slides with answers on Canvas',
summary:R`**Source:** transcript of the last session (8 Dec, exam prep). Krause went through the six content sessions, said what matters most, and showed one sample MC and one sample open question per session. She will upload the slides with the right answers.

**Exam facts:**
- Date :: Wed 16 Dec; CB and Marketing are written one after the other — usually CB (Krause) first, hand it in, then Henkel’s Marketing exam; max **75 minutes each**
- Points :: course 90 points; the written exam is 75 — **24 MC questions = 60 points** (2.5 each) + **open part 15 points**
- Open part :: **4 questions on 3 topics** (one topic is split into two smaller questions)
- MC :: 5 statements, 1 to 5 correct, never zero correct; points depend on how many statements you marked correctly
- "Best" questions :: 1–2 of the 24 MC ask for the **best** answer (the word is underlined) → then only ONE statement is correct
- Answer sheet :: page 2 has an overview table with 24 lines; **only that table is graded** — you may work on the question pages, but transfer everything
- Correcting a cross :: fill/colour the whole box so the cross is no longer visible
- Time :: one MC ≈ 2.5 points ≈ 2.5 minutes; use the points as a time guide; there is plenty of time; extra paper is available

**Readings and guest lectures:**
- Readings are relevant, but **no detailed questions** about them; they help as sources of examples (e.g. the Starbucks case for brand-loyalty examples — any other fitting example is also fine); no need to learn them by heart
- Guest lectures :: the presentations "don’t have much impact on the exam"; useful for examples, but "I won’t ask about something written on slide 24"
- Slides on Canvas :: Oracle (Philip Bradonjic) is up, Florian Knieß (Aybee) should follow; the OC&C deck will **not** be shared (client material)

**How open questions are graded — read the operator:**
- Name :: just the names, no sentences needed
- Describe :: 1–2 sentences that show you understood it
- Explain / define :: your own words are fine; no need to reproduce slide wording 1:1 — understanding counts
- Exception :: category names you must know exactly (e.g. the three types of decision making: cognitive, habitual, affective)
- Answer **every part** of a question — students often forget e.g. the example part
- Own examples are always fine as long as they illustrate the concept

**What matters per session (Krause’s recap):**
- LS 1 :: internal vs external influences, segmentation needs more than demographics; three types of decision making (cognitive, habitual, affective) — "you have to remember them"; the five cognitive stages; heuristics (price-quality, covariation) — know one or two examples; heuristics can turn into biases. Consumer decision making "will for sure be a big chunk of the exam"
- LS 2 :: irrational decisions, visual illusions → cognitive limitations; default bias (organ donation, also experts), hyperchoice (Barry Schwartz), **asymmetric dominance / decoy** (Economist, Rome vs Paris, dating study); customer journeys and personas (2–5 per product)
- LS 3 :: perception in three stages (exposure, attention, interpretation); sensory marketing and the senses; multisensory marketing and Lambda hypothesis (inverted U). **Product claims / front-of-pack: NO questions**
- LS 4 :: marketing research is systematic, objective, reliable, valid; exploratory vs descriptive vs **causal** (only experiments establish causality, A/B test is the simplest); Netflix case — external/confounding variables; run variants **at the same time** and **randomise**. "There will for sure be questions about A/B testing." **Google Analytics: NO questions**
- LS 5 :: consumer learning, behavioral (classical + operant conditioning) vs cognitive learning — one example each; consumer socialization and its agents; brand loyalty, true vs spurious. **CRM: NO questions**
- LS 6 :: affect = mood + emotions; emotions predict better than product attributes; **measuring affect** (self-reported: PANAS, affective sliders; automatic: fMRI, facial expression analysis) with pros and cons = most important; motivation: drive theory, needs/wants/goals, Maslow
- LS 7 (technology & consumer choice) was **not** part of the recap

**Sample open questions and Krause’s points** (all in Open Questions, tagged Lecture 8):
- Three types of decision making — name, describe, example :: 1.5 P for the names + 0.5 per description + 0.5 per example = **4.5 P**
- Asymmetric dominance — explain + example :: 1 P explanation + 2 P example = **3 P**
- Multisensory marketing — a) define b) practical example c) Lambda hypothesis :: points per sub-question are printed on the sheet
- A/B testing — a) what it is, how it works, purpose b) design one for an online retailer and say how you evaluate success :: part b gets more points
- Consumer socialization — explain + two factors :: **2 P** (half a point per factor)
- Measuring emotions for several ads — one self-reported + one automatic measure :: points for naming and for the explanation

**Krause’s closing advice:** go through the material in detail once more; all sample examples come from class. She answers questions until the day before the exam (not the night before).`,
cards:[
{q:R`CB exam structure`, a:R`75 points in max 75 min: 24 MC × 2.5 = 60 + open part 15 (4 questions on 3 topics). CB first, then Marketing. Only the answer table on page 2 is graded.`},
{q:R`"Best" in an MC question`, a:R`Underlined "best" = only one statement is correct (1–2 such questions among the 24).`},
{q:R`Name vs describe vs explain`, a:R`Name: just the term. Describe: 1–2 sentences. Explain/define: own words, understanding counts. Always answer every part.`},
{q:R`NOT in the CB exam`, a:R`Product claims / front-of-pack (LS 3), Google Analytics (LS 4), CRM (LS 5), detail questions on readings or guest-talk slides.`},
{q:R`Points scheme: three types of decision making`, a:R`Names 1.5 + description 0.5 each + example 0.5 each = 4.5 P.`},
{q:R`Points scheme: asymmetric dominance`, a:R`1 P explaining the concept + 2 P for an illustrating example = 3 P.`}
],
quiz:[
{q:R`How many MC questions does the CB exam have and what are they worth?`, opts:[R`20 questions, 3 points each`,R`24 questions, 2.5 points each = 60`,R`15 questions, 4 points each`,R`24 questions, 1 point each`], correct:1, exp:R`24 × 2.5 = 60 points + 15 points open part = 75.`, area:'exam'},
{q:R`What is graded in the MC part?`, opts:[R`The crosses on the question pages`,R`Only the overview table with 24 lines on page 2`,R`Both, whichever is better`,R`The question pages, the table is optional`], correct:1, exp:R`Work on the pages if you like, but transfer everything into the table.`, area:'exam'},
{q:R`You crossed C in the answer table but now think C is wrong. What do you do?`, opts:[R`Circle the cross`,R`Write "no" next to it`,R`Fill/colour the whole box so the cross is no longer visible`,R`Cross it a second time`], correct:2, exp:R`Krause: colour the whole box.`, area:'exam'},
{q:R`Which topic did Krause explicitly exclude from the exam?`, opts:[R`Asymmetric dominance`,R`A/B testing`,R`Front-of-pack product claims`,R`Measuring affect`], correct:2, exp:R`Also excluded: Google Analytics and CRM.`, area:'exam'}
]},

/* ------------------------------------------------------------ READING LS 2 ------------------------------------------------------------ */
{id:'cb-r2', kind:'read', ch:2, title:'Irrational Consumption', date:'for LS 2 · 26 Oct',
source:'McKinsey & Company report by Cummings, Dhar and Welch (2015)',
examWeight:'Why the "Pac-Man" view of consumers is wrong, and the three levers from behavioural economics: beliefs, goals and pressures — with the examples',
summary:R`**Core idea.** It is attractive to think that consumers choose what they most prefer — logical decision makers with plenty of time and full insight. But decision making does not unfold like a game of **Pac-Man** (systematically eating information pellets on the way to the optimal choice). Many factors, often unrelated to the decision itself, strongly influence choice and consumption. Most marketers know this, yet still work with a linear, simplified ("Pac-Mannish") view of the consumer decision journey.

**Behavioural economics (BE)** has deepened our understanding of decision making. Many marketers know **nudges**: small changes in how options are presented that influence choices. Applying BE more thoughtfully lets companies build stronger customer relationships.

**1. The bedrock of belief.** A shopper’s mind is not a clean slate: information and experience are filtered through beliefs. Information inconsistent with beliefs is likely to be rejected, and even experience is malleable — the same wine tastes better from a 100-USD bottle than from a 10-USD bottle.
- Healthy food :: the belief "healthy = unpalatable" is a purchase barrier and lowers satisfaction during consumption; the product is not bad, the belief overrides the experience
- Timing of disclosure :: let people have the experience first, then tell them about the health claim
- Presentation :: flavour claims on the front (relevant to everyone), health claims on a side panel for involved, deliberate shoppers
- Packaging cues :: great chocolate comes in fancy boxes; large pack sizes and simple containers signal value
- Other cues :: information on origin, manufacturing and ingredients changes perceived quality and even taste; concrete floors (vs tiles) make retail prices look like better deals; messages that make people feel guilty can improve product perception, because guilt is associated with pleasure
- Method :: start BE-based marketing by asking where beliefs come from; use simple **observational research** to find gaps between what customers say and what they do — interviews and focus groups miss incidental cues because consumers are not aware of them

**2. Accounting for goals.** Needs are not fixed: their strength depends on which **goal is active** (being a good parent, getting in shape, making a good impression). Active goals steer what information people notice — much advertising is wasted because it addresses the wrong goal.
- Media company paywall :: many readers hit the paywall in the morning, when they are busy with kids and getting organised; showing subscription offers later in the day significantly increased conversion
- Activating vs appealing :: activating an exercise goal raises purchases of sports drinks even without workout plans; appealing to a goal focuses on product and message, activating a goal uses the situation (sports music in the background, a cheap fitness tracker in the beverage aisle)

**3. Consumer pressures.** Research shows when biases are strongest:
- Decision fatigue :: after a series of (even unrelated) choices, people choose differently
- Time pressure :: under time pressure people decide very differently
- Iconic product case :: in a lab test every participant picked a cheaper, feature-rich competitor, yet in real stores the iconic product kept a large share. Reason: real shoppers choose quickly, start with the iconic product and only look further if it fails. The company did not embellish the icon (that would hurt its recognisability) but fixed a known pain point with small internal changes and redesigned its other low-cost products to fight the cheap brands.

**Capturing the value.** Only testing **real products with real consumers in real-world situations** shows how customers behave. Start with tractable, small experiments that build insight and credibility, then scale up.`,
cards:[
{q:R`The "Pac-Man" view of consumers`, a:R`The simplified idea that consumers systematically digest information on a linear path to the optimal choice. Reality: many unrelated factors influence choice.`},
{q:R`Nudge`, a:R`A small change in how options are presented that influences consumers’ choices.`},
{q:R`Three BE levers in the McKinsey report`, a:R`Beliefs (experience is filtered through beliefs) · goals (the active goal decides what people notice) · pressures (decision fatigue, time pressure).`},
{q:R`Healthy food and beliefs: two remedies`, a:R`Timing of disclosure (experience first, health claim afterwards) and presentation (flavour on the front, health claim on a side panel).`},
{q:R`Paywall example`, a:R`Readers hit the paywall in the morning but are busy with other goals; moving subscription offers to later in the day raised conversion.`},
{q:R`Activating vs appealing to goals`, a:R`Appealing focuses on product and message; activating changes the situation (sports music, a fitness tracker in the drinks aisle) and opens more opportunities.`},
{q:R`Iconic product case`, a:R`Lab: everyone chose cheaper competitors; stores: icon kept share because shoppers decide fast and start with the icon. Response: keep the icon recognisable, fix a pain point internally, redesign other low-cost products.`}
],
quiz:[
{q:R`What do the authors mean by a "Pac-Mannish" view of the consumer?`, opts:[R`Consumers move through a linear journey, digesting information on the way to the optimal choice`,R`Consumers jump randomly between brands and cannot be predicted by any kind of market research at all`,R`Consumers only react to price promotions and ignore all other information in the store`,R`Consumers are chased by too many ads and close their minds to all marketing messages`], correct:0, exp:R`The Pac-Man view is the linear, simplified model of a logical consumer with time and full insight. The report argues that many unrelated factors shape real choices.`, area:'irr'},
{q:R`According to the report, why does the same wine taste better from a 100-USD bottle?`, opts:[R`Expensive wines are always produced with better grapes and longer ageing in wooden barrels`,R`Experience is filtered through beliefs, so the belief "expensive = good" changes the taste`,R`Consumers compare the label with test reports and then rate the wine more favourably`,R`The glass and the temperature are better when an expensive bottle is served at a dinner`], correct:1, exp:R`A shopper’s mind is not a clean slate: information and experience are refracted through beliefs, so even the taste experience is malleable.`, area:'irr'},
{q:R`How should a firm present a healthy snack when consumers believe "healthy = unpalatable"?`, opts:[R`Put the health claim in large letters on the front so every shopper notices it immediately`,R`Avoid any information about ingredients so shoppers cannot form beliefs about the snack`,R`Let people taste it first, then reveal the health claim, and keep flavour claims on the front`,R`Lower the price until the belief no longer matters for the purchase decision of shoppers`], correct:2, exp:R`Timing of disclosure (experience first) and presentation (flavour on the front for everyone, health claims on a side panel for deliberate shoppers).`, area:'irr'},
{q:R`Which retail cue makes products look like better deals, according to the report?`, opts:[R`Tiled floors`,R`Concrete floors`,R`Soft music`,R`Bright lighting`], correct:1, exp:R`Concrete flooring (vs tile) leads consumers to perceive products as better deals.`, area:'irr'},
{q:R`Why did the media company move its subscription offers to later in the day?`, opts:[R`Because servers were overloaded in the morning and pages loaded too slowly for readers`,R`Because readers had used up their free articles only in the evening on most weekdays`,R`Because in the morning readers were focused on other goals like getting kids to school`,R`Because advertising space was cheaper in the evening, so the offer reached more people`], correct:2, exp:R`Many readers hit the paywall in the morning, but their active goals were elsewhere. Showing offers later, when they were less distracted, significantly increased conversion.`, area:'irr'},
{q:R`What is the difference between activating and appealing to a goal?`, opts:[R`Activating uses the situation (e.g. sports music in the aisle); appealing focuses on product and message`,R`Appealing is used for new customers, while activating is used only for loyal customers who already buy the brand regularly`,R`Activating means lowering the price; appealing means improving the product’s quality and design`,R`There is no difference — the report uses both terms for the same advertising technique`], correct:0, exp:R`Appealing to goals focuses attention on the product and the message; activating goals opens the door to situational factors such as background music or a fitness tracker in the beverage aisle.`, area:'irr'},
{q:R`In the iconic-product case, why did lab results differ from real store sales?`, opts:[R`The lab used a different price level than the stores, so competitors looked cheaper`,R`In stores shoppers decide fast and start with the icon; the lab had no time pressure`,R`The lab only invited loyal customers of the competing brands, which biased the result`,R`Real stores did not stock the competing products, so shoppers simply had no alternatives to choose from on the shelf`], correct:1, exp:R`Time constraints: in real stores shoppers decide fast, start with the icon and only consider others if it disappoints.`, area:'irr'},
{q:R`What did the company in the iconic-product case decide?`, opts:[R`Add many features to the iconic product so it beats the low-price competitors in the lab`,R`Cut the price of the iconic product to the level of the cheapest competitor in the category`,R`Keep the icon recognisable, fix a pain point inside, redesign other low-cost products`,R`Stop selling the iconic product and replace it with a completely new, feature-rich product line under the same brand`], correct:2, exp:R`Embellishing the icon risked its recognisability. The two-pronged approach: defend the icon with small internal fixes and compete with other portfolio products at the low end.`, area:'irr'}
]},

/* ------------------------------------------------------------ READING LS 3 ------------------------------------------------------------ */
{id:'cb-r3', kind:'read', ch:3, title:'Sensory Marketing', date:'for LS 3 · 30 Oct',
source:'Harvard Business case note by Aradhna Krishna (2019): "Note on Sensory Marketing: Shaping Consumer Perception and Behavior"',
examWeight:'Definition of sensory marketing, why it cuts through clutter, sensation vs perception, the seven ways senses influence behaviour with their examples, and what managers should do',
summary:R`**What is sensory marketing?** Krishna’s classic example: Hershey’s milk chocolate as a plain slab vs as a **Hershey’s Kiss** — identical formula, very different personality. Unwrapping feels like a present, the shape melts like a teardrop on the tongue, small wrapped pieces allow several treats without guilt, and the name "Kiss" sounds romantic. Hershey’s does not have to say any of this — **the product says it by itself**.

- Definition :: marketing that engages the consumers’ senses and affects their perception, judgment and behaviour
- Embodied cognition :: we perceive the world through our senses, and bodily sensations affect decisions without conscious awareness
- From monologue to conversation :: communication went from monologues (companies talk at consumers) to dialogues (feedback) to multidimensional conversations, where products find their own voice and consumers respond viscerally and subconsciously
- Managerial goal :: design products and communication with **subconscious triggers** that shape perceptions of abstract qualities such as sophistication or quality

**Why is it needed?** Consumers are surrounded by ads everywhere (TV, YouTube, social media, print, buses, stores). In this clutter an ad may not be noticed, not be read fully, and if read, it is discounted as the marketer’s claim. If the **product speaks for itself**, the consumer draws her own inferences — there is no deliberate advertising, no focused attention needed, and the message is more credible. Persuasion becomes visceral.

**Examples.**
- Dippin’ Dots :: little pellets of ice cream that feel "tingly and almost crunchy" — a new sensation that allows a much higher price per ounce
- Potato chip :: made bigger than the mouth so you must bite it; the crunch sound makes the chip taste crisper and fresher (experiment with amplified sound), and the sound tempts people nearby to eat chips too
- BMW M5 (2014) :: engine sound amplified through the speakers to feel sportier; car makers design the feel of knobs, the door sound, acceleration sound and the new-car smell
- iPod Touch (2007) :: the name "Touch" made people want to touch it and feel attached — an alphanumeric name would not have worked as well
- Sonic signatures :: Intel’s sound made an invisible chip known worldwide; THX did the same for cinema sound; "Hello Moto" advertised Motorola to users and everyone nearby, for free

**Sensation vs perception.**
- Sensation :: the stimulus hits the receptor cells of a sense organ — biochemical and neurological
- Perception :: the awareness or understanding of the sensory information (Latin perceptio: apprehension with the mind or senses)
- Café wall illusion :: the lines are parallel (sensation) but look slanted (perception), because we learned that planks bend under blocks
- l and r :: Japanese newborns can tell l and r apart, Japanese adults cannot — the brain learned to ignore the difference

**Seven ways sensory marketing affects consumers:**
- Sensory signatures :: attention, recognition, attachment, emotion — Tiffany’s robin’s egg blue (luxury, sophistication, love); Louboutin’s Chinese-red soles (won a lawsuit for exclusive use)
- Memory :: smell is the only sense directly connected to emotion and memory (amygdala–hippocampus); people can distinguish about 10,000 scents; a pine-scented pencil’s selling points were remembered two weeks later (3.67 of 10 vs 0.87 unscented); scent also boosts the picture-memory effect and helps both encoding and retrieval
- Perceived efficacy :: Listerine "hurts", so it seems to work — the painless Listerine Zero was pulled; sounds added to vacuum cleaners make them seem more powerful
- Human-sounding voices :: more human automated voices raise human expectations (politeness) — positive feedback from a human-like voice seems less accurate, negative feedback more accurate
- Mental interaction and purchase intention :: a spoon on the side of the viewer’s dominant hand in a yogurt ad increases mental product interaction and purchase intention; touch screens (iPad ordering in airports) raise purchases of tempting food
- Changing perception itself :: an ad that addresses several senses ("stimulate your senses") creates more positive sensory thoughts and better taste ratings than one about taste only
- Ownership :: the **endowment effect** — we value what we own more; merely touching (even imagined touch, or touching on a tablet) creates a feeling of ownership and raises willingness to buy
- Compliance :: train toilets redesigned like a guest bathroom were left cleaner; loud music and intense scent keep older customers out of Abercrombie & Fitch; classical music keeps vagrants out of metro stations

**Neuroscience.** Neuro-marketing (e.g. fMRI) shows how the brain reacts to ads, brands and products — emotional engagement, attention, memory. Dopamine and phenylethylamine flood the brain at a familiar face or sound (celebrity endorsements). Critics warn it may reduce informed decision making and raises ethical questions, because tactics work below awareness.

**What should managers do?**
- Identify what is already sensorially appealing about the product (logo, design, smell, sound, jingle) and build on it systematically
- Choose the sense(s) that fit the essence of the product — do **not** hype every sense
- Historic examples :: lemon scent in dish detergent signals cleanliness; Singapore Airlines’ consistent sensory branding with its signature scent Stefan Floridian Waters (rose, lavender, citrus) in perfume, hot towels and cabins; El Bulli’s molecular gastronomy
- Cutting edge :: sensory science departments; sensory marketing as "the way marketing is done" — the product tells consumers why to buy it
- Experimental culture :: design, test and evaluate every sensory change (Ventoso sailboat case: customers said they wanted technical boats, but a multisensory interview revealed unconscious preferences, e.g. "fast, yet safe")
- Services too :: a bank designed logos, interiors and cheque books around "safety"
- Benefits :: implicit communication can build loyalty, reduce price competition and shift the focus from price cuts to product design
- Care :: avoid mixed messages and sensory overload — an angular piece of cheese is perceived as sharper in taste`,
cards:[
{q:R`Definition of sensory marketing`, a:R`Marketing that engages the consumers’ senses and affects their perception, judgment and behaviour.`},
{q:R`Why does sensory marketing cut through clutter?`, a:R`The product speaks for itself: no ad to notice or read, the consumer draws her own inferences, so the message is more credible and persuasion is visceral.`},
{q:R`Sensation vs perception`, a:R`Sensation: stimulus hits the receptor cells (biochemical, neurological). Perception: awareness or understanding of that information — e.g. café wall illusion, l/r for Japanese adults.`},
{q:R`Scent and memory: the pencil study`, a:R`Pine-scented pencil: 3.67 of 10 selling points recalled after two weeks vs 0.87 for an unscented pencil — without re-introducing the scent.`},
{q:R`Listerine Zero`, a:R`Painless version pulled from the market: customers believed the product worked because it hurt (perceived efficacy).`},
{q:R`Endowment effect and touch`, a:R`We value what we own more; mere touch, imagined touch or touching on a tablet creates a feeling of ownership and raises willingness to buy.`},
{q:R`Sensory signatures: examples`, a:R`Tiffany blue, Louboutin red soles, BMW engine sound, Intel sound, THX, "Hello Moto", Singapore Airlines’ Stefan Floridian Waters scent.`},
{q:R`Managerial rules for sensory marketing`, a:R`Build on existing sensory assets, choose senses that fit the product’s essence (don’t hype every sense), test every change, avoid mixed messages and overload.`}
],
quiz:[
{q:R`What makes the Hershey’s Kiss an example of sensory marketing?`, opts:[R`It has a different recipe than the plain slab, which makes it taste sweeter and creamier`,R`Shape, wrapping and name tell consumers what the product stands for without any ad claim`,R`It is advertised with a large TV campaign that describes its taste in great detail`,R`It is cheaper per gram than the slab, which makes consumers perceive it as a better deal`], correct:1, exp:R`Same formula, different personality: shape, wrapping and the name "Kiss" create the experience. The product communicates by itself — that is the essence of sensory marketing.`, area:'sens'},
{q:R`Why is a product that "speaks for itself" more persuasive than an ad?`, opts:[R`Because ads are no longer allowed to make claims about the taste or quality of food products`,R`Because the consumer infers the qualities herself instead of doubting a marketer claim`,R`Because sensory cues are always cheaper to design and produce than a full advertising campaign in several media`,R`Because consumers read sensory messages more carefully than the text on a package`], correct:1, exp:R`Ads may not be noticed or read and are met with scepticism. When the product speaks, the consumer draws her own inferences, which is more credible and needs no focused attention.`, area:'sens'},
{q:R`What did the potato chip experiment show?`, opts:[R`Bigger chips are perceived as cheaper per gram by most buyers`,R`Louder crunch made chips taste crisper and fresher`,R`Salt matters more than sound`,R`People eat fewer chips when they wear headphones`], correct:1, exp:R`Participants with amplified crunch sounds rated the chips as crisper and fresher — sound changes taste perception.`, area:'sens'},
{q:R`Which statement correctly distinguishes sensation from perception?`, opts:[R`Sensation is the brain’s interpretation; perception is the stimulus hitting the receptor cells`,R`Sensation: the stimulus hits receptor cells; perception: the understanding of it`,R`Sensation only concerns vision and hearing; perception concerns smell, taste and touch`,R`Both terms mean the same, the note uses them as synonyms for subconscious processing`], correct:1, exp:R`Sensation is biochemical and neurological (light on the receptors, sound vibrating hair cells). Perception is the understanding — which can differ, as illusions show.`, area:'sens'},
{q:R`Why is smell especially powerful for memory?`, opts:[R`It is the only sense with a direct connection to emotion and memory`,R`It is the sense that people can control most consciously in shops`,R`It works only in combination with sound, which doubles its effect`,R`It is processed faster than vision, so it reaches the brain first`], correct:0, exp:R`Olfactory processing is directly linked to the amygdala–hippocampus complex; scent memories persist over very long periods.`, area:'sens'},
{q:R`Why was the painless Listerine Zero pulled from the market?`, opts:[R`It was less effective against bacteria`,R`Customers felt it only worked if it hurt`,R`Its production costs were far too high`,R`Regulators banned its new formula`], correct:1, exp:R`Perceived efficacy: the burning sensation signals that the mouthwash is working.`, area:'sens'},
{q:R`What is the endowment effect, and how does touch relate to it?`, opts:[R`People value what they own more; even imagined touch creates a feeling of ownership`,R`People value objects less once they own them; touching reduces the wish to buy`,R`People value gifts more than purchases; touching the gift wrap raises perceived value`,R`People value expensive objects more, and touching them reveals the true quality and therefore the fair price`], correct:0, exp:R`Owning raises value; mere touch, imagined touch or touching on a tablet produces perceived ownership and a greater willingness to buy.`, area:'sens'},
{q:R`What does Krishna advise managers about using the senses?`, opts:[R`Engage all five senses in every product, because more stimulation always increases sales`,R`Use only visual cues, because the other senses cannot be controlled in a store or online`,R`Find the senses that fit the product’s essence, build on existing assets and test changes`,R`Leave sensory design to external consultants, because it does not affect brand identity`], correct:2, exp:R`Hyping every sense "will probably not work". Identify existing sensory value, pick fitting senses, design and test each change, avoid mixed messages and overload.`, area:'sens'},
{q:R`How did Singapore Airlines use sensory marketing?`, opts:[R`It replaced all seat-back screens with music to create a calm and quiet cabin experience`,R`It used a signature scent in perfume, hot towels and cabins, matching uniforms and decor`,R`It offered the same meal on every flight so travellers would remember the airline’s taste`,R`It used a loud engine sound in its ads to make its planes seem more powerful than others`], correct:1, exp:R`Stefan Floridian Waters (rose, lavender, citrus) was worn by flight attendants, blended into hot towels and used in planes and lounges; uniforms matched the brand colours and decor.`, area:'sens'}
]},

/* ------------------------------------------------------------ READING LS 4 ------------------------------------------------------------ */
{id:'cb-r4', kind:'read', ch:4, title:'When A/B Testing Doesn’t Tell the Whole Story', date:'for LS 4 · 4 Nov',
source:'Harvard Business Review article by Eva Ascarza (2021)',
examWeight:'How A/B tests work, why the average effect can mislead, the field experiments on churn, and the shift from prediction to prescription ("for whom is it effective?")',
summary:R`**A/B test.** Marketers measure a campaign’s return on investment by targeting customers with two different interventions (or one intervention vs none) and comparing the results of the two randomly assigned groups. With the right analysis A/B tests are useful — but they can be highly misleading.

**Arts organisation example.** To fight declining membership retention, the organisation sends a small gift with the renewal notice to "at risk" members — first as a pilot with a random gift group and a control group.
- Average result :: no difference in retention → you would cancel the gift program
- Closer look :: for members who had visited the venue in the last year the gift **significantly increased** renewal; for members who had not visited for a long time it **reduced** renewal, probably because it reminded them how little they used the membership
- Lesson :: the average effect hides which customers respond positively or negatively — it can lead to the wrong campaign decisions

**Field experiments on churn.** Companies usually identify "high risk" customers (likely to cancel) and test retention campaigns on them. Ascarza ran field experiments with two large companies, over 14,000 customers, random intervention vs control, plus rich customer data (activity, engagement, tenure, location …).
- Finding :: the customers with the highest churn risk were **not** the best targets — there was little correlation between churn risk and sensitivity to the intervention
- High-sensitivity group :: a distinct group responded strongly, with almost no overlap with the high-risk group
- ROI :: spending the same budget on the high-sensitivity group would have reduced churn by an additional 5% and 8% in the two companies
- Telecom example :: how recently a customer last engaged predicted churn risk but not sensitivity; **data usage** predicted sensitivity → target heavy data users, not the inactive ones

**From prediction to prescription.** Target interventions on each customer’s **expected response to the intervention**, not on what they would do without it. Marketers should act like doctors, who give treatments to the patients most likely to respond to them, not randomly to those most likely to die.
- Use A/B data :: not only to measure the overall effect, but to explore which types of customers are most sensitive
- Combine data :: historical transaction and demographic data with the A/B test results — most firms already have this data

**Key question:** stop asking "Is this intervention effective?" and start asking **"For whom is this intervention most effective?"**`,
cards:[
{q:R`What is an A/B test?`, a:R`Two randomly assigned customer groups receive different interventions (or intervention vs none); the results are compared to measure the effect.`},
{q:R`Arts organisation gift example`, a:R`Average effect zero, but the gift raised renewal for recent visitors and lowered it for long-inactive members (it reminded them they don’t use it).`},
{q:R`Churn risk vs sensitivity`, a:R`Little correlation: the highest-risk customers were not the most responsive; the high-sensitivity group barely overlapped with the high-risk group.`},
{q:R`ROI gain in Ascarza’s field experiments`, a:R`Same budget on the high-sensitivity group → additional 5% and 8% churn reduction (two companies, 14,000+ customers).`},
{q:R`Telecom: what predicted sensitivity?`, a:R`Data usage — not recency of engagement, which only predicted churn risk.`},
{q:R`Prediction vs prescription`, a:R`Target by expected response to the intervention, not by expected behaviour without it — like a doctor prescribing treatments to patients who respond. Ask "for whom is it most effective?"`}
],
quiz:[
{q:R`Why can the average result of an A/B test be misleading?`, opts:[R`Because random assignment always creates groups of different size and quality`,R`Because it can hide that some customers react positively and others negatively`,R`Because control groups receive no intervention, so they cannot be compared at all`,R`Because results are only valid for online campaigns, not for physical mailings`], correct:1, exp:R`In the arts example the average effect was zero, but the gift helped recent visitors and hurt long-inactive members. Averages cover up who responds how.`, area:'ab'},
{q:R`Why did the gift lower renewal among members who had not visited for a long time?`, opts:[R`The gift was too cheap and annoyed them`,R`It reminded them how rarely they used it`,R`They had already decided to renew anyway`,R`The gift only arrived after the renewal deadline had passed`], correct:1, exp:R`The gift served as a salient reminder of how infrequently they used their membership.`, area:'ab'},
{q:R`What did Ascarza find about high-churn-risk customers?`, opts:[R`They were the most sensitive to retention campaigns and should always be targeted first`,R`They had little overlap with the customers who responded most strongly to the campaigns`,R`They could not be identified with data, so campaigns should be sent to all customers equally`,R`They responded only to price discounts, never to gifts, calls or personal messages`], correct:1, exp:R`There was little correlation between churn risk and sensitivity; the high-sensitivity group had almost no overlap with the high-risk group.`, area:'ab'},
{q:R`In the telecom company, what predicted a customer’s sensitivity to the retention campaign?`, opts:[R`How recently the customer last engaged with the company`,R`How long the customer had been with the company`,R`How much mobile data the customer used`,R`Where the customer lived in the country`], correct:2, exp:R`Recency predicted churn risk but not sensitivity; data usage predicted sensitivity → target heavy data users.`, area:'ab'},
{q:R`How much additional churn reduction would targeting the high-sensitivity group have achieved with the same budget?`, opts:[R`1% and 2%`,R`5% and 8%`,R`15% and 18%`,R`50% and 80%`], correct:1, exp:R`An additional 5% and 8% in the two companies.`, area:'ab'},
{q:R`What does "moving from prediction to prescription" mean?`, opts:[R`Predicting churn more precisely with better algorithms`,R`Targeting by each customer’s expected response`,R`Giving every customer the same campaign to avoid bias`,R`Replacing A/B tests with large surveys about customers’ future intentions`], correct:1, exp:R`Like doctors, marketers should give the "treatment" to those most likely to respond — not to those most likely to churn.`, area:'ab'}
]},

/* ------------------------------------------------------------ READING LS 5 ------------------------------------------------------------ */
{id:'cb-r5', kind:'read', ch:5, title:'Starbucks’s Loyalty Reigns', date:'for LS 5 · 11 Nov',
source:'Darden case by Meghan Murray (2016), "Starbucks’s Loyalty Reigns"',
examWeight:'Why the Starbucks loyalty program and app bind customers: rewards and levels, convenience, personalisation, consistent experience, employees and customer voice — plus the key figures and the risk at the end',
summary:R`**Situation.** In 2013 CEO Howard Schultz saw "a seismic change in consumer behavior", brought about by technology and access to information. Starbucks’ success came not only from the store experience and consistent drinks in white cups with the customer’s first name, but also from the **digital experience**. The question of the case: how much more can an app really do?

**Why the program works on people (the principles):**
- Reinforcement :: every purchase earns "Stars", and rewards (mostly free drinks and food) follow the desired behaviour — buying at Starbucks is rewarded, so it is repeated
- Goals and progress :: the Rewards screen shows how many Stars you have and how many you need for the next level; two levels, **Green** (birthday perk, free refills of brewed coffee and tea) and **Gold** (enough Stars within 12 months → personalised Gold Card, more free items) — status and visible progress keep people collecting
- Convenience and habit :: Mobile Order & Pay lets customers order and pay without talking to anyone; the app works like a prepaid debit card with automatic reload — less effort makes the routine stick
- Personalisation :: custom offers by e-mail, early glimpses of new products, and suggestive selling of food based on purchase history
- Consistency :: the same drink in the same cup with "the same delightful name" in an airport in North Carolina or on King’s Road in London — and rewarded for it
- Belonging and voice :: My Starbucks Idea (2008) let customers suggest and vote on ideas, and Starbucks implemented some (tree planting, recipe changes); social media with 35 million Facebook fans and 11 million Twitter followers; @tweetacoffee to buy a coffee for a friend
- Employees as ambassadors :: benefits from 20 hours a week (401(k), bonuses, health coverage), tuition for veterans’ families — "give them reasons to believe in their work … they’ll elevate the experience for each customer"

**Key steps and figures (brief):**
- App launched 2011 :: first a digital Starbucks Card; 2012 investment of 25 million USD in Square; mobile marketer of the year 2010 and 2012 (SMS, QR codes)
- July 2015 :: 20% of U.S. payments through the app; Mobile Order & Pay reached up to 7 million orders per week within three months
- End of 2015 :: more than 9 of 45 million customers paid by phone each week; mobile payments up to 21% of in-store transactions; more than 20 million Rewards members
- Profitability :: mobile payments are cheaper than credit-card fees; earnings rose from 2.1 to 2.8 billion USD (FY 2014 → 2015)
- Brand strategy :: an international chain cannot win on artisanal attributes (specialty coffee: 37% of cups but 50% of value), so Starbucks focuses on what it controls — consistency, service and a seamless experience

**The future and the risk.** Schultz planned to extend the loyalty platform beyond the four walls of the store (rewards for other purchases with the phone) and launched the Digital Coffee Passport (2016). The case ends with a warning: Starbucks had become dependent on mobile shoppers who use social media to validate their purchases — and may be overlooking other drivers and risks.`,
cards:[
{q:R`Starbucks Rewards levels`, a:R`Green: birthday perk, free in-store refills of brewed coffee and tea. Gold: enough Stars within 12 months → personalised Gold Card, more free food and drinks.`},
{q:R`Learning principles behind Starbucks Rewards`, a:R`Reinforcement (Stars and rewards after purchases), visible progress and status (levels), convenience that turns buying into a habit, personalised offers.`},
{q:R`Mobile Order & Pay`, a:R`Order and pay in the app without talking to staff; up to 7 million orders per week within three months; enables suggestive selling based on purchase history.`},
{q:R`Starbucks key figures 2015`, a:R`20% of U.S. payments via the app (July 2015); 9 of 45 million customers paying by phone each week; 20+ million Rewards members; earnings 2.1 → 2.8 billion USD.`},
{q:R`My Starbucks Idea`, a:R`2008 website where customers suggest and vote on ideas; implemented ideas published under "Ideas in Action" → customer voice and belonging.`},
{q:R`Why does Starbucks focus on consistency?`, a:R`An international chain cannot compete on artisanal attributes, so it controls consistency across stores, service and a seamless experience.`},
{q:R`The risk at the end of the case`, a:R`Dependence on mobile, social-media-validating shoppers may make Starbucks overlook other business drivers and risks.`}
],
quiz:[
{q:R`Which learning principle is at the heart of Starbucks Rewards?`, opts:[R`Classical conditioning: a jingle is paired with coffee until the jingle alone triggers thirst`,R`Reinforcement: purchases earn Stars and rewards, so the rewarded behaviour is repeated`,R`Observational learning: customers copy what they see baristas do behind the counter`,R`Mere exposure: seeing the logo often is enough to create loyalty without any reward`], correct:1, exp:R`Stars and free products reward the desired behaviour (buying at Starbucks) and make it more likely to be repeated; levels and visible progress add a goal.`, area:'star'},
{q:R`What does a customer get at the Gold level?`, opts:[R`Only a birthday perk`,R`A personalised Gold Card and more free items`,R`A lifetime discount of 50% on all drinks and food`,R`Free delivery of every order`], correct:1, exp:R`Gold requires enough Stars every 12 months and brings a free personalised Gold Card and more free food and drinks. Birthday perks and refills are Green-level privileges.`, area:'star'},
{q:R`Why did Starbucks choose to compete on consistency rather than artisanal quality?`, opts:[R`Because artisanal coffee was losing market share and value in the specialty segment`,R`Because a global chain cannot win on artisanal attributes, so it controls what it can`,R`Because regulators required the same recipe in every country where Starbucks operates`,R`Because customers said in several surveys that the taste of the coffee did not matter to them at all`], correct:1, exp:R`Craft brands (e.g. Blue Bottle) won on artisanal attributes. Starbucks controls consistency across stores, service and a seamless experience — the same drink and cup anywhere.`, area:'star'},
{q:R`What share of Starbucks’ U.S. payments came through the app by July 2015?`, opts:[R`5%`,R`10%`,R`20%`,R`45%`], correct:2, exp:R`By July 2015, 20% of U.S. payments came through the mobile app.`, area:'star'},
{q:R`Why were mobile payments especially attractive for Starbucks financially?`, opts:[R`They allowed Starbucks to raise prices in the app`,R`Their fees were lower than credit-card fees`,R`They removed the need for any store staff`,R`They were subsidised by Apple and PayPal`], correct:1, exp:R`Mobile transactions were more profitable because traditional credit-card fees were higher.`, area:'star'},
{q:R`Which principle does My Starbucks Idea use?`, opts:[R`Co-creation: customers suggest and vote on ideas, some are implemented`,R`Price discrimination: loyal customers vote on which prices others should pay`,R`Scarcity: only a few customers may join, which makes membership more desirable`,R`Sunk cost: customers who posted ideas feel they must keep buying to see them realised`], correct:0, exp:R`Customers got a voice: ideas from recipe changes to a tree-planting program were implemented and tracked under "Ideas in Action" — this builds involvement and belonging.`, area:'star'},
{q:R`What risk does the case raise at the end?`, opts:[R`That the app is too expensive to maintain compared to the revenue it brings`,R`That relying on mobile shoppers may hide other drivers and risks`,R`That customers will stop drinking coffee because of rising coffee bean prices`,R`That employees will leave because the app replaces their tasks in the store`], correct:1, exp:R`Starbucks had become "addicted" to mobile shoppers who validate purchases on social media and may be overlooking other business drivers and risks.`, area:'star'}
]},

/* ------------------------------------------------------------ READING LS 6 ------------------------------------------------------------ */
{id:'cb-r6', kind:'read', ch:6, title:'The New Science of Customer Emotions', date:'for LS 6 · 18 Nov',
source:'Harvard Business Review article by Magids, Zorfas and Leemon (2015)',
examWeight:'Emotional motivators, the emotional connection pathway (−18% / baseline / +13% / +52%), the four insights, the fashion retailer case (Fashion Flourishers) and the three-step getting-started process',
summary:R`**Problem and idea.** Firms know emotions drive behaviour but treat them as guesswork. The authors built a lexicon of more than **300 "emotional motivators"** — deep, often unconscious desires — and linked them with big-data analytics to profitable behaviour. Emotional motivators predict a customer’s future value better than any other metric, including brand awareness and customer satisfaction.

**Results of emotional connection:**
- Bank :: a credit card for Millennials designed for emotional connection → usage in the segment +70%, new accounts +40%
- Household cleaner :: market share losses turned into double-digit growth within a year
- Apparel retailer :: same-store sales growth accelerated more than threefold

**Emotional motivators.** Customers are emotionally connected with a brand when it aligns with their motivations and helps them fulfil deep, often unconscious desires. These differ from the reasons customers name. **Ten high-impact motivators** (across all categories):
- Stand out from the crowd :: project a unique social identity, be seen as special
- Have confidence in the future :: see the future as better than the past
- Enjoy a sense of well-being :: life measures up to expectations, balance, stress-free
- Feel a sense of freedom :: act independently, without obligations or restrictions
- Feel a sense of thrill :: visceral pleasure and excitement, fun events
- Feel a sense of belonging :: affiliation with people they relate to or aspire to be like
- Protect the environment :: take action to improve the surroundings
- Be the person I want to be :: ongoing self-improvement, live up to the ideal self-image
- Feel secure :: what they have today will be there tomorrow
- Succeed in life :: lead a meaningful life, worth beyond money

**The emotional connection pathway.** Customer value relative to highly satisfied customers:
=> Unconnected (−18%) → Highly satisfied (baseline) → Perceive brand differentiation (+13%) → Fully connected (+52%)

The jump comes at the last step. Moving customers from highly satisfied to fully connected can have **three times the return** of moving them from unconnected to satisfied — yet firms usually invest in turning dissatisfied customers into satisfied ones. The extra value of fully connected customers varies by category (across nine categories, e.g. household cleaner +82%, discount store +103%, credit card swipes +37%).

**Four insights:**
- Motivators vary by category and brand :: "helps me be creative" drives a home-furnishings store; "feel revived and refreshed" drives fast-food loyalty
- They vary across segments :: Millennials in banking: "protect the environment" and "be the person I want to be"; older customers: "feel secure" and "succeed in life"
- They vary along the customer journey :: banking — "feel secure" matters when attracting customers, "succeed in life" when cross-selling later
- Opportunities exist across the whole experience :: a condiments brand: 60% of its social-network followers were emotionally connected vs 21% of all customers → it invested in its online community

**Fashion retailer case (four-part strategy):**
- 1. Target connected customers :: fully connected customers were 22% of customers but 37% of revenue and spent twice as much (400 USD a year) as highly satisfied ones; the most valuable segment, **"Fashion Flourishers"** (excitement, social acceptance, self-expression), spends 468 USD vs 235 USD, shops more often, advocates more, is less price-sensitive and more digital; spend-to-size ratio 1.9 vs 0.2 for "Can’t Please Them"
- 2. Quantify key motivators :: "feel a sense of belonging", "thrill" and "freedom" had the strongest link to purchases
- 3. Optimise investments across functions :: stores in Flourisher areas (up to 25% more revenue; new stores +20% first-year sales); buy online and pick up in store (speaks to "freedom") although customers said it was unimportant; selfie slide shows of "people like you" in stores ("belonging"); mobile app redesign; merchandising; targeted messages with 40–210% higher response
- 4. Systematise, measure, learn :: emotional connection as a KPI on the senior-management dashboard; result: same-store sales +3.5% (vs 1% average), inventory turns +25%, recommendations +20%, emotional connection score +20%

**Getting started (three phases):**
- First :: inventory existing research, define motivators to probe, quantify them with surveys — understand motivations separate from your brand
- Second :: analyse your best customers (top quartile by purchases, advocacy, loyalty) and find the two or three key motivators linked to your brand
- Third :: make emotional connection a growth lever across the whole firm, with buy-in from the top — not a marketing-only topic`,
cards:[
{q:R`Emotional motivators`, a:R`Deep, often unconscious desires (300+ in the lexicon) that drive behaviour; a better predictor of customer value than awareness or satisfaction.`},
{q:R`Emotional connection pathway (value vs highly satisfied)`, a:R`Unconnected −18% → highly satisfied baseline → perceive brand differentiation +13% → fully connected +52%.`},
{q:R`Where should firms invest according to the pathway?`, a:R`Moving highly satisfied customers to fully connected can return three times as much as moving unconnected customers to satisfied.`},
{q:R`Four insights`, a:R`Motivators vary by category and brand, across segments, along the customer journey, and opportunities exist across the whole experience (not only advertising).`},
{q:R`Fashion Flourishers`, a:R`Most emotionally connected segment (excitement, social acceptance, self-expression): 468 vs 235 USD a year, shop more often, advocate more, less price-sensitive, more digital; spend/size ratio 1.9.`},
{q:R`Retailer’s key motivators and actions`, a:R`Belonging, thrill, freedom → stores near Flourishers, buy online/pick up in store (freedom), selfie slide shows (belonging), app redesign, targeted messages.`},
{q:R`Getting started: three phases`, a:R`1 inventory and quantify motivators; 2 analyse best customers and pick 2–3 key motivators; 3 make emotional connection a firm-wide growth lever with top-management buy-in.`}
],
quiz:[
{q:R`According to the article, what is the best predictor of a customer’s future value?`, opts:[R`Brand awareness`,R`Customer satisfaction`,R`Emotional motivators`,R`Price sensitivity`], correct:2, exp:R`Emotional motivators are a better gauge of future value than any other metric, including brand awareness and customer satisfaction.`, area:'emo'},
{q:R`How much more valuable are fully connected customers than highly satisfied ones, on average?`, opts:[R`+13%`,R`+52%`,R`+18%`,R`+82%`], correct:1, exp:R`+52% on average. +13% is the step "perceive brand differentiation", −18% the unconnected customers; +82% is one category (household cleaner).`, area:'emo'},
{q:R`Where do firms usually invest, and why is that often a mistake?`, opts:[R`In fully connected customers, although they are already loyal and need no attention`,R`In making dissatisfied customers satisfied, although full connection returns up to three times more`,R`In brand awareness campaigns, although awareness is the best predictor of value`,R`In price promotions, although price-sensitive customers are the ones who bring the highest value over their lifetime`], correct:1, exp:R`Moving customers from highly satisfied to fully connected can have three times the return of moving them from unconnected to highly satisfied.`, area:'emo'},
{q:R`For Millennials in banking, which motivators turned out to be key?`, opts:[R`"Feel secure" and "succeed in life"`,R`"Protect the environment" and "be the person I want to be"`,R`"Feel a sense of thrill" and "stand out from the crowd"`,R`"Enjoy a sense of well-being" and "feel a sense of freedom"`], correct:1, exp:R`The model uncovered "protect the environment" and "be the person I want to be"; "feel secure" and "succeed in life" are typical of older groups.`, area:'emo'},
{q:R`Why did the retailer roll out "buy online, pick up in store" although customers said it was unimportant?`, opts:[R`Because it was the cheapest option to reduce delivery costs for online orders`,R`Because it speaks to Flourishers’ desire to feel a sense of freedom`,R`Because competitors had introduced it and the retailer wanted to avoid losing market share`,R`Because store staff asked for it to reduce the number of returns at the checkout`], correct:1, exp:R`What customers say and what drives them differ. The option addressed the motivator "feel a sense of freedom"; a test showed a material lift in sales.`, area:'emo'},
{q:R`What did the retailer’s analysis show about fully connected customers in the category?`, opts:[R`They were 37% of customers and 22% of revenue`,R`They were 22% of customers but 37% of revenue`,R`They were half of all customers and spent the same`,R`They were 10% of customers and 80% of revenue`], correct:1, exp:R`Fully connected customers were just 22% of customers but 37% of revenue, spending about twice as much (400 USD a year) as highly satisfied customers.`, area:'emo'},
{q:R`What is the first step of the "getting started" process?`, opts:[R`Hire a consultancy and build a big-data platform before doing anything else`,R`Inventory existing research and quantify motivators, separate from the brand`,R`Ask customers how your brand makes them feel and use their words in advertising`,R`Move all budget from satisfaction programs to emotional advertising campaigns`], correct:1, exp:R`First inventory existing research, define motivators to probe and quantify them with surveys. Don’t focus on how people say your brand makes them feel — understand motivations separate from the brand.`, area:'emo'}
]},

/* ------------------------------------------------------------ READING LS 7 ------------------------------------------------------------ */
{id:'cb-r7', kind:'read', ch:7, title:'Humans or AI as Recommenders', date:'for LS 7 · 2 Dec',
source:'California Management Review insight by Mazzù, De Angelis, Andria and Baccelloni (2024)',
examWeight:'Algorithm aversion, uniqueness neglect, search vs experience products, transparency → credibility → intention, and which recommender to use for which product',
summary:R`**Starting point.** AI recommendation tools (Amazon, Netflix, Spotify) give personalised suggestions from shopping behaviour, yet consumers often prefer **human** recommendations when subjective judgment is involved.
- Algorithm aversion :: consumers tend to favour human experts over AI in subjective or emotional decisions
- Uniqueness neglect :: consumers believe algorithms cannot address their unique characteristics
- Objective tasks :: where numerical precision or logical reasoning is needed, consumers may prefer AI

**Search vs experience products.**
- Search products :: standardised attributes that can be compared before purchase (e.g. electronics) → AI, which processes large amounts of data and gives accurate, detailed recommendations, fits well; AI voice recommendations even beat text-based online reviews here
- Experience products :: must be experienced first-hand (e.g. spa services, gourmet meals) → human recommendations are seen as more credible, especially from an experienced expert with lived experience and reputation

**Mechanism: transparency and credibility.**
- Transparency :: the perceived ability of the source to provide complete and reliable information
- Credibility :: the perception that the source has the relevant expertise and can be trusted to give an objective opinion
=> Transparency of the source → Credibility → Intention to follow the recommendation

**Findings.** There is a clear interaction between product type, source and response: for search products AI is preferred, because it is perceived as more transparent and credible for fact-based evaluations; for experience products the preference shifts to a highly experienced human expert.

**Managerial implication.** Use AI-driven recommendation systems for search products; use knowledgeable human recommenders for experience products. Manage both sources so that consumers trust them — this shapes preferences, the design of online platforms and purchases across product types.`,
cards:[
{q:R`Algorithm aversion`, a:R`Consumers tend to prefer human experts over AI in subjective or emotional decision contexts.`},
{q:R`Uniqueness neglect`, a:R`The belief that algorithms cannot address a consumer’s unique characteristics — a reason for algorithm aversion.`},
{q:R`Search vs experience products`, a:R`Search: standardised, comparable before purchase (electronics) → AI. Experience: must be experienced (spa, gourmet meal) → human expert.`},
{q:R`Transparency vs credibility`, a:R`Transparency: perceived ability to give complete, reliable information. Credibility: perceived expertise and trustworthiness for an objective opinion. Transparency → credibility → intention to follow.`},
{q:R`Managerial implication`, a:R`AI recommenders for search products, knowledgeable human recommenders for experience products; build trust in both.`}
],
quiz:[
{q:R`What is "uniqueness neglect"?`, opts:[R`Consumers ignore unique products because they prefer well-known brands`,R`Consumers think algorithms cannot account for what makes them unique`,R`Algorithms recommend the same products to everyone and ignore the long tail`,R`Human experts overlook unique product features that only AI systems are able to detect`], correct:1, exp:R`Uniqueness neglect is the perceived inability of algorithms to address a consumer’s unique characteristics — one reason for algorithm aversion.`, area:'ai'},
{q:R`For which product would consumers most likely prefer an AI recommendation?`, opts:[R`A spa treatment`,R`A gourmet dinner`,R`A new laptop`,R`A wine tasting`], correct:2, exp:R`A laptop is a search product with standardised, comparable attributes — AI is seen as more transparent and credible there. Spa, dinner and tasting are experience products.`, area:'ai'},
{q:R`In which order do the mechanisms work according to the study?`, opts:[R`Credibility → transparency → intention to follow`,R`Transparency → credibility → intention to follow`,R`Intention to follow → transparency → credibility`,R`Product type → intention → transparency`], correct:1, exp:R`Perceived transparency of the source leads to higher credibility, which in turn increases the intention to follow the recommendation.`, area:'ai'},
{q:R`When does the preference shift from AI to a human recommender?`, opts:[R`For search products, when the human has a large social media following`,R`For experience products, when the human recommender is highly experienced`,R`For any product, as soon as the AI makes a single visible mistake`,R`For cheap products, because consumers do not trust AI for small purchases`], correct:1, exp:R`For experience products, consumers follow a well-qualified human expert over AI, attributing more transparency and credibility to lived experience.`, area:'ai'},
{q:R`How does the article define credibility?`, opts:[R`The ability to give complete and reliable information`,R`Relevant expertise plus trust to be objective`,R`The number of positive reviews a source has received online`,R`The speed at which a source answers a question`], correct:1, exp:R`Credibility = perceived relevant expertise and trust to offer an objective opinion. Complete and reliable information is transparency.`, area:'ai'}
]},
{id:'cb-g3', kind:'guest', ch:'G3', title:'Guest Talk Oracle: AI & Consumer Behaviour', date:'Mon 23 Nov',
source:'Recording of the guest talk by Dr. Philip Bradonjic (Oracle), Schloss Forum, 23 Nov 2026 · slides promised but not shared yet',
examWeight:'Guest talks can be asked in the exam. Core ideas: AI is ~70 years old and was propelled by the internet and data; classical AI vs generative AI vs AI agents; application types; data centres as infrastructure; concrete effects of AI on consumer behaviour (recommendations, voice assistants, banking apps, targeting, retail); data protection; AI and jobs.',
summary:R`**Source:** recording of the guest talk (slides not shared yet). The speaker works at Oracle and did his PhD together with Prof. Krause.

**What is AI?** The audience said: tool, productivity booster, lifesaver, coworker. The speaker's framing (after Oracle founder Larry Ellison): AI is a technology that helps us solve problems we cannot solve today, e.g. detecting illnesses earlier than doctors. Risk side (Elon Musk's view): AI agents can impersonate people, hack bank accounts or overload old systems with generated data.

**AI is not new.**
- 1950s :: first ideas of artificial intelligence, after the Second World War
- 1990s :: the internet makes everything digital and creates huge amounts of data, the key propeller of AI
- Today :: ChatGPT made it visible, but the field is 70 years old. Some start-ups label simple algorithms "AI" to attract investors and customers
- Pace :: industrial revolutions used to come about every 100 years; now they arrive much faster

**Three core concepts:**
- Classical AI :: recognises patterns and predicts with probabilities, e.g. a torn ligament or cancer on an MRI "with 80% confidence". It identifies a dog
- Generative AI :: creates new content (text, images, summaries). It generates a picture of a dog
- AI agents :: combine recognition and generation to act, e.g. several agents summarise a meeting, draft an email, approve and send it
- Caution :: a chatbot gives the most probable answer, which can still be unlikely to be right, so always double-check

**Application types:** vision · document understanding · speech · language · anomaly detection · forecasting.
- Anomaly detection :: faulty parts in manufacturing
- Image classification :: scanning number plates for the Austrian toll
- Simulation :: Oracle Red Bull Racing runs 25% more simulations

**Infrastructure.** AI runs in huge data centres (many in the US) that need energy, land and water for cooling. Cloud firms like Oracle, Amazon and Google become players in energy, real estate and water; Californian farmers reportedly lost water to data centres. New sites meet "not in my backyard" resistance, as with wind farms in Germany; ideas include data centres on the ocean floor (Microsoft) or in space.

**Impact on consumer behaviour (exam focus):**
- Everyday AI :: voice assistants ordering a ride, Amazon book suggestions, N26 analysing your spending, fraud checks on transfers, targeted ads after browsing, the car's navigation system
- In-store AI :: could read browsing patterns and prompt staff to approach likely buyers
- Retail shift :: online shopping hollows out physical stores and shopping centres; demand moves to IT, logistics and warehouses
- Prediction :: retailers combine location, timing and basket data to predict needs, e.g. suggest a refill of a household's usual basket
- Data protection :: German rules limit automation (e.g. recording meetings) more than in the US, which is both a hindrance and a safeguard
- Human edge :: reading the room and body language remain human strengths, though emotion analysis is advancing

**Business adoption.** Cited: over 90% of large companies see a positive ROI on data and AI; 60% of enterprises planned to operationalise AI by end of 2026. Making 20-year-old systems "AI ready" is like modernising an old house, so younger firms have an architecture advantage.

**Jobs and careers (Q&A).** AI frees time (meeting prep, research, emails, code) but raises expectations: the speaker handled one large customer two years ago and four now. Clear thinking matters more, because the quality of the question drives the quality of the output. Entry-level legal and coding jobs shrink, but AI-written code often fails and needs human judgment; McKinsey still raises entry-level pay, firms still hire SDRs, hands-on jobs like physiotherapy seem safer.
=> Humans with AI will replace humans without AI → curiosity and adaptability decide who thrives

**Link to the course:** Reading LS 7 (AI vs human recommenders: algorithm aversion, search vs experience products) and LS 4 (data, digital analytics, targeting).`,
cards:[
{q:R`Classical AI vs generative AI vs AI agents`, a:R`Classical: recognises patterns, predicts with probabilities (identifies a dog). Generative: creates new content (draws a dog). Agents: combine both to act (draft, approve, send an email).`},
{q:R`How old is AI, and what propelled it?`, a:R`First ideas in the 1950s; the internet (1990s) and the resulting data volumes propelled it.`},
{q:R`Six application types`, a:R`Vision, document understanding, speech, language, anomaly detection, forecasting.`},
{q:R`AI in everyday consumer behaviour`, a:R`Recommendations (Amazon), voice assistants, banking apps (N26 spend analysis, fraud checks), targeted ads, predicted refills of the usual basket.`},
{q:R`Key career message`, a:R`Humans with AI will replace humans without AI; curiosity, adaptability and clear questions matter.`}
],
quiz:[
{q:R`According to the guest talk, when were the first ideas of AI conceptualised?`, opts:[R`In the 1950s`,R`In the 1980s`,R`With the internet in the 1990s`,R`With ChatGPT`], correct:0, exp:R`1950s; the internet later propelled it through data.`},
{q:R`An MRI tool flags a torn ligament "with 80% confidence". Which type of AI is this?`, opts:[R`Classical AI (pattern recognition and prediction)`,R`Generative AI`,R`An AI agent`,R`Not AI, just a database`], correct:0, exp:R`Classical AI recognises patterns and gives probabilities; GenAI would create new content.`},
{q:R`Several AI systems summarise a meeting, draft an email, approve it and send it. What is this?`, opts:[R`AI agents`,R`Classical AI`,R`Anomaly detection`,R`Forecasting`], correct:0, exp:R`Agents combine recognition and generation to take actions.`},
{q:R`Why should you double-check chatbot answers, according to the speaker?`, opts:[R`It returns the most probable answer, which can still be unlikely to be correct`,R`It always invents sources`,R`It is not allowed to use the internet`,R`It only works in English`], correct:0, exp:R`Most probable ≠ right.`},
{q:R`Which shift in retail did the speaker describe?`, opts:[R`Online shopping hollows out physical stores; demand moves to IT, logistics and warehouses`,R`Physical stores grow because of AI`,R`Warehouses become less important`,R`Data protection stops online shopping in Germany`], correct:0, exp:R`Shopping centres empty out; logistics and IT gain.`},
{q:R`What was the key career message of the talk?`, opts:[R`Humans with AI will replace humans without AI`,R`AI will replace all entry-level jobs`,R`Only programmers will profit from AI`,R`AI lowers expectations at work`], correct:0, exp:R`Curiosity and working with AI decide; expectations actually rise (1 → 4 large customers).`}
]}
];

// Exam-format trainer: Krause’s MC format — 5 statements, any number (1–5) can be correct, 2.5 points per question.
// Self-written in the format from the admin slide; s = [statement, true/false, why]
const CB_MC = [
{lec:'cb-g3', area:'aig', q:R`Which statements about the guest talk on AI and consumer behaviour (Oracle, 23 Nov) are correct?`, s:[
 [R`The first ideas of artificial intelligence go back to the 1950s.`, true, R`AI is a 70-year-old discipline; ChatGPT only made it visible.`],
 [R`Generative AI recognises patterns and predicts outcomes with probabilities, e.g. a diagnosis on an MRI.`, false, R`That is classical AI; generative AI creates new content.`],
 [R`AI agents combine pattern recognition and content generation in order to take actions.`, true, R`E.g. summarising a meeting, drafting, approving and sending an email.`],
 [R`A chatbot's answer is the most probable one and therefore always correct.`, false, R`Most probable can still be unlikely to be right; double-check.`],
 [R`The internet was a key propeller of AI because it created huge amounts of data.`, true, R`Data from the 1990s onwards drove AI.`]
]},
{lec:'cb-g3', area:'aig', q:R`Which statements describe effects of AI on consumers and companies as presented in the guest talk?`, s:[
 [R`Retailers can combine location, timing and basket data to predict a household's needs.`, true, R`E.g. suggesting a refill of the usual basket.`],
 [R`Online shopping strengthens physical shopping centres.`, false, R`It hollows them out; demand moves to IT, logistics and warehouses.`],
 [R`German data protection rules limit some forms of automation more than in the US.`, true, R`Seen as both hindrance and safeguard (e.g. recording meetings).`],
 [R`Older companies have an architecture advantage when becoming "AI ready".`, false, R`Younger firms have the advantage; 20-year-old systems are like an old house to modernise.`],
 [R`According to the speaker, AI raises expectations at work rather than only saving time.`, true, R`He went from one large customer to four.`]
]},
{lec:'cb-1', area:'why', q:R`Which statements about consumer behaviour and why it matters are correct?`, s:[
 [R`Consumer behaviour is the process whereby individuals decide what, when, where, how and from whom to purchase goods or services.`, true, R`The course definition.`],
 [R`According to Stiftung Warentest, about 85% of tested products are rated "good".`, true, R`Fact I of the interchangeability slide.`],
 [R`About 64% of German consumers perceive brands as interchangeable.`, true, R`Fact II (Stiftung Warentest, 2022).`],
 [R`Interchangeable products lead to a shift from communication competition to product competition.`, false, R`The reverse: from product competition to communication competition.`],
 [R`Interchangeable products go along with higher brand loyalty.`, false, R`Lower interest in product information, lower loyalty, price-oriented consumers.`]]},
{lec:'cb-1', area:'why', q:R`Which statements about market segmentation and influences on consumers are correct?`, s:[
 [R`Income, age, social class and geography are classic criteria for segmenting a market.`, true, R`The demographic and socio-economic factors on the slide.`],
 [R`King Charles III and Ozzy Osbourne show that two people with the same demographics always behave the same.`, false, R`They show the opposite: same demographics, completely different behaviour.`],
 [R`Learning, motivation, attitudes and perception also influence consumer behaviour.`, true, R`The psychological factors added on the slide.`],
 [R`In the basics model, emotion, motivation and attitude are activating processes.`, true, R`Cognitive processes are reception, perception and evaluation, learning, memory and retrieval.`],
 [R`In the basics model, all stimuli reach the decision process unfiltered.`, false, R`A filter lets only part of the emotional, cognitive and physical stimuli through.`]]},
{lec:'cb-1', area:'types', q:R`Which statements about the types of decision making are correct?`, s:[
 [R`Cognitive decisions are deliberate, rational and sequential.`, true, R`Type 1.`],
 [R`Habitual decisions are behavioural, unconscious and automatic.`, true, R`Type 2.`],
 [R`Affective decisions are emotional and instantaneous.`, true, R`Type 3.`],
 [R`In Katona’s classification, limited and extensive decisions form the cognitive buying decisions.`, true, R`They involve the most cognitive control.`],
 [R`Impulsive decisions involve the highest degree of cognitive control.`, false, R`Cognitive control and involvement rise from impulsive to extensive decisions.`]]},
{lec:'cb-1', area:'types', q:R`Lena (24) spends three weeks comparing e-bikes in tests and shops before buying one. Which statements are correct?`, s:[
 [R`This is an extensive buying decision.`, true, R`High involvement, rare decision, high perceived differences, low time pressure.`],
 [R`The frequency of this buying decision is low.`, true, R`An e-bike is bought rarely.`],
 [R`Time pressure during the buying process is high.`, false, R`She takes three weeks — low time pressure.`],
 [R`After the purchase, the process ends with the purchase decision.`, false, R`The fifth stage is the post-purchase evaluation.`],
 [R`Her process starts with the recognition of a need.`, true, R`Need recognition → information search → evaluation → purchase → post-purchase evaluation.`]]},
{lec:'cb-1', area:'heur', q:R`Which statements about heuristics are correct?`, s:[
 [R`Heuristics are mental rules of thumb that allow quick decisions.`, true, R`Shortcuts used in habitual decision making.`],
 [R`Heuristics always lead to irrational decisions.`, false, R`Most of the time they are extremely helpful; they CAN lead to errors.`],
 [R`Inferring high quality from "made in Germany" is the country-of-origin heuristic.`, true, R`Origin as a quality signal.`],
 [R`Assuming a more expensive product is better uses price as a quality signal.`, true, R`The "higher prices" heuristic.`],
 [R`Covariation means that consumers check every attribute of a product separately.`, false, R`Covariation is a perceived association between cues — one cue is taken as a sign of overall quality.`]]},
{lec:'cb-1', area:'bias', q:R`Which statements about biases are correct?`, s:[
 [R`Loss aversion means that losing USD 10 hurts more than finding USD 10 pleases.`, true, R`Losses weigh more than equal gains.`],
 [R`The mere exposure effect means that repeated exposure reduces liking because people get bored.`, false, R`Repeated exposure INCREASES liking — familiarity alone makes us like something more.`],
 [R`Staying in a bad movie because the tickets were expensive is an example of loss aversion.`, false, R`That is the sunk cost fallacy.`],
 [R`Biases can lead to better or worse decisions.`, true, R`Learning outcome 6 of the session.`],
 [R`Biases only occur in cognitive (extensive) decisions.`, false, R`Biases and heuristics are typical of habitual, low-effort decisions — and can affect any decision.`]]},
{lec:'cb-1', area:'why', q:R`Which statements about the course and its grading are correct?`, s:[
 [R`The MC part has 24 questions worth 2.5 points each.`, true, R`24 × 2.5 = 60 points.`],
 [R`Experiment participation gives 7.5 points, but only if both parts are completed.`, true, R`No partial credit.`],
 [R`Guest lecture points can be earned by watching a recording later.`, false, R`You must attend in person and scan the QR code.`],
 [R`Readings and company presentations are relevant for the exam.`, true, R`Stated on the admin slide.`],
 [R`Wrong statements in the MC part lead to minus points.`, false, R`0/5 correct gives 0 points — no minus points.`]]},
{lec:'cb-2', area:'illu', q:R`Which statements about cognitive illusions and defaults are correct?`, s:[
 [R`Cognitive illusions are harder to see than visual illusions, because the mistake cannot simply be demonstrated.`, true, R`Visual illusions can be shown easily; cognitive ones stay hidden.`],
 [R`In opt-in countries such as Germany or Denmark, fewer than 30% of drivers donate organs.`, true, R`Denmark 4%, Netherlands 28%, UK 17%, Germany 12%.`],
 [R`In opt-out countries, people actively check a box to join the organ donor program.`, false, R`In opt-out countries people don’t check the box — and are therefore donors by default.`],
 [R`The large differences in organ donation are mainly explained by cultural differences between the countries.`, false, R`They are explained by the form design (default), not by culture.`],
 [R`Experts such as doctors are not affected by the default effect, because they know the alternatives.`, false, R`The doctor example shows experts also fall back on the option already in place when the choice gets harder.`]]},
{lec:'cb-2', area:'choice', q:R`Which statements about hyperchoice and asymmetric dominance are correct?`, s:[
 [R`In the tasting experiment, 30% of those who tried 6 flavours bought a product, but only 3% of those who tried 24.`, true, R`The hyperchoice result.`],
 [R`Too many options can lead to worse outcomes for marketers than a smaller number of choices.`, true, R`Consumers feel overwhelmed and do not decide.`],
 [R`Adding "Rome without coffee" makes Rome more attractive only compared to the Rome offer without coffee.`, false, R`Rome becomes more popular not only compared to the decoy but also compared to Paris.`],
 [R`In the Economist example, 84% of MIT students chose print & web when the print-only offer was shown.`, true, R`16% web, 0% print only, 84% print & web.`],
 [R`An option that nobody chooses has no influence on the choices between the other options.`, false, R`The print-only decoy shifted 52 percentage points towards the bundle.`]]},
{lec:'cb-2', area:'choice', q:R`Which statements about behavioural economics in session 2 are correct?`, s:[
 [R`When we build the physical world, we understand our limitations.`, true, R`First point of the behavioural economics slide.`],
 [R`When we design stock markets, health care systems and retirement plans, we tend to forget that we are limited.`, true, R`Second point of the slide.`],
 [R`Understanding our cognitive limitations like our physical ones could help us design a better world.`, true, R`Third point of the slide.`],
 [R`Nudges are small changes in how options are presented that marketers can use to influence choices.`, true, R`Learning outcome 3 and the McKinsey reading.`],
 [R`Consumer decision making is described as mostly rational and simple, so nudges rarely work.`, false, R`It is described as highly irrational and complex — marketers can use this through nudges.`]]},
{lec:'cb-2', area:'cj', q:R`Which statements about the customer journey are correct?`, s:[
 [R`The customer journey is the complete sum of experiences customers go through when interacting with a company or brand.`, true, R`The course definition.`],
 [R`The customer journey only covers the moment of purchase in the store or web shop.`, false, R`The purchase is only one step; touchpoints exist before, during and after purchase.`],
 [R`A single negative experience can easily lead to a lost customer.`, true, R`From the first customer journey slide.`],
 [R`Digitisation has made the customer journey simpler, because all touchpoints are now online.`, false, R`Digitisation made the sum of experiences more complex; the journey combines online and offline.`],
 [R`Word of mouth and social media are examples of earned touchpoints.`, true, R`Earned touchpoints are not controlled by the firm; managed ones are.`]]},
{lec:'cb-2', area:'cj', q:R`Which statements about effective customer journey design (CJD) are correct?`, s:[
 [R`Kühnl, Jozic and Homburg identified three dimensions of effective CJD.`, true, R`Thematic cohesion, consistency, context sensitivity.`],
 [R`Thematic cohesion means that touchpoints share a common brand theme.`, true, R`Dimension 1.`],
 [R`Consistency means that touchpoints respond to the users’ activity and goals.`, false, R`That is context sensitivity. Consistency = uniform design of the brand across touchpoints.`],
 [R`Customer interviews by phone or live chat are a form of user research to identify journey scenarios.`, true, R`User research; the other two ways are internal analysis and analytics.`],
 [R`Loyalty programs and surveys are typical touchpoints of the awareness phase.`, false, R`They belong to the loyalty/expansion phase; awareness has PR, word of mouth, radio, TV, print, outdoor, online display.`]]},
{lec:'cb-2', area:'pers', q:R`Which statements about personas are correct?`, s:[
 [R`Personas are distilled essences of real users and can be seen as "ideal customers".`, true, R`They represent a target group.`],
 [R`A company usually creates exactly one persona to keep its focus clear.`, false, R`Usually at least 2–5 personas are created.`],
 [R`Psychographics in a persona cover values, interests, motivations and lifestyle.`, true, R`Demographics = age, gender, income, education, location.`],
 [R`Personas are only useful in the early design stage and are never changed afterwards.`, false, R`They are also used in ideation/prototyping and testing/iteration and are adjusted with new data.`],
 [R`Personas help all teams understand the target customer and save time and resources.`, true, R`Two of the listed benefits.`]]},
{lec:'cb-2', area:'pers', q:R`Which statements about synthetic personas are correct?`, s:[
 [R`Synthetic personas are algorithmically generated and do not represent any actual individual.`, true, R`The definition.`],
 [R`They are typically derived from large datasets using machine learning, clustering and simulation.`, true, R`Unlike traditional personas based on interviews.`],
 [R`Because they are based on real customers’ names and data, they raise more GDPR issues than traditional personas.`, false, R`The opposite: they avoid many privacy and GDPR issues.`],
 [R`Unilever used synthetic personas to simulate how groups would respond to new hygiene products.`, true, R`Product development use case.`],
 [R`Amazon used synthetic personas to design and test its AI assistant Cortana.`, false, R`Cortana = Microsoft. Amazon tested recommendation algorithms and simulated user journeys.`]]},
{lec:'cb-r2', area:'irr', q:R`Which statements about the McKinsey report "Irrational consumption" are correct?`, s:[
 [R`Many marketers still work with a linear, "Pac-Mannish" view of the consumer decision journey.`, true, R`The authors’ criticism.`],
 [R`Nudges are small changes in how options are presented that influence choices.`, true, R`The definition in the report.`],
 [R`Information inconsistent with a consumer’s beliefs is likely to be accepted more readily.`, false, R`It is likely to be rejected.`],
 [R`Focus groups are the best way to uncover how incidental cues affect consumers.`, false, R`Consumers are not aware of these cues; observational research reveals say–do gaps.`],
 [R`Concrete flooring (vs tile) makes consumers perceive products as better deals.`, true, R`One of the retail cue examples.`]]},
{lec:'cb-r2', area:'irr', q:R`FreshBite launches a tasty high-protein snack, but shoppers believe healthy snacks taste bad. Which recommendations follow from the McKinsey report?`, s:[
 [R`Let shoppers taste the snack first and reveal the health claim afterwards.`, true, R`Timing of disclosure.`],
 [R`Put the flavour claim on the front and the health claim on a side panel.`, true, R`Presentation: flavour is relevant to all, health to deliberate shoppers.`],
 [R`Put the health claim as large as possible on the front so nobody misses it.`, false, R`That activates the belief "healthy = unpalatable" during consumption.`],
 [R`Use observation to find gaps between what shoppers say and what they do.`, true, R`Uncovers unstated beliefs.`],
 [R`Beliefs cannot change taste experience, so only the recipe matters.`, false, R`Experience is malleable — beliefs can override it (wine bottle example).`]]},
{lec:'cb-r2', area:'irr', q:R`Which statements about goals and consumer pressures are correct?`, s:[
 [R`The strength of a need depends on which goal is currently active.`, true, R`Needs are not fixed.`],
 [R`Activating an exercise goal can raise sports-drink purchases even without workout plans.`, true, R`Goal activation example.`],
 [R`Activating a goal and appealing to a goal are the same thing.`, false, R`Appealing focuses on product and message; activating uses situational factors.`],
 [R`Decision fatigue means people choose differently after making a series of choices.`, true, R`Even unrelated choices matter.`],
 [R`In the iconic-product case, the company added many new features to the icon.`, false, R`Embellishing was too risky; small internal fixes kept it recognisable.`]]},
{lec:'cb-r3', area:'sens', q:R`Which statements about sensory marketing are correct?`, s:[
 [R`Sensory marketing engages the consumers’ senses and affects their perception, judgment and behaviour.`, true, R`Krishna’s definition.`],
 [R`It works mainly through explicit claims in advertising.`, false, R`It uses subconscious cues given off by the product itself.`],
 [R`It helps a product cut through advertising clutter.`, true, R`The product speaks for itself, no focused attention needed.`],
 [R`Perception is the biochemical stimulation of receptor cells.`, false, R`That is sensation; perception is the awareness or understanding.`],
 [R`Embodied cognition means bodily sensations influence decisions without conscious awareness.`, true, R`The research basis of sensory marketing.`]]},
{lec:'cb-r3', area:'sens', q:R`Which statements about the examples in Krishna’s note are correct?`, s:[
 [R`Amplified crunch sounds made potato chips taste crisper and fresher.`, true, R`Sound affects taste perception.`],
 [R`Listerine Zero was pulled because customers felt a painless mouthwash did not work.`, true, R`Perceived efficacy.`],
 [R`A pine-scented pencil’s selling points were remembered better two weeks later, even without the scent present.`, true, R`3.67 vs 0.87 of 10 points.`],
 [R`Louboutin’s red soles are a sensory signature protected in a lawsuit.`, true, R`Exclusive use of Chinese-red soles on shoes that are otherwise not red.`],
 [R`Krishna recommends engaging all five senses for every product.`, false, R`Hyping every sense will probably not work; pick the senses that fit.`]]},
{lec:'cb-r3', area:'sens', q:R`Which statements about touch, ownership and compliance are correct?`, s:[
 [R`The endowment effect means people value objects more highly once they own them.`, true, R`Definition.`],
 [R`Merely touching a product can create a feeling of ownership.`, true, R`Mere touch → perceived ownership → more likely to buy.`],
 [R`Imagined touch has no effect on perceived ownership.`, false, R`Haptic imagery can have the same effect as physical touch.`],
 [R`Touch screens can raise purchases of tempting food compared with a mouse-based computer.`, true, R`Direct-touch effect (airport iPad ordering).`],
 [R`Train toilets designed like a guest bathroom were left dirtier.`, false, R`They were left much cleaner — sensory cues increased compliance.`]]},
{lec:'cb-r4', area:'ab', q:R`Which statements about Ascarza’s A/B-testing research are correct?`, s:[
 [R`An insignificant average effect can hide subgroups that react positively and negatively.`, true, R`Arts organisation example.`],
 [R`High-churn-risk customers are always the best targets for retention campaigns.`, false, R`Little correlation between risk and sensitivity.`],
 [R`The field experiments covered fewer than 1,000 customers of a single company.`, false, R`More than 14,000 customers of two large companies.`],
 [R`Targeting the high-sensitivity group would have reduced churn by an additional 50% and 80%.`, false, R`An additional 5% and 8%.`],
 [R`In the telecom company, recency of engagement predicted sensitivity to the intervention.`, false, R`Recency predicted churn risk; data usage predicted sensitivity.`]]},
{lec:'cb-r4', area:'ab', q:R`StreamOn (a music subscription) wants to cut churn with a free-month offer. Which steps follow from Ascarza?`, s:[
 [R`Run a randomised pilot with an offer group and a control group.`, true, R`The A/B test is still the starting point.`],
 [R`Combine the test results with customer data to find who responds most.`, true, R`Move from prediction to prescription.`],
 [R`Send the offer only to the customers with the highest predicted churn risk.`, false, R`Risk ≠ sensitivity — target the most responsive customers.`],
 [R`Ask "For whom is this intervention most effective?"`, true, R`The key question of the article.`],
 [R`If the average effect is zero, stop the program immediately.`, false, R`The average can hide strong positive effects in a subgroup.`]]},
{lec:'cb-r5', area:'star', q:R`Which statements about Starbucks’s loyalty program are correct?`, s:[
 [R`Customers collect Stars, which lead to rewards and higher levels.`, true, R`Reinforcement and visible progress.`],
 [R`The Gold level brings a personalised Gold Card and more free food and drinks.`, true, R`Gold requires enough Stars within 12 months.`],
 [R`Mobile Order & Pay lets customers order and pay without speaking to an employee.`, true, R`Up to 7 million orders per week within three months.`],
 [R`Starbucks focuses on consistency across stores, service and a seamless experience.`, true, R`It cannot win on artisanal attributes, so it controls what it can.`],
 [R`By July 2015, 20% of Starbucks’ U.S. payments came through the app.`, true, R`Key figure of the case.`]]},
{lec:'cb-r5', area:'star', q:R`Which statements explain why Starbucks customers stay loyal?`, s:[
 [R`Rewarding each purchase makes repeating the behaviour more likely.`, true, R`Reinforcement — a learning principle.`],
 [R`The same drink, cup and name in every store creates a reliable experience.`, true, R`Consistency across locations.`],
 [R`My Starbucks Idea gave customers a voice in product and store decisions.`, true, R`Co-creation and belonging.`],
 [R`Starbucks saw employees as a cost to minimise, not as brand ambassadors.`, false, R`Schultz: employees are "the true ambassadors of our brand" — generous benefits.`],
 [R`Convenience (prepaid app, auto-reload, ordering ahead) helps turn buying into a habit.`, true, R`Less effort makes the routine stick.`]]},
{lec:'cb-r6', area:'emo', q:R`Which statements about "The New Science of Customer Emotions" are correct?`, s:[
 [R`The authors identified more than 300 emotional motivators.`, true, R`Their lexicon.`],
 [R`Fully connected customers are on average 52% more valuable than highly satisfied ones.`, true, R`Final step of the pathway.`],
 [R`Customers who are not emotionally connected are worth 18% less than highly satisfied ones.`, true, R`−18%.`],
 [R`Customers can usually name their emotional motivators accurately in surveys.`, false, R`Motivators are often unconscious and differ from the reasons customers give.`],
 [R`Turning dissatisfied into satisfied customers yields the highest return.`, false, R`Moving satisfied to fully connected can return three times as much.`]]},
{lec:'cb-r6', area:'emo', q:R`Which statements about the fashion retailer case are correct?`, s:[
 [R`"Fashion Flourishers" are the most emotionally connected and most valuable segment.`, true, R`Spend 468 vs 235 USD; spend/size ratio 1.9.`],
 [R`Flourishers are more price-sensitive than other customers.`, false, R`They are less price-sensitive.`],
 [R`"Belonging", "thrill" and "freedom" were the key motivators for the retailer.`, true, R`Strongest link to purchases.`],
 [R`Buy online, pick up in store was rolled out because customers rated it very important.`, false, R`Customers said it was unimportant; the model showed it speaks to "freedom".`],
 [R`Emotional connection became a KPI on the senior-management dashboard.`, true, R`Systematise, measure and learn.`]]},
{lec:'cb-r6', area:'emo', q:R`Which statements about the four insights on emotional motivators are correct?`, s:[
 [R`Motivators differ by category, e.g. "feel revived and refreshed" for fast-food loyalty.`, true, R`Insight 1.`],
 [R`Motivators are the same for all customer segments of a brand.`, false, R`They vary across segments (Millennials vs older bank customers).`],
 [R`In banking, "feel secure" matters early in the journey, "succeed in life" later when cross-selling.`, true, R`They vary along the customer journey.`],
 [R`Emotional connection can only be built through brand advertising.`, false, R`Opportunities exist across the whole experience (e.g. social media community).`],
 [R`A condiments brand found 60% of its social-network followers were emotionally connected vs 21% of all customers.`, true, R`Insight 4 example.`]]},
{lec:'cb-r7', area:'ai', q:R`Which statements about AI vs human recommendations are correct?`, s:[
 [R`Algorithm aversion means consumers favour AI over human experts in emotional decisions.`, false, R`The reverse: they favour human experts in subjective or emotional decisions.`],
 [R`For search products like electronics, AI recommendations are generally preferred.`, true, R`AI is seen as more transparent and credible for fact-based evaluations.`],
 [R`For experience products, consumers always prefer AI.`, false, R`The preference shifts to a highly experienced human expert.`],
 [R`Transparency leads to credibility, which raises the intention to follow a recommendation.`, true, R`The sequential effect.`],
 [R`Credibility is the perceived ability to provide complete and reliable information.`, false, R`That is transparency; credibility = expertise + trust to be objective.`]]},
{lec:'cb-r4', area:'ab', q:R`A gym tests a free personal-training session for members who might cancel. The average effect on renewals is zero. Following Ascarza, which conclusions are correct?`, s:[
 [R`The zero average may hide one group that renews more and another that renews less because of the offer.`, true, R`Exactly the arts-organisation lesson: the gift raised renewal for recent visitors and lowered it for long-inactive members.`],
 [R`The gym should look for the members who are most sensitive to the offer, using the test data plus its customer data.`, true, R`From prediction to prescription: combine A/B results with historical and demographic data to find who responds.`],
 [R`The offer should go to the members with the highest risk of cancelling, because they have the most to gain.`, false, R`Churn risk and sensitivity to the intervention were barely correlated in Ascarza’s experiments.`],
 [R`A reminder of an unused membership can push inactive members towards cancelling.`, true, R`That is the likely reason the gift reduced renewal for members who had not visited for a long time.`],
 [R`Because the average effect is zero, the test shows that the offer has no effect on anyone.`, false, R`An average of zero only means positive and negative reactions cancel out.`]]},
{lec:'cb-r5', area:'star', q:R`A bakery chain copies Starbucks and launches an app with points, a gold level and pre-ordering. Which statements describe why such a program changes behaviour?`, s:[
 [R`Rewarding every purchase with points reinforces the behaviour, so it is repeated.`, true, R`Reinforcement — the reward follows the desired behaviour.`],
 [R`Showing the points still needed for the next level uses goals and visible progress.`, true, R`Like the Stars counter and the Green/Gold levels.`],
 [R`Pre-ordering and paying in the app lowers the effort and helps the visit become a habit.`, true, R`Convenience — Mobile Order & Pay and auto-reload made the routine stick.`],
 [R`The program works mainly because the bakery offers the lowest prices in town.`, false, R`The case is about reinforcement, progress, convenience, personalisation and belonging — not price leadership.`],
 [R`According to the case, a chain cannot rely on such a program without also delivering a consistent product and service.`, true, R`Starbucks focuses on what it controls: consistency, service and a seamless experience.`]]},
{lec:'cb-r7', area:'ai', q:R`A travel platform wants to recommend (1) hotel rooms by price, size and distance and (2) a guided wine-tasting weekend. Following Mazzù et al., which statements are correct?`, s:[
 [R`For the hotel rooms, an AI recommendation fits well, because the attributes can be compared before the stay.`, true, R`Search products with standardised attributes → AI is seen as transparent and credible.`],
 [R`For the wine-tasting weekend, a recommendation from an experienced human expert is likely to be more persuasive.`, true, R`Experience products → human experts with lived experience are seen as more credible.`],
 [R`Consumers prefer AI for every product, because it processes more data than a human can.`, false, R`Algorithm aversion: for subjective, experience-based choices people favour humans.`],
 [R`If customers believe the AI cannot understand their personal taste, this is called uniqueness neglect.`, true, R`Uniqueness neglect — algorithms are thought unable to address a person’s unique characteristics.`],
 [R`Credibility of the source has no influence on whether customers follow the recommendation.`, false, R`Transparency → credibility → intention to follow the recommendation.`]]},
{lec:'cb-r7', area:'ai', q:R`Which statements about the mechanism behind AI and human recommendations are correct?`, s:[
 [R`Transparency is the perceived ability of a source to provide complete and reliable information.`, true, R`The article’s definition of transparency.`],
 [R`Credibility is the perception that the source has relevant expertise and gives an objective opinion.`, true, R`The article’s definition of credibility.`],
 [R`Higher transparency of a source raises its credibility, which raises the intention to follow it.`, true, R`The mediation chain of the article.`],
 [R`For objective tasks that need numerical precision, consumers may prefer AI.`, true, R`Algorithm aversion is strongest for subjective tasks; for objective ones AI can be preferred.`],
 [R`AI voice recommendations performed worse than text-based online reviews for search products.`, false, R`The opposite: for search products AI voice recommendations even beat text reviews.`]]},
{lec:'cb-4', area:'mra', q:R`Lecture example question (Krause, 4 Nov): Which combinations correctly match the type of research with its primary purpose?`, s:[
 [R`Exploratory research: measures market share trends over time.`, false, R`Exploratory research is open and qualitative; tracking trends over time is descriptive.`],
 [R`Descriptive research: determines whether X causes Y.`, false, R`X causes Y is causal research.`],
 [R`Causal research: tests the effect of a marketing intervention on an outcome.`, true, R`Exactly the purpose of causal research (influence of X on Y).`],
 [R`Descriptive research: used to uncover unstructured consumer insights.`, false, R`Descriptive research uses structured data (surveys, panels); unstructured insights belong to exploratory research.`],
 [R`Causal research: explores broad problems without hypotheses.`, false, R`Causal research is always specific and tests hypotheses; broad problems without hypotheses = exploratory.`]]},
{lec:'cb-4', area:'abx', q:R`Which statements about experiments and A/B testing are correct?`, s:[
 [R`An experiment sets the independent variable to at least two levels, e.g. a control and a treatment condition.`, true, R`The basic requirement for establishing causality.`],
 [R`Running version A in the first half of the month and version B in the second half is a valid A/B test.`, false, R`Not simultaneous = observation; third variables can explain the difference.`],
 [R`Participants should be randomly assigned so that the groups are similar in age, gender and interests.`, true, R`Random assignment with large groups avoids selection bias.`],
 [R`A positive average effect means the change works for every customer segment.`, false, R`Averages hide heterogeneity; some segments may react negatively.`],
 [R`A/B tests are usually easier to randomise online than in physical stores.`, true, R`Online you can show random visitors different versions; in a store this is nearly impossible.`]]},
{lec:'cb-4', area:'caus', q:R`Which statements about correlation, causation and research quality are correct?`, s:[
 [R`A confounding variable is an unmeasured third variable that influences both observed variables.`, true, R`Third variable problem (sun → ice cream and sunburn).`],
 [R`A high correlation between storks and population in Oldenburg proves a causal relationship.`, false, R`Spurious correlation; correlation is not causation.`],
 [R`Internal validity means that the manipulation, not a third variable, caused the measured effect.`, true, R`Definition of internal validity.`],
 [R`External validity means that the study can be repeated with the same results.`, false, R`That is reliability; external validity = results hold in the real world / representative sample.`],
 [R`Repeating an A/B test several times is a weakness, because it shows the first result was unclear.`, false, R`Repetition increases reliability and is a strength.`]]},
{lec:'cb-3', area:'perc', q:R`Which statements about perception are correct?`, s:[
 [R`Perception is the process by which people select, organize and interpret sensations.`, true, R`Course definition.`],
 [R`Sensation is the immediate response of sensory receptors to basic stimuli.`, true, R`Correct.`],
 [R`Interpretation is the first stage of perception.`, false, R`Exposure → attention → interpretation; interpretation comes last.`],
 [R`Exposure occurs when a stimulus comes within the range of someone’s sensory receptors.`, true, R`Correct.`],
 [R`Attention refers to the meaning we assign to sensory stimuli.`, false, R`That is interpretation; attention = processing devoted to a stimulus.`]]},
{lec:'cb-3', area:'senses', q:R`Which statements about the senses in marketing are correct?`, s:[
 [R`Visual cues create expectations about quality, taste and brand personality.`, true, R`Sight mechanism.`],
 [R`Scents only influence consumers when they consciously focus on them.`, false, R`Scents work even when they are not the main focus.`],
 [R`Handling a product can increase psychological ownership.`, true, R`Touch mechanism (Apple Stores).`],
 [R`Music tempo can influence the pace of consumer behaviour.`, true, R`Sound mechanism.`],
 [R`Signature scents can contribute to a distinctive brand identity.`, true, R`Abercrombie & Fitch, Singapore Airlines, hotels.`]]},
{lec:'cb-3', area:'multi', q:R`Which statements about multi-sensory marketing are correct?`, s:[
 [R`Multi-sensory marketing combines at least two senses.`, true, R`Definition.`],
 [R`According to the Lambda hypothesis, consumer response always rises with more sensory stimulation.`, false, R`Inverted U: moderate stimulation is optimal; too much leads to overload.`],
 [R`Understimulation can lead to low arousal, less attention and weaker memory.`, true, R`Left side of the lambda curve.`],
 [R`Unconscious perception means that information is processed without awareness of the stimulus.`, true, R`Correct.`],
 [R`All people have the same threshold of perception.`, false, R`People have different thresholds.`]]},
{lec:'cb-4', area:'dig', q:R`Which statements from the LS 4 slides are correct?`, s:[
 [R`A management decision problem is action oriented and focuses on symptoms.`, true, R`The research problem is information oriented and focuses on underlying causes.`],
 [R`Purchase frequency is an example of nominal data.`, false, R`Purchase frequency is ordinal; gender and regions are nominal.`],
 [R`Secondary data is usually more time- and cost-effective than primary data.`, true, R`Correct.`],
 [R`Predictive analytics answers "why is something happening?"`, false, R`That is diagnostic; predictive = what is likely to happen.`],
 [R`Reliability means results are replicable and free from measurement error.`, true, R`Formal accuracy.`]]},
{lec:'cb-8', area:'types', q:R`Krause sample (LS 1): Which of the following statements about the cognitive decision-making process are true?`, s:[
 [R`Information search is the final stage, in which the consumer reflects on the satisfaction with the product.`, false, R`Information search is the second stage; reflecting on satisfaction is post-purchase evaluation.`],
 [R`Product choice refers to the stage where consumers realise a problem or unmet need.`, false, R`Realising a need = need recognition, the first stage; product choice comes later.`],
 [R`Evaluation of alternatives only happens when no product was selected in the previous step.`, false, R`Alternatives are always evaluated.`],
 [R`Recognition of a need initiates the decision-making process by identifying a need or desire.`, true, R`Exactly the first stage.`],
 [R`Post-purchase evaluation is about comparing different product options before selecting the most suitable one.`, false, R`That is evaluation of alternatives; post-purchase evaluation happens at the end.`]]},
{lec:'cb-8', area:'pers', q:R`Krause sample (LS 2): Which of the following statements about personas and customer journeys are true?`, s:[
 [R`Not all customers follow the same journey; personas help capture different paths.`, true, R`Different target groups go through different journeys.`],
 [R`Personas are fictional representations, often based on real user data.`, true, R`Always connect them to actual data.`],
 [R`Personas support understanding of customer needs, goals and behaviour patterns.`, true, R`Correct.`],
 [R`Designers use personas to reflect typical user types in relevant contexts.`, true, R`Correct.`],
 [R`Usually 2 to 5 personas are created to represent different segments.`, true, R`Krause chose this one to show that all five can be correct.`]]},
{lec:'cb-8', area:'perc', q:R`Krause sample (LS 3): Which statements about perception and sensation are true?`, s:[
 [R`The last stage of the perceptual process is interpretation, where meaning is assigned to sensory stimuli.`, true, R`Exposure → attention → interpretation.`],
 [R`Sensory inputs are received through multiple channels like eyes, ears and skin.`, true, R`Correct.`],
 [R`Perception is automatic and unrelated to the brain.`, false, R`Interpretation needs brain activity.`],
 [R`Perception involves three stages: exposure, attention and interpretation.`, true, R`Watch out: an exam version may swap one stage for an unrelated word.`],
 [R`Sensation involves evaluating product quality based on logic.`, false, R`Sensation = immediate response of the sensory receptors.`]]},
{lec:'cb-8', area:'mra', q:R`Krause sample (LS 4): Which of the following statements about marketing research and experimentation are correct?`, s:[
 [R`A/B tests are primarily used in exploratory research to identify broad consumer needs.`, false, R`A/B tests and experiments = causal research.`],
 [R`Continuous experimentation can create long-term economic value for companies.`, true, R`Correct.`],
 [R`Marketing research requires objectivity, reliability and validity.`, true, R`The three cornerstones of research.`],
 [R`Descriptive research focuses on identifying causal relationships between variables.`, false, R`Only causal research (experiments) establishes causality.`],
 [R`In consumer behaviour, experiments are commonly used.`, true, R`"A little present on my side."`]]},
{lec:'cb-8', area:'loy', q:R`Krause sample (LS 5): Which of the following BEST defines brand loyalty? (only one answer is correct)`, s:[
 [R`The emotional reaction a consumer has after a certain product trial.`, false, R`Loyalty develops over time.`],
 [R`The effort a company puts into retaining its customer base.`, false, R`That is the company’s view (retention / CRM).`],
 [R`The tendency of a customer to compare brands on the basis of price.`, false, R`The opposite: high loyalty means low price sensitivity.`],
 [R`The degree to which a consumer repeatedly purchases the same brand within a specific product category.`, true, R`The definition.`],
 [R`If a consumer shows repeat purchase behaviour, this must be true brand loyalty.`, false, R`It can be spurious loyalty (only one drugstore nearby).`]]},
{lec:'cb-8', area:'aff', q:R`Krause sample (LS 6): Which statements about affective consumer behaviour are true?`, s:[
 [R`Affect refers to mood and excludes specific emotions.`, false, R`Affect = mood + emotions.`],
 [R`Consumers rely more on emotional responses than on product facts when evaluating brands.`, true, R`Shown with many examples in class.`],
 [R`Emotions are less predictive of consumer loyalty than trust or product quality.`, false, R`They are MORE predictive.`],
 [R`Affect acts as a heuristic when consumers evaluate purchase options.`, true, R`Affect-as-information: "How do I feel choosing A over B?"`],
 [R`Advertising content has a stronger impact than the viewer’s emotional reaction to the ad.`, false, R`The emotional reaction is more predictive than the content.`]]},
{lec:'cb-5', area:'learn', q:R`Which statements about consumer learning are correct?`, s:[
 [R`Behavioral learning treats the mind as a black box.`, true, R`Learning as responses to external events.`],
 [R`Observational learning is a form of instrumental conditioning.`, false, R`It is the main approach of cognitive learning.`],
 [R`Negative reinforcement means receiving a penalty.`, false, R`Negative reinforcement = avoiding something unpleasant; penalty = punishment.`],
 [R`Tiered frequent-flyer programmes apply instrumental conditioning.`, true, R`Rewards reinforce repeat flying.`],
 [R`In classical conditioning, the brand becomes the conditioned stimulus.`, true, R`VW paired with popular music.`]]},
{lec:'cb-5', area:'loy', q:R`Which statements about brand loyalty are correct?`, s:[
 [R`Brand loyalty is the positive outcome of consumer learning.`, true, R`We memorise exceptional brand experiences.`],
 [R`Habit and vendor lock-in are attitudinal components of true brand loyalty.`, false, R`They are behavioral components → spurious loyalty.`],
 [R`Trust and emotional bonding point to true brand loyalty.`, true, R`High relative brand attitude.`],
 [R`Loyal customers are usually more sensitive to price increases.`, false, R`Less sensitive.`],
 [R`In Aaker’s pyramid the switcher is at the bottom.`, true, R`Switcher → habitual → satisfied with switching costs → likes → committed.`]]},
{lec:'cb-6', area:'meas', q:R`Which statements about measuring affect are correct?`, s:[
 [R`PANAS measures 20 emotions on a 5-point Likert scale.`, true, R`Self-reported.`],
 [R`Facial expression analysis requires consumers to assess their own feelings consciously.`, false, R`It is an automatic measure.`],
 [R`Automatic measures often struggle to identify specific emotions.`, true, R`Many signals (e.g. skin conductance) only show arousal.`],
 [R`Self-reported measures can suffer from social desirability and recall bias.`, true, R`Typical limitations.`],
 [R`fMRI measures brain activity through changes in blood flow.`, true, R`Active areas receive more blood.`]]},
{lec:'cb-6', area:'motiv', q:R`Which statements about motivation are correct?`, s:[
 [R`Drive is the degree of arousal produced by an unfulfilled need.`, true, R`Need → drive → drive-reducing behaviour.`],
 [R`Price reductions are an intrinsic motivator.`, false, R`Extrinsic; intrinsic = enjoyment, curiosity, purpose.`],
 [R`Hedonic motivation relates to the enjoyment of the shopping experience itself.`, true, R`Utilitarian = functionality.`],
 [R`In Maslow’s hierarchy, ego needs sit below belongingness.`, false, R`Physiological → safety → belongingness → ego → self-actualization.`],
 [R`Consumers can have latent needs they are not aware of.`, true, R`They often don’t know what they want until they see it.`]]}
];

// open-answer part (15 points): self-written practice questions with model answers
const CB_OPEN = [
{lec:'cb-g3', q:R`Using examples from the guest talk, explain how AI changes consumer behaviour. Distinguish classical AI, generative AI and AI agents.`, a:R`Classical AI recognises patterns and predicts with probabilities (e.g. Amazon suggesting books from past purchases, fraud checks on bank transfers, an MRI diagnosis "with 80% confidence"). Generative AI creates new content such as texts, images or summaries. AI agents combine both and act, e.g. drafting and sending an email or ordering a ride via a voice assistant. For consumers this means more personalised offers (targeted ads after browsing, predicted refills of the usual basket), more convenience (voice assistants, banking apps like N26) and a shift from physical stores to online shopping. Limits: answers are only the most probable ones and must be checked, and data protection (stricter in Germany than the US) restricts some uses.`},
{lec:'cb-1', q:R`Explain why brands are increasingly interchangeable and what this means for competition.`, a:R`About 85% of products tested by Stiftung Warentest are rated "good", and 64% of German consumers perceive brands as interchangeable. Products of different brands (e.g. smartphones, coffee) look and perform almost the same. As a result consumers show less interest in product information, lower loyalty and become price-oriented. Competition therefore shifts from product competition to communication competition: brands differentiate through communication, meaning and emotional connection rather than through product features — which is why understanding consumers and creating customer insight is essential.`},
{lec:'cb-1', q:R`Describe the three types of consumer decision making and place them on the continuum from impulsive to extensive buying decisions.`, a:R`Cognitive decisions are deliberate, rational and sequential; habitual decisions are behavioural, unconscious and automatic; affective decisions are emotional and instantaneous. Where a purchase lies depends on four dimensions: perceived product differences (low → impulsive, high → extensive), frequency of the same buying decision (high → impulsive, low → extensive), time pressure (high → impulsive, low → extensive) and involvement (low → impulsive, high → extensive). Katona orders impulsive, habitualised, limited and extensive decisions by increasing cognitive control; limited and extensive decisions are the cognitive buying decisions.`},
{lec:'cb-1', q:R`Explain heuristics and two biases with one example each. Why should marketers know them?`, a:R`Heuristics are mental rules of thumb used in habitual decisions because we cannot run the full five-stage process (need → search → evaluation → purchase → post-purchase evaluation) for every choice. Examples: country of origin ("made in Germany" = quality), higher price = higher quality, familiar brand names, covariation (a solid door sound signals a well-built car). They are usually helpful but can cause errors. Biases: loss aversion — losing USD 10 hurts more than finding USD 10 pleases; sunk cost fallacy — staying in a bad movie because tickets were expensive; mere exposure — repeated exposure increases liking. Marketers who know them understand why consumers deviate from "rational" choice and can design offers, prices and communication accordingly.`},
{lec:'cb-2', q:R`Explain the default effect and asymmetric dominance with one example each. How can marketers use them?`, a:R`Default effect: people tend to accept the pre-set option. In organ donation, opt-in countries (Germany 12%, Denmark 4%) have low donor rates, opt-out countries (Austria 100%, Belgium 98%) very high rates — in both cases people simply do not check the box. Even experts fall for it: a doctor who has to choose between two forgotten medicines sticks with the planned surgery. Asymmetric dominance: a decoy that is clearly worse than one option makes this option more attractive, also against other alternatives. The Economist offered web (USD 59), print (USD 125) and print & web (USD 125): 84% chose the bundle; without the print-only decoy only 32% did. Marketers can use this as nudges — set the desired option as default (e.g. pre-selected add-ons, auto-renewal) and add decoys that make the target product look like the best deal — while keeping the number of options small to avoid hyperchoice (6 flavours → 30% bought, 24 → 3%).`},
{lec:'cb-2', q:R`What is a customer journey and how can a company design it effectively? Include the role of personas.`, a:R`The customer journey is the complete sum of experiences customers go through when interacting with a company or brand, before, during and after purchase, online and offline. It runs from awareness and consideration (pre-sales) to purchase (sales) and after sales/services and loyalty/expansion (after-sales), with managed and earned, digital and physical touchpoints (e.g. PR and word of mouth, website, store, call centre, loyalty program). Effective customer journey design has three dimensions: thematic cohesion (common brand theme), consistency (uniform brand design across touchpoints) and context sensitivity (touchpoints respond to users’ activity and goals). Scenarios are identified through internal analysis, user research (interviews) and analytics (e.g. drop-off at checkout). Because not every customer takes the same journey, firms build personas — fictional characters that are the distilled essence of real users of a target group (usually 2–5), covering demographics, psychographics, behaviour, pain points, goals, channels and buying factors. Synthetic personas generated from large datasets add scale, objectivity, simulation and privacy.`},
{lec:'cb-r2', q:R`Using the McKinsey report, explain how beliefs, goals and pressures shape consumer decisions, with one example each.`, a:R`Beliefs: experience is filtered through beliefs — wine tastes better from an expensive bottle; "healthy = unpalatable" lowers satisfaction, so let people taste first and show health claims less prominently. Goals: the active goal decides what consumers notice — a media company raised conversion by showing subscription offers later in the day instead of the busy morning; activating an exercise goal raises sports-drink sales. Pressures: decision fatigue and time pressure change choices — in real stores shoppers chose an iconic product quickly although a lab test without time pressure favoured cheaper competitors. Lesson: test real products with real consumers in real situations.`},
{lec:'cb-r3', q:R`What is sensory marketing and why is it more credible than advertising? Give three examples of how the senses affect consumers.`, a:R`Sensory marketing engages the consumers’ senses and affects their perception, judgment and behaviour, using subconscious cues given off by the product itself (Hershey’s Kiss). In advertising clutter, ads may be missed and are discounted as marketer claims; when the product speaks for itself, consumers draw their own inferences, which is more credible and needs no focused attention. Examples: sound — louder crunch makes chips taste fresher; smell — scent improves memory for brand information (pine-scented pencil); touch — mere touch creates ownership and raises willingness to buy (endowment effect); perceived efficacy — Listerine’s sting signals that it works.`},
{lec:'cb-r4', q:R`Explain why targeting retention campaigns at high-churn-risk customers can backfire, and what firms should do instead.`, a:R`A/B tests often only report the average effect, which can hide that some customers react positively and others negatively (gift to arts members helped recent visitors but hurt inactive ones). Ascarza’s field experiments with over 14,000 customers showed little correlation between churn risk and sensitivity to the intervention; targeting the high-sensitivity group with the same budget would have cut churn by an additional 5% and 8%. Firms should move from prediction to prescription: combine A/B test results with customer data to find who responds most (telecom: heavy data users), and ask "For whom is this intervention most effective?"`},
{lec:'cb-r5', q:R`Explain with principles of consumer learning why Starbucks Rewards and the app create loyalty.`, a:R`Reinforcement: each purchase earns Stars and rewards, so buying at Starbucks is rewarded and repeated. Goals and status: visible progress towards the next level and Gold status (personalised card, more free items) keep customers collecting. Habit through convenience: prepaid app with auto-reload and Mobile Order & Pay reduce effort, so the routine sticks. Personalisation: tailored offers and suggestive selling based on purchase history. Consistency: the same drink and cup with the customer’s name in every store. Belonging and voice: My Starbucks Idea and social media make customers part of the brand. Result: 20% of U.S. payments via the app by July 2015 and over 20 million members — with the risk of over-relying on mobile shoppers.`},
{lec:'cb-r6', q:R`Describe the emotional connection pathway and explain how a firm can use emotional motivators.`, a:R`Customers move from unconnected (−18% value vs highly satisfied) to highly satisfied (baseline) to perceiving brand differentiation (+13%) to fully connected (+52%). Moving satisfied customers to full connection can return three times as much as moving unconnected ones to satisfied. Firms should identify the emotional motivators (e.g. belonging, freedom, thrill, security) of their most valuable customers, knowing they vary by category, segment and journey stage, and act on them across all functions — the fashion retailer chose store locations near "Fashion Flourishers", introduced buy online/pick up in store (freedom) and selfie slide shows (belonging), and made emotional connection a KPI. Start: inventory and quantify motivators, analyse best customers, commit the whole firm.`},
{lec:'cb-r7', q:R`When should a company use AI and when human recommenders? Explain the mechanism.`, a:R`It depends on the product type. For search products with standardised, comparable attributes (electronics) consumers prefer AI, which processes large amounts of data and is seen as transparent and credible. For experience products (spa, gourmet meals) consumers follow a highly experienced human expert, because of algorithm aversion and uniqueness neglect in subjective decisions. Mechanism: perceived transparency (complete, reliable information) increases credibility (expertise and trust), which increases the intention to follow the recommendation.`},
{lec:'cb-4', q:R`A retailer wants to know whether a new website design increases sales. Explain why a survey is not enough and how to set up a proper A/B test, including two of its limits.`, a:R`A survey or observation is descriptive and can only show correlations; a third (confounding) variable such as a holiday, a campaign or the weather could drive both the new design’s use and sales (ice cream and sunburn both depend on the sun). Only an experiment establishes causality. Setup: translate the management problem ("should we change the design?") into a research problem (effect of design on conversion), set the independent variable (design) to two levels — control (old) and treatment (new) — run both at the same time, assign visitors randomly, use large enough groups (at least about 50–80 per group), measure the dependent variable (conversion, sales) and evaluate with a t-test or ANOVA (p < 0.05). Limits: the average effect can hide that some segments react negatively (heterogeneity); it shows only short-term outcomes on the chosen metric and does not explain why the effect occurs.`},
{lec:'cb-3', q:R`Explain the three stages of perception and how a store could use two different senses to influence consumers — including one risk.`, a:R`Perception = selecting, organizing and interpreting sensations: exposure (stimulus in range of the receptors) → attention (processing devoted to it) → interpretation (meaning assigned). Sight: colours and design create expectations about quality and brand personality and aid recognition (Tiffany Blue, Apple’s minimalist stores). Scent: an ambient or signature scent evokes emotions and memories and improves store evaluations, even without conscious attention (Abercrombie & Fitch). Risk (Lambda hypothesis): too many or incongruent cues cause overstimulation — discomfort, cognitive load, less enjoyment, avoidance; too few cause boredom. The goal is a moderate, coherent level.`},
{lec:'cb-8', q:R`Krause sample (4.5 P): Which are the three types of decision making in consumer behaviour? Name and describe each type and give one example for each.`, a:R`Points: names 1.5 + description 0.5 each + example 0.5 each. Cognitive decision making: a deliberate, rational decision that follows the five stages (need recognition → information search → evaluation of alternatives → purchase → post-purchase evaluation); e.g. buying a new car or laptop. Habitual decision making: automatic, little or no conscious effort, for things we buy over and over; e.g. the same toothpaste or detergent. Affective decision making: an instant decision driven by emotion; e.g. chocolate or chewing gum at the register, ice cream on a sunny day, falling in love with a pair of shoes.`},
{lec:'cb-8', q:R`Krause sample (3 P): Explain the cognitive bias of asymmetric dominance. Give an example that illustrates the bias.`, a:R`Points: 1 for the concept, 2 for the example. Asymmetric dominance (decoy effect): adding a third option that is clearly worse than one option (the target) but not clearly worse than the other changes how consumers evaluate the choice set — the asymmetry makes the target look like the best deal. Example: The Economist offered web only (USD 59), print only (USD 125) and print + web (USD 125). Print only is the inferior decoy; 84% chose print + web. Without the decoy most people chose web only (only 32% chose the bundle). Also fine: Rome vs Paris — adding "Rome without coffee" makes Rome more attractive, also compared with Paris.`},
{lec:'cb-8', q:R`Krause sample: a) Define multisensory marketing. b) Provide and briefly describe one practical example. c) Explain the Lambda hypothesis in the context of multisensory marketing.`, a:R`a) Sensory marketing targets the consumers’ senses; multisensory marketing targets at least two senses at the same time. b) Coffee shop: the smell of freshly ground coffee, calm background music, warm lighting and the feel of the cup together create a pleasant experience and longer stays (any class, guest-talk or own example works). c) The Lambda hypothesis describes an inverted U: too little stimulation leaves consumers under-stimulated and bored, too much (too many or incongruent cues) overstimulates them and can lead to less consumption or avoidance; the best effect lies at a moderate, coherent level.`},
{lec:'cb-8', q:R`Krause sample: a) What is A/B testing? Explain how it works and describe its purpose in marketing. b) An online retailer wants to increase the number of purchases made through its website. Design an A/B test for this objective and explain how you would evaluate its success.`, a:R`a) An A/B test is the simplest form of an experiment (causal research): one independent variable X (e.g. button colour, price, product picture) is set to at least two levels, A and B; random samples of consumers see A or B at the same time, and the effect on a dependent variable Y (conversion rate, sales) is compared. Purpose: establish cause and effect and optimise marketing performance based on data instead of guesses. b) Example: version A shows the product page with the current price, version B the same page with a different price point (or other product pictures / a different "buy" button colour); change only one variable. Visitors are randomly assigned to A or B and both versions run simultaneously to rule out confounding variables (holidays, campaigns). Success: compare the number of purchases or the conversion rate of both groups (t-test, p < 0.05); the better version is rolled out. Part b gets more points than part a.`},
{lec:'cb-8', q:R`Krause sample (2 P): What is consumer socialization? Briefly explain the concept and name two factors that can influence consumer socialization.`, a:R`Consumer socialization is the (lifelong) process in which current or future consumers acquire the skills, knowledge and attitudes relevant to their performance as consumers in the marketplace. Factors (any two, 0.5 P each): parents and family (early role models, consumption norms), peers, social media and influencers, media, brands and advertising, AI and algorithms, schools, products and packaging.`},
{lec:'cb-8', q:R`Krause sample: A company has developed several ads for the launch of a new product and wants to compare viewers’ emotional responses to these ads. Name and explain one self-reported measure and one automatic measure the company could use.`, a:R`Points for naming and for the explanation. Self-reported: PANAS — after each ad viewers rate 20 emotions (e.g. interested, excited, upset) on a 5-point Likert scale, giving positive and negative affect scores per ad (alternative: affective slider for valence and arousal). Automatic: facial expression analysis (e.g. FaceReader) — a camera records viewers’ faces while they watch, and software classifies expressions (happy, sad, angry, surprised, scared, disgusted, neutral) moment by moment to calculate affect, without conscious self-assessment (alternatives: skin conductance, heart rate, fMRI). No technical detail on how the methods work is needed.`},
{lec:'cb-5', q:R`Explain the two major consumer learning theories and give one marketing example for each.`, a:R`Behavioral learning sees learning as responses to external events (mind as a black box). Classical conditioning: a brand (CS) is repeatedly paired with a stimulus that already causes positive emotions (popular music, UCS) until the brand alone triggers them (Volkswagen ad). Instrumental conditioning: behaviour followed by a reward is repeated — Starbucks Stars or frequent-flyer tiers (positive reinforcement). Cognitive learning sees consumers as problem-solvers who process information actively; observational learning (modeling): consumers imitate a model, e.g. buying the sneakers an influencer wears — requires attention, retention, production processes and motivation.`},
{lec:'cb-5', q:R`Distinguish true and spurious brand loyalty and explain why measuring loyalty only by repeat purchases is problematic.`, a:R`True brand loyalty rests on attitudinal components — satisfaction, emotional bonding, trust, risk reduction, history with the brand — i.e. a high relative brand attitude. Spurious brand loyalty rests on behavioral, situational components — lack of alternatives, habit, convenience, vendor lock-in. Example: buying at the only drugstore nearby; when a competitor opens, the customer switches. If loyalty is measured only as repurchase behaviour, spurious loyalty is counted as loyalty, so the firm overestimates how secure its customer base is.`},
{lec:'cb-6', q:R`Explain drive theory and Maslow’s hierarchy of needs and show with one example how marketers use Maslow.`, a:R`Drive theory: a biological need (food) creates an unpleasant state of arousal (hunger = drive), which motivates drive-reducing behaviour (eating). More generally, unfulfilled needs, wants and goals create tension → drive → behaviour → fulfilment → tension reduction. Maslow orders needs from lower to higher level: physiological, safety, belongingness, ego (status), self-actualization; lower needs must be met to some extent before higher ones matter. Marketers position products on a level: Volvo’s "We invented seatbelts!" moves a car from status to safety; Allstate ("You’re in good hands") targets safety, Pepsi belongingness.`}
];

const CB_CHEAT = [
{h:'Exam format', items:[
R`Written exam 16.12.2026 · 75 points: MC 60 (24 × 2.5) + open questions 15 · plus experiment 7.5 + guest lectures 3 × 2.5 = 90`,
R`MC: 5 statements, 1–5 can be correct · 5/5 → 2.5 · 4/5 → 1.5 · 3/5 → 1 · 2/5 → 0.5 · 1/5 → 0.25 · no minus points`,
R`Readings and company presentations are exam-relevant · questions on the guest talks (slides may not be shared) · recap & Q&A 08.12.`,
R`8 Dec (Krause): CB first, then Marketing, max 75 min each · open part = 4 questions on 3 topics · 1–2 MC ask for the underlined "best" answer = only one correct`,
R`Only the 24-line answer table on page 2 is graded · to undo a cross, colour the whole box · 2.5 P ≈ 2.5 min`,
R`NOT in the exam: product claims / front-of-pack (LS 3), Google Analytics (LS 4), CRM (LS 5), detail questions on readings or guest-talk slides — they are example sources`,
R`Operators: name = term only · describe = 1–2 sentences · explain/define = own words · answer EVERY part (e.g. the example)`]},
{h:'Exam prep 8 Dec · must know', items:[
R`Three decision types by name: cognitive, habitual, affective (+ example each: car · toothpaste · chocolate at the register) = 4.5 P sample`,
R`Asymmetric dominance = decoy that is worse than the target only → target wins (Economist 84% vs 32%, Rome vs Paris) = 3 P sample`,
R`A/B testing "for sure": X on ≥ 2 levels, simultaneous, randomised, measure Y (conversion), causal research only`,
R`Measuring affect = most important part of LS 6: self-report (PANAS, affective slider) vs automatic (facial expression analysis, fMRI) + pros/cons`]},
{h:'LS 5 · Learning & loyalty', items:[
R`Learning = relatively permanent change in behaviour caused by experience · consumer learning = acquire purchase/consumption knowledge for future behaviour`,
R`Behavioral (black box): classical (music UCS → emotions; + VW CS → CR) · instrumental: positive reinforcement, negative reinforcement, punishment (Qantas tiers)`,
R`Cognitive: problem-solvers · observational learning = attention → retention → production → motivation`,
R`Socialization = lifelong acquiring of consumer skills, knowledge, attitudes · agents: family, peers, social media, media, brands/ads, AI, schools, packaging`,
R`Brand loyalty = degree to which a consumer constantly buys the same brand in a product class · outcome of learning · low price sensitivity`,
R`True (satisfaction, bonding, trust, risk reduction, history) vs spurious (no alternatives, habit, convenience, lock-in) · Aaker: switcher → habitual → switching costs → likes → committed`]},
{h:'LS 6 · Affect & motivation', items:[
R`Affect = emotions + mood · emotion: intense, specific trigger · mood: temporary, low–moderate arousal · Ekman: happiness, anger, disgust, fear, sadness, surprise`,
R`Emotions > facts for brand evaluation, ad response > content, emotions > trust for loyalty · affect-as-information heuristic`,
R`Self-report: PANAS (20 emotions, 5-pt), affective slider (valence, arousal) — recall bias, social desirability · automatic: fMRI, FaceReader, skin conductance, heart rate — not emotion-specific, artefacts`,
R`Drive theory: need → drive (arousal) → drive-reducing behaviour · intrinsic vs extrinsic · utilitarian vs hedonic`,
R`Maslow: physiological → safety → belongingness → ego → self-actualization · Volvo seatbelts = safety`]},
{h:'LS 1 · Basics', items:[
R`CB = process whereby individuals decide what, when, where, how and from whom to purchase goods or services`,
R`Segmentation: income, age, lifestyle, social class, family structure, geography, gender — not enough (King Charles vs Ozzy) → learning, preferences, motivation, attitudes, perception`,
R`Interchangeability: 85% of tested products "good" · 64% see brands as interchangeable (2022) → less interest in info, lower loyalty, price focus → product → communication competition`,
R`Model: stimuli (emotional, cognitive, physical) → filter → cognitive (reception, perception & evaluation, learning, memory) + activating (emotion, motivation, attitude) → decision → behaviour`]},
{h:'LS 1 · Decisions', items:[
R`Cognitive (deliberate, rational, sequential) · habitual (behavioural, unconscious, automatic) · affective (emotional, instantaneous)`,
R`Katona: impulsive → habitualised → limited → extensive (cognitive control ↑; Krugman: involvement ↑) · limited + extensive = cognitive buying decisions`,
R`Extensive: high product differences, low frequency, low time pressure, high involvement`,
R`Need recognition → information search → evaluation of alternatives → purchase → post-purchase evaluation`,
R`Heuristics: covariation, country of origin, familiar brand names, higher prices · biases: loss aversion, mere exposure, sunk cost fallacy`]},
{h:'LS 2 · Irrational decisions', items:[
R`Visual illusions (tables, cube colours) → predictable errors even in vision → cognitive illusions are worse and harder to see; "we are not always in the driver’s seat"`,
R`Organ donations: opt-in (DK 4, NL 28, UK 17, DE 12%) vs opt-out (AT 100, BE 98, FR/HU/PL/PT 100, SE 86%) → people don’t check the box → default decides · experts: 1 medicine → try it, 2 medicines → stick with surgery`,
R`Hyperchoice (Schwartz, 2005): 6 flavours → 30% buy · 24 → 3%`,
R`Asymmetric dominance: Rome w/o coffee → Rome beats Paris · Economist 59 web / 125 print / 125 both → 16/0/84%, without decoy 68/32% · Tom’/Jerry’ → "bring an ugly version of you"`,
R`Physical world: we know our limits · designed systems (stock markets, health care, retirement): we forget them · books: Kahneman, Ariely`]},
{h:'LS 2 · Customer journey & personas', items:[
R`CJ = complete sum of experiences when interacting with a company/brand · purchase = one step · online + offline · digitisation → more complex`,
R`Awareness → consideration (pre-sales) → purchase (sales) → after sales → loyalty/expansion · managed vs earned touchpoints, digital vs physical`,
R`Effective CJD (Kühnl, Jozic & Homburg 2019): thematic cohesion · consistency · context sensitivity · scenarios: internal analysis, user research, analytics`,
R`Persona = distilled essence of real users, "ideal customer", 2–5 · areas: demographics, psychographics, behaviour, pain points, goals, motivation, channels, buying factors, journey · when: discovery, ideation/prototyping, testing/iteration`,
R`Synthetic personas: algorithmic, no real individual (ML, clustering, simulation) · Microsoft Cortana, Amazon recommendations, Unilever hygiene, Walmart e-commerce · scale, objectivity, simulation, hyper-personalisation, privacy`]},
{h:'LS 4 · Marketing analytics', items:[
R`Good research: systematic, objective, problem-defined (management decision problem → measurable research problem), decision-oriented`,
R`Prerequisites: objectivity · reliability (replicable) · validity: external (real world, representative) + internal (no confounding variable)`,
R`Analytics: descriptive (what) → diagnostic (why) → predictive (what will) → prescriptive (so what) · primary vs secondary data`,
R`Exploratory (no hypotheses; experts, pilots, interviews, cases) · descriptive (surveys, panels, observation) · causal (hypotheses; experiments only)`,
R`Correlation ≠ causation: third variable (ice cream & sunburn ← sun) · spurious (storks & births, mozzarella & PhDs)`,
R`Experiment: IV on ≥ 2 levels (control vs treatment), simultaneous, random assignment, large groups (≥ 50–80 each), t-test/ANOVA p < 0.05`,
R`A/B limits: short-term, missing metrics, averages hide heterogeneity, missing baseline, no "why", too little data · Netflix: 20 experiments × 3 variants = 3.5 bn experiences`,
R`Google Analytics NOT in exam · guest talk 10 Nov online only`]},
{h:'Reading LS 2 · Irrational consumption', items:[
R`Not "Pac-Man" · nudges · beliefs (wine bottle, healthy = unpalatable → experience first, health claim on side panel; concrete floor = deal) · goals (paywall offer later in the day; activate vs appeal) · pressures (decision fatigue, time pressure; iconic product) · test real products, real consumers, real situations`]},
{h:'Reading LS 3 · Sensory marketing', items:[
R`Engages the senses → perception, judgment, behaviour · product speaks for itself → cuts clutter · sensation (receptors) vs perception (understanding)`,
R`Signatures (Tiffany, Louboutin, Intel, Hello Moto) · memory (smell → amygdala–hippocampus; pencil 3.67 vs 0.87) · efficacy (Listerine) · human voices · spoon/hand & touch screens · multisensory ads → taste · endowment & touch · compliance`,
R`Managers: build on existing assets, fitting senses only, test, no mixed messages/overload · Singapore Airlines scent, lemon detergent, El Bulli, Ventoso`]},
{h:'Reading LS 4 · A/B testing', items:[
R`Average effect can hide positive and negative subgroups (gift: recent visitors ↑, inactive ↓) · 14,000+ customers: churn risk ≠ sensitivity → +5% / +8% churn reduction · telecom: data usage predicts sensitivity · prediction → prescription · "For whom is it most effective?"`]},
{h:'Reading LS 5 · Starbucks', items:[
R`Stars, Green/Gold levels, Mobile Order & Pay, personalisation, consistency (same cup & name), My Starbucks Idea, employees as ambassadors · 20% of U.S. payments via app (7/2015) · 20 M+ members · risk: over-reliance on mobile shoppers`]},
{h:'Reading LS 6 · Customer emotions', items:[
R`300+ emotional motivators · pathway −18% → baseline → +13% → +52% · satisfied → fully connected = 3× return · varies by category, segment, journey; across the whole experience · Fashion Flourishers (belonging, thrill, freedom) · start: inventory → best customers → firm-wide`]},
{h:'Reading LS 7 · Humans or AI', items:[
R`Algorithm aversion · uniqueness neglect · search products → AI, experience products → experienced human · transparency → credibility → intention to follow`]},
{h:'LS 3 · Perception & sensory marketing', items:[
R`Sensation = raw receptor response · perception = select, organize, interpret (adds meaning)`,
R`Exposure → attention → interpretation`,
R`Sight: expectations, recognition (Coca-Cola, Tiffany, Apple) · smell: emotions, memories, works unnoticed · touch: quality, psychological ownership · sound: tempo, associations, sonic logos`,
R`Multi-sensory ≥ 2 senses · Lambda: boredom ← optimal → overstimulation · no / conscious / unconscious perception`]},
{h:'LS 4 · Slide extras', items:[
R`Management problem: action, symptoms · research problem: information, causes`,
R`Data: structured vs unstructured · metric (ratio, interval) vs non-metric (ordinal, nominal)`,
R`Reliability = formal accuracy · validity = substantial accuracy (internal: no confounds, external: representative)`,
R`Past / present / future · descriptive → diagnostic → predictive → prescriptive · primary vs secondary (cheaper)`]}
];


/* ---------- Case Recognizer: situation → which heuristic, bias or decision type (lecture 1) ---------- */
// [situation, group, answer, why]
const CB_CASES = [
 ['Lena tests two used cars. One door closes with a heavy, solid sound, so she assumes the whole car is well built.', 'hb', 'cov', 'One cue (door sound) is taken as a sign of overall quality — covariation.'],
 ['In the supermarket, Tom picks the olive oil labelled "Made in Italy" because Italian oil must be good.', 'hb', 'coo', 'The origin works as a quality signal — country of origin.'],
 ['Abroad, Mia buys a Coca-Cola instead of the unknown local cola, because she knows the brand.', 'hb', 'brand', 'A known name feels safe and works as a trust shortcut — familiar brand names.'],
 ['Jonas chooses the 89-euro wine over the 12-euro wine for a dinner: "the expensive one will be better".', 'hb', 'price', 'Price is used as a signal of quality — higher-price heuristic.'],
 ['A shop says "You lose your 20 euro discount if you don’t order today" instead of "Get 20 euro off today" — and it works better.', 'hb', 'loss', 'Framing as a loss: losses weigh more than equal gains — loss aversion.'],
 ['Sara found a new song annoying at first, but after hearing it in every café for two weeks she likes it.', 'hb', 'mere', 'Repeated exposure alone increases liking — mere exposure effect.'],
 ['Paul keeps paying for a language app he never uses, because he "already paid for six months".', 'hb', 'sunk', 'Past, unrecoverable payments drive the decision — sunk cost fallacy.'],
 ['A brand places its logo on the same bus stop that commuters pass every morning for months.', 'hb', 'mere', 'The strategy relies on repeated exposure building liking — mere exposure.'],
 ['A customer judges a hotel by the thickness of its towels: thick towels → the whole hotel must be high quality.', 'hb', 'cov', 'A single cue stands for overall quality — covariation.'],
 ['A buyer refuses to sell shares below the purchase price, even though the outlook is bad: "I don’t want to realise the loss."', 'hb', 'loss', 'Avoiding the pain of a realised loss — loss aversion.'],
 ['A student finishes a boring, expensive online course "so the money isn’t wasted".', 'hb', 'sunk', 'Continuing because of what was already invested — sunk cost fallacy.'],
 ['German machine tools are marketed abroad with the line "Engineered in Germany".', 'hb', 'coo', 'Country of origin as a quality cue.'],
 ['At the checkout, Ben grabs a chocolate bar he had not planned to buy.', 'kat', 'imp', 'Lowest cognitive control, no planning — impulsive decision.'],
 ['Every Monday Anna buys the same brand of coffee without looking at other brands.', 'kat', 'hab', 'A repeated purchase on autopilot — habitualised decision.'],
 ['Before buying new sunglasses, Max compares three models in one shop for ten minutes.', 'kat', 'lim', 'Some deliberate comparison, but bounded effort — limited decision.'],
 ['Before buying his first car, Leo reads tests for weeks, compares prices and test-drives five models.', 'kat', 'ext', 'High involvement, high perceived differences, rare decision, no time pressure — extensive decision.'],
 ['Julia picks a perfume after trying four scents at the counter.', 'kat', 'lim', 'Deliberate comparison of a few alternatives — limited decision.'],
 ['Tim always fills up at the same petrol station on his way to work.', 'kat', 'hab', 'Routine purchase without new evaluation — habitualised decision.'],
 ['Nora walks through the five stages carefully: she needs a laptop, researches, compares, buys and later reviews her choice.', 't3', 'cog', 'Deliberate, rational, sequential — cognitive decision making.'],
 ['Kai buys concert tickets the second the presale opens because he feels excited.', 't3', 'aff', 'Emotional and instantaneous — affective decision making.'],
 ['Each morning Emma takes the same yoghurt from the shelf without thinking.', 't3', 'hab', 'Behavioural, unconscious, automatic — habitual decision making.'],
 ['Moved by a touching advert, Leon donates on the spot.', 't3', 'aff', 'An emotional, immediate reaction — affective decision making.'],
 ['Before signing a mobile contract, Sophie lists her needs, compares tariffs in a table and decides.', 't3', 'cog', 'Deliberate and sequential evaluation of alternatives — cognitive decision making.'],
 ['A gym contract renews automatically unless members tick "cancel" — almost nobody ticks it.', 'ill', 'def', 'The pre-set option is simply accepted — default effect.'],
 ['A software installer has the "add browser extension" box already checked, and most users install it.', 'ill', 'def', 'Users keep the pre-selected setting — default effect.'],
 ['A shop cuts its range of olive oils from 30 to 8 and sells more olive oil than before.', 'ill', 'hyper', 'Fewer options make deciding easier — the store escaped hyperchoice.'],
 ['Facing 40 nearly identical phone tariffs, Lisa gives up and buys none.', 'ill', 'hyper', 'Too many options overwhelm the consumer — hyperchoice.'],
 ['A cinema sells small popcorn for 4 euro, medium for 7.50 and large for 8 — most people buy the large one.', 'ill', 'decoy', 'The medium size is a decoy dominated by the large — asymmetric dominance.'],
 ['A café adds a coffee subscription that costs the same as the premium plan but offers less; premium sign-ups rise.', 'ill', 'decoy', 'A clearly worse option at the same price makes the premium plan look like the best deal — asymmetric dominance.'],
 ['Tim sees an ad for a new e-bike on a billboard and on Instagram for the first time.', 'cjp', 'aw', 'First contact with the brand — awareness (pre-sales).'],
 ['Before buying, Mia reads reviews on 3rd-party sites and compares models on the brand’s website.', 'cjp', 'con', 'Evaluating options — consideration (pre-sales).'],
 ['Leon orders the shoes in the brand’s app.', 'cjp', 'pur', 'The transaction itself — purchase (sales).'],
 ['After delivery, Julia uses the online chat because a size is wrong.', 'cjp', 'aft', 'Service after the purchase — after sales/services.'],
 ['Three months later, Ben receives a personalised newsletter with an offer for loyalty members.', 'cjp', 'loy', 'Keeping and expanding the relationship — loyalty/expansion.'],
 ['A bank uses the same logo, colours and tone of voice in its app, branches and TV ads.', 'cjd', 'cons', 'Uniform brand design across touchpoints — consistency.'],
 ['All touchpoints of an outdoor brand tell one story: "adventure starts at your doorstep".', 'cjd', 'them', 'A common brand theme across touchpoints — thematic cohesion.'],
 ['A travel app shows gate changes and lounge offers as soon as the user arrives at the airport.', 'cjd', 'ctx', 'The touchpoint reacts to the user’s activity and goals — context sensitivity.']
];
const CB_CASE_OPTS = {
 hb:[['cov','Covariation'],['coo','Country of origin'],['brand','Familiar brand name'],['price','Higher-price heuristic'],['loss','Loss aversion'],['mere','Mere exposure effect'],['sunk','Sunk cost fallacy']],
 kat:[['imp','Impulsive'],['hab','Habitualised'],['lim','Limited'],['ext','Extensive']],
 t3:[['cog','Cognitive'],['hab','Habitual'],['aff','Affective']],
 ill:[['def','Default effect'],['hyper','Hyperchoice'],['decoy','Asymmetric dominance (decoy)']],
 cjp:[['aw','Awareness'],['con','Consideration'],['pur','Purchase'],['aft','After sales / services'],['loy','Loyalty / expansion']],
 cjd:[['them','Thematic cohesion'],['cons','Consistency'],['ctx','Context sensitivity']]
};
const CB_CASE_Q = {hb:'Which heuristic or bias is at work?', kat:'Which decision type (Katona)?', t3:'Which type of decision making?', ill:'Which effect is at work? (LS 2)', cjp:'Which customer journey phase? (LS 2)', cjd:'Which dimension of effective customer journey design? (LS 2)'};
