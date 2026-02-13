const masterBank = {
    "Mathematics": [
  // --- NUMBER BASES, PERCENTAGES & FINANCE (1-10) ---
  {q: "A bag costs ₦5,000. If a 15% discount is given, how much will the buyer pay?", a: "₦4,250", options: ["₦4,250", "₦4,500", "₦4,850", "₦750"]},
  {q: "Convert 25 to a base 2 (binary) number.", a: "11001", options: ["10101", "11001", "11100", "10111"]},
  {q: "If 12.5% of a class are boys and there are 40 students, how many boys are there?", a: "5", options: ["4", "5", "8", "10"]},
  {q: "Find the Simple Interest on ₦20,000 for 3 years at 5% per annum.", a: "₦3,000", options: ["₦1,000", "₦3,000", "₦300", "₦6,000"]},
  {q: "Evaluate (110 in base 2) + (101 in base 2).", a: "1011 in base 2", options: ["1011", "211", "111", "1001"]},
  {q: "A man bought a phone for ₦50,000 and sold it for ₦45,000. Calculate his percentage loss.", a: "10%", options: ["5%", "10%", "15%", "20%"]},
  {q: "Write 0.000345 in standard form.", a: "3.45 × 10⁻⁴", options: ["3.45 × 10⁻³", "3.45 × 10⁻⁴", "34.5 × 10⁻⁵", "0.345 × 10⁻³"]},
  {q: "Find the HCF of 18, 24, and 42.", a: "6", options: ["2", "3", "6", "12"]},
  {q: "Simplify √(128) / √(2).", a: "8", options: ["4", "8", "16", "64"]},
  {q: "Express 0.666... as a fraction.", a: "2/3", options: ["1/3", "2/3", "3/4", "3/5"]},

  // --- ALGEBRA & VARIATION (11-20) ---
  {q: "Solve for x: 3(x - 4) = 15", a: "9", options: ["7", "9", "5", "1"]},
  {q: "If x = 4 and y = -2, evaluate 2x + 3y.", a: "2", options: ["14", "2", "6", "10"]},
  {q: "Solve for y: 2y / 5 = 4", a: "10", options: ["10", "20", "8", "2"]},
  {q: "Find the value of x if x + 10 = 2x - 5.", a: "15", options: ["5", "10", "15", "20"]},
  {q: "If y varies directly as x, and y=10 when x=2, find y when x=5.", a: "25", options: ["15", "20", "25", "30"]},
  {q: "Make 'r' the subject of the formula: A = πr²", a: "√(A/π)", options: ["A/π", "√(A/π)", "π/A", "√(π/A)"]},
  {q: "Factorize: 2x² - 8", a: "2(x-2)(x+2)", options: ["(2x-4)(x+2)", "2(x-2)²", "2(x-2)(x+2)", "x(2x-8)"]},
  {q: "Solve the simultaneous equations: x + y = 5, x - y = 1.", a: "x=3, y=2", options: ["x=2, y=3", "x=3, y=2", "x=4, y=1", "x=1, y=4"]},
  {q: "Find the value of (1/2)⁻³", a: "8", options: ["1/8", "6", "8", "-8"]},
  {q: "If 3ˣ = 81, what is x?", a: "4", options: ["2", "3", "4", "5"]},

  // --- GEOMETRY & TRIGONOMETRY (21-35) ---
  {q: "Find the area of a circle with a radius of 7cm. (π = 22/7)", a: "154cm²", options: ["44cm²", "154cm²", "49cm²", "144cm²"]},
  
  {q: "What is the volume of a rectangular box with length 10cm, width 5cm, and height 2cm?", a: "100cm³", options: ["17cm³", "50cm³", "100cm³", "70cm³"]},
  {q: "Find the sum of the interior angles of a pentagon (5 sides).", a: "540°", options: ["360°", "540°", "720°", "180°"]},
  {q: "A square has a perimeter of 32cm. What is its area?", a: "64cm²", options: ["16cm²", "32cm²", "64cm²", "128cm²"]},
  {q: "Find the hypotenuse of a right-angled triangle with sides 3cm and 4cm.", a: "5cm", options: ["5cm", "7cm", "12cm", "25cm"]},
  
  {q: "The angle of elevation of the top of a pole from a point 10m away is 45°. Height?", a: "10m", options: ["5m", "10m", "15m", "20m"]},
  {q: "What is the area of a triangle with base 8cm and height 12cm?", a: "48cm²", options: ["96cm²", "48cm²", "20cm²", "24cm²"]},
  {q: "How many sides does a hexagon have?", a: "6", options: ["5", "6", "7", "8"]},
  {q: "Find the size of each exterior angle of a regular octagon (8 sides).", a: "45°", options: ["30°", "45°", "60°", "90°"]},
  {q: "A cylinder has radius 7cm and height 10cm. Find its volume. (π=22/7)", a: "1540cm³", options: ["1540cm³", "770cm³", "440cm³", "154cm³"]},
  {q: "Find the length of an arc that subtends 60° at the center of a circle of radius 7cm.", a: "7.33cm", options: ["7.33cm", "14.67cm", "22cm", "44cm"]},
  {q: "If cos θ = 0.8, what is the value of θ (to the nearest degree)?", a: "37°", options: ["37°", "53°", "60°", "30°"]},
  {q: "The total surface area of a cube is 150cm². Find the length of one side.", a: "5cm", options: ["4cm", "5cm", "6cm", "25cm"]},
  {q: "What is the bearing of North-East?", a: "045°", options: ["045°", "090°", "135°", "225°"]},
  {q: "Calculate the area of a trapezium with parallel sides 10cm and 6cm, and height 5cm.", a: "40cm²", options: ["80cm²", "40cm²", "30cm²", "50cm²"]},

  // --- STATISTICS & SETS (36-45) ---
  {q: "Find the median of the scores: 12, 18, 14, 20, 16.", a: "16", options: ["14", "16", "18", "20"]},
  {q: "What is the mode of: 2, 3, 3, 4, 5, 5, 5, 6?", a: "5", options: ["3", "4", "5", "6"]},
  {q: "Calculate the mean of 10, 20, 30, 40.", a: "25", options: ["20", "25", "30", "35"]},
  {q: "In a pie chart, a 90° sector represents what percentage of the total?", a: "25%", options: ["10%", "20%", "25%", "50%"]},
  {q: "If the probability of passing is 0.85, what is the probability of failing?", a: "0.15", options: ["0.05", "0.15", "0.25", "0.85"]},
  {q: "Find the range of the numbers: 15, 2, 18, 4, 10.", a: "16", options: ["16", "18", "15", "10"]},
  {q: "If A = {even numbers 1-10} and B = {factors of 6}, find A ∩ B.", a: "{2, 6}", options: ["{2, 3, 4, 6}", "{2, 6}", "{2}", "{1, 2, 3, 4, 6}"]},
  {q: "How many subsets can be formed from a set containing 4 elements?", a: "16", options: ["4", "8", "12", "16"]},
  {q: "In a class of 30, 18 play football and 15 play basket. If 5 play both, how many play neither?", a: "2", options: ["2", "5", "8", "10"]},
  
  {q: "What is the square root of 0.0016?", a: "0.04", options: ["0.4", "0.04", "0.004", "0.16"]},

  // --- BOSS LEVEL: THE UNLUCKY 5 (46-50) ---
  {q: "BOSS: Solve for x in the equation: 8^(x-1) = 1/4", a: "1/3", options: ["1/2", "1/3", "2/3", "-1/3"]},
  {q: "BOSS: If log₁₀ 2 = 0.301 and log₁₀ 3 = 0.477, find log₁₀ 18.", a: "1.255", options: ["0.778", "1.255", "1.123", "0.954"]},
  {q: "BOSS: Find the gradient of the curve y = 2x² - 3x + 1 at the point where x = 2.", a: "5", options: ["3", "5", "7", "8"]},
  {q: "BOSS: Evaluate the limit as x → 3 of (x² - 9) / (x - 3).", a: "6", options: ["0", "3", "6", "Undefined"]},
  {q: "BOSS: A bag contains 4 red and 6 blue balls. If two are picked without replacement, probability both are red?", a: "2/15", options: ["4/25", "2/15", "1/5", "8/45"]}
],
    "Accouting": [
  // --- PART 1: NON-CALCULATION / THEORY (1-25) ---
  {q: "Which accounting concept treats a business as separate from its owner?", a: "Business Entity", options: ["Going Concern", "Business Entity", "Money Measurement", "Consistency"]},
  {q: "The 'Golden Rule' for Personal Accounts is to?", a: "Debit the receiver, Credit the giver", options: ["Debit what comes in", "Credit all expenses", "Debit the receiver, Credit the giver", "Debit all income"]},
  {q: "A liability that may or may not occur depending on a future event is a?", a: "Contingent Liability", options: ["Current Liability", "Fixed Liability", "Contingent Liability", "Fictitious Liability"]},
  {q: "The document issued by a seller when a buyer returns goods is a?", a: "Credit Note", options: ["Debit Note", "Credit Note", "Invoice", "Receipt"]},
  {q: "Which of these is a 'Book of Original Entry'?", a: "Sales Journal", options: ["Ledger", "Trial Balance", "Sales Journal", "Balance Sheet"]},
  {q: "The process of transferring entries from a journal to a ledger is?", a: "Posting", options: ["Balancing", "Posting", "Summarizing", "Folioing"]},
  {q: "Which of the following is a 'Real Account'?", a: "Machinery Account", options: ["Salary Account", "Machinery Account", "Bank Overdraft", "Rent Account"]},
  {q: "The policy of 'anticipate no profit, but provide for all possible losses' is?", a: "Prudence", options: ["Materiality", "Prudence", "Consistency", "Realization"]},
  {q: "Which error is committed when a transaction is completely forgotten?", a: "Error of Omission", options: ["Error of Commission", "Error of Principle", "Error of Omission", "Compensating Error"]},
  {q: "An expenditure whose benefit is exhausted within one year is?", a: "Revenue Expenditure", options: ["Capital Expenditure", "Revenue Expenditure", "Deferred Expenditure", "Fixed Expenditure"]},
  {q: "The 'Double Entry' system of bookkeeping was popularized by?", a: "Luca Pacioli", options: ["Adam Smith", "Luca Pacioli", "Alfred Marshall", "John Locke"]},
  {q: "Which account is used to rectify a Trial Balance that doesn't agree?", a: "Suspense Account", options: ["Nominal Account", "Suspense Account", "Control Account", "Drawings Account"]},
  {q: "The 'Periodicity' concept means financial statements should be prepared?", a: "At regular intervals", options: ["Daily", "At regular intervals", "Only when profitable", "When the owner dies"]},
  {q: "Which of these is an Intangible Asset?", a: "Goodwill", options: ["Stock", "Goodwill", "Cash", "Building"]},
  {q: "A bank statement with a 'Debit' balance indicates a?", a: "Bank Overdraft", options: ["Credit Balance", "Bank Overdraft", "Large Deposit", "Savings"]},
  {q: "The ledger that contains the accounts of individual suppliers is the?", a: "Purchases Ledger", options: ["Sales Ledger", "General Ledger", "Purchases Ledger", "Private Ledger"]},
  {q: "In a company, the 'Articles of Association' governs?", a: "Internal management", options: ["External relations", "Internal management", "Share price", "Tax rates"]},
  {q: "The excess of a non-profit organization's income over expenditure is?", a: "Surplus", options: ["Net Profit", "Surplus", "Capital", "Deficit"]},
  {q: "A partner whose name is used by a firm but has no real interest is a?", a: "Nominal Partner", options: ["Active Partner", "Nominal Partner", "Dormant Partner", "Limited Partner"]},
  {q: "The main objective of a Trial Balance is to?", a: "Check arithmetical accuracy", options: ["Show net profit", "Check arithmetical accuracy", "List all assets", "Calculate tax"]},
  {q: "Which accounting convention requires using the same method every year?", a: "Consistency", options: ["Conservatism", "Consistency", "Materiality", "Entity"]},
  {q: "Bad debts are classified as a?", a: "Selling expense", options: ["Direct cost", "Selling expense", "Capital loss", "Current asset"]},
  {q: "What is the source document for the Petty Cash Book?", a: "Voucher", options: ["Invoice", "Voucher", "Cheque", "Receipt"]},
  {q: "Which account shows the 'Value of Sales' after returns are removed?", a: "Net Sales", options: ["Gross Sales", "Net Sales", "Total Turnover", "Closing Stock"]},
  {q: "A 'Fictitious Asset' is an example of?", a: "Preliminary expenses", options: ["Cash", "Preliminary expenses", "Land", "Debtors"]},

  // --- PART 2: CALCULATION QUESTIONS (26-50) ---
  {q: "Asset cost: ₦40,000. Residual value: ₦4,000. Useful life: 4 years. Annual depreciation?", a: "₦9,000", options: ["₦10,000", "₦9,000", "₦8,000", "₦4,000"]},
  {q: "If Current Ratio is 3:1 and Current Liabilities are ₦5,000, find Current Assets.", a: "₦15,000", options: ["₦5,000", "₦10,000", "₦15,000", "₦2,500"]},
  {q: "Opening Stock: ₦2,000. Purchases: ₦8,000. Closing Stock: ₦3,000. Find Cost of Goods Sold.", a: "₦7,000", options: ["₦13,000", "₦10,000", "₦7,000", "₦9,000"]},
  {q: "Sales: ₦20,000. Gross Profit: ₦5,000. Find the Cost of Sales.", a: "₦15,000", options: ["₦25,000", "₦15,000", "₦5,000", "₦10,000"]},
  {q: "Profit Margin is 20%. Sales are ₦100,000. Find the Net Profit.", a: "₦20,000", options: ["₦20,000", "₦80,000", "₦5,000", "₦25,000"]},
  {q: "Capital (Start): ₦10k. Profit: ₦3k. Drawings: ₦1k. Capital (End)?", a: "₦12,000", options: ["₦14,000", "₦12,000", "₦13,000", "₦11,000"]},
  {q: "Total Assets: ₦60,000. Capital: ₦40,000. Find Total Liabilities.", a: "₦20,000", options: ["₦100,000", "₦20,000", "₦40,000", "₦60,000"]},
  {q: "Rent paid: ₦2,400 for 12 months. Prepaid: 2 months. Find the charge to P&L.", a: "₦2,000", options: ["₦2,400", "₦2,000", "₦400", "₦2,800"]},
  {q: "Debtors: ₦10,000. New provision for bad debts at 10%. Find net debtors for Balance Sheet.", a: "₦9,000", options: ["₦10,000", "₦1,000", "₦9,000", "₦11,000"]},
  {q: "Company issues 50,000 shares of ₦1 at ₦1.10. Total cash received?", a: "₦55,000", options: ["₦50,000", "₦5,000", "₦55,000", "₦60,000"]},
  {q: "Profit: ₦12,000. Salary to A: ₦2,000. Salary to B: ₦4,000. Share of balance (1:1)?", a: "₦3,000 each", options: ["₦6,000 each", "₦3,000 each", "₦2,000 each", "₦4,000 each"]},
  {q: "Equipment cost ₦10k. Depreciated 10% Reducing Balance. Find Book Value after 1 year.", a: "₦9,000", options: ["₦10,000", "₦9,000", "₦8,100", "₦1,000"]},
  {q: "Credit Sales: ₦15,000. Cash Sales: ₦5,000. Returns Inward: ₦1,000. Find Net Sales.", a: "₦19,000", options: ["₦20,000", "₦19,000", "₦14,000", "₦21,000"]},
  {q: "A machine cost ₦20k. Accumulated Dep: ₦8k. Sold for ₦10k. Profit or Loss?", a: "₦2,000 Loss", options: ["₦2,000 Profit", "₦2,000 Loss", "No Profit/Loss", "₦10,000 Loss"]},
  {q: "Mark-up: 25%. Cost: ₦400. Find the Selling Price.", a: "₦500", options: ["₦500", "₦425", "₦600", "₦300"]},
  {q: "Working Capital is ₦8,000. Current Liabilities are ₦4,000. Find Current Assets.", a: "₦12,000", options: ["₦4,000", "₦8,000", "₦12,000", "₦16,000"]},
  {q: "Opening Capital: ₦20k. Net Loss: ₦2k. Closing Capital?", a: "₦18,000", options: ["₦22,000", "₦18,000", "₦20,000", "₦0"]},
  {q: "Shares of ₦1 each issued at ₦0.90. What is the discount per share?", a: "₦0.10", options: ["₦0.90", "₦0.10", "₦1.00", "₦1.90"]},
  {q: "Bank Statement: ₦1,500. Unpresented checks: ₦500. Cash Book balance?", a: "₦1,000", options: ["₦2,000", "₦1,500", "₦1,000", "₦500"]},
  {q: "Subscription in advance: ₦100. Subscription in arrears: ₦200. Total cash: ₦1,000. Income?", a: "₦1,100", options: ["₦1,300", "₦900", "₦1,100", "₦1,000"]},
  
  // --- BOSS LEVEL CALCULATIONS (46-50) ---
  {q: "BOSS: Markup is 33.3%. What is the Profit Margin?", a: "25%", options: ["20%", "25%", "33.3%", "50%"]},
  {q: "BOSS: Manager gets 5% of profit AFTER commission. Profit: ₦21,000. Commission?", a: "₦1,000", options: ["₦1,050", "₦1,000", "₦950", "₦1,100"]},
  {q: "BOSS: Direct Material: ₦20k. Direct Wages: ₦10k. Factory Power: ₦5k. Find Prime Cost.", a: "₦30,000", options: ["₦30,000", "₦35,000", "₦25,000", "₦20,000"]},
  
  {q: "BOSS: Asset cost ₦10k. 20% Reducing Balance. Find Book Value after Year 2.", a: "₦6,400", options: ["₦8,000", "₦6,000", "₦6,400", "₦7,200"]},
  {q: "BOSS: Debtors: ₦20k. Bad debts to be written off: ₦2k. 10% provision on remaining. Provision amount?", a: "₦1,800", options: ["₦2,000", "₦1,800", "₦2,200", "₦1,500"]}
],
 "Government": [
  // --- PART 1: NON-CALCULATION / THEORY (1-25) ---
  {q: "Which of these is an example of an Extractive Industry?", a: "Mining", options: ["Textile", "Mining", "Banking", "Construction"]},
  {q: "The process of buying and selling across international borders is?", a: "International Trade", options: ["Internal Trade", "International Trade", "Entrepot", "Wholesale"]},
  {q: "A document that gives a person the right to represent another in business is?", a: "Power of Attorney", options: ["Proxy", "Power of Attorney", "Invoice", "Manifest"]},
  {q: "The 'Linder's Law' of insurance states that the insured must have?", a: "Insurable Interest", options: ["Subrogation", "Insurable Interest", "Indemnity", "Contribution"]},
  {q: "Which bank is responsible for issuing the national currency?", a: "Central Bank", options: ["Commercial Bank", "Central Bank", "Merchant Bank", "Development Bank"]},
  {q: "A 'Bulls' in the stock exchange refers to someone who expects prices to?", a: "Rise", options: ["Fall", "Rise", "Stay same", "Crash"]},
  {q: "The process of rebranding a product to change public perception is?", a: "Repositioning", options: ["Packaging", "Repositioning", "Labeling", "Grading"]},
  {q: "Which of these is a function of a Wholesaler?", a: "Breaking of bulk", options: ["Door-to-door sales", "Breaking of bulk", "Final consumption", "Direct production"]},
  {q: "The 'Certificate of Incorporation' gives a company?", a: "Legal personality", options: ["Right to trade", "Legal personality", "Tax exemption", "Unlimited liability"]},
  {q: "A person who sells goods on behalf of a principal for a commission is an?", a: "Agent", options: ["Entrepreneur", "Agent", "Investor", "Retailer"]},
  {q: "Which transport system is most suitable for heavy and bulky goods over land?", a: "Railway", options: ["Road", "Railway", "Air", "Pipeline"]},
  {q: "The primary aim of Advertising is to?", a: "Persuade consumers", options: ["Reduce prices", "Persuade consumers", "Increase taxes", "Pay workers"]},
  {q: "A 'Letter of Credit' is mostly used in?", a: "Foreign Trade", options: ["Home Trade", "Foreign Trade", "Retail Trade", "Street Trading"]},
  {q: "Which of these is a barrier to international trade?", a: "Tariffs", options: ["Good roads", "Tariffs", "Common language", "Free ports"]},
  {q: "A business owned by 2 to 20 people is a?", a: "Partnership", options: ["Sole Proprietorship", "Partnership", "PLC", "Co-operative"]},
  {q: "The maximum number of shareholders in a Private Limited Company is?", a: "Unlimited", options: ["20", "50", "100", "Unlimited"]},
  {q: "A 'Public Utility' is usually owned by?", a: "The Government", options: ["Private individuals", "The Government", "Foreigners", "Churches"]},
  {q: "Which insurance policy covers workers injured on the job?", a: "Workmen's Compensation", options: ["Life Assurance", "Workmen's Compensation", "Third Party", "Marine Insurance"]},
  {q: "The 'Articles of Association' contains the?", a: "Internal rules of a company", options: ["External aims", "Internal rules of a company", "Names of all staff", "Bank balance"]},
  {q: "What is 'Entrepot' trade?", a: "Re-exporting imported goods", options: ["Importing for local use", "Re-exporting imported goods", "Smuggling", "Direct barter"]},
  {q: "A document that proves ownership of goods on a ship is the?", a: "Bill of Lading", options: ["Airway Bill", "Bill of Lading", "Manifest", "Invoice"]},
  {q: "Which body regulates the Nigerian Stock Exchange?", a: "SEC", options: ["CBN", "SEC", "CAC", "NDIC"]},
  {q: "A 'Crossed Cheque' can only be paid into a?", a: "Bank account", options: ["Post office", "Bank account", "Cashier's hand", "Foreign bank"]},
  {q: "The principle of 'Utmost Good Faith' is also known as?", a: "Uberrimae Fidei", options: ["Subrogation", "Uberrimae Fidei", "Caveat Emptor", "Proximate Cause"]},
  {q: "Which of these is a source of short-term capital?", a: "Bank Overdraft", options: ["Shares", "Debentures", "Bank Overdraft", "Retained Profits"]},

  // --- PART 2: CALCULATION QUESTIONS (26-50) ---
  {q: "Opening Stock: ₦5k. Purchases: ₦25k. Closing Stock: ₦10k. Find Cost of Goods Sold.", a: "₦20,000", options: ["₦30,000", "₦20,000", "₦15,000", "₦10,000"]},
  {q: "If Net Sales is ₦100k and Gross Profit is ₦40k, find Cost of Sales.", a: "₦60,000", options: ["₦40,000", "₦60,000", "₦140,000", "₦20,000"]},
  {q: "A trader marks up his goods by 25%. If the cost is ₦400, find Selling Price.", a: "₦500", options: ["₦500", "₦425", "₦450", "₦600"]},
  {q: "Turnover: ₦50,000. Average Stock: ₦10,000. Find Rate of Stock Turnover.", a: "5 times", options: ["2 times", "5 times", "10 times", "50 times"]},
  {q: "An agent is paid 5% commission on sales of ₦20,000. Find his commission.", a: "₦1,000", options: ["₦1,000", "₦100", "₦2,000", "₦500"]},
  {q: "A house worth ₦10m is insured for ₦8m. Fire causes ₦5m damage. Find claim (Average Clause).", a: "₦4,000,000", options: ["₦5,000,000", "₦4,000,000", "₦8,000,000", "₦3,000,000"]},
  {q: "Net Profit: ₦10,000. Sales: ₦50,000. Find Net Profit Margin percentage.", a: "20%", options: ["10%", "20%", "25%", "50%"]},
  {q: "Working Capital = Current Assets - Current Liabilities. If CA=₦15k and CL=₦6k, find WC.", a: "₦9,000", options: ["₦21,000", "₦9,000", "₦15,000", "₦6,000"]},
  {q: "Current Ratio = 2:1. If Current Liabilities are ₦20,000, find Current Assets.", a: "₦40,000", options: ["₦10,000", "₦20,000", "₦40,000", "₦60,000"]},
  {q: "A machine depreciates at 10% on ₦100,000. Find its value after 1 year.", a: "₦90,000", options: ["₦100,000", "₦90,000", "₦10,000", "₦80,000"]},
  {q: "Average Stock: (Opening + Closing) / 2. If Opening=₦4k and Closing=₦8k, find Average Stock.", a: "₦6,000", options: ["₦12,000", "₦6,000", "₦4,000", "₦2,000"]},
  {q: "Net Profit / Capital Employed x 100 is ROCE. If NP=₦5k and Capital=₦25k, find ROCE.", a: "20%", options: ["20%", "25%", "10%", "5%"]},
  {q: "A wholesaler gives 10% trade discount on ₦500 list price. What is the net price?", a: "₦450", options: ["₦490", "₦450", "₦500", "₦400"]},
  {q: "A trader offers 5% cash discount for payment within 7 days. On ₦1,000, find the discount.", a: "₦50", options: ["₦50", "₦5", "₦100", "₦950"]},
  {q: "Capital: ₦50k. Total Assets: ₦80k. Find Total Liabilities.", a: "₦30,000", options: ["₦130,000", "₦30,000", "₦50,000", "₦80,000"]},
  {q: "Sales: ₦200k. Returns Inwards: ₦10k. Find Net Sales.", a: "₦190,000", options: ["₦210,000", "₦190,000", "₦200,000", "₦10,000"]},
  {q: "Purchases: ₦100k. Returns Outwards: ₦5k. Find Net Purchases.", a: "₦95,000", options: ["₦105,000", "₦95,000", "₦100,000", "₦5,000"]},
  {q: "An asset cost ₦60k. Sold for ₦40k. Find the loss percentage.", a: "33.3%", options: ["20%", "33.3%", "50%", "10%"]},
  {q: "Markup is 25%. Find the Profit Margin.", a: "20%", options: ["20%", "25%", "33.3%", "50%"]},
  {q: "Acid Test Ratio (CA-Stock):CL. If CA=₦10k, Stock=₦2k, CL=₦4k, find the ratio.", a: "2:1", options: ["2:1", "3:1", "1:1", "4:1"]},

  // --- BOSS LEVEL CALCULATIONS (46-50) ---
  {q: "BOSS: Under-insurance claim formula: (Insured Sum / Actual Value) x Loss. Worth ₦20m, Insured for ₦10m, Loss ₦4m. Claim?", a: "₦2,000,000", options: ["₦4,000,000", "₦2,000,000", "₦1,000,000", "₦5,000,000"]},
  
  {q: "BOSS: Manager's commission is 10% on profit AFTER commission. Profit is ₦33,000. Find commission.", a: "₦3,000", options: ["₦3,300", "₦3,000", "₦2,700", "₦3,500"]},
  {q: "BOSS: If a partner is paid 2.5% Del Credere commission on credit sales of ₦40,000, find commission.", a: "₦1,000", options: ["₦1,000", "₦4,000", "₦2,500", "₦500"]},
  {q: "BOSS: Current Assets: ₦30k. Current Liabilities: ₦10k. If ₦5k of CA is Stock, find the Quick Ratio.", a: "2.5:1", options: ["3:1", "2.5:1", "2:1", "1.5:1"]},
  {q: "BOSS: A business has ₦100k Capital and ₦20k profit. If drawings are 10% of profit, find Closing Capital.", a: "₦118,000", options: ["₦120,000", "₦118,000", "₦108,000", "₦110,000"]}
],
"Economics": [
  // --- SECTION 1: THEORY OF CONSUMER BEHAVIOR & UTILITY ---
  {q: "UTIL: If a consumer's Marginal Utility (MU) is zero, Total Utility (TU) is...", a: "At its maximum", options: ["Zero", "Increasing", "At its maximum", "Negative"]},
  {q: "UTIL: The law of diminishing marginal utility states that as consumption increases...", a: "MU decreases", options: ["TU decreases", "MU decreases", "Price increases", "MU remains constant"]},
  {q: "UTIL: A curve showing combinations of two goods that give a consumer equal satisfaction is...", a: "Indifference Curve", options: ["Demand Curve", "Isocost Curve", "Indifference Curve", "Production Possibility Curve"]},

  // --- SECTION 2: PRODUCTION & COSTS ---
  {q: "PROD: In the short run, at least one factor of production is...", a: "Fixed", options: ["Variable", "Fixed", "Zero", "Increasing"]},
  {q: "COST: Total Cost (TC) is ₦5,000, Total Fixed Cost (TFC) is ₦2,000. Find Total Variable Cost (TVC).", a: "₦3,000", options: ["₦7,000", "₦1,000", "₦3,000", "₦2,500"]},
  {q: "PROD: The 'Law of Diminishing Returns' starts when...", a: "Marginal Product begins to fall", options: ["Total Product is zero", "Average Product is maximum", "Marginal Product begins to fall", "Fixed costs increase"]},
  {q: "COST: Marginal Cost is defined as the change in...", a: "Total Cost / Change in Output", options: ["Fixed Cost", "Total Cost / Change in Output", "Average Cost", "Total Revenue"]},

  // --- SECTION 3: MARKET STRUCTURES ---
  {q: "MKT: A market with many buyers and many sellers selling homogeneous products is...", a: "Perfect Competition", options: ["Monopoly", "Oligopoly", "Perfect Competition", "Monopolistic Competition"]},
  {q: "MKT: A 'Natural Monopoly' usually occurs due to...", a: "High economies of scale", options: ["Government decree", "High economies of scale", "Patent rights", "Small market size"]},
  {q: "MKT: In a Monopoly, the firm is a...", a: "Price Maker", options: ["Price Taker", "Price Maker", "Quantity Taker", "Market Follower"]},
  {q: "MKT: A market structure dominated by a few large firms is called...", a: "Oligopoly", options: ["Duopoly", "Oligopoly", "Perfect Competition", "Monopsony"]},

  // --- SECTION 4: NATIONAL INCOME & MACROECONOMICS ---
  {q: "NAT: GDP plus Net Factor Income from abroad equals...", a: "GNP", options: ["NNP", "GNP", "Personal Income", "Disposable Income"]},
  {q: "NAT: Which method of measuring National Income avoids double counting?", a: "Value Added Method", options: ["Income Method", "Expenditure Method", "Value Added Method", "Output Method"]},
  {q: "NAT: Real GDP is Nominal GDP adjusted for...", a: "Inflation", options: ["Population", "Taxes", "Inflation", "Depreciation"]},
  {q: "NAT: The formula (C + I + G + [X - M]) represents which approach?", a: "Expenditure Approach", options: ["Income Approach", "Output Approach", "Expenditure Approach", "Value-Added Approach"]},

  // --- SECTION 5: MONEY, BANKING & PUBLIC FINANCE ---
  {q: "MON: The function of money that allows for credit transactions is...", a: "Standard of deferred payment", options: ["Medium of exchange", "Store of value", "Standard of deferred payment", "Unit of account"]},
  {q: "BANK: The rate at which the Central Bank lends to Commercial Banks is the...", a: "Bank Rate", options: ["Interest Rate", "Bank Rate", "Exchange Rate", "Liquidity Ratio"]},
  {q: "TAX: A tax system where the rate increases as income increases is...", a: "Progressive", options: ["Proportional", "Regressive", "Progressive", "Specific"]},
  {q: "FIN: When government expenditure exceeds total revenue, it is a...", a: "Budget Deficit", options: ["Budget Surplus", "Balanced Budget", "Budget Deficit", "Trade Gap"]},
  {q: "MON: 'Precautionary motive' for holding money is for...", a: "Unforeseen emergencies", options: ["Daily transactions", "Unforeseen emergencies", "Buying stocks", "Paying taxes"]},

  // --- SECTION 6: INTERNATIONAL TRADE ---
  {q: "TRADE: The record of a country's economic transactions with the rest of the world is...", a: "Balance of Payments", options: ["Balance of Trade", "Balance of Payments", "Current Account", "Terms of Trade"]},
  {q: "TRADE: A tax on imported goods is called a...", a: "Tariff", options: ["Quota", "Subsidy", "Tariff", "Embargo"]},
  {q: "TRADE: Comparative Advantage theory was propounded by...", a: "David Ricardo", options: ["Adam Smith", "David Ricardo", "John Stuart Mill", "Alfred Marshall"]},
  {q: "TRADE: If a country exports more than it imports, it has a...", a: "Trade Surplus", options: ["Trade Deficit", "Balanced Trade", "Trade Surplus", "Devaluation"]},

  // --- SECTION 7: ECONOMIC GROWTH & DEVELOPMENT ---
  {q: "DEV: A persistent increase in the real per capita income of a country over time is...", a: "Economic Growth", options: ["Economic Growth", "Economic Development", "Industrialization", "Urbanization"]},
  {q: "POP: The 'Malthusian Theory' suggests population grows...", a: "Geometrically", options: ["Arithmetically", "Geometrically", "Exponentially", "Logarithmically"]},
  {q: "DEV: A major feature of an Under-Developed Economy is...", a: "Low per capita income", options: ["High savings", "Low per capita income", "Low birth rate", "High industrialization"]},

  // --- SECTION 8: PETROLEUM & NIGERIAN ECONOMY ---
  {q: "NIG: The main source of foreign exchange in Nigeria is...", a: "Crude Oil", options: ["Agriculture", "Crude Oil", "Solid Minerals", "Tourism"]},
  {q: "NIG: OPEC was formed in the year...", a: "1960", options: ["1950", "1960", "1973", "1980"]},
  {q: "NIG: Which body is responsible for regulating the Nigerian downstream oil sector?", a: "NMDPRA", options: ["NNPC", "OPEC", "NMDPRA", "CBN"]},

  // --- SECTION 9: MATHEMATICAL ECONOMICS ---
  {q: "MATH: If Demand Q = 50 - 2P, find Q when Price (P) is 10.", a: "30", options: ["40", "20", "30", "50"]},
  {q: "MATH: If the MPC is 0.8, what is the value of the Multiplier?", a: "5", options: ["2", "4", "5", "10"]},
  {q: "MATH: Calculate the range of 10, 15, 20, 25, 30.", a: "20", options: ["15", "20", "25", "10"]},
  {q: "MATH: In a set of data, the value that occurs most frequently is the...", a: "Mode", options: ["Mean", "Median", "Mode", "Variance"]},

  // --- SECTION 10: MISCELLANEOUS COMMERCIAL ---
  {q: "COMM: A legal entity that is separate from its owners is a...", a: "Limited Liability Company", options: ["Sole Proprietorship", "Partnership", "Limited Liability Company", "Cooperative"]},
  {q: "COMM: The reward for Entrepreneurship is...", a: "Profit", options: ["Wages", "Rent", "Interest", "Profit"]},
  {q: "ECON: 'Opportunity Cost' is also known as...", a: "Real Cost", options: ["Fixed Cost", "Social Cost", "Real Cost", "Variable Cost"]},
  {q: "ECON: Which of these is a 'Wants' and not a 'Need'?", a: "Designer Watch", options: ["Water", "Food", "Designer Watch", "Shelter"]},
  {q: "COMM: The process of selling government-owned businesses to individuals is...", a: "Privatization", options: ["Nationalization", "Privatization", "Commercialization", "Indigenization"]},
  {q: "ECON: Inflation caused by an increase in production costs is...", a: "Cost-push inflation", options: ["Demand-pull inflation", "Hyper-inflation", "Cost-push inflation", "Creeping inflation"]},
  {q: "BANK: Which of these is NOT a function of the Central Bank?", a: "Accepting deposits from individuals", options: ["Issuing currency", "Banker to the govt", "Accepting deposits from individuals", "Lender of last resort"]},
  {q: "ECON: When the value of a currency is reduced by the government, it is...", a: "Devaluation", options: ["Depreciation", "Devaluation", "Inflation", "Deflation"]},
  {q: "PROD: Land as a factor of production is unique because it is...", a: "Fixed in supply", options: ["Mobile", "Fixed in supply", "Man-made", "Always fertile"]},
  {q: "MKT: A firm maximizes profit at the point where...", a: "MC = MR", options: ["AC = AR", "MC = MR", "Price = AC", "TR = TC"]},
  {q: "ECON: The 'Invisible Hand' concept was introduced by...", a: "Adam Smith", options: ["Karl Marx", "Adam Smith", "J.M. Keynes", "David Ricardo"]},
  {q: "TAX: Value Added Tax (VAT) in Nigeria is currently...", a: "7.5%", options: ["5.0%", "7.5%", "10.0%", "15.0%"]},
  {q: "ECON: A 'Normal Good' has a positive...", a: "Income elasticity", options: ["Price elasticity", "Income elasticity", "Cross elasticity", "Supply elasticity"]},
  {q: "TRADE: A situation where a country's exports value equals imports value is...", a: "Balanced Trade", options: ["Trade Gap", "Balanced Trade", "Trade Surplus", "Autarky"]},
  {q: "ECON: The study of the economy as a whole is...", a: "Macroeconomics", options: ["Microeconomics", "Macroeconomics", "Positive Economics", "Normative Economics"]},
  {q: "FIN: A person who buys and sells shares on behalf of others is a...", a: "Stockbroker", options: ["Jobber", "Stockbroker", "Underwriter", "Promoter"]}
]
}