# Chapter 11 — Loans and Mortgages

Imagine you’re thinking about buying your first home. You’ve saved enough to pay part of the price up front as a **down payment**. How will you cover the rest? One option is to borrow the remaining amount from a bank or credit union. With a **mortgage**, your home serves as **collateral**, the property you pledge to secure the loan. You borrow the money at closing and repay it in monthly **installments**. Part of each payment covers interest, and the rest reduces the amount you owe.

The down payment is only part of the cash you need up front. You also need to budget for **closing costs**, the costs of completing the purchase and the loan. Examples include appraisal fees, title insurance premiums, prepaid homeowners insurance, and prepaid interest.

Before choosing a mortgage, shop around. Ask two or three lenders for a Loan Estimate for the same loan amount, loan type, and term. Compare their interest rates and lender fees side by side. Now suppose two lenders offer to lend you the same amount for that home. One quotes a lower monthly payment. It might fit your budget better, but how many payments will you make, and how much interest will you pay by the time you pay off the loan?

**Note:** With an **unsecured loan**, you borrow without pledging property as collateral. A typical credit card is unsecured. It also offers **revolving credit**, which means you can use the available credit again as you pay down the balance.

## What you will learn

- Find the down payment, cash needed at closing, and mortgage principal for a home purchase.
- Calculate the principal-and-interest payment on a fixed-rate, fully amortizing loan.
- Read a short amortization schedule and compare a lower monthly payment with total interest over the term.

<p id="chapter-workbook"><a href="assets/data/Ch11-Workbook.xlsx" download="Ch11-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 11 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## Before you begin

Chapter 10 valued a stream of equal month-end payments. For a loan, the borrower receives money today and makes the payments later. A home mortgage and a loan for business equipment can use the same mathematics. The starting loan has a fixed rate, monthly interest and regular month-end payments. Hands-On Practice then changes the payment timing or adds extra principal. In the home purchase example, the buyer pays closing costs out of pocket. The mortgage payment calculated here covers principal and interest. Property taxes, insurance, and other housing costs require separate budget entries.

## 11.1 Cash at Closing and the Loan Amount

How much of the home price does the buyer need to borrow? The **down payment** is the part of the price the buyer pays up front with their own money. In this example, the buyer pays closing costs separately and borrows the rest of the home price. Subtract the down payment from the purchase price to find the **original loan principal**. Interest is calculated on the principal still owed.

<section class="scenario" id="scenario-home-purchase" aria-labelledby="scenario-home-purchase-title">
<p class="scenario-title" id="scenario-home-purchase-title">Scenario · Separate cash at closing from the loan</p>

A buyer agrees to pay $250,000 for a home with 5% down. The lender’s Loan Estimate lists $7,500 in total closing costs, which the buyer plans to pay out of pocket. Assume the buyer has made no advance deposit and will receive no credits. How much cash should the buyer have ready for closing, and how much will the buyer borrow?

</section>

Start with the down payment. To find the cash needed at closing, add the closing costs to that down payment. To find the mortgage principal, subtract the down payment from the home price. The closing costs are paid separately.

<!-- problem-solving: home-purchase -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Purchase price (<var>C</var>) = $250,000</div>
<div>Down-payment rate (<var>d</var>) = 5% of the purchase price</div>
<div>Estimated closing costs paid out of pocket (<var>K</var>) = $7,500</div></div>
<p class="variable-definitions step-result">Let <var>D</var> be the down payment, in dollars.<br>
Let <var>A</var> be the total cash the buyer needs at closing, in dollars.<br>
Let <var>P</var> be the original loan principal, in dollars.</p></li>
<li><strong>Model.</strong>
<p class="model-equation step-result">Down payment (<var>D</var>) = <var>C</var> · <var>d</var><br>
<var>A</var> = <var>D</var> + <var>K</var><br>
<var>P</var> = <var>C</var> − <var>D</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>D</var></span><span>=</span><span>$250,000 · 0.05 = $12,500</span></div>
<div class="equation-row"><span><var>A</var></span><span>=</span><span>$12,500 + $7,500 = $20,000</span></div>
<div class="equation-row step-result"><span><var>P</var></span><span>=</span><span>$250,000 − $12,500 = $237,500</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The buyer should have $20,000 ready for closing. Of that cash, $12,500 goes toward the home price and $7,500 covers estimated closing costs. The buyer borrows the remaining $237,500 of the home price.</li></ul></li>
</ol>

## 11.2 Fixed Monthly Loan Payments

In Section 11.1, the buyer borrowed $237,500. What happens when the buyer makes the first monthly payment? Part of the payment covers the month’s interest. The rest repays part of the original loan, so next month the buyer owes a little less. Paying down the principal this way over a series of payments is called **amortization**. A **fully amortizing loan** has payments sized so that the balance reaches $0 immediately after the last scheduled payment.

Think back to Maya’s withdrawals in Section 10.3. Maya starts with money she owns and takes out the same amount at each month-end. After her last withdrawal, her savings balance is $0. The homebuyer starts with money owed and pays the lender at each month-end. After the last payment, the debt balance is $0. Both streams of equal month-end payments are **ordinary annuities**.

The closest match is the retirement example in which Maya’s remaining savings earn a return. Each month, the return increases her balance before she withdraws money. For the mortgage, interest increases the amount owed before the buyer makes a payment. The calculation follows the same steps in both cases. Here the starting balance is $237,500. What equal monthly payment will bring the debt down to $0 by the end of the loan term?

<section class="scenario" id="scenario-mortgage-payment" aria-labelledby="scenario-mortgage-payment-title">
<p class="scenario-title" id="scenario-mortgage-payment-title">Scenario · Price the 30-year offer</p>

The lender offers a $237,500 mortgage at a fixed nominal annual interest rate of 6%, with monthly payments for 30 years. What is the monthly principal-and-interest payment?

</section>

The first payment comes one month after the lender advances the money. Each year has 12 monthly payments and 12 monthly interest calculations. Divide the annual rate by 12 to get the rate per month, and multiply the years by 12 to count the payments.

<!-- problem-solving: mortgage-payment -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Principal (<var>P</var>) = $237,500</div>
<div>Monthly rate (<var>r</var>) = <math displaystyle="true"><mfrac><mrow><mn>6</mn><mo>%</mo></mrow><mrow><mn>12</mn></mrow></mfrac></math> = 0.5% per month</div>
<div>Payment count (<var>n</var>) = 30 years · 12 payments per year = 360 payments</div></div>
<p class="variable-definitions step-result">Let <var>M</var> be the monthly principal-and-interest payment, in dollars. The loan principal <var>P</var> is the present value of those payments.</p></li>
<li><strong>Model.</strong>
<p>Each dollar of monthly payment supports a certain amount of principal today. Multiply the monthly payment by the present value factor to get the principal. To find the payment, divide the known principal by that same factor.</p>
<p class="model-equation step-result"><var>P</var> = <var>M</var> · <math displaystyle="true"><mfrac><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mrow><mo>−</mo><mi>n</mi></mrow></msup></mrow><mrow><mi>r</mi></mrow></mfrac></math><br>
<var>M</var> = <var>P</var> · <math displaystyle="true"><mfrac><mrow><mi>r</mi></mrow><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mrow><mo>−</mo><mi>n</mi></mrow></msup></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>M</var></span><span>=</span><span>237,500 · <math displaystyle="true"><mfrac><mrow><mn>0.005</mn></mrow><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1.005</mn><mo>)</mo></mrow><mrow><mo>−</mo><mn>360</mn></mrow></msup></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>M</var></span><span>≈</span><span>1,423.93</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Budget $1,423.93 per month for principal and interest on the 30-year offer. With 5% down on a conventional mortgage, the lender may also require private mortgage insurance (PMI). Budget separately for any PMI premium.</li></ul></li>
</ol>

**How much should the buyer budget each month?** Suppose this home has an annual property tax bill of $4,800 and the homeowners association (HOA) charges $175 per month. Start by converting the annual tax to a monthly amount, then add the costs that are already monthly.

<p>Monthly property tax = <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>4,800</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> = $400</p>
<p>Principal, interest, and property tax = $1,423.93 + $400 = $1,823.93</p>
<p>Monthly subtotal including HOA dues = $1,823.93 + $175 = <strong>$1,998.93</strong></p>

The buyer still needs to budget for homeowners insurance and any PMI. If the lender collects property tax through escrow, the $400 is already included in the amount sent to the lender. If the buyer pays the tax directly, set that money aside each month. The $175 goes to the HOA. Only the $1,423.93 principal-and-interest payment enters the loan schedule below.

## 11.3 The Amortization Schedule

The $1,423.93 from Section 11.2 is the monthly payment toward principal and interest. How much less will the buyer owe after making that payment? An **amortization schedule** tracks the loan balance one payment at a time. Interest is calculated on the balance owed at the start of the month. The rest of the payment reduces principal. Carry the closing balance into the next row.

<section class="scenario" id="scenario-first-mortgage-payment" aria-labelledby="scenario-first-mortgage-payment-title">
<p class="scenario-title" id="scenario-first-mortgage-payment-title">Scenario · Read the first mortgage statement</p>

The buyer begins month 1 owing $237,500. The loan charges 0.5% per month, and the monthly payment is $1,423.93. How much of the first payment reduces principal, and what balance remains?

</section>

For a statement-style schedule, round each month’s interest to cents. The actual final payment can differ slightly from the regular payment because payments are made in cents.

<!-- problem-solving: first-mortgage-payment -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Opening balance (<var>B</var>) = $237,500</div>
<div>Monthly rate (<var>r</var>) = 0.5% per month</div>
<div>Payment (<var>M</var>) = $1,423.93</div></div>
<p class="variable-definitions step-result">Let <var>I</var> be this month’s interest, in dollars.<br>
Let <var>Q</var> be principal repaid this month, in dollars.<br>
Let <var>E</var> be the closing balance, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>B</var> · <var>r</var> = interest due for the month</div>
<div><var>M</var> − <var>I</var> = payment available to reduce principal</div></div>
<p class="model-equation step-result"><var>I</var> = <var>B</var> · <var>r</var><br>
<var>Q</var> = <var>M</var> − <var>I</var><br>
<var>E</var> = <var>B</var> − <var>Q</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>I</var></span><span>=</span><span>$237,500 · 0.005 = $1,187.50</span></div>
<div class="equation-row"><span><var>Q</var></span><span>=</span><span>$1,423.93 − $1,187.50 = $236.43</span></div>
<div class="equation-row step-result"><span><var>E</var></span><span>=</span><span>$237,500 − $236.43 = $237,263.57</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The first payment reduces the debt by $236.43. The remaining $237,263.57 becomes the opening balance for month 2.</li></ul></li>
</ol>

| Month | Opening balance | Payment | Interest | Principal repaid | Closing balance |
|:---:|---:|---:|---:|---:|---:|
| 1 | $237,500.00 | $1,423.93 | $1,187.50 | $236.43 | $237,263.57 |
| 2 | $237,263.57 | $1,423.93 | $1,186.32 | $237.61 | $237,025.96 |
| 3 | $237,025.96 | $1,423.93 | $1,185.13 | $238.80 | $236,787.16 |

Month 1 ends at $237,263.57. Carry that exact amount into Month 2. At 0.5%, the new interest charge rounds to $1,186.32, leaving $237.61 of the $1,423.93 payment to reduce principal. With the same payment, $1.18 more goes toward principal in Month 2.

### Amortization schedules in Excel

<a href="assets/data/mortgage-schedules.xlsx" download>Download the mortgage schedules (Excel)</a>. The **Compare** sheet starts with the terms of this mortgage. Leave the inputs unchanged for the first comparison. On **Monthly**, row 11 is Month 1. Select each cell to see its formula.

| Month 1 calculation | Amount |
| --- | ---: |
| **C11** · Opening balance<br>`=$D$8` | $237,500.00 |
| **E11** · Interest on the opening balance<br>`=ROUND(C11*$D$6,2)` | $1,187.50 |
| **D11** · Payment for a regular month<br>Use the scheduled amount in D5. | $1,423.93 |
| **F11** · Payment less interest<br>`=ROUND(D11-E11,2)` | $236.43 |
| **G11** · Opening balance less principal paid<br>`=ROUND(C11-F11,2)` | $237,263.57 |

In C12, `=G11` brings the closing balance forward. Follow the same steps across rows 12 and 13 to verify Months 2 and 3 against the table above. The dollar signs in `$D$6` keep the rate fixed as the formula moves down. The payment formula limits the payment to the amount owed and clears any remaining cents at maturity.

In the first payment, $1,187.50 goes to interest and $236.43 reduces the principal. How does that split change over 30 years? Follow the two lines in {{figure:payment-portions}}. Each point gives the dollar amount paid that month.

<!-- figure: payment-portions | Principal and interest in each of the 360 monthly payments on the $237,500 mortgage. -->

![The solid line for principal repaid rises and the dashed line for interest paid falls. Principal first exceeds interest in Month 223.](assets/img/chapter-11/payment-portions.svg)

<!-- /figure -->

The interest line falls because each month’s 0.5% rate applies to a smaller opening balance. With the regular payment fixed at $1,423.93, every dollar less in interest leaves another dollar to repay principal. In **Month 223**, principal first exceeds interest. In that payment, **$715.43** reduces the debt and **$708.50** pays interest.

## Hands-On Practice

The buyer has a second offer. Compare the monthly outlay and the cost over the life of each loan. One answers a budget question and the other measures borrowing cost.

<section class="scenario" id="scenario-mortgage-terms" aria-labelledby="scenario-mortgage-terms-title">
<p class="scenario-title" id="scenario-mortgage-terms-title">Scenario · Compare the 15-year and 30-year offers</p>

Both offers finance $237,500 at a fixed 6% nominal annual rate with monthly payments. In both cases, the buyer pays the same $7,500 in closing costs up front. Offer A runs for 15 years. Offer B runs for 30 years. Which offer requires less cash each month, and by how much? If both loans run to maturity, which costs less in total interest, and by about how much?

</section>

<details>
<summary>Check your solution</summary>

Find each monthly payment with the model from Section 11.2. For the second comparison, multiply each payment by its own payment count. Subtract the borrowed principal once from each total to isolate interest. Use the unrounded calculated payments for these full-term estimates.

<!-- problem-solving: mortgage-terms -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Principal (<var>P</var>) = $237,500 for either loan</div>
<div>Monthly rate (<var>r</var>) = 0.5% for either loan</div>
<div>Payment count (<var>n</var>) = 180 for A or 360 for B</div></div>
<p class="variable-definitions step-result">Let <var>M</var> be the monthly payment for each offer, in dollars.<br>
Let <var>J</var> be estimated total interest for each offer, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>n</var> · <var>M</var> = total estimated payments over one loan term</div>
<div><var>n</var> · <var>M</var> − <var>P</var> = interest paid over that term</div></div>
<p class="model-equation step-result"><var>M</var> = <var>P</var> · <math displaystyle="true"><mfrac><mrow><mi>r</mi></mrow><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mrow><mo>−</mo><mi>n</mi></mrow></msup></mrow></mfrac></math><br>
<var>J</var> = <var>n</var> · <var>M</var> − <var>P</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>M</var> (A)</span><span>=</span><span>237,500 · <math displaystyle="true"><mfrac><mrow><mn>0.005</mn></mrow><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1.005</mn><mo>)</mo></mrow><mrow><mo>−</mo><mn>180</mn></mrow></msup></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>M</var> (A)</span><span>≈</span><span>2,004.16</span></div>
<div class="equation-row"><span><var>M</var> (B)</span><span>=</span><span>237,500 · <math displaystyle="true"><mfrac><mrow><mn>0.005</mn></mrow><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1.005</mn><mo>)</mo></mrow><mrow><mo>−</mo><mn>360</mn></mrow></msup></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>M</var> (B)</span><span>≈</span><span>1,423.93</span></div>
<div class="equation-row"><span>Difference</span><span>≈</span><span>2,004.16 − 1,423.93</span></div>
<div class="equation-row"><span>Difference</span><span>≈</span><span>580.23</span></div>
</div>
<p>The monthly comparison is complete. For the borrowing-cost comparison, use each offer’s full term and the payment stored in your calculator.</p>
<div class="working" style="grid-template-columns:fit-content(36%) max-content minmax(0,1fr)">
<div class="equation-row"><span><var>J</var> (A)</span><span>≈</span><span>180 · 2,004.159966… − 237,500</span></div>
<div class="equation-row"><span><var>J</var> (A)</span><span>≈</span><span>123,248.79</span></div>
<div class="equation-row"><span><var>J</var> (B)</span><span>≈</span><span>360 · 1,423.932497… − 237,500</span></div>
<div class="equation-row"><span><var>J</var> (B)</span><span>≈</span><span>275,115.70</span></div>
<div class="equation-row"><span>Interest saved</span><span>≈</span><span>275,115.70 − 123,248.79</span></div>
<div class="equation-row step-result"><span>Interest saved</span><span>≈</span><span>151,866.91</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Offer B costs about $580.23 less per month. If the buyer can afford Offer A’s higher payment, the shorter term saves about $151,867 in interest over the life of the loan.</li></ul></li>
</ol>

</details>

<section class="scenario" id="scenario-semimonthly" aria-labelledby="scenario-semimonthly-title">
<p class="scenario-title" id="scenario-semimonthly-title">Scenario · Split the 30-year mortgage payment in two</p>

Return to Offer B. The buyer can spend the same $1,423.93 per month on principal and interest. Suppose the servicer offers a fee-free semimonthly schedule and credits each payment immediately. The buyer pays $711.97 halfway through the month and $711.96 at month-end. That makes 24 payments a year. Assume equal half-month intervals and the same effective monthly rate of 0.5% as before.

Use the **Split** sheet in the [mortgage workbook](assets/data/mortgage-schedules.xlsx). Each row covers half a month. Rows 11 and 12 together represent Month 1.

1. How much interest would the buyer save over the life of the loan?
2. How much sooner would the buyer pay it off? Give the difference in months and in years.
3. What would change if the servicer held the first half until month-end and applied both halves together?

</section>

<details>
<summary>Check the semimonthly comparison</summary>

<!-- problem-solving: semimonthly -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Starting principal = $237,500</div>
<div>Monthly interest rate (<var>r</var>) = 0.5%</div>
<div>Midmonth payment = $711.97</div>
<div>Month-end payment = $711.96</div></div>
<p class="step-result">Let <var>h</var> be the interest rate per half-month.</p></li>
<li><strong>Model.</strong>
<p>Two half-month growth factors must produce one monthly growth factor.</p>
<span class="display-equation">(1 + <var>h</var>)² = 1 + <var>r</var></span>
<span class="display-equation"><var>h</var> = √(1 + <var>r</var>) − 1</span>
<p>Use the full rate on the calculator. Follow Section 11.3 for each half-month. Round interest to cents, add it to the opening balance, and subtract the payment. Carry the closing balance into the next row. At payoff, pay just the amount due.</p>
<p class="step-result">Closing balance = opening balance + interest for the interval − payment</p></li>
<li><strong>Solve.</strong>
<span class="display-equation"><var>h</var> = √(1 + 0.005) − 1 ≈ 0.0024968828</span>
<p>At midmonth, interest is $237,500 × <var>h</var> ≈ $593.01. At month-end, calculate interest on the smaller balance.</p>
<div class="working" style="grid-template-columns:fit-content(36%) max-content minmax(0,1fr)">
<div class="equation-row"><span>Midmonth balance</span><span>=</span><span>$237,500 + $593.01 − $711.97</span></div>
<div class="equation-row"><span></span><span>=</span><span>$237,381.04</span></div>
<div class="equation-row"><span>Interest</span><span>=</span><span>$237,381.04 · <var>h</var> ≈ $592.71</span></div>
<div class="equation-row"><span>Month-end balance</span><span>=</span><span>$237,381.04 + $592.71 − $711.96</span></div>
<div class="equation-row"><span></span><span>=</span><span>$237,261.79</span></div>
</div>
<p>In <strong>Split</strong>, 358 months account for 358 · 2 = 716 half-months. Rows 727 and 728 show payments 717 and 718. Together they make up Month 359. The last closing balance is zero.</p>
<p>The split schedule takes 358 full months, then $711.97 and a final $356.62 in Month 359. The original schedule takes 359 regular monthly payments and a final $1,426.78 in Month 360. Both schedules here round each interest charge to cents and adjust the last payment. This accounts for the small difference from the full-precision interest estimate in the preceding exercise.</p>
<div class="working" style="grid-template-columns:fit-content(36%) max-content minmax(0,1fr)">
<div class="equation-row"><span>Monthly interest total</span><span>=</span><span>359 × $1,423.93 + $1,426.78 − $237,500</span></div>
<div class="equation-row"><span></span><span>=</span><span>$275,117.65</span></div>
<div class="equation-row"><span>Split-plan interest total</span><span>=</span><span>358 × $1,423.93 + $711.97 + $356.62 − $237,500</span></div>
<div class="equation-row"><span></span><span>=</span><span>$273,335.53</span></div>
<div class="equation-row"><span>Interest saved</span><span>=</span><span>$275,117.65 − $273,335.53</span></div>
<div class="equation-row"><span></span><span>=</span><span>$1,782.12</span></div>
<div class="equation-row"><span>Time saved</span><span>=</span><span>360 months − 359 months</span></div>
<div class="equation-row step-result"><span></span><span>=</span><span>1 month (<math displaystyle="true"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> of a year)</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">Immediate credit saves $1,782.12 in interest and pays off the mortgage one month earlier. The first half-payment reduces the balance before the second half-month’s interest is calculated. If the servicer holds the first payment and applies the full $1,423.93 on the original due date, the balance follows the original monthly schedule. Interest saved is $0 and time saved is 0 months.</p></li>
</ol>

</details>

<section class="scenario" id="scenario-extra-principal" aria-labelledby="scenario-extra-principal-title">
<p class="scenario-title" id="scenario-extra-principal-title">Scenario · What if the buyer pays an extra $100 each month?</p>

Splitting the monthly payment in two shortened the 30-year mortgage by only one month, even when the servicer credited each half right away. The buyer decides to try a different strategy. What if they keep one payment at the end of each month and put an extra $100 toward principal?

Start again with the original $237,500 loan at 0.5% per month. Beginning in Month 1, the buyer adds $100 to the regular $1,423.93 payment. In which month will the balance reach zero? Compared with the original 30-year monthly schedule, how much time and how much interest will the buyer save?

Set **Compare!C15** to $100. Each row on **Extra** covers a full month. Locate the first zero closing balance in column G, then compare total interest on **Compare**.

</section>

<details>
<summary>Check the extra-payment strategy</summary>

First find the new monthly payment.

<p>New monthly payment = $1,423.93 + $100 = <strong>$1,523.93</strong></p>

Month 1 interest is still $1,187.50 because the opening balance is the same. The larger payment reduces principal by $1,523.93 − $1,187.50 = $336.43. Carry the new closing balance into Month 2 and repeat the calculation from Section 11.3, rounding each month’s interest to cents.

| Month | Opening balance | Interest | Payment | Closing balance |
|:---:|---:|---:|---:|---:|
| 1 | $237,500.00 | $1,187.50 | $1,523.93 | $237,163.57 |
| 2 | $237,163.57 | $1,185.82 | $1,523.93 | $236,825.46 |
| ⋮ | ⋮ | ⋮ | ⋮ | ⋮ |
| 302 | $2,853.83 | $14.27 | $1,523.93 | $1,344.17 |
| 303 | $1,344.17 | $6.72 | $1,350.89 | $0.00 |

In **Extra**, row 313 shows the first zero closing balance. The first 10 rows contain setup information, so the payoff month is 313 − 10 = **303**. The last payment is $1,344.17 of principal plus $6.72 of interest, or **$1,350.89**.

<p>Time saved = 360 months − 303 months = <strong>57 months (4 years and 9 months)</strong></p>

To find the dollar savings, add the payments under each schedule and subtract the $237,500 borrowed. Use the actual final payment in each case.

<p>Original plan interest = 359 × $1,423.93 + $1,426.78 − $237,500 = $275,117.65</p>
<p>Extra-payment plan interest = 302 × $1,523.93 + $1,350.89 − $237,500 = $224,077.75</p>
<p>Interest saved = $275,117.65 − $224,077.75 = <strong>$51,039.90</strong></p>

By paying an extra $100 toward principal each month, the buyer pays off the mortgage **4 years and 9 months earlier** and saves **$51,039.90 in interest**.

</details>

## Common mistakes

- **Using the full property price in the payment formula.** Deduct the down payment before calculating the loan payment.
- **Subtracting the entire payment from the balance.** Only the principal portion reduces the debt.
- **Comparing monthly payments alone.** Record the number of payments and the total interest for each offer.

## Check your understanding

1. A business buys a $30,000 cutter with a $6,000 down payment and no fees. What amount enters the loan formula?
2. On a fixed-rate mortgage with equal monthly payments, why does more of each payment go toward principal as the balance falls?
3. A lender quotes a monthly payment for principal and interest. What other costs should the buyer include in a housing budget?

<details>
<summary>Compare your reasoning</summary>

1. The principal is $30,000 − $6,000 = $24,000.
2. Each month starts with a lower balance, so less interest is due.<br>The rest of the fixed payment reduces principal.
3. Add applicable property taxes, insurance, association dues, maintenance, and other housing costs. Check which costs the lender already collects with the payment.

</details>

## Chapter Summary

Separate the cash paid up front, the principal borrowed, and the interest paid over time. Use the original loan principal, interest rate, and term to calculate the monthly payment. The unpaid balance determines each month’s interest. Compare both affordability per month and cost over the intended term. Chapter 12 looks at income and changes in value from the investor’s side.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Closing Day</h3>
<p>A home costs $240,000. The buyer puts 15% down and pays $5,400 closing costs in cash. There are no deposits or credits. Savings total $40,000.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Find the down payment.</li>
<li><strong class="exercise-number">1-2.</strong> How much will the buyer borrow?</li>
<li><strong class="exercise-number">1-3.</strong> Can the buyer close with these savings? Explain.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Payment Estimate</h3>
<p>A $100,000 fixed-rate mortgage charges 6% annually over 30 years with monthly payments. The buyer budgets $620 for principal and interest alone.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Identify the monthly rate and payment count.</li>
<li><strong class="exercise-number">2-2.</strong> Calculate monthly principal and interest.</li>
<li><strong class="exercise-number">2-3.</strong> Does the payment fit? What does the comparison leave out?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — First Installment</h3>
<p>A loan begins at $18,000 with monthly interest of 0.5%. The first payment is $550.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> How much interest accrues in month one?</li>
<li><strong class="exercise-number">3-2.</strong> How much principal is repaid and what balance remains?</li>
<li><strong class="exercise-number">3-3.</strong> A borrower expects a $17,450 balance. Explain the discrepancy.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Schedule Check</h3>
<p>A loan has two consecutive opening balances of $12,000 and $11,660. The monthly payment is $400 and the monthly rate is 0.5%.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> Verify the second opening balance.</li>
<li><strong class="exercise-number">4-2.</strong> Find interest and principal in payment two.</li>
<li><strong class="exercise-number">4-3.</strong> How can the payment stay fixed while principal repayment rises?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Two Loan Terms</h3>
<p>For the same $100,000 principal, a lender quotes 180 payments of $843.86 or 360 payments of $599.55. Use the quoted amounts throughout and ignore fees.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Which fits a monthly limit of $800?</li>
<li><strong class="exercise-number">5-2.</strong> Estimate total interest on each loan.</li>
<li><strong class="exercise-number">5-3.</strong> If the limit rises to $850, which minimizes total interest? Quantify the saving.</li>
</ol>
</section>

[View Chapter 11 Exercise Solutions in Appendix A](appendix-a.html#chapter-11)

## Additional Resources

- [CFPB — Request and review multiple Loan Estimates](https://www.consumerfinance.gov/owning-a-home/compare/request-and-review-multiple-loan-estimates/)
- [CFPB — Closing Disclosure explainer, including the partial payments policy](https://www.consumerfinance.gov/owning-a-home/closing-disclosure/)
- [OpenStax — The basics of loans](https://openstax.org/books/contemporary-mathematics/pages/6-8-the-basics-of-loans)

<!-- book-navigation:start -->

---

[Previous](chapter-10.md) · [Table of Contents](README.md) · [Next](chapter-12.md)

<!-- book-navigation:end -->
