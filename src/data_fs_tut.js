/* ============================================================ FSA TUTORIALS (Prof. Dr. Reinhard Langenhövel, Canvas module "Exercises") ============================================================ */
// Tutorial sheets 1, 2+3, 4+5 with the official solution PDFs (many parts taken from Nothhelfer, Financial Accounting, 2017).
// src:'official' = follows the official solution; depreciation schedules in TUT 3 Ex 9/10 are images in the PDF → computed here (numbers match the solution text: 6,533 > 5,880; 12,680; 8,680).
// Same rich text as BK_TUTS ("- " bullets, "Term :: text", **bold**, [[t:caption\nHead|Head\ncell|cell]] tables). Never use the dollar sign (KaTeX) — write € or EUR.
const FS_TUTS = [
{n:1, topic:'fs-1', title:'Introduction: duties, size classes, IFRS', src:'official',
intro:R`Sheet 1 covers the basics of chapter 1: why we keep books, financial vs management accounting, a merchant's duties under the HGB, the size classes of § 267 HGB and who must apply IFRS.`,
tasks:[
{id:'1', q:R`1. What are the objectives of bookkeeping and accounting?`,
sol:R`**Bookkeeping** records, classifies and organises every financial transaction of the business. **Accounting** analyses those transactions and their impact on the business.
- Documentation :: complete and traceable recording of all business transactions (§ 238 (1) HGB)
- Information :: for management, owners and creditors on assets, financial position and performance
- Creditor protection and accountability
- Basis :: for profit distribution and taxation`},
{id:'2', q:R`2. What are the key differences between financial and management accounting? What instruments do they use?`,
sol:R`- Management (managerial) accounting :: identifies, measures, analyses and communicates financial information to **internal** managers to reach the organisation's goals; each company is free to design its own system — no legal rules
- Financial accounting :: records, summarises and reports the transactions of a period to the **public, investors and regulators**; highly regulated (balance sheet, income statement, cash flow statement)
- Biggest practical difference :: legal status — internal reports only circulate inside the firm; financial reports are released to the public, so form, calculation and order are prescribed
- Instruments of financial accounting :: bookkeeping, annual financial statements (balance sheet, income statement, notes, cash flow statement), management report
- Instruments of management accounting :: cost accounting, budgeting and planning, investment appraisal, KPIs and internal reporting`,
warn:R`The instruments are shown only as a chart in the official PDF; the lists here are written out from it and the lecture.`},
{id:'3', q:R`3. What are the accounting-related duties of a merchant in Germany? What additional provisions apply to corporations?`,
sol:R`**Every merchant:**
- Bookkeeping and inventory (§§ 238, 240 HGB)
- Annual financial statements: balance sheet and income statement (§ 242 HGB)
- Retention of records (§ 257 HGB)
- Exemption :: sole traders with revenues up to €800,000 and net income up to €80,000 on two consecutive closing dates (§ 241a HGB)

**Additionally for corporations:**
- Notes and management report (§ 264 (1) HGB)
- Preparation within three months; small corporations up to six months (§ 264 (1) HGB)
- Audit of medium-sized and large corporations (§ 316 HGB)
- Disclosure in the company register (§ 325 HGB)`},
{id:'4', q:R`4. A GmbH was founded in 01 (small). Size criteria:

[[t:Size criteria
Year|Total assets (m€)|Revenues (m€)|Employees (avg)
01|3.1|16.0|40
02|8.5|18.0|45
03|3.0|15.9|100
04|26.0|27.0|280
05|17.9|49.5|200]]

On 1 April 05 the entity becomes an AG and applies for admission of its securities to trading on a regulated market. Determine the size class for every year. Why is the size class important?`,
sol:R`**Rule (§ 267 HGB):** a company belongs to a size class if it does not exceed at least two of the three thresholds — small: total assets 7.5 m€, revenues 15 m€, 50 employees; medium: 25 m€, 50 m€, 250 employees. Legal consequences only follow if this applies on **two consecutive closing dates** (§ 267 (4)); for a newly founded company the first closing date counts. A capital-market-oriented company (§ 264d) is **always large** (§ 267 (3)).

[[t:Classification
Year|Total assets|Revenues|Employees|Criteria met|Classification
01|small|medium|small|small|**Small**
02|medium|medium|small|medium (1st time)|**Small**
03|small|medium|medium|medium (2nd time)|**Medium**
04|large|medium|large|large (1st time)|**Medium**
05|medium|medium|medium|listed|**Large**]]

- Year 02 :: medium criteria met for the first time → still small
- Year 03 :: medium criteria met the second time in a row → medium
- Year 04 :: large criteria met for the first time → remains medium
- Year 05 :: application for admission to a regulated market → large

**Why it matters:** the size class sets the scope of duties. Small and medium corporations get relief for the format of balance sheet and income statement (§§ 266, 276), the notes (§ 288), the management report and preparation deadline (§ 264 (1)), the audit (none for small, § 316) and disclosure (§§ 326, 327).`},
{id:'5', q:R`5. What is IFRS? Which corporations must apply IFRS?`,
sol:R`IFRS (International Financial Reporting Standards) are accounting rules issued by the International Accounting Standards Board (IASB) that set how transactions are reported, so statements are comparable across companies and countries. Required in more than 140 jurisdictions including the EU; the USA uses US GAAP for domestic companies.

**Legal basis:** Art. 4 IAS Regulation (EC) No 1606/2002 and § 315e HGB.
- Mandatory :: for the **consolidated** statements of parent companies whose securities are admitted to trading on a regulated market (or admission has been applied for)
- Optional :: all other parent companies may use IFRS for their group accounts
- Individual (single-entity) statements :: always prepared under HGB`}
]},

{n:2, topic:'fs-2', title:'German GAAP', src:'official',
intro:R`Sheet 2 goes through the principles of chapter 2: code law vs case law, every GAAP with its § in the HGB, spotting violations, and two classic closing-date cases.`,
tasks:[
{id:'1', q:R`1. What is the difference between case law and code law? Which one does the German Commercial Code use?`,
sol:R`- Code law :: accounting rules are laid down by the legislator in statutes (Germany, France)
- Case law :: rules develop mainly through court decisions (precedents) and, for accounting, private standard setters (UK, USA)
- HGB :: based on **code law**; German GAAP that are not codified are specified by case law and literature`},
{id:'2', q:R`2. Explain these German GAAP and name the legal source in the HGB: a) true and fair view b) closing date principle c) balance sheet identity d) no offsetting e) individual measurement f) prudence g) accrual basis h) comparability i) going concern.`,
sol:R`- a) True and fair view (§ 264 (2)) :: for corporations, the statements must give a true and fair view of assets, financial position and performance
- b) Closing date principle (§ 242 (1), § 252 (1) no. 3) :: include all assets and liabilities as of the closing date; later transactions may not be recognised (medium and large corporations disclose material later events in the notes, § 285 no. 33). Distinguish **value-establishing** events (new transaction after the closing date → ignore) from **value-clarifying** information (new information about something that already existed → must be used, § 252 (1) no. 4)
- c) Balance sheet identity (§ 252 (1) no. 1) :: the closing balance of last year = the opening balance of this year
- d) No offsetting (§ 246 (2)) :: assets and liabilities, income and expenses are reported separately
- e) Individual measurement (§ 252 (1) no. 3) :: each asset and liability is measured on its own, unless simplifications are allowed (fixed value, group measurement, hedge accounting)
- f) Prudence (§ 252 (1) no. 4) :: measure cautiously, considering all predictable risks and losses. Two sub-principles: **realisation principle** (gains only when realised — no unrealised market gains) and **imparity principle** (losses as soon as they are probable)
- g) Accrual basis (§ 252 (1) no. 5) :: income and expenses when their economic effect occurs, independent of legal date or payment
- h) Comparability (§ 265 (1), § 246 (3), § 252 (1) no. 6) :: keep form and structure, recognition methods and measurement methods consistent; changes only if necessary and explained in the notes
- i) Going concern (§ 252 (1) no. 2) :: measure assuming the business continues unless actual or legal reasons speak against it`},
{id:'3', q:R`3. Which principle is violated? a) Several provisions are grouped and measured in sum. b) Trade receivables are netted with trade payables. c) Expenses are always recognised when paid. d) At the closing date, inventories stay at acquisition cost because the lower market values are considered temporary.`,
sol:R`- a) Individual measurement :: § 252 (1) no. 3 — measure each item separately unless explicitly allowed
- b) No offsetting :: § 246 (2) sent. 1
- c) Accrual basis :: § 252 (1) no. 5 — recognise when it occurs, not when paid
- d) Prudence / imparity → **strict lower-of-cost-or-market principle** :: § 252 (1) no. 4, § 253 (4) — for current assets every decrease in value must be recognised, **even a temporary one**`},
{id:'4', q:R`4. Book value of these receivables in the statements as of 31.12.01? a) Book value 10,000 EUR on 31.12.01; on 30.01.02 you hear that the client opened insolvency proceedings on 15.01.02; estimated remaining value 10%. b) On 31.12.01 the firm doubts a client's payment morality (receivable 6,000 EUR) and estimates a 50% chance of payment; in February 02 the client pays in full.`,
sol:R`- a) **10,000 EUR** :: the insolvency was opened after the closing date. If the client was still solvent on 31.12.01, this is a **value-establishing** event that does not affect 31.12.01 (§ 252 (1) no. 3). Only if the client was already insolvent on 31.12.01 would it be value-clarifying → write down to 1,000 EUR (§ 252 (1) no. 4)
- b) **6,000 EUR** :: the full payment in February is **value-clarifying** information showing the receivable was recoverable on 31.12.01 → no write-down`},
{id:'5', q:R`5. Land bought years ago for €250,000 now has a well-founded fair value of €1,000,000. Does this change the book value?`,
sol:R`**No.** The land stays at €250,000: acquisition cost is the upper limit (§ 253 (1) sent. 1), and unrealised gains may not be recognised (realisation principle, § 252 (1) no. 4). The difference is a hidden reserve.`}
]},

{n:3, topic:'fs-3', title:'Assets: recognition, initial and subsequent measurement', src:'official',
intro:R`Sheet 3 is the biggest one: non-current assets and their structure, the asset test, goodwill, production cost and acquisition cost calculations, an asset deal with goodwill, depreciation methods and schedules, impairment and reversal, and lower-of-cost-or-market for current assets. The depreciation tables in Ex 9 and 10 are images in the official PDF — they are computed here; the totals match the solution text.`,
tasks:[
{id:'1', q:R`1. Define non-current assets. How far can a company influence the classification?`,
sol:R`§ 247 (2): assets **intended to serve the business continuously** are non-current. The classification depends on the business purpose, so the company can influence it through its intentions — e.g. split a piece of land: one part used continuously (non-current), the other to be sold soon (current).`},
{id:'2', q:R`2. What is the structure of non-current assets? Two practical examples each.`,
sol:R`§ 266 (2) A:
- Intangible assets :: patents, software, licences, goodwill
- Tangible assets :: land and buildings, machines, vehicles, office equipment
- Financial assets :: shares in or loans to affiliated companies, participations, other long-term loans`},
{id:'3', q:R`3. Is a computer an asset? And the know-how of employees?`,
sol:R`[[t:Asset test
Criterion|Computer|Employee know-how
Economic benefit|+|+
Separately measurable|+ (acquisition cost, § 255 (1))|+/− (sometimes, e.g. external training)
Independently marketable|+ (can be sold on its own)|− (firm does not control employees)
Result|**Asset**|**No asset**]]`},
{id:'4', q:R`4. Is goodwill an asset? Explain the HGB rules for measuring goodwill.`,
sol:R`- Internally generated goodwill :: recognition **prohibited** (organisation, customer base, staff quality do not meet the asset criteria)
- Acquired goodwill :: consideration paid minus identifiable net assets acquired ("the premium")
- Asset test for acquired goodwill :: economic benefit + (future profit potential), separately measurable + (price minus net assets), independently marketable − (cannot be sold without the business)
- HGB rule :: § 246 (1) sent. 4 — acquired goodwill is **deemed an asset with a limited useful life**; amortise over the useful life (§ 253 (3)); if it cannot be estimated reliably: **10 years**; impair if a presumably permanent decrease occurs
- No reversal :: an impairment of goodwill may **never be reversed** — unlike all other assets`},
{id:'5', q:R`5. Victoria AG wants the highest possible profit. Determine the production cost of finished products in stock: material €20,000 · storage of material €2,000 · production wages €40,000 · overtime premiums €5,000 · depreciation of production machines €8,000 · voluntary pensions for administration staff €14,000 · storage of finished products €6,000 · company day-care centre €10,000 · research department €12,000 · new marketing campaign €5,000 · idle time costs from low orders €16,000.`,
sol:R`§ 255 (2), (3):
- Must include (minimum) :: direct and indirect material and production costs and proportionate depreciation of production machines (§ 255 (2) sent. 2)
- May include (maximum) :: general administration, social facilities, voluntary social benefits, company pensions (§ 255 (2) sent. 3)
- Must not include :: research and distribution costs (§ 255 (2) sent. 4); storage of finished products (after production); idle time costs (normal capacity is assumed)

[[t:Production cost
Item|€
Material|20,000
Storage of material|2,000
Production wages|40,000
Overtime premiums|5,000
Depreciation of production machines|8,000
= Minimum production cost|**75,000**
Voluntary pension benefits|14,000
Day-care centre|10,000
= Maximum production cost|**99,000**]]

For the highest profit use the maximum **€99,000**, reported under "finished goods and merchandise" (§ 266 (2) B.I.3).`},
{id:'6', q:R`6. GreenBull AG buys a production machine: purchase price (gross) 238,000 € · packaging (net) 2,000 € · transport insurance (net) 3,000 € · installation by an external company (gross) 11,900 € · transport (net) 1,500 € · calculatory costs for selecting the machine (gross) 2,499 € · advertising for the energy drinks 1,500 €. The seller grants 3% discount for payment within 30 days, which the AG uses. Acquisition cost?`,
sol:R`[[t:Acquisition cost § 255 (1)
Item|€
Purchase price (gross)|238,000
− VAT 19%|−38,000
− Discount 3% of 200,000|−6,000
+ Packaging (net)|2,000
+ Transport insurance (net)|3,000
+ Installation (net, 11,900 / 1.19)|10,000
+ Transport (net)|1,500
= Acquisition cost|**210,500**]]

Calculatory costs and advertising are **not** acquisition costs (no external expense to make the machine ready / not related to the machine). Input VAT is recoverable, so always use net amounts.`},
{id:'7', q:R`7. Akquise AG buys the business of Target GmbH with all assets and liabilities for €500,000 (asset deal). Target: assets book value €800,000, equity €100,000. Land has hidden reserves of €120,000; an internally generated brand has a fair value of €250,000; after the deal the legal department is no longer needed — expected severance payments €200,000. How is the deal recognised?`,
sol:R`[[t:Purchase price allocation (T€)
Item|T€
Assets at book value|800
+ Hidden reserve in land|120
+ Internally generated brand (now acquired)|250
− Liabilities (800 − 100 equity)|−700
= Net assets at fair value|470
Goodwill = 500 − 470|**30**]]

- Severance payments :: **not** deducted — they result from Akquise AG's own decision after the acquisition and are no liability at the acquisition date; expense when the obligation arises
- Journal entry :: Dr Assets 1,170 T€ + Dr Goodwill 30 T€ / Cr Liabilities 700 T€ + Cr Cash 500 T€
- Why goodwill :: e.g. economies of scope and scale (legal department no longer needed)`},
{id:'8', q:R`8. Name the main advantages of linear and of declining-balance depreciation.`,
sol:R`**Linear:**
- Matches tax rules if the useful life is the same in tax and commercial balance sheet → no extra calculations, no deferred taxes
- Easy to calculate and understand
- Assumes continuous use, often the most plausible assumption

**Declining balance:**
- Reflects a high loss of value at the start (e.g. a company car)
- Keeps total costs of an asset more even: rising maintenance is offset by falling depreciation
- Defers taxes if used for tax too (in Germany allowed for movable fixed assets acquired 1 July 2025 – 31 December 2027: max. 3 × the linear rate and max. 30%, § 7 (2) EStG)`},
{id:'9', q:R`9. A car bought on 15 January 20X1 for €40,000, useful life 5 years or 200,000 km. Mileage: 35,000 / 25,000 / 30,000 / 65,000 / 45,000 km. Compare linear, declining balance (30%) and performance-based depreciation.`,
sol:R`- Linear :: 40,000 / 5 = 8,000 a year
- Declining 30% :: 30% of the remaining book value; switch to linear as soon as remaining book value / remaining life is larger (year 2: 28,000 / 4 = 7,000 < 8,400 → stay; year 3: 19,600 / 3 = **6,533 > 5,880** → switch)
- Performance :: 40,000 × km of the year / 200,000 km

[[t:Depreciation per year (€)
Year|Linear|Declining 30% (→ linear)|Performance
1|8,000|12,000|7,000
2|8,000|8,400|5,000
3|8,000|6,533 (switch)|6,000
4|8,000|6,533|13,000
5|8,000|6,534|9,000
Total|40,000|40,000|40,000]]

The total is always 40,000; only the distribution over the years differs.`,
warn:R`The schedules are only images in the official PDF; computed here. Note: in the BK exam only linear depreciation is relevant — this sheet belongs to FSA.`},
{id:'10', q:R`10. Karl Dach buys a van delivered 18 January 20X1: €28,800 net (discount not used), transfer and registration €400 net, useful life 5 years, rough resale value after 5 years €3,000. a) Straight-line schedule using all usual options. b) Beginning of 20X2: navigation system for €2,000 — effect? c) Due to new emission rules the market value drops to €6,000 on 31.12.20X2 — value on 31.12.20X2 and later? d) Beginning of 20X3 the rules are abolished, market value €16,000 — effect?`,
sol:R`**Acquisition cost:** 28,800 + 400 = **29,200**. The residual value is only a rough estimate, so prudence says ignore it → base 29,200. Usual option: full year's depreciation in the year of acquisition (bought in January) → **5,840 a year**.

**b)** The navigation system improves the van → **subsequent acquisition cost**: book value 1 Jan 20X2 = 23,360 + 2,000 = 25,360, over the remaining 4 years → **6,340 a year**.

[[t:a) and b) schedule (€)
Year|a) Depreciation|a) Book value 31.12.|b) Depreciation|b) Book value 31.12.
20X1|5,840|23,360|5,840|23,360
20X2|5,840|17,520|6,340|19,020
20X3|5,840|11,680|6,340|12,680
20X4|5,840|5,840|6,340|6,340
20X5|5,840|0|6,340|0]]

**c)** A new law makes a **permanent** decrease probable → impair to the lower value (§ 253 (3), moderate lower-of-cost-or-market for fixed assets): 19,020 → **6,000** (impairment 13,020). Useful life unchanged → depreciate 6,000 over 3 years = 2,000 a year: 4,000 (X3), 2,000 (X4), 0 (X5).

**d)** The reason for the impairment no longer exists → **reversal is mandatory** (§ 253 (5)). Ceiling = historic cost path without impairment = **12,680** at the end of 20X3 (from b). Book value without reversal 4,000 → **reversal of 8,680** at the end of 20X3 (income). Then 6,340 a year: 6,340 (X4), 0 (X5).`,
warn:R`Schedules computed here (images in the PDF); the solution text confirms 12,680 and the reversal of 8,680.`},
{id:'11', q:R`11. Bob Coal buys from an insolvent firm twist drills for €100,000 and diamond abrasive blocks for €200,000 in autumn. a) Drills could have been sold on 31 December for at least €120,000; blocks drop to €98,000 on 31 December and to €88,000 in February. Values under the HGB? P&L effect? b) Next summer the blocks rise to €150,000 and stay there until year end; Bob won't sell below cost. Value and P&L effect?`,
sol:R`**a)**
- Twist drills :: stay at **€100,000** — realisation principle (§ 252 (1) no. 4) and acquisition cost as upper limit (§ 253 (1)); the 20,000 gain is unrealised
- Diamond blocks :: imparity principle → **strict lower-of-cost-or-market** for current assets (§ 253 (4)) → **€98,000**, impairment expense **€102,000**. The even lower February value (88,000) is not used — closing-date principle (§ 252 (1) no. 3), it reflects a new price movement

**b)** The reason for the impairment has (partly) gone → **reversal required** (§ 253 (5)) up to the market value, at most acquisition cost: write up to **€150,000** → income of **€52,000**.`}
]},

{n:4, topic:'fs-4', title:'Equity and liabilities', src:'official',
intro:R`Sheet 4 is about chapter 4: capital vs revenue reserves, the four revenue reserves, when a liability exists, provisions vs debt, contingent liabilities, measurement, and four cases (interest-free payable, onerous contract, warranties, omitted maintenance).`,
tasks:[
{id:'1', q:R`1. What is the difference between capital reserves and revenue reserves?`,
sol:R`- Capital reserve (§ 272 (2)) :: an additional contribution by shareholders that does not raise the nominal capital (no extra voting rights) — typically the **agio** in a capital increase: the nominal value goes to subscribed capital, the premium to the capital reserve
- Revenue reserves (§ 272 (3)) :: profits of this or earlier periods that are kept in the company and formally transferred to the reserves instead of being paid out`},
{id:'2', q:R`2. What are the four types of revenue reserves?`,
sol:R`§ 266 (3) A.III:
- Legal reserve :: mandatory for stock corporations — 5% of net income (less loss carried forward) until legal reserve plus certain capital reserves reach 10% of share capital (§ 150 AktG)
- Reserve for shares in a controlling entity :: correction item if the company holds shares in its own parent; equals their carrying amount (§ 272 (4))
- Statutory reserves :: required by the articles of association
- Other revenue reserves :: all other retained profits (e.g. transferred by management and supervisory board, § 58 AktG)`},
{id:'3', q:R`3. Recognition criteria of a liability? Difference between provisions and debt (one example each)? What are contingent liabilities and how are they treated?`,
sol:R`**Liability criteria:** (1) obligation to a third party (legal or factual), (2) economic burden — an outflow is probable, (3) quantifiable — amount can be determined or reliably estimated.

- Provisions :: uncertain liabilities — the reason and/or the amount (and often the timing) are uncertain, but the obligation is probable; exception without a third party: omitted maintenance (§ 249 (1) sent. 2 no. 1). Examples: **pension provisions** (who retires, salary, future benefits uncertain), **warranty provisions**
- Debt :: reason, amount and timing are certain. Examples: **bank loan**, **trade payables** after receiving goods and invoice
- Contingent liabilities (§ 251) :: bills of exchange, guarantees, warranty agreements, collateral for third-party debts where a claim is **not probable** → not on the balance sheet, disclosed below it or (corporations) in the notes (§ 268 (7)); once a claim becomes probable → provision`},
{id:'4', q:R`4. How are liabilities and provisions measured initially and subsequently?`,
sol:R`- Provisions :: at the **settlement amount** according to prudent business judgement, **including expected future price and cost increases** (§ 253 (1) sent. 2); the expense goes to the matching expense item
- Discounting :: provisions with a remaining term over one year are discounted at the average market rate of the past **7 years** for their term (pensions: **10 years**), published by the Bundesbank (§ 253 (2))
- Use :: only for the expenditures they were set up for; review at every closing date and adjust; reverse only if the reason no longer exists (§ 249 (2) sent. 2)
- Debt :: at the settlement amount (§ 253 (1)) — all resources needed to settle it; **no discounting** of interest-free long-term debt
- Higher-of-cost-or-market principle for liabilities (imparity)`},
{id:'5a', q:R`5a. On 31.12.01, trade payables of €200,000 to the sole shareholder are deferred for three years without interest; the market rate is 7%. Liability or provision, amount, balance sheet item?`,
sol:R`A **debt** (trade payable) — all three criteria met. Measured at the settlement amount **€200,000**; it may **not be discounted** (realisation principle). Item: C.6 "Liabilities to affiliated companies" if the shareholder is a parent company, otherwise C.4 "Trade payables" (a GmbH must show liabilities to shareholders separately or in the notes, § 42 (3) GmbHG).`},
{id:'5b', q:R`5b. In October a dealer orders 10,000 ITL Care i5 computers at €1,000 each, delivery in January. In December a new model appears and the sales price falls to €500. Accounting on 31.12? And if the computers had been delivered in November but not sold?`,
sol:R`- Not yet delivered :: a **pending transaction** — normally not recognised, except an expected loss → **provision for onerous contracts** (§ 249 (1) sent. 1): 10,000 × €500 = **€5 million**, under B.3 "Other provisions"
- Already delivered :: no longer pending → merchandise at acquisition cost (B.I.3), then **strict lower-of-cost-or-market** (§ 253 (4)) → impairment to €5 million
- Same P&L effect, different balance sheet position (lower asset vs higher provision); an extra provision only if the expected loss exceeds the asset's value (not the case)`},
{id:'5c', q:R`5c. A car maker sold 10,000 cars for €500 million; experience says 2% of sales go to guarantee services. Accounting on the balance sheet date?`,
sol:R`**Provision for uncertain liabilities** (warranty, § 249 (1) sent. 1): 2% × €500 million = **€10 million**, under B.3 "Other provisions".`},
{id:'5d', q:R`5d. A machine urgently needs maintenance that was neglected due to high orders. Craftsman Y will do it after the balance sheet date for a fixed €800. Accounting?`,
sol:R`Provision for **omitted maintenance** (§ 249 (1) sent. 2 no. 1) of **€800** under B.3 "Other provisions" — but **only if** the maintenance is carried out within the **first three months** of the next year; if later, recognition is prohibited (§ 249 (2) sent. 1).`}
]},

{n:5, topic:'fs-5', title:'P&L, cash flow statement, group accounting', src:'official',
intro:R`Sheet 5 covers chapters 5, 7, 9 and 10: total-cost vs cost-of-sales format, the three cash flows, indirect vs direct method, expense vs cash outflow, a financing cash flow calculation, the seven steps of consolidation and goodwill under HGB vs IFRS.`,
tasks:[
{id:'1', q:R`1. Explain the differences between the total-cost format and the cost-of-sales format.`,
sol:R`§ 275 allows both for corporations (and partnerships without a natural person as fully liable partner, § 264a); other businesses may use any GAAP-compliant structure.
- Total-cost format (GKV, § 275 (2)) :: the **change in inventory** (finished and unfinished products) is a separate income item; expenses by **type** — material, personnel, depreciation
- Cost-of-sales format (UKV, § 275 (3)) :: the change in inventory is netted into the **cost of goods sold**; expenses by **function** — cost of sales, distribution, R&D, administration
- Both lead to the **same net income**`},
{id:'2', q:R`2. What are the three types of cash flows?`,
sol:R`Cash flows from (a) **operating**, (b) **investing** and (c) **financing** activities.`},
{id:'3', q:R`3. How is operating cash flow calculated with the indirect method (basic logic)? And with the direct method?`,
sol:R`**Indirect:** start from profit and adjust for changes in working capital, non-cash items and items that belong to investing or financing.
=> Net profit → + depreciation, amortisation, impairment (− reversals) → + increase in provisions (− decreases) → − increase in net working capital (+ decreases) → = operating cash flow

**Direct:** show gross receipts and payments.
=> Cash receipts from customers → − payments to suppliers and employees → ± other operating receipts and payments → = operating cash flow`},
{id:'4', q:R`4. What is an expense? Give an example of an expense that is also a cash outflow and one that is not.`,
sol:R`An expense is the consumption of goods and services in a period, recognised in the income statement, reducing equity (transactions with shareholders such as dividends are not expenses).
- Expense = cash outflow :: wages paid in the same period, services paid in cash
- Expense ≠ cash outflow :: **depreciation** (cash left when the asset was bought), services bought on credit`},
{id:'5', q:R`5. Cash at the beginning 2,500, operating cash flow 3,300, investing cash flow −1,250, cash at the end 3,075. Financing cash flow?`,
sol:R`Cash at start + CF operating + CF investing + CF financing = cash at end.
CF financing = 3,075 − 2,500 − 3,300 + 1,250 = **−1,475**`},
{id:'6', q:R`6. What are the seven steps to prepare consolidated financial statements? Describe the consolidation process in detail.`,
sol:R`- 1. Obligation :: is the parent obliged to prepare group accounts? (§§ 290–293)
- 2. GAAP :: IFRS or HGB (§ 315e)
- 3. Scope of consolidation :: generally all subsidiaries; exceptions e.g. immaterial ones (§§ 294, 296)
- 4. Harmonisation :: uniform closing date, recognition and measurement, currency translation, usually via a group accounting manual (§§ 299, 300, 308, 308a)
- 5. Aggregation :: add up all harmonised statements
- 6. Consolidation :: full consolidation (below)
- 7. Finalisation :: notes, statement of changes in equity, cash flow statement (§ 297 (1))

**Consolidation process:**
- Capital consolidation (§ 301) :: offset the parent's carrying amount of the shares against the subsidiary's equity (revalued at first consolidation); the rest is goodwill; minority interests shown separately in equity (§ 307)
- Debt consolidation (§ 303) :: eliminate intercompany receivables and liabilities
- Elimination of intercompany profits (§ 304) :: measure assets bought within the group as if the group were one entity
- Consolidation of income and expenses (§ 305) :: eliminate intercompany income and expenses (e.g. interest on group loans)`},
{id:'7', q:R`7. Key differences between HGB and IFRS in accounting for goodwill?`,
sol:R`[[t:Acquired goodwill
|IFRS|HGB
Nature|Separate non-current asset with **indefinite** useful life (IFRS 3)|"Deemed an asset with a limited useful life" (§ 246 (1) sent. 4)
Subsequent measurement|**No amortisation**; impairment test at least annually and on indication (IAS 36)|**Amortisation** over useful life, 10 years if not reliably estimable (§ 253 (3)), plus impairment if permanent decline]]

Same in both: internally generated goodwill may not be recognised; goodwill impairments may not be reversed.`}
]}
];
