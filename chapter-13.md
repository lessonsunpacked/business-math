# Chapter 13 — Financial Statements

At the end of June, the owner of Lakeside Print sees two numbers that seem to disagree. The shop earned a profit of $3,000 for the quarter, yet it has $3,000 less cash than it had in March. Where did the money go? Three **financial statements** help the owner follow the money from sales and expenses to the cash and equipment the shop has on hand.

## What you will learn

- Distinguish the cost of goods sold from operating expenses and explain why profit can fall as sales rise.
- Classify assets and liabilities by timing and explain how the shop financed its assets.
- Explain why profit and cash from operations can differ.
- Trace the change in cash through operating, investing, and financing activities.
- Explain how an equipment purchase affects each of the three statements.

## Before you begin

<p id="chapter-workbook"><a href="assets/data/Ch13-Workbook.xlsx" download="Ch13-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 13 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

<h3 id="financial-statements">What are financial statements?</h3>

**Financial statements** are reports that show how a business performed and what it owns and owes. Owners, investors, and lenders use them to make decisions. For example, before buying a new machine, a shop owner might ask whether the shop earned a profit, how much cash it has, and where that cash came from.

This chapter focuses on three main financial statements. Each answers a different question.

<table>
<thead><tr><th scope="col">Financial statement</th><th scope="col">What it reports</th><th scope="col">Key question</th></tr></thead>
<tbody>
<tr><th scope="row">Income statement<br>Profit and loss statement (P&amp;L)</th><td>Revenue, expenses, and the resulting profit or loss</td><td>Did the business earn a profit?</td></tr>
<tr><th scope="row">Balance sheet</th><td>Assets, liabilities, and shareholders’ equity</td><td>What does the business own and owe?</td></tr>
<tr><th scope="row">Statement of cash flows</th><td>Cash flows from operating, investing, and financing activities</td><td>Where did cash come from, and where did it go?</td></tr>
</tbody>
</table>

You may also see other reports, such as the **statement of shareholders’ equity**, which explains how the owners’ share of the business changed. Those reports are beyond the scope of this chapter.

### What do the dates tell you?

Think of your bank account. The deposits and withdrawals you made during June show activity over a month. Your balance at the end of June 30 is a snapshot.

The **income statement** and the **statement of cash flows** show activity **over a period of time**. The heading *for the three months ended June 30* tells you that the figures cover April, May, and June.

The **balance sheet** shows the business’s financial position **at a single point in time**. The heading *as of June 30* tells you that the balances apply at the end of that day.

<h3 id="accrual-accounting">When does a business recognize revenue and expenses?</h3>

**All examples in this chapter use accrual accounting.** A business recognizes revenue when it earns it and expenses when it incurs them, even if no cash changes hands at that time. The business may receive or pay cash earlier or later.

You may also hear about **cash-basis accounting**, which generally records revenue when customers pay and expenses when the business pays its bills. In other words, the key is **when cash changes hands**.

Follow one $1,000 order through all three statements. Suppose a print shop delivers the order in June and the customer pays in July.

- **June 28 · Order delivered.** The shop earns $1,000 and reports it as revenue on the June income statement. The customer still owes the shop $1,000. The June 30 balance sheet shows that amount as an asset called **accounts receivable**.
- **July 10 · Payment received.** Cash rises by $1,000 and accounts receivable fall by $1,000. The July statement of cash flows includes the customer’s payment under operating activities. The shop already recorded the sale in June.

The same timing issue can arise with expenses. If the shop uses electricity in June and pays the bill in July, the June income statement includes the expense. The June 30 balance sheet shows the unpaid bill in **accounts payable**. The cash payment falls in July.

These examples show why **profit and cash from operations can differ**. In [Section 13.3](#cash-flows), you’ll start with net income and adjust for timing differences and noncash expenses. The result tells you how much cash the business generated or used in its day-to-day operations.

### How do you read Lakeside Print’s statements?

Lakeside Print, Inc. is a fictional U.S. C corporation. Its statements use the layout of <a href="https://www.apple.com/newsroom/pdfs/fy2025-q3/FY25_Q3_Consolidated_Financial_Statements.pdf" target="_blank" rel="noopener noreferrer">Apple’s quarterly financial statements<span class="sr-only"> (opens in a new tab)</span></a>, simplified for a small print shop. Apple compares the same fiscal quarter across two years. Lakeside compares two consecutive calendar quarters in 2026. Its figures are in dollars, with the most recent quarter on the left.

Select a row with an arrow to see the accounts behind its total. Use **Expand all** to open every group in that statement and **Collapse all** to return to the summary. Each detail amount is already included in the line above its group. Parentheses mean a negative amount, and a dash means zero.

In Chapter 8, you followed sales down to profit after tax. You’ll recognize that calculation in Lakeside’s income statement. Unlike the shop in the $1,000 example, Lakeside collected all of its sales by the end of each quarter. As you read, look for an expense that reduced profit without requiring a cash payment that quarter.

## 13.1 The Income Statement

The **income statement**, also called a **profit and loss statement (P&L)**, reports revenue and expenses for a period. Its bottom line is **net income**, the profit left after all expenses, including income tax. A negative result is a **net loss**.

<section class="scenario" id="scenario-print-sales" aria-labelledby="scenario-print-sales-title">
<p class="scenario-title" id="scenario-print-sales-title">Scenario · A busier spring at Lakeside Print</p>

Lakeside Print took on several large graduation orders in the second quarter. The owner wants to know how much profit changed and which costs explain the change.

<table class="financial-statement" id="statement-income">
<caption><span class="fs-company">Lakeside Print, Inc.</span><strong>Statements of Income</strong><span class="fs-basis">Unaudited · In U.S. dollars</span></caption>
<thead>
<tr><th rowspan="2" scope="col">Account</th><th colspan="2" scope="colgroup">Three Months Ended</th></tr>
<tr><th scope="col">June 30,<wbr> 2026</th><th scope="col">March 31,<wbr> 2026</th></tr>
</thead>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-income-0">Net sales</th><td>$36,000</td><td>$30,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-income-0" aria-label="Net sales breakdown">
<tr><th scope="row">Printing and binding</th><td>32,000</td><td>26,700</td></tr>
<tr><th scope="row">Stationery and other merchandise</th><td>4,600</td><td>3,800</td></tr>
<tr><th scope="row">Less returns and allowances</th><td>(600)</td><td>(500)</td></tr>
</tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-income-1">Cost of goods sold</th><td>23,000</td><td>18,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-income-1" aria-label="Cost of goods sold breakdown">
<tr><th scope="row">Paper, ink and binding materials used</th><td>13,500</td><td>10,500</td></tr>
<tr><th scope="row">Direct production wages</th><td>7,000</td><td>5,500</td></tr>
<tr><th scope="row">Cost of merchandise sold</th><td>2,500</td><td>2,000</td></tr>
</tbody>
<tbody><tr class="fs-line fs-subtotal"><th scope="row">Gross profit</th><td>13,000</td><td>12,000</td></tr></tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-income-3">Operating expenses</th><td>9,150</td><td>6,880</td></tr></tbody>
<tbody class="fs-detail" id="fs-income-3" aria-label="Operating expenses breakdown">
<tr><th scope="row">Office and sales wages<span class="fs-note">Staff who take orders, prepare quotes and help customers.</span></th><td>4,000</td><td>2,600</td></tr>
<tr><th scope="row">Employee benefits for office and sales staff<span class="fs-note">The employer’s share of benefits such as health insurance.</span></th><td>500</td><td>350</td></tr>
<tr><th scope="row">Office rent<span class="fs-note">The cost of using the front office during the quarter.</span></th><td>1,500</td><td>1,500</td></tr>
<tr><th scope="row">Office utilities<span class="fs-note">Electricity, heat and water used in the office.</span></th><td>400</td><td>300</td></tr>
<tr><th scope="row">Office supplies<span class="fs-note">Materials used for office work, such as paper for invoices.</span></th><td>300</td><td>200</td></tr>
<tr><th scope="row">Software subscriptions<span class="fs-note">Access to scheduling and billing software for the quarter.</span></th><td>150</td><td>150</td></tr>
<tr><th scope="row">Business insurance<span class="fs-note">The portion of the policy that covered these three months.</span></th><td>300</td><td>300</td></tr>
<tr><th scope="row">Repairs and maintenance<span class="fs-note">Routine servicing that keeps equipment working.</span></th><td>300</td><td>180</td></tr>
<tr><th scope="row">Advertising<span class="fs-note">Local ads promoting the shop’s printing services.</span></th><td>700</td><td>400</td></tr>
<tr><th scope="row">Depreciation expense<span class="fs-note">The share of equipment cost assigned to this quarter.</span></th><td>1,000</td><td>900</td></tr>
</tbody>
<tbody><tr class="fs-line fs-subtotal"><th scope="row">Operating income</th><td>3,850</td><td>5,120</td></tr></tbody>
<tbody><tr class="fs-line"><th scope="row">Interest expense</th><td>100</td><td>120</td></tr></tbody>
<tbody><tr class="fs-line fs-subtotal"><th scope="row">Pretax income</th><td>3,750</td><td>5,000</td></tr></tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-income-7">Income tax expense</th><td>750</td><td>1,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-income-7" aria-label="Income tax expense breakdown">
<tr><th scope="row">Federal tax before credits</th><td>787.50</td><td>1,050.00</td></tr>
<tr><th scope="row">Less assumed tax credits</th><td>(37.50)</td><td>(50.00)</td></tr>
</tbody>
<tbody><tr class="fs-line fs-total"><th scope="row">Net income</th><td>$3,000</td><td>$4,000</td></tr></tbody>
</table>

</section>

<h3 id="operating-income"><span id="ebit">How much did the shop earn from operations?</span></h3>

Read down the June column. First subtract the **cost of goods sold (COGS)** from net sales. The gross profit that remains must cover the costs of running the shop.

<div class="statement-math">
<p><span>Gross profit</span><span>= $36,000 − $23,000 =&nbsp;<strong>$13,000</strong></span></p>
<p><span>Operating income</span><span>= $13,000 − $9,150 =&nbsp;<strong>$3,850</strong></span></p>
</div>

**Operating income**, also called **operating profit**, measures what the shop earned from its regular business activities. You’ll often see operating income and **earnings before interest and taxes (EBIT)** used interchangeably. The two amounts can differ when a business has certain types of non-operating income or expenses.

### Which accounts belong in operating expenses?

An **account** groups similar transactions under one name. As you saw in [Section 6.5](chapter-06.html#expense-types), **operating expenses** are the costs of running the business day to day. On this P&L, the shop separates the costs of producing the orders it sold from the costs of selling those orders and running the office.

Expand **Cost of goods sold** and **Operating expenses** together. Two questions help you decide where an item belongs.

- **What did the employee do?** Wages for printing and binding customer orders go into COGS as those orders are sold. Wages for taking orders and preparing quotes go into operating expenses.
- **What was the paper used for?** Paper used in graduation programs sold to customers goes into COGS. Paper used to print the shop’s own invoices goes into office supplies expense. Unused paper for customer orders stays in inventory.

Lakeside’s **Operating expenses** line includes office and sales wages, employee benefits for those staff, office rent, utilities, office supplies, software subscriptions, business insurance, repairs and maintenance, advertising, and depreciation. Each account in the expanded list describes what the shop used during the quarter.

The mix of accounts depends on the business. Another company might have delivery expense, sales commissions, or professional fees. It might group several accounts under **selling, general and administrative expenses (SG&A)**. Look at what the business used each item for. A manufacturer, for example, may include depreciation on production equipment in the cost of its goods. Lakeside groups all equipment depreciation under operating expenses in these simplified reports.

<h3 id="depreciation">How does depreciation affect profit?</h3>

Expand **Operating expenses** on the income statement and find **Depreciation expense**. Why did it rise from $900 in the March quarter to $1,000 in the June quarter?

**Existing equipment.** The $900 in the March column covers three months of depreciation on the equipment Lakeside already owned. Assume the monthly expense for that equipment stayed the same from January through June.

<div class="statement-math">
<p><span>Monthly depreciation</span><span>= <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>900</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> =&nbsp;<strong>$300</strong></span></p>
<p><span>April through June</span><span>= $300 · 3 =&nbsp;<strong>$900</strong></span></p>
</div>

**New paper cutter.** Lakeside put the $6,000 cutter into service on **June 1**. The shop expects to use it for five years and estimates a residual value of $0. As in [Section 6.3](chapter-06.html#depreciation), calculate straight-line depreciation for one year, then divide by 12 to find the expense for one month.

<div class="statement-math">
<p><span>Annual depreciation</span><span>= <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>6,000</mn><mo>−</mo><mo>$</mo><mn>0</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math> =&nbsp;<strong>$1,200</strong></span></p>
<p><span>Monthly depreciation</span><span>= <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>1,200</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> =&nbsp;<strong>$100</strong></span></p>
</div>

The quarter covers April, May, and June. The cutter was in service only in June, so Lakeside records just **one month** of depreciation on it this quarter.

<table>
<caption style="text-align:left;padding-bottom:.5rem"><strong>Lakeside Print · Depreciation expense for the three months ended June 30, 2026</strong></caption>
<thead><tr><th scope="col">Equipment</th><th scope="col" style="text-align:right">April</th><th scope="col" style="text-align:right">May</th><th scope="col" style="text-align:right">June</th><th scope="col" style="text-align:right">Quarter total</th></tr></thead>
<tbody>
<tr><th scope="row">Existing equipment</th><td style="text-align:right">$300</td><td style="text-align:right">$300</td><td style="text-align:right">$300</td><td style="text-align:right">$900</td></tr>
<tr><th scope="row">New paper cutter</th><td style="text-align:right">$0</td><td style="text-align:right">$0</td><td style="text-align:right">$100</td><td style="text-align:right">$100</td></tr>
<tr><th scope="row">Total depreciation</th><td style="text-align:right"><strong>$300</strong></td><td style="text-align:right"><strong>$300</strong></td><td style="text-align:right"><strong>$400</strong></td><td style="text-align:right"><strong>$1,000</strong></td></tr>
</tbody>
</table>

Read down the last column to check the amount on the income statement.

<div class="statement-math">
<p><span>June quarter depreciation</span><span>= $900 on existing equipment + $100 on the cutter<span style="display:block">=&nbsp;<strong>$1,000</strong></span></span></p>
</div>

The shop included the $1,000 in operating expenses, reducing operating income by $1,000. Recording depreciation required no cash payment. The $6,000 payment for the cutter appears in [Section 13.3](#cash-flows).

<h3 id="quarterly-interest">Why do interest and income tax appear separately?</h3>

Interest tells you what the shop paid to borrow money. Income tax depends on taxable income. Showing each separately lets you see what the shop earned from operations before considering how it financed the business and how much tax it incurred.

Lakeside owed **$6,000 on January 1** at an **8% annual interest rate**. At the end of each quarter, the shop pays that quarter’s interest plus **$1,000 toward principal**. Why did interest expense fall from $120 to $100 even though the rate stayed the same?

As in Section 6.4, first find the rate for the period. Each quarter covers three months.

<div class="statement-math">
<p><span>Quarterly interest rate</span><span>= 8% · <math displaystyle="true"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> =&nbsp;<strong>2%</strong></span></p>
</div>

**January 1 through March 31.** The full $6,000 remains outstanding until the payment on March 31. Calculate interest on that amount, then subtract only the principal portion of the payment from the balance.

<div class="statement-math">
<p><span>March quarter interest</span><span>= $6,000 · 0.02 =&nbsp;<strong>$120</strong></span></p>
<p><span>March 31 principal balance</span><span>= $6,000 − $1,000 =&nbsp;<strong>$5,000</strong></span></p>
</div>

**April 1 through June 30.** The **$5,000** left after the March 31 payment becomes the starting balance on April 1. Lakeside owes interest on that amount until it makes the next payment on June 30.

<div class="statement-math">
<p><span>June quarter interest</span><span>= $5,000 · 0.02 =&nbsp;<strong>$100</strong></span></p>
<p><span>June 30 principal balance</span><span>= $5,000 − $1,000 =&nbsp;<strong>$4,000</strong></span></p>
</div>

**Interest fell by $20 because Lakeside owed $1,000 less for the second quarter.** The $100 interest expense reduces June quarter profit. The $1,000 principal payment reduces the loan balance to $4,000 on the June 30 balance sheet.

<h3 id="taxable-income"><span id="ebt">How much of Lakeside’s profit is taxable?</span></h3>

**Taxable income** is the amount to which the tax rate applies. To find it, start with **pretax income**, also called **earnings before taxes (EBT)**, and make any adjustments required by tax rules.

For example, if the shop deducted an expense that tax rules do not allow, it would add that amount back when calculating taxable income, as you saw in [Section 8.5](chapter-08.html#corporate-tax-return).

For the June quarter, subtract interest expense from operating income. Assume Lakeside needs no tax adjustments.

<div class="statement-math">
<p><span>Pretax income</span><span>= $3,850 − $100 =&nbsp;<strong>$3,750</strong></span></p>
<p><span>Taxable income</span><span>= $3,750 + $0 in adjustments =&nbsp;<strong>$3,750</strong></span></p>
</div>

Because Lakeside needs no adjustments this quarter, its taxable income equals its pretax income. Use **$3,750** to calculate the shop’s federal income tax.

### How much profit remains after tax?

Expand **Income tax expense**. Multiply taxable income by the 21% regular federal rate for a U.S. C corporation from [Section 8.4](chapter-08.html#corporate-income-tax). Assume the shop qualifies for a $37.50 credit for this quarter and consider federal income tax only.

<div class="statement-math">
<p><span>Federal tax before credits</span><span>= $3,750 · 0.21 =&nbsp;<strong>$787.50</strong></span></p>
<p><span>Income tax expense</span><span>= $787.50 − $37.50 =&nbsp;<strong>$750</strong></span></p>
<p><span>Net income</span><span>= $3,750 − $750 =&nbsp;<strong>$3,000</strong></span></p>
<p><span>Effective tax rate</span><span>= <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>750</mn></mrow><mrow><mo>$</mo><mn>3,750</mn></mrow></mfrac></math> =&nbsp;<strong>20%</strong></span></p>
</div>

The credit explains why the shop’s effective tax rate is below 21%. The quarterly tax expense can differ from the remaining balance due when the company files its annual return.

Follow the steps from net sales to net income in {{figure:profit-steps}}. At which step does the cost of borrowing enter the calculation?

<!-- figure: profit-steps | Lakeside subtracts interest expense from operating income to find pretax income. -->

![June quarter. From $36,000 in net sales, subtract $23,000 in cost of goods sold for $13,000 gross profit. Subtract $9,150 in operating expenses for $3,850 operating income and $100 in interest for $3,750 in pretax income. Subtract $750 in tax for $3,000 net income.](assets/img/chapter-13/profit-steps.svg)

<!-- /figure -->

### Can depreciation reduce income tax?

Yes. When a business can deduct depreciation, the deduction reduces taxable income. The resulting tax savings are called the **depreciation tax shield**. Tax rules may allow a different amount or timing than the depreciation shown on the income statement.

Assume the full $1,000 of book depreciation is deductible this quarter, the shop has enough taxable income to use the deduction, and the credit stays the same. Compare the tax with and without that deduction.

<div class="statement-math">
<p><span>Taxable income without the deduction</span><span>= $3,750 + $1,000 =&nbsp;<strong>$4,750</strong></span></p>
<p><span>Tax without the deduction</span><span>= ($4,750 · 0.21) − $37.50 =&nbsp;<strong>$960</strong></span></p>
<p><span>Tax with the deduction</span><span>= ($3,750 · 0.21) − $37.50 =&nbsp;<strong>$750</strong></span></p>
<p><span>Tax savings</span><span>= $960 − $750 =&nbsp;<strong>$210</strong></span></p>
</div>

Each deductible dollar saved 21 cents in federal income tax in this example. The cutter accounted for just $100 of the deduction, so its share of the tax savings was smaller.

<div class="statement-math">
<p><span>Tax savings from the cutter</span><span>= $100 · 0.21 =&nbsp;<strong>$21</strong></span></p>
</div>

### Why did higher sales lead to lower profit?

Read across the columns. For each line, subtract the March quarter from the June quarter. Look for the first profit figure that fell.

<div class="statement-math">
<p><span>Change in net sales</span><span>= $36,000 − $30,000 =&nbsp;<strong>+$6,000</strong></span></p>
<p><span>Change in COGS</span><span>= $23,000 − $18,000 =&nbsp;<strong>+$5,000</strong></span></p>
<p><span>Change in gross profit</span><span>= $13,000 − $12,000 =&nbsp;<strong>+$1,000</strong></span></p>
<p><span>Change in operating expenses</span><span>= $9,150 − $6,880 =&nbsp;<strong>+$2,270</strong></span></p>
<p><span>Change in operating income</span><span>= $3,850 − $5,120 =&nbsp;<strong>−$1,270</strong></span></p>
</div>

**Operating income was the first profit figure to fall.** The extra gross profit covered only part of the increase in operating expenses. How much of that drop did lower interest and income tax offset?

<div class="statement-math">
<p><span>Decrease in interest expense</span><span>= $120 − $100 =&nbsp;<strong>$20</strong></span></p>
<p><span>Decrease in income tax expense</span><span>= $1,000 − $750 =&nbsp;<strong>$250</strong></span></p>
<p><span>Change in net income</span><span>= −$1,270 + $20 + $250 =&nbsp;<strong>−$1,000</strong></span></p>
</div>

The two decreases offset $270 of the decline. Check the result against the bottom line.

<div class="statement-math">
<p><span>Change in reported net income</span><span>= $3,000 − $4,000 =&nbsp;<strong>−$1,000</strong></span></p>
</div>

Expand **Operating expenses**. Which account would you investigate first?

<div class="statement-math">
<p><span>Increase in office and sales wages</span><span>= $4,000 − $2,600 =&nbsp;<strong>$1,400</strong></span></p>
</div>

The increase in office and sales wages alone exceeded the gain in gross profit. The owner could review the staffing schedule for graduation season. To find out why cash also fell, start with the balances on March 31 and June 30.

## 13.2 The Balance Sheet

A **balance sheet** reports what a business owns and owes on a specific date. **Assets** are resources the business controls, including cash, inventory, and equipment. **Liabilities** are amounts it owes, such as the unpaid principal on a loan. **Equity** is the owners’ share of the recorded assets after liabilities are deducted.

### Where did the funds come from, and how did the shop use them?

Read the balance sheet as two views of the same resources at one point in time. Ask two questions.

- **Uses of funds — Where did the money go?** Look at the assets. Lakeside holds some of its funds in cash and has invested the rest in inventory and equipment.
- **Sources of funds — Where did the money come from?** Look at liabilities and shareholders’ equity. Lakeside’s only liability is its bank loan. Its shareholders’ equity has two parts.
  - **Common stock** represents the money shareholders invested in Lakeside.
  - **Retained earnings (R/E)** are the profits the shop has kept over time after dividends.

Lakeside has issued only common stock. Some companies also issue preferred stock. As you saw in [Section 12.2](chapter-12.html#common-and-preferred-stock), both types give investors an ownership interest. On the company’s balance sheet, both generally appear under shareholders’ equity.

The two sides must add up to the same amount. Write that relationship in words, then use the account names to form the **accounting equation**.

**Uses of funds = Sources of funds**

**Assets = Liabilities + Shareholders’ equity**

<section class="scenario" id="scenario-print-equity" aria-labelledby="scenario-print-equity-title">
<p class="scenario-title" id="scenario-print-equity-title">Scenario · The June 30 balance sheet</p>

The owner wants to check the June 30 equity figure. What amount do you get using just total assets and total liabilities? Compare your result with the reported total for shareholders’ equity.

<table class="financial-statement" id="statement-balance">
<caption><span class="fs-company">Lakeside Print, Inc.</span><strong>Balance Sheets</strong><span class="fs-basis">Unaudited · In U.S. dollars</span></caption>
<thead>
<tr><th rowspan="2" scope="col">Account</th><th colspan="2" scope="colgroup">As of</th></tr>
<tr><th scope="col">June 30,<wbr> 2026</th><th scope="col">March 31,<wbr> 2026</th></tr>
</thead>
<tbody><tr class="fs-section"><th colspan="3" scope="rowgroup">Assets</th></tr></tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-balance-1">Cash</th><td>$6,000</td><td>$9,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-balance-1" aria-label="Cash breakdown">
<tr><th scope="row">Checking account</th><td>5,800</td><td>8,800</td></tr>
<tr><th scope="row">Cash on hand</th><td>200</td><td>200</td></tr>
</tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-balance-2">Inventory</th><td>6,000</td><td>6,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-balance-2" aria-label="Inventory breakdown">
<tr><th scope="row">Paper, ink and binding materials on hand</th><td>4,500</td><td>4,800</td></tr>
<tr><th scope="row">Merchandise for resale</th><td>1,500</td><td>1,200</td></tr>
</tbody>
<tbody><tr class="fs-line fs-subtotal"><th scope="row">Total current assets</th><td>12,000</td><td>15,000</td></tr></tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-balance-4">Equipment, net</th><td>15,000</td><td>10,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-balance-4" aria-label="Equipment, net breakdown">
<tr><th scope="row">Existing equipment at cost</th><td>15,000</td><td>15,000</td></tr>
<tr><th scope="row">Paper cutter at cost</th><td>6,000</td><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td></tr>
<tr><th scope="row">Less accumulated depreciation</th><td>(6,000)</td><td>(5,000)</td></tr>
</tbody>
<tbody><tr class="fs-line fs-total"><th scope="row">Total assets</th><td>$27,000</td><td>$25,000</td></tr></tbody>
<tbody><tr class="fs-section"><th colspan="3" scope="rowgroup">Liabilities and shareholders’ equity</th></tr></tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-balance-7">Loan payable</th><td>4,000</td><td>5,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-balance-7" aria-label="Loan payable breakdown">
<tr><th scope="row">Current liabilities · Principal due within one year</th><td>4,000</td><td>4,000</td></tr>
<tr><th scope="row">Long-term liabilities · Principal due after one year</th><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td><td>1,000</td></tr>
</tbody>
<tbody><tr class="fs-line fs-subtotal"><th scope="row">Total liabilities</th><td>4,000</td><td>5,000</td></tr></tbody>
<tbody><tr class="fs-line fs-subtotal"><th scope="row" data-breakdown="fs-balance-9">Total shareholders’ equity</th><td>23,000</td><td>20,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-balance-9" aria-label="Total shareholders’ equity breakdown">
<tr><th scope="row">Common stock</th><td>12,000</td><td>12,000</td></tr>
<tr><th scope="row">Retained earnings (R/E)</th><td>11,000</td><td>8,000</td></tr>
</tbody>
<tbody><tr class="fs-line fs-total"><th scope="row">Total liabilities and shareholders’ equity</th><td>$27,000</td><td>$25,000</td></tr></tbody>
</table>

</section>

### Which assets are current, and which are fixed?

**Current assets** include cash and resources a business expects to sell, collect or use within one year or its normal operating cycle, whichever is longer. An operating cycle runs from buying materials to collecting cash from customers. Lakeside completes that cycle in less than a year, so use one year as the cutoff.

Expand **Cash** and **Inventory**. The shop will use its paper and ink to fill orders. In the [earlier example](#accrual-accounting), the print shop’s $1,000 receivable was a current asset on June 30 because the shop expected payment in July.

<div class="statement-math">
<p><span>Current assets on June 30</span><span>= $6,000 in cash + $6,000 in inventory =&nbsp;<strong>$12,000</strong></span></p>
</div>

**Fixed assets** are physical resources the business uses over several periods, such as machinery, vehicles and buildings. They are a type of **noncurrent asset** often reported as **property, plant and equipment (PP&E)**. Lakeside uses the cutter to fill orders for years. A dealer holding the same cutter for resale would classify it as inventory.

### How much equipment value remains on the books?

Expand **Equipment, net**. The cost lines show what the shop paid. **Accumulated depreciation** includes all depreciation recorded on the equipment still on hand through the balance sheet date. The income statement shows just this quarter’s expense.

<div class="statement-math">
<p><span>Equipment at cost</span><span>= $15,000 + $6,000 =&nbsp;<strong>$21,000</strong></span></p>
<p><span>Accumulated depreciation</span><span>= $5,000 + $1,000 =&nbsp;<strong>$6,000</strong></span></p>
<p><span>Equipment, net</span><span>= $21,000 − $6,000 =&nbsp;<strong>$15,000</strong></span></p>
<p><span>Total assets</span><span>= $12,000 + $15,000 =&nbsp;<strong>$27,000</strong></span></p>
</div>

The $15,000 is the equipment’s **book value**. Its resale price could be different. To see why the $6,000 purchase increased book value by only $5,000, compare both dates.

| Equipment | March 31 | Change during the quarter | June 30 |
|---|---:|---:|---:|
| Cost | $15,000 | +$6,000 | $21,000 |
| Accumulated depreciation | $5,000 | +$1,000 | $6,000 |
| **Book value** | **$10,000** | **+$5,000** | **$15,000** |

The table shows accumulated depreciation as a positive balance. Subtract it from cost in each column. The $1,000 increase includes $900 for the older equipment and $100 for the cutter.

### When are the liabilities due?

**Current liabilities** are obligations due within one year or the normal operating cycle, whichever is longer. Examples include unpaid supplier bills (accounts payable), wages owed and the portion of a loan due within that period. **Long-term liabilities**, also called **noncurrent liabilities**, are amounts due later, such as the remaining principal on a multiyear loan.

Expand **Loan payable**. Lakeside repays $1,000 of principal at the end of each quarter. At March 31, five payments remained. Only four were due within the following year. At June 30, the shop had made one payment, and all four remaining payments were due within the next year.

<div class="statement-math">
<p><span>March 31 current portion</span><span>= 4 · $1,000 =&nbsp;<strong>$4,000</strong></span></p>
<p><span>March 31 long-term portion</span><span>= $5,000 − $4,000 =&nbsp;<strong>$1,000</strong></span></p>
<p><span>June 30 current portion</span><span>= 4 · $1,000 =&nbsp;<strong>$4,000</strong></span></p>
<p><span>June 30 long-term portion</span><span>= $4,000 − $4,000 =&nbsp;<strong>$0</strong></span></p>
</div>

The current portion stayed at $4,000. As the shop paid the June installment, the final installment due June 30, 2027, came within the one-year cutoff.

### How can you check shareholders’ equity?

The loan is the shop’s only liability. Rearrange the accounting equation to find the shareholders’ claim on the assets after subtracting all liabilities.

<div class="statement-math">
<p><span>Shareholders’ equity</span><span>= Total assets − Total liabilities</span></p>
<p><span>June 30 equity</span><span>= $27,000 − $4,000 =&nbsp;<strong>$23,000</strong></span></p>
<p><span>Sources of funds</span><span>= $4,000 + $23,000 =&nbsp;<strong>$27,000</strong></span></p>
</div>

The $27,000 in financing matches the $27,000 in assets. Only $6,000 of those assets is cash.

Read {{figure:funding-sources}} from left to right. The shop has $27,000 in assets. The bank’s loan accounts for $4,000 of the financing. How much of the remaining $23,000 did shareholders invest, and how much came from profits the shop kept?

<!-- figure: funding-sources | Common stock and retained earnings together make up the $23,000 in shareholders’ equity. Count that amount only once when adding up the sources of funds. -->

![June 30 uses of funds total $27,000, with $6,000 in cash, $6,000 in inventory and $15,000 in net equipment. Sources total $27,000, with a $4,000 loan and $23,000 in shareholders’ equity. Equity consists of $12,000 in common stock and $11,000 in retained earnings (R/E).](assets/img/chapter-13/funding-sources.svg)

<!-- /figure -->

<h3 id="retained-earnings">Where did the quarter’s profit go?</h3>

Expand **Total shareholders’ equity** on the balance sheet. Common stock stayed at **$12,000** because the shareholders made no additional investment. Retained earnings rose from **$8,000** on March 31 to **$11,000** on June 30. What explains the increase?

Start with the March 31 balance. Add the **$3,000 in net income** from the June quarter’s income statement and subtract any dividends. Lakeside paid no dividends, so it kept the entire quarter’s profit.

<div class="statement-math">
<p><span>Ending R/E</span><span>= Beginning R/E + Net income − Dividends</span></p>
<p><span>June 30 retained earnings</span><span>= $8,000 + $3,000 − $0 =&nbsp;<strong>$11,000</strong></span></p>
<p><span>Lakeside’s shareholders’ equity</span><span>= Common stock + Retained earnings</span></p>
<p><span>Total shareholders’ equity</span><span>= $12,000 + $11,000 =&nbsp;<strong>$23,000</strong></span></p>
</div>

Does $11,000 in retained earnings mean the shop has $11,000 in cash? **No.** The shop may have already used cash to buy equipment or repay debt. Its checking account holds $5,800, with another $200 in cash on hand.

Equity rose by the full amount of net income, yet cash fell. The statement of cash flows explains the difference.

<h2 id="cash-flows">13.3 The Statement of Cash Flows</h2>

The **statement of cash flows** explains why the cash balance changed during a period. Start with a question you can answer before doing any arithmetic. Did the business finish the period with more cash, less cash or the same amount?

### What do the beginning and ending balances tell you?

Compare the **beginning cash balance** with the **ending cash balance**. The beginning balance is your starting point, so always subtract it from the ending balance.

**Net change in cash = Ending cash − Beginning cash**

- If **beginning cash is greater than ending cash**, cash decreased. The net change is negative.
- If **beginning cash is less than ending cash**, cash increased. The net change is positive.
- If **the two balances are equal**, the net change is zero. Money may still have moved in and out.

Read each row from left to right. Predict the direction first, then check the sign of the difference.

<table>
<caption style="text-align:left;padding-bottom:.5rem"><strong>Lakeside Print · Change in cash by quarter</strong></caption>
<thead><tr><th scope="col">Quarter ended</th><th scope="col" style="text-align:right">Beginning cash</th><th scope="col" style="text-align:right">Ending cash</th><th scope="col" style="text-align:right">Net change</th></tr></thead>
<tbody>
<tr><th scope="row">March 31</th><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$5,100</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$9,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">+$3,900</td></tr>
<tr><th scope="row">June 30</th><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$9,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$6,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">−$3,000</td></tr>
</tbody>
</table>

<div class="statement-math">
<p><span>March quarter</span><span>= $9,000 − $5,100 =&nbsp;<strong>+$3,900</strong></span></p>
<p><span>June quarter</span><span>= $6,000 − $9,000 =&nbsp;<strong>−$3,000</strong></span></p>
</div>

March’s ending cash becomes the next quarter’s beginning cash. In June, the shop still had **$6,000 in cash**. The minus sign belongs to the **change** in cash. It tells you the shop finished with $3,000 less than it started with.

### Which activities increase or decrease cash?

The opening and closing balances tell you **what changed**. The three sections explain **why**. Each activity can increase or decrease cash. A positive total means the business received more cash than it paid for that activity. A negative total means it paid more than it received.

<table>
<thead><tr><th scope="col">Activity</th><th scope="col">Increases cash (+)</th><th scope="col">Decreases cash (−)</th></tr></thead>
<tbody>
<tr><th scope="row">Operating</th><td>Collecting payments from customers</td><td>Paying suppliers and employees</td></tr>
<tr><th scope="row">Investing</th><td>Selling equipment for cash</td><td>Buying equipment for cash</td></tr>
<tr><th scope="row">Financing</th><td>Borrowing money or issuing shares for cash</td><td>Repaying loan principal or paying cash dividends</td></tr>
</tbody>
</table>

On the statement, **provided by** means the activity increased cash. **Used in** means it decreased cash. A zero total means cash inflows and outflows in that section had no net effect.

**This chapter uses the indirect method to find cash from operating activities.** Most publicly traded U.S. companies use this method. Start with net income from the income statement. Adjust for noncash expenses and for differences between when the business recorded revenue or expenses and when cash changed hands.

You may also see the **direct method**, which lists operating cash receipts and payments by category. Both methods give the same net cash flow from operations.

<section class="scenario" id="scenario-print-cash" aria-labelledby="scenario-print-cash-title">
<p class="scenario-title" id="scenario-print-cash-title">Scenario · A new paper cutter</p>

In June, Lakeside Print paid cash for the paper cutter and made a payment on its existing loan. The owner wonders whether day-to-day operations used up cash during the quarter. What do the three activity totals show?

<table class="financial-statement" id="statement-flows">
<caption><span class="fs-company">Lakeside Print, Inc.</span><strong>Statements of Cash Flows</strong><span class="fs-basis">Unaudited · In U.S. dollars</span></caption>
<thead>
<tr><th rowspan="2" scope="col">Account</th><th colspan="2" scope="colgroup">Three Months Ended</th></tr>
<tr><th scope="col">June 30,<wbr> 2026</th><th scope="col">March 31,<wbr> 2026</th></tr>
</thead>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-flows-0">Net cash provided by operating activities</th><td>$4,000</td><td>$4,900</td></tr></tbody>
<tbody class="fs-detail" id="fs-flows-0" aria-label="Net cash provided by operating activities breakdown">
<tr><th scope="row">Net income</th><td>3,000</td><td>4,000</td></tr>
<tr><th scope="row">Add back depreciation expense</th><td>1,000</td><td>900</td></tr>
<tr><th scope="row">Net change in other operating assets and liabilities</th><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td></tr>
</tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-flows-1">Net cash used in investing activities</th><td>(6,000)</td><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td></tr></tbody>
<tbody class="fs-detail" id="fs-flows-1" aria-label="Net cash used in investing activities breakdown">
<tr><th scope="row">Purchase of paper cutter</th><td>(6,000)</td><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td></tr>
<tr><th scope="row">Proceeds from equipment sales</th><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td></tr>
</tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-flows-2">Net cash used in financing activities</th><td>(1,000)</td><td>(1,000)</td></tr></tbody>
<tbody class="fs-detail" id="fs-flows-2" aria-label="Net cash used in financing activities breakdown">
<tr><th scope="row">Proceeds from new loans</th><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td></tr>
<tr><th scope="row">Repayment of loan principal</th><td>(1,000)</td><td>(1,000)</td></tr>
<tr><th scope="row">Dividends paid</th><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td><td><span aria-hidden="true">—</span><span class="sr-only">0</span></td></tr>
</tbody>
<tbody><tr class="fs-line fs-subtotal"><th scope="row">Net increase (decrease) in cash</th><td>(3,000)</td><td>3,900</td></tr></tbody>
<tbody><tr class="fs-line"><th scope="row" data-breakdown="fs-flows-4">Cash at beginning of period</th><td>9,000</td><td>5,100</td></tr></tbody>
<tbody class="fs-detail" id="fs-flows-4" aria-label="Cash at beginning of period breakdown">
<tr><th scope="row">Checking account</th><td>8,800</td><td>4,900</td></tr>
<tr><th scope="row">Cash on hand</th><td>200</td><td>200</td></tr>
</tbody>
<tbody><tr class="fs-line fs-total"><th scope="row" data-breakdown="fs-flows-5">Cash at end of period</th><td>$6,000</td><td>$9,000</td></tr></tbody>
<tbody class="fs-detail" id="fs-flows-5" aria-label="Cash at end of period breakdown">
<tr><th scope="row">Checking account</th><td>5,800</td><td>8,800</td></tr>
<tr><th scope="row">Cash on hand</th><td>200</td><td>200</td></tr>
</tbody>
</table>

</section>

### Why add depreciation back to net income?

Expand **Net cash provided by operating activities**. Find the $3,000 in net income for the June quarter. Lakeside already deducted $1,000 of depreciation in arriving at that profit.

Think about the paper cutter. Lakeside paid $6,000 to the seller on June 1. The entire payment appears under **investing activities**. When the shop recorded $100 of depreciation for June, it assigned part of the cutter’s cost to that month. Did the shop send the seller another $100? **No cash changed hands when the shop recorded depreciation.**

The same reasoning applies to the $900 of depreciation on the other equipment. Leaving both amounts deducted would understate operating cash flow by $1,000. Adding them back reverses the noncash expense already included in net income.

<div class="statement-math">
<p><span>Depreciation to add back</span><span>= $100 + $900 =&nbsp;<strong>$1,000</strong></span></p>
<p><span>Cash from operations</span><span>= $3,000 + $1,000 + $0 =&nbsp;<strong>$4,000</strong></span></p>
</div>

The $0 represents other operating adjustments. Lakeside collected all its sales, paid its bills and kept total inventory unchanged. **The add-back creates no new cash.** It also leaves the tax savings from Section 13.1 in place.

Follow the arrow in {{figure:depreciation-bridge}}. Why did operations generate $1,000 more cash than the shop reported in profit?

<!-- figure: depreciation-bridge | Depreciation reduced profit by $1,000 without a cash payment. All other operating adjustments were zero this quarter. -->

![Lakeside starts with $3,000 in net income, adds back $1,000 in depreciation and makes no other operating adjustments. Cash from operations is $4,000.](assets/img/chapter-13/depreciation-bridge.svg)

<!-- /figure -->

### How do the three sections explain the change in cash?

Start with $9,000 and apply one section at a time. Compare **cash before** and **cash after** each step. The difference is that section’s net cash flow. Each row’s ending amount becomes the next row’s starting amount.

<table>
<caption style="text-align:left;padding-bottom:.5rem"><strong>Lakeside Print · June quarter, one section at a time</strong></caption>
<thead><tr><th scope="col">Activity</th><th scope="col" style="text-align:right">Cash before</th><th scope="col" style="text-align:right">Cash after</th><th scope="col" style="text-align:right">After − before</th></tr></thead>
<tbody>
<tr><th scope="row">Operating</th><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$9,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$13,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">+$4,000</td></tr>
<tr><th scope="row">Investing</th><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$13,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$7,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">−$6,000</td></tr>
<tr><th scope="row">Financing</th><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$7,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">$6,000</td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums">−$1,000</td></tr>
<tr><th scope="row">Full quarter</th><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums"><strong>$9,000</strong></td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums"><strong>$6,000</strong></td><td style="text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums"><strong>−$3,000</strong></td></tr>
</tbody>
</table>

The $13,000 and $7,000 are running totals for this illustration. The shop received and paid cash throughout the quarter, so these intermediate figures need not match the bank balance on any particular day.

- **Operating** increased cash because customers paid more than the shop spent on operations.
- **Investing** decreased cash because the shop paid for the cutter.
- **Financing** decreased cash because the shop repaid principal. Operating payments already include the interest.

Check the result in two ways. The sum of the three sections should equal the change between the actual beginning and ending cash balances.

<div class="statement-math">
<p><span>Sum of the three sections</span><span>= +$4,000 − $6,000 − $1,000 =&nbsp;<strong>−$3,000</strong></span></p>
<p><span>Ending cash less beginning cash</span><span>= $6,000 − $9,000 =&nbsp;<strong>−$3,000</strong></span></p>
</div>

In {{figure:cash-waterfall}}, the first and last bars show cash balances. The middle bars start where the previous step ended. Follow the inflows and outflows, then switch quarters. Which purchase explains most of the difference between the two quarters’ cash flows?

<!-- figure: cash-waterfall | Operations generated cash in both quarters. The June purchase of the cutter used more cash than operations generated that quarter. -->

<fieldset class="cash-comparison">
<legend>Quarter ended</legend>
<input type="radio" id="cash-june" name="cash-quarter" checked><label for="cash-june">June 30</label>
<input type="radio" id="cash-march" name="cash-quarter"><label for="cash-march">March 31</label>
<img class="cash-june" src="assets/img/chapter-13/cash-june.svg" alt="June quarter. Start at $9,000. Operations add $4,000 to reach $13,000. The cutter uses $6,000, leaving $7,000. Principal repayment uses $1,000, leaving $6,000. Cash fell $3,000.">
<img class="cash-march" src="assets/img/chapter-13/cash-march.svg" alt="March quarter. Start at $5,100. Operations add $4,900 to reach $10,000. Investing has no effect. Principal repayment uses $1,000, leaving $9,000. Cash rose $3,900.">
</fieldset>

<!-- /figure -->

### Does a decrease in another account always mean cash decreased?

First identify the account you are comparing. **Ending balance minus beginning balance tells you the change in that account.** To find the effect on cash, ask who paid whom.

Suppose a customer owes a shop $1,200 and pays $500 on an old invoice. With no other transactions, the shop’s accounts receivable fall while its cash rises.

<div class="statement-math">
<p><span>Change in accounts receivable</span><span>= $700 − $1,200 =&nbsp;<strong>−$500</strong></span></p>
<p><span>Change in cash</span><span>= $500 received − $0 paid =&nbsp;<strong>+$500</strong></span></p>
</div>

Now compare that with Lakeside’s loan. The balance fell from $5,000 to $4,000 because the shop paid the bank. In this case, both the debt and cash decreased by $1,000 as a result of the principal payment.

### What if the other operating adjustments are not zero?

Return to the [$1,000 order](#accrual-accounting) delivered in June and paid in July. In June the sale increased revenue, but the shop collected nothing on that invoice. Subtract the increase in receivables when converting June profit to cash from operations. In July the customer paid for a sale already recorded. Add the decrease in receivables to July profit.

Use the table to adjust **net income** under the indirect method. For each account, compare the ending balance with the beginning balance and use the size of the change. “Add” and “Subtract” tell you how to adjust profit. They do not tell you whether the shop’s total cash rose or fell.

| Operating account | Balance increases | Balance decreases |
|---|:---:|:---:|
| Accounts receivable | Subtract | Add |
| Inventory | Subtract | Add |
| Accounts payable to suppliers | Add | Subtract |

**Why do inventory and accounts payable work in opposite directions?** Suppose another shop buys $600 of paper on credit in June. All the paper is still on hand at month-end. The shop owes its supplier $600 and will pay in July.

<div class="statement-math">
<p><span>Increase in inventory</span><span>Subtract <strong>$600</strong> for paper acquired but still on hand.</span></p>
<p><span>Increase in accounts payable</span><span>Add <strong>$600</strong> because the supplier has not been paid.</span></p>
<p><span>June cash effect</span><span>= −$600 + $600 =&nbsp;<strong>$0</strong></span></p>
</div>

In July the shop pays the supplier. If the paper is still on hand, only accounts payable changes among the three accounts above. Subtract the $600 decrease in payables. That is when the cash leaves the shop.

**Try one change to Lakeside’s figures.** Suppose customers still owed $1,000 of the June quarter’s sales on June 30. They owed nothing on March 31. Keep all other figures affecting profit and operating payments the same.

<div class="statement-math">
<p><span>Increase in receivables</span><span>= $1,000 − $0 =&nbsp;<strong>$1,000</strong></span></p>
<p><span>Cash from operations</span><span>= $3,000 + $1,000 − $1,000 =&nbsp;<strong>$3,000</strong></span></p>
</div>

Profit stays at $3,000. Collecting $1,000 less reduces cash from operations by $1,000. The depreciation add-back alone would have missed that difference.

### Do the two reports agree?

Return to Lakeside’s actual statements, where customers paid in full. The March 31 ending balance becomes the opening balance for the June quarter. Expand **Cash at end of period** and compare it with **Cash** on the June 30 balance sheet.

<div class="statement-math">
<p><span>Checking account plus cash on hand</span><span>= $5,800 + $200 =&nbsp;<strong>$6,000</strong></span></p>
</div>

Both statements show the same closing balance.

## 13.4 Effects of a Purchase on Financial Statements

Follow the cutter from its purchase on June 1 to the end of the quarter. Look for a different amount on each report.

### What appears on the income statement?

The cutter contributed one month of depreciation to operating expenses. The rest came from equipment the shop already owned.

<div class="statement-math">
<p><span>Cutter’s share of depreciation</span><span>= $1,000 − $900 =&nbsp;<strong>$100</strong></span></p>
</div>

### What appears on the balance sheet?

The cutter appears at cost less the depreciation recorded through June 30. The other equipment also lost book value during the quarter.

<div class="statement-math">
<p><span>Cutter’s book value</span><span>= $6,000 − $100 =&nbsp;<strong>$5,900</strong></span></p>
<p><span>Other equipment, net</span><span>= $10,000 − $900 =&nbsp;<strong>$9,100</strong></span></p>
<p><span>Total equipment, net</span><span>= $5,900 + $9,100 =&nbsp;<strong>$15,000</strong></span></p>
</div>

### What appears on the statement of cash flows?

Lakeside paid the full **$6,000** for the cutter in June. The payment appears under investing activities. The indirect method also adds back the cutter’s $100 depreciation as part of the $1,000 adjustment. Trace that $100 across {{figure:cutter-reports}}.

<!-- figure: cutter-reports | The cutter cost $6,000 in cash. One month of use accounts for the $100 difference between its cost and its June 30 book value. -->

![The June 1 cash purchase affects three reports. The income statement includes $100 of depreciation. The June 30 balance sheet includes the cutter at $5,900 net. Investing cash flow includes the $6,000 outflow and the operating reconciliation reverses the $100 noncash expense.](assets/img/chapter-13/cutter-reports.svg)

<!-- /figure -->

### Where does the separate loan payment belong?

The $1,100 payment to the bank was for an existing loan. Split the payment into two parts, as you did in Chapter 11.

<div class="statement-math">
<p><span>Loan payment</span><span>= $1,000 principal + $100 interest =&nbsp;<strong>$1,100</strong></span></p>
</div>

The shop includes interest paid in operating cash flow and principal repaid in financing cash flow. Subtracting the interest from operating cash flow again would count it twice.

**Did the shop lose money this spring?** It earned $3,000. The cutter purchase and the principal payment together used $3,000 more than operations generated.

### How do the three statements connect?

Follow the June quarter’s $3,000 net income along both paths in {{figure:statement-links}}. One path explains the change in retained earnings. The other explains the change in cash.

<!-- figure: statement-links | The June 30 balance sheet reports the ending amounts from both paths. -->

<div style="margin:1rem auto;max-width:39rem;text-align:center;color:#13374b;line-height:1.5;font-variant-numeric:tabular-nums">
<div style="padding:.75rem;background:#e3f2fc"><strong>Income statement · June quarter</strong><br>Net income <strong>$3,000</strong></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:1rem;margin:.5rem 0">
<div style="padding:.7rem;background:#f2f7fa;align-self:start">
<span aria-hidden="true">↓</span><br><strong>Retained earnings</strong><br>March 31 balance &nbsp; $8,000<br>+ Net income &nbsp; $3,000<br>− Dividends &nbsp; $0<br><strong>June 30 balance &nbsp; $11,000</strong>
</div>
<div style="padding:.7rem;background:#edf8f4">
<span aria-hidden="true">↓</span><br><strong>Statement of cash flows</strong><br>Net income &nbsp; $3,000<br>+ Depreciation &nbsp; $1,000<br><strong>Operating cash flow &nbsp; $4,000</strong>
<div style="border-top:1px solid #b3d3cc;padding-top:.4rem;margin-top:.4rem">March 31 cash &nbsp; $9,000<br>+ Operations &nbsp; $4,000<br>− Cutter &nbsp; $6,000<br>− Loan principal &nbsp; $1,000<br><strong>June 30 cash &nbsp; $6,000</strong></div>
</div>
</div>
<div style="padding:.75rem;background:#e3f2fc"><strong>Balance sheet · June 30</strong><br>Retained earnings in equity &nbsp; <strong>$11,000</strong><br>Cash in assets &nbsp; <strong>$6,000</strong></div>
</div>

<!-- /figure -->

## Hands-On Practice

<section class="scenario" id="scenario-cafe-cash" aria-labelledby="scenario-cafe-cash-title">
<p class="scenario-title" id="scenario-cafe-cash-title">Scenario · A café’s first month of delivery service</p>

A café owner sees more cash in the bank at the end of July and tells a business partner, “Delivery must be paying off.” The partner pulls these figures from the café’s reports.

**Income statement for July**

The café reported a net loss of $500, including $300 of depreciation expense. All other operating adjustments were zero.

**Balance sheet as of July 31**

Cash was $5,800. The café’s loan balance was $2,000 higher than it had been on June 30.

**Statement of cash flows for July**

The café began July with $4,000 in cash. Operations used $200. There were no investing activities. The café borrowed $2,000 and had no other financing activities.

**What would you tell the owner about the increase in cash? What else would you want to see before deciding whether to keep the delivery service?**

</section>

<details>
<summary>Check your solution</summary>

### What explains the higher bank balance?

The café’s $500 loss already includes $300 of depreciation. Add back that noncash expense to check how much cash operations used. Investing had no effect on cash, and borrowing increased cash by $2,000.

<div class="statement-math">
<p><span>Cash from operations</span><span>= −$500 + $300 =&nbsp;<strong>−$200</strong></span></p>
<p><span>Change in cash</span><span>= −$200 + $0 + $2,000 =&nbsp;<strong>+$1,800</strong></span></p>
<p><span>July 31 cash</span><span>= $4,000 + $1,800 =&nbsp;<strong>$5,800</strong></span></p>
</div>

**Borrowing explains the increase in cash.** The café as a whole lost $500. Its statements do not tell us how much delivery contributed to that result.

### What would you ask the owner for?

I’d compare the extra sales from delivery with the extra food, packaging, labor and delivery costs. I’d also check how many delivery orders replaced orders that customers would have picked up.

</details>

## Common mistakes

- **Treating the depreciation add-back as cash received.** The adjustment removes a noncash expense from the starting profit figure. No one paid the shop that amount.
- **Adding the March and June cash balances.** Each is a balance on one date. Subtract the earlier balance from the later balance to find the change.
- **Treating a decline in profit as a loss.** Check whether net income itself fell below zero.
- **Counting a loan as sales revenue.** Borrowing increases both cash and the amount owed.
- **Subtracting a negative cash flow twice.** Add the signed amounts exactly as shown.

## Check your understanding

1. Which report would you use to find the amount Lakeside Print still owed on June 30? Which report shows the principal it paid during the quarter?
2. The paper cutter cost $6,000. Why did the equipment line on the balance sheet rise by only $5,000?
3. The shop delivers a completed print order in June. The customer pays in July. The shop records the sale when it delivers the order. Which month includes the revenue? Which month includes the cash receipt?
4. A shop pays a press operator to print customer orders, a receptionist to answer calls, and a bank for interest on a loan. Which of these three costs belongs in Lakeside’s operating expenses?
5. Why does the income statement show $1,000 of depreciation expense while the balance sheet shows $6,000 of accumulated depreciation?
6. Why did the $100 cutter deduction save $21 in tax even though the effective tax rate was 20%?
7. Why did the long-term portion of Lakeside’s loan disappear by June 30 even though the shop still owed $4,000?
8. A store begins August with $4,800 in cash and ends with $4,100. Before calculating, did the store receive more cash than it paid, or pay more than it received? What was the net change?
9. A store reports $2,400 of net income and $300 of depreciation. Inventory rises by $500 and accounts payable to suppliers rise by $200. All other operating adjustments are zero. How much cash did operations generate? Why does the increase in payables matter?

<details>
<summary>Compare your reasoning</summary>

1. The June 30 balance sheet shows the remaining loan balance.<br>The statement of cash flows shows the principal paid under financing activities.
2. The cutter added $6,000 to equipment.<br>Depreciation for all the equipment reduced its book value by $1,000 during the quarter.
3. The income statement includes the sale in June, when the shop delivered the order.<br>The statement of cash flows includes the customer’s payment in July, when the cash arrived.
4. The receptionist’s wages are an operating expense.<br>The press operator’s wages go into the cost of the orders sold.<br>The bank interest appears below operating income.
5. The $1,000 expense covers the three months ended June 30.<br>The $6,000 balance includes the previous $5,000 plus this quarter’s $1,000.
6. The deduction reduced taxable income by $100, saving $100 · 0.21 =&nbsp;$21 because the credit stayed fixed.<br>The 20% effective rate compares total income tax expense with pretax income.
7. All four remaining installments were due within one year of June 30.<br>The entire $4,000 was a current liability.
8. The beginning balance was higher, so the store paid more than it received.<br>Net change in cash = $4,100 − $4,800 =&nbsp;−$700.
9. Cash from operations = $2,400 + $300 − $500 + $200 =&nbsp;**$2,400**.<br>The store still owes suppliers $200 more than it owed at the start. Adding $200 accounts for the payment it has yet to make.

</details>

## Chapter Summary

Read the dates first. The income statement reports profit for a period. The balance sheet shows assets, liabilities, and equity on a date. The statement of cash flows explains the change between two cash balances. With the indirect method, start with net income and adjust for noncash items and timing differences to find cash from operations. Lakeside generated cash from operations, then spent more than it generated on the cutter and loan principal.

The quarterly totals still leave one question open. How much paper should the shop keep on hand for a typical day or a busy one? In Chapter 14, you’ll use daily records to study how demand varies.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Rising Sales</h3>
<p>April net sales, COGS and operating expenses were $20,000, $12,000 and $5,000. May amounts in the same order were $23,000, $14,500 and $6,000. There were no other items.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Find gross profit for each month.</li>
<li><strong class="exercise-number">1-2.</strong> Find each month’s operating profit.</li>
<li><strong class="exercise-number">1-3.</strong> Explain why the $3,000 sales increase failed to raise operating profit.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Year-End Snapshot</h3>
<p>On December 31 a firm has $9,000 cash, $6,000 receivables due next month and $25,000 equipment at book value. It owes suppliers $7,000 next month and has an $18,000 loan due entirely in three years.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Identify total current assets and current liabilities.</li>
<li><strong class="exercise-number">2-2.</strong> Find total assets and equity.</li>
<li><strong class="exercise-number">2-3.</strong> A report calls the $15,000 equity cash available today. Explain the error.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Collections Lag</h3>
<p>A shop reports $7,000 net income, including $900 depreciation expense. Receivables rose $1,600. There are no other adjustments to operating cash flow.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Why add back depreciation?</li>
<li><strong class="exercise-number">3-2.</strong> How does the change in receivables affect the calculation?</li>
<li><strong class="exercise-number">3-3.</strong> Find operating cash flow and explain its difference from income.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Cash Reconciliation</h3>
<p>Beginning cash is $8,000. Operations generate $5,500. The shop pays $6,000 cash for equipment and repays $1,200 of loan principal. No other cash moves.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> Classify the two payments.</li>
<li><strong class="exercise-number">4-2.</strong> Find the net change and ending cash.</li>
<li><strong class="exercise-number">4-3.</strong> A manager says falling cash proves operations used cash. How would you respond?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — New Printer</h3>
<p>On January 1 a shop pays $4,800 cash for a printer and puts it into service. It uses straight-line depreciation over four years with zero salvage value. Ignore tax and all other transactions.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> What changes on the balance sheet immediately?</li>
<li><strong class="exercise-number">5-2.</strong> What expense appears for January and what is the month-end book value?</li>
<li><strong class="exercise-number">5-3.</strong> Trace the purchase and depreciation on January’s cash flow statement using the indirect method.</li>
</ol>
</section>

[View Chapter 13 Exercise Solutions in Appendix A](appendix-a.html#chapter-13)

## Additional Resources

- <a href="https://www.sec.gov/newsroom/speeches-statements/munter-statement-cash-flows-120423" target="_blank" rel="noopener noreferrer">U.S. Securities and Exchange Commission — The Statement of Cash Flows: Improving the Quality of Cash Flow Information Provided to Investors<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://openstax.org/books/principles-finance/pages/4-1-cash-versus-accrual-accounting" target="_blank" rel="noopener noreferrer">OpenStax — Cash versus accrual accounting<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://openstax.org/books/principles-financial-accounting/pages/16-3-prepare-the-statement-of-cash-flows-using-the-indirect-method" target="_blank" rel="noopener noreferrer">OpenStax — How changes in operating accounts affect cash flow<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://www.irs.gov/publications/p946" target="_blank" rel="noopener noreferrer">IRS — Publication 946, How to Depreciate Property<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures" target="_blank" rel="noopener noreferrer">SEC — EBIT and operating income, Section 103<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://www.apple.com/newsroom/pdfs/fy2025-q3/FY25_Q3_Consolidated_Financial_Statements.pdf" target="_blank" rel="noopener noreferrer">Apple Inc. — Third-quarter 2025 financial statements (PDF)<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://www.irs.gov/instructions/i1120" target="_blank" rel="noopener noreferrer">IRS — Form 1120 instructions, Schedule J tax computation and credits<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://www.sec.gov/files/income-statement-building-blocks.pdf" target="_blank" rel="noopener noreferrer">U.S. Securities and Exchange Commission — What is an income statement? (PDF)<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://www.sec.gov/files/balancesheet-building-blocks.pdf" target="_blank" rel="noopener noreferrer">U.S. Securities and Exchange Commission — What is a balance sheet? (PDF)<span class="sr-only"> (opens in a new tab)</span></a>
- <a href="https://www.sec.gov/files/cash-flow-statement-bblocks.pdf" target="_blank" rel="noopener noreferrer">U.S. Securities and Exchange Commission — What is a statement of cash flows? (PDF)<span class="sr-only"> (opens in a new tab)</span></a>

<!-- book-navigation:start -->

---

[Previous](part-iv.md) · [Table of Contents](README.md) · [Next](chapter-14.md)

<!-- book-navigation:end -->
