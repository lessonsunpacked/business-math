# Chapter 9 — Time Value of Money

A bakery plans to replace its oven in three years. If the owner sets money aside today and it earns interest, the deposit can be smaller than the future purchase price. You’ll connect those two amounts by tracking when interest is earned.

## What you will learn

- Identify the present and future values of one sum over a selected period.
- Calculate the interest and maturity payout on a one-year CD.
- Match a compound rate to its compounding period and find the future value of one deposit.
- Work backward from a future cost to the amount needed today.

## Before you begin

Chapter 2 introduced percent as a rate per hundred. Chapter 3 used equations to solve for an unknown. In this chapter, follow one lump sum at a time. Assume the quoted rates stay fixed and the accounts have no fees or taxes.

<p id="chapter-workbook"><a href="assets/data/Ch09-Workbook.xlsx" download="Ch09-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 9 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## 9.1 Present and Future Value on a Timeline

**Present value (PV)** is the value of a sum of money at the beginning of the chosen period. **Future value (FV)** is what that same sum is worth at the end of the period after interest is applied. A subscript marks the date on the timeline. On a timeline measured in years, <var>PV</var><sub>2</sub> means a starting value at Year 2. On a monthly timeline, the same subscript marks Month 2.

**Compounding** moves a sum forward in time. At the end of each **compounding period**, interest is added to the balance and begins earning interest itself. **Discounting** works backward from a future sum to find its equivalent value on an earlier date. Each **discounting period** covers the same length of time as one compounding period. For example, with annual compounding, each step backward covers one year.

The timeline below follows the bakery’s $8,000 deposit for five years at 4% interest compounded annually. The timeline shows two consecutive periods. The first bar covers the first two years, from Year 0 to the end of Year 2. The second covers the next three years, from the end of Year 2 to the end of Year 5.

<!-- figure: bakery-savings-timeline | Both periods share the same Year 2 balance. Follow a bar forward to compound or backward to discount. -->

![Two bars share a year axis. Case 1 runs from Year 0 (PV $8,000) to Year 2 (FV $8,652.80). Case 2 runs from Year 2 (PV $8,652.80) to Year 5 (FV $9,733.22).](assets/img/chapter-09/bakery-savings-timeline.svg)

<!-- /figure -->

**Case 1 · From Year 0 to the end of Year 2.** The bakery starts with <var>PV</var><sub>0</sub> = $8,000. Each year the account retains 100% of the opening balance and earns another 4%. Multiply by 1 + 0.04 = **1.04** for each year.

<span class="display-equation">Year 1 balance = $8,000 · 1.04 = **$8,320**</span>

<span class="display-equation"><var>FV</var><sub>2</sub> = $8,320 · 1.04 = **$8,652.80**</span>

**Case 2 · From the end of Year 2 to the end of Year 5.** The $8,652.80 becomes the starting value, <var>PV</var><sub>2</sub>. There are 5 − 2 = 3 more years of growth.

<span class="display-equation"><var>FV</var><sub>5</sub> = $8,652.80 · (1.04)³ ≈ **$9,733.22**</span>

You can also read the second bar backward. If you know the Year 5 balance of $9,733.22 and want its value at Year 2, discount it for three years. Dividing by 1.04 three times brings you back to $8,652.80.

PV and FV describe a balance’s role in the period you choose. The $8,652.80 at the end of Year 2 is the FV when you look at the first two years and the PV when you look at the next three. The balance is the same. What changes is the period you are considering.

## 9.2 Simple Interest on a One-Year CD

The bakery has $8,000 set aside for next year’s flour order. The owner is considering a one-year **certificate of deposit (CD)**. Its **maturity date** is the date the agreed term ends. This CD pays **simple interest**, calculated on the original deposit, or **principal**.

<section class="scenario" id="scenario-flour-reserve" aria-labelledby="scenario-flour-reserve-title">
<p class="scenario-title" id="scenario-flour-reserve-title">Scenario · Keep the flour reserve in a CD for one year</p>

The bakery deposits $8,000 in a one-year CD at 4% simple interest. Under this CD’s terms, the bank calculates and pays the interest once, at the end of Month 12. If the bakery closes the CD early, it gets its $8,000 back and forfeits all accrued interest. How much will it receive if it leaves the deposit in place for the full year?

</section>

Calculate the interest for one full year, then add it to the deposit to find the payout at maturity.

<!-- problem-solving: flour-reserve -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Principal (<var>PV</var><sub>0</sub>) = $8,000</div>
<div>Annual simple interest rate (<var>R</var>) = 4% per year</div>
<div>Time (<var>t</var>) = 1 year</div></div>
<p class="variable-definitions step-result">Let <var>I</var> be interest earned, in dollars.<br>
Let <var>FV</var><sub>1</sub> be the balance at the end of Year 1, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>PV</var><sub>0</sub> · <var>R</var> = interest for one full year</div>
<div><var>PV</var><sub>0</sub> · <var>R</var> · <var>t</var> = interest for the stated term</div></div>
<p class="model-equation step-result"><var>I</var> = <var>PV</var><sub>0</sub> · <var>R</var> · <var>t</var><br>
<var>FV</var><sub>1</sub> = <var>PV</var><sub>0</sub> + <var>I</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>I</var></span><span>=</span><span>8,000 · 0.04 · 1 = 320</span></div>
<div class="equation-row step-result"><span><var>FV</var><sub>1</sub></span><span>=</span><span>8,000 + 320 = 8,320</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">At maturity the bakery receives $8,320, including $320 in interest. Closing this CD before maturity would return only the $8,000 principal.</li></ul></li>
</ol>

<table class="amounts">
<caption style="text-align:left;font-weight:700;padding:0.5em 0">One-year CD payout at maturity</caption>
<thead><tr><th scope="col" style="background-color:#faead6;color:#643c15">CD term</th><th scope="col" style="background-color:#faead6;color:#643c15">Original deposit</th><th scope="col" style="background-color:#faead6;color:#643c15">Simple interest (4%)</th><th scope="col" style="background-color:#faead6;color:#643c15">Maturity payout</th></tr></thead>
<tbody>
<tr><th scope="row">1 year</th><td>$8,000.00</td><td>$320.00</td><td>$8,320.00</td></tr>
</tbody>
</table>

## 9.3 Compound Interest in a Savings Account

The bakery can leave its $8,000 in a savings account for the same 12 months. To read a **nominal annual rate** quote, find how many times interest compounds in one year. Divide the annual rate by that number to get the rate for one compounding period.

**4% per year, compounded monthly**

- The bank calculates and credits interest once every month, or **12 times per year**.
- <span class="display-equation">**Monthly rate** = <math displaystyle="true"><mfrac><mrow><mn>4</mn><mo>%</mo></mrow><mrow><mn>12</mn></mrow></mfrac></math> ≈ 0.3333%</span>
- **Month 1 interest**
  <span class="display-equation">$8,000.00 · (<math displaystyle="true"><mfrac><mrow><mn>0.04</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>) ≈ $26.67</span>
- Month 1 closing balance = $8,000.00 + $26.67 = $8,026.67. This is the opening principal for Month 2.
- **Month 2 interest**
  <span class="display-equation">$8,026.67 · (<math displaystyle="true"><mfrac><mrow><mn>0.04</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>) ≈ $26.76</span>
- Month 2 closing balance = $8,026.67 + $26.76 = $8,053.43.

<!-- figure: monthly-interest-timeline | Month 1’s closing balance (FV₁) becomes Month 2’s opening balance (PV₁) at the same point on the timeline. The bank applies the same monthly rate to the larger principal. -->

![Month 1 begins at $8,000.00 and earns $26.67. Its closing balance of $8,026.67 opens Month 2, which earns $26.76 and closes at $8,053.43.](assets/img/chapter-09/monthly-interest-timeline.svg)

<!-- /figure -->

**What if the bank compounds quarterly?**

Keep the same $8,000 deposit and one-year term. This time, the bank quotes 4% per year, compounded quarterly.

- The bank calculates and credits interest once every three months, or **4 times per year**.
- <span class="display-equation">**Quarterly rate** = <math displaystyle="true"><mfrac><mrow><mn>4</mn><mo>%</mo></mrow><mrow><mn>4</mn></mrow></mfrac></math> = 1% per quarter</span>
- Quarter 1 interest = $8,000 · 0.01 = $80.
- Quarter 2 begins with $8,080. This is the new principal, so the next interest credit is $80.80.

Count time in the same units as the rate. For example, three years at 1% per quarter gives 3 · 4 = 12 quarters. If the quote already gives the rate per quarter, use it directly.

<!-- figure: quarterly-interest-timeline | Each bar spans three months. At its right endpoint, the bank adds that quarter’s interest to the balance. -->

![A deposit of $8,000 grows to $8,080.00 at Month 3, $8,160.80 at Month 6, $8,242.41 at Month 9, and $8,324.83 at Month 12.](assets/img/chapter-09/quarterly-interest-timeline.svg)

<!-- /figure -->

**Compare the three accounts over one year**

Read across each row to see which accounts receive interest that month. The CD uses the original $8,000 all year, and the quarterly column shows the balance used for each quarter. A dash means no interest is credited that month. Each credit is rounded to the nearest cent.

<table class="amounts monthly">
<caption style="text-align:left;font-weight:700;padding:0.5em 0">Interest credited each month on an initial $8,000 at 4% per year</caption>
<thead><tr><th scope="col" style="background-color:#edf4fa;color:#173a53">Month</th><th scope="col" style="background-color:#faead6;color:#173a53">Simple interest</th><th scope="col" style="background-color:#e0f1ee;color:#173a53">Monthly interest</th><th scope="col" style="background-color:#eae6f6;color:#173a53">Quarterly interest</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>—</td><td>$26.67</td><td>—</td></tr>
<tr><th scope="row">2</th><td>—</td><td>$26.76</td><td>—</td></tr>
<tr><th scope="row">3</th><td>—</td><td>$26.84</td><td>$80.00 <small>(1% of $8,000.00)</small></td></tr>
<tr><th scope="row">4</th><td>—</td><td>$26.93</td><td>—</td></tr>
<tr><th scope="row">5</th><td>—</td><td>$27.02</td><td>—</td></tr>
<tr><th scope="row">6</th><td>—</td><td>$27.11</td><td>$80.80 <small>(1% of $8,080.00)</small></td></tr>
<tr><th scope="row">7</th><td>—</td><td>$27.20</td><td>—</td></tr>
<tr><th scope="row">8</th><td>—</td><td>$27.30</td><td>—</td></tr>
<tr><th scope="row">9</th><td>—</td><td>$27.39</td><td>$81.61 <small>(1% of $8,160.80)</small></td></tr>
<tr><th scope="row">10</th><td>—</td><td>$27.48</td><td>—</td></tr>
<tr><th scope="row">11</th><td>—</td><td>$27.57</td><td>—</td></tr>
<tr><th scope="row">12</th><td>$320.00</td><td>$27.66</td><td>$82.42 <small>(1% of $8,242.41)</small></td></tr>
</tbody>
<tfoot>
<tr><th scope="row">Total interest</th><td>$320.00</td><td>$325.93</td><td>$324.83</td></tr>
<tr><th scope="row">Balance after one year</th><td>$8,320.00</td><td>$8,325.93</td><td>$8,324.83</td></tr>
</tfoot>
</table>

With simple interest, the bakery receives $320 at maturity. Monthly compounding earns $325.93, or $5.93 more, because each month’s interest starts earning interest the following month.

Quarterly compounding earns $324.83. Monthly compounding earns $1.10 more because the first interest credit begins earning interest after one month instead of three. With the same deposit, positive nominal annual rate, and term, more frequent compounding produces a higher ending balance when interest stays in the account.

<p><strong>How does the formula change with the compounding frequency?</strong></p>

<p>Look at the two timelines. In both accounts, the bank adds interest to the opening balance at the end of each compounding period. The bank does this monthly in the first account and quarterly in the second. Start with a single deposit, <var>PV</var><sub>0</sub>, and let <var>r</var> be the interest rate for one compounding period, expressed as a decimal. Assume the rate stays fixed and all interest remains on deposit.</p>

<p><strong>After one compounding period.</strong> The interest is <var>PV</var><sub>0</sub> · <var>r</var>. Add it to the deposit and factor out <var>PV</var><sub>0</sub>.</p>

<p><var>FV</var><sub>1</sub> = <var>PV</var><sub>0</sub> + <var>PV</var><sub>0</sub> · <var>r</var><br>
<var>FV</var><sub>1</sub> = <var>PV</var><sub>0</sub> · (1 + <var>r</var>)</p>

<p><strong>After two compounding periods.</strong> The second starts with <var>FV</var><sub>1</sub>. Substitute the expression for that opening balance.</p>

<p><var>FV</var><sub>2</sub> = <var>FV</var><sub>1</sub> · (1 + <var>r</var>)<br>
<var>FV</var><sub>2</sub> = <var>PV</var><sub>0</sub> · (1 + <var>r</var>) · (1 + <var>r</var>)<br>
<var>FV</var><sub>2</sub> = <var>PV</var><sub>0</sub> · (1 + <var>r</var>)<sup>2</sup></p>

<p><strong>After three compounding periods.</strong> The balance grows by the same factor once more.</p>

<p><var>FV</var><sub>3</sub> = <var>FV</var><sub>2</sub> · (1 + <var>r</var>)<br>
<var>FV</var><sub>3</sub> = <var>PV</var><sub>0</sub> · (1 + <var>r</var>) · (1 + <var>r</var>) · (1 + <var>r</var>)<br>
<var>FV</var><sub>3</sub> = <var>PV</var><sub>0</sub> · (1 + <var>r</var>)<sup>3</sup></p>

<p>After <var>i</var> compounding periods, the deposit has been multiplied by (1 + <var>r</var>) exactly <var>i</var> times. Write that repeated multiplication as a power. The subscript on <var>FV</var><sub><var>i</var></sub> counts the compounding periods since the deposit.</p>

<p><strong><var>FV</var><sub><var>i</var></sub> = <var>PV</var><sub>0</sub> · (1 + <var>r</var>)<sup><var>i</var></sup></strong></p>

<p>Apply the formula to the same $8,000 deposit for one year. Use the monthly rate with 12 monthly compounding periods and the quarterly rate with 4 quarterly compounding periods.</p>

<p><strong>Monthly compounding</strong><span class="display-equation"><var>FV</var><sub>12</sub> = $8,000 · (1 + <math displaystyle="true"><mfrac><mrow><mn>0.04</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math>)<sup>12</sup> ≈ $8,325.93</span></p>

<p><strong>Quarterly compounding</strong><span class="display-equation"><var>FV</var><sub>4</sub> = $8,000 · (1 + <math displaystyle="true"><mfrac><mrow><mn>0.04</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>)<sup>4</sup> ≈ $8,324.83</span></p>

<p>Both results match the “Balance after one year” row in the table above.</p>

## 9.4 Present Value of a Future Amount

The bakery knows what its new oven will cost in three years. How much should it deposit today to reach that price? Start with the oven price and work backward. Moving a future amount to an earlier date is called **discounting**. Undo compound growth by dividing the target by the same growth factor used to move a deposit forward.

<p><var>PV</var><sub>0</sub> = <math displaystyle="true"><mfrac><mrow><msub><mi>FV</mi><mi>i</mi></msub></mrow><mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mrow><mi>i</mi></mrow></msup></mrow></mfrac></math></p>

<section class="scenario" id="scenario-oven-deposit" aria-labelledby="scenario-oven-deposit-title">
<p class="scenario-title" id="scenario-oven-deposit-title">Scenario · Keep the remaining cash available</p>

The bakery wants exactly $9,000 in three years. For this purchase, it considers an account paying a nominal annual rate of 4% compounded quarterly, or 1% per quarter for 12 quarters. What is the present value of the oven fund, to the nearest cent?

</section>

First find what one dollar grows to over 12 quarters. Dividing the target by that factor tells the owner how much each future dollar costs today.

<!-- problem-solving: oven-deposit -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Future target (<var>FV</var><sub><var>i</var></sub>) = $9,000</div>
<div>Interest rate per discounting period (<var>r</var>) = 1% per quarter</div>
<div>Number of discounting periods (<var>i</var>) = 12 quarters</div></div>
<p class="variable-definitions step-result">Let <var>PV</var><sub>0</sub> be the required present value, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div>(1 + <var>r</var>)<sup><var>i</var></sup> = growth factor from today to the purchase date</div></div>
<p class="model-equation step-result"><var>PV</var><sub>0</sub> = <math displaystyle="true"><mfrac><mrow><msub><mi>FV</mi><mi>i</mi></msub></mrow><mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mrow><mi>i</mi></mrow></msup></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>PV</var><sub>0</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>9,000</mn></mrow><mrow><msup><mrow><mo>(</mo><mn>1.01</mn><mo>)</mo></mrow><mrow><mn>12</mn></mrow></msup></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>PV</var><sub>0</sub></span><span>≈</span><span>7,987.04</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The oven fund has a present value of about $7,987.04. That leaves about $12.96 of the available $8,000 for other uses.</li></ul></li>
</ol>

## Hands-On Practice

<section class="scenario" id="scenario-oven-fund" aria-labelledby="scenario-oven-fund-title">
<p class="scenario-title" id="scenario-oven-fund-title">Scenario · Will the bakery have enough for a new oven?</p>

The bakery expects a new oven to cost **$12,000 at the end of Year 5**. It deposits **$8,000 today** in an account that pays **4% per year, compounded semiannually**. Assume the rate stays fixed and all interest stays in the account.

</section>

1. How much will the bakery have at the end of Year 5? Will that be enough to buy the $12,000 oven?
2. If your answer to Question 1 shows a shortfall, consider a payment the bakery expects to receive **at the end of Year 2**. How much of that payment should the bakery use as an **additional deposit** to reach $12,000 at the end of Year 5?

<details>
<summary>Check your solution</summary>

<!-- problem-solving: oven-fund -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Initial deposit (<var>PV</var><sub>0</sub>) = $8,000 at Year 0</div>
<div>Oven price (<var>C</var>) = $12,000 at the end of Year 5</div>
<div>Nominal annual rate (<var>R</var>) = 4%</div>
<div>Compounding periods per year (<var>p</var>) = 2, one every six months</div></div>
<p class="variable-definitions step-result">Let <var>r</var> be the interest rate per six-month compounding period.</p></li>
<li><strong>Model.</strong>
<p><strong>Will the first deposit pay for the oven?</strong> Find what the first deposit will be worth on the purchase date. Five years at two compounding periods per year gives 10 compounding periods. Call the ending balance <var>FV</var><sub>10</sub>.</p>
<p class="model-equation"><strong><var>FV</var><sub>10</sub> = <var>PV</var><sub>0</sub> · (1 + <var>r</var>)<sup>10</sup></strong></p>
<p>Compare the ending balance with the oven price <var>C</var> on the same date. If the balance covers the price, no additional deposit is needed. Otherwise, subtract the ending balance from the price.</p>
<p class="model-equation">Year 5 shortfall = <var>C</var> − <var>FV</var><sub>10</sub></p>
<p>Let <var>PV</var><sub>4</sub> be the additional deposit at the end of Year 2, the fourth half-year on the timeline. It must grow to the shortfall by the end of Year 5, the tenth half-year. Discount the shortfall over the six half-years between those dates.</p>
<p class="model-equation step-result"><var>PV</var><sub>4</sub> = <math displaystyle="true"><mfrac><mrow><mi>C</mi><mo>−</mo><msub><mi>FV</mi><mn>10</mn></msub></mrow><mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mrow><mn>6</mn></mrow></msup></mrow></mfrac></math></p>
</li>
<li><strong>Solve.</strong>
<p>First find the interest rate for one six-month compounding period.</p>
<div class="working">
<div class="equation-row"><span><var>r</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mi>R</mi></mrow><mrow><mi>p</mi></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>r</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>4</mn><mo>%</mo></mrow><mrow><mn>2</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>r</var></span><span>=</span><span>2% per half-year</span></div>
</div>
<p><strong>1. Will the deposit cover the oven price?</strong> Interest compounds twice each year. Over five years, the first deposit earns interest for 5 · 2 = 10 semiannual compounding periods.</p>

<!-- figure: oven-initial-deposit-timeline | Compare the deposit’s ending balance with the oven price on the same date. -->

![One bar runs from Year 0 to Year 5. The initial deposit is $8,000 and the oven price at the end of Year 5 is $12,000.](assets/img/chapter-09/oven-initial-deposit-timeline.svg)

<!-- /figure -->

<div class="working">
<div class="equation-row"><span><var>FV</var><sub>10</sub></span><span>=</span><span>$8,000 · (1.02)<sup>10</sup></span></div>
<div class="equation-row"><span><var>FV</var><sub>10</sub></span><span>=</span><span>$9,751.955359… ≈ $9,751.96</span></div>
</div>
<table class="amounts">
<thead><tr><th scope="col">At the end of Year 5</th><th scope="col">Amount</th></tr></thead>
<tbody>
<tr><th scope="row">Oven price</th><td>$12,000.00</td></tr>
<tr><th scope="row">Less the value of the first deposit</th><td>− $9,751.96</td></tr>
</tbody>
<tfoot><tr><th scope="row">Still needed at Year 5</th><td><strong>$2,248.04</strong></td></tr></tfoot>
</table>
<p><strong>2. Find the additional deposit at Year 2.</strong> The first deposit will grow to $9,751.96, leaving the bakery <strong>$2,248.04 short</strong> of the $12,000 oven price at the end of Year 5. The bakery can cover this gap with part of the payment it expects at the end of Year 2. How much of that payment should it deposit?</p>

<!-- figure: oven-fund-timeline | The additional deposit earns interest from the end of Year 2 to the end of Year 5. -->

![The initial deposit grows from Year 0 to Year 5. A possible additional deposit at the end of Year 2 would earn interest until the end of Year 5.](assets/img/chapter-09/oven-fund-timeline.svg)

<!-- /figure -->

<p>To find the Year 2 deposit, work back three years from the $2,248.04 shortfall at Year 5. With semiannual compounding, those three years span <strong>six discounting periods</strong> of six months each. Divide by (1.02)<sup>6</sup> to undo six rounds of growth at 2% each.</p>
<p>The table shows cents. Keep the full calculator balance when subtracting it from $12,000. Use the unrounded shortfall in the calculation below.</p>
<div class="working">
<div class="equation-row"><span>Gap</span><span>=</span><span>$12,000 − $9,751.955359…</span></div>
<div class="equation-row"><span><var>PV</var><sub>4</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>2,248.044640…</mn></mrow><mrow><msup><mrow><mo>(</mo><mn>1.02</mn><mo>)</mo></mrow><mrow><mn>6</mn></mrow></msup></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>PV</var><sub>4</sub></span><span>=</span><span>$1,996.199306…</span></div>
<div class="equation-row step-result"><span><var>PV</var><sub>4</sub></span><span>≈</span><span>$1,996.20</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">Deposit an additional $1,996.20 at the end of Year 2.</p>
<p>Check the deposit the bakery can actually make, rounded to cents. Its value at the end of Year 5 is</p>
<span class="display-equation">$1,996.20 · (1.02)<sup>6</sup> = $2,248.045421…</span>
<p>Add the two balances before rounding the total.</p>
<span class="display-equation">$9,751.955359… + $2,248.045421…</span>
<span class="display-equation">= $12,000.000781… ≈ <strong>$12,000.00</strong></span>
<p>Rounding each balance first gives $9,751.96 + $2,248.05 = $12,000.01. The extra cent comes from rounding twice.</p></li>
</ol>

</details>

## Common mistakes

- **Using months with an annual simple rate.** For the 12-month CD, use 1 year with the annual rate.
- **Treating 4% as the quarterly rate.** A 4% nominal annual rate compounded quarterly gives 1% per quarter.
- **Rounding the growth factor too early.** Keep the full power on the calculator until you have the dollar amount.

## Check your understanding

Use these three independent questions to review the chapter.

1. **Compare the accounts (Sections 9.2–9.3).** The bakery can put $8,000 into a one-year CD that pays 4% simple interest at maturity or into a savings account that pays 4% per year compounded monthly. Why does the savings account earn more interest over the same year?
2. **Read a rate quote (Section 9.3).** An account pays a nominal annual rate of 6% compounded monthly. What is the rate per compounding period? How many compounding periods are there in two years?
3. **Reason about present value (Section 9.4).** A business wants $9,000 in three years. If its deposit earns a positive interest rate, should it deposit less than, exactly, or more than $9,000 today? Why?

<details>
<summary>Compare your reasoning</summary>

1. The CD earns interest on the original $8,000 for the full year. In the savings account, the first month’s interest becomes part of the balance that earns interest in Month 2. Over the year, the savings account earns $325.93 and the CD earns $320.00.
2. Divide the annual rate by the 12 months in a year.
   <span class="display-equation">Monthly rate = <math displaystyle="true"><mfrac><mrow><mn>0.06</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> = 0.005 = 0.5%</span>
   There are 12 · 2 = 24 monthly compounding periods.
3. Deposit less than $9,000 today. Interest earned over the next three years supplies the rest of the $9,000 target.

</details>

## Chapter Summary

Mark the dates first. Simple interest adds earnings based on the original principal. Compound interest grows the current balance each compounding period. Multiply by the growth factor to move one deposit forward, or divide to move a target backward. Chapter 10 shows what happens when money enters or leaves at regular intervals.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Maturity Date</h3>
<p>A one-year CD pays 4% simple interest on $3,500 deposited today. A bill of $3,650 is due when it matures.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Which amount is the present value of the CD?</li>
<li><strong class="exercise-number">1-2.</strong> Find interest and maturity value.</li>
<li><strong class="exercise-number">1-3.</strong> How much extra cash will be needed on the due date?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Second-Year Earnings</h3>
<p>A shop leaves $2,000 in an account at 5% compounded annually for two years.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Find the balance after year one.</li>
<li><strong class="exercise-number">2-2.</strong> Find the interest earned in year two alone.</li>
<li><strong class="exercise-number">2-3.</strong> A clerk predicts $2,200. Explain the extra dollars.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Quarterly Compounding</h3>
<p>A deposit of $1,600 earns a nominal annual rate of 8% compounded quarterly for one year.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Identify the rate and number of periods.</li>
<li><strong class="exercise-number">3-2.</strong> Find the ending balance to the nearest cent.</li>
<li><strong class="exercise-number">3-3.</strong> Compare it with a one-year CD at 8% simple interest. Which pays more and by how much?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Equipment Fund</h3>
<p>A $4,410 purchase is due in two years. A single deposit today earns 5% compounded annually.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> Should the deposit be above or below $4,410? Why?</li>
<li><strong class="exercise-number">4-2.</strong> Find the required deposit.</li>
<li><strong class="exercise-number">4-3.</strong> Check by moving forward one year at a time.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Two Payment Dates</h3>
<p>A supplier accepts $2,900 today or $3,120 in one year. You have $2,900 that could earn 6% simple interest over the year.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Choose a date on which to compare both amounts.</li>
<li><strong class="exercise-number">5-2.</strong> How much would today’s cash become?</li>
<li><strong class="exercise-number">5-3.</strong> Which option uses fewer dollars measured on that date?</li>
</ol>
</section>

[View Chapter 9 Exercise Solutions in Appendix A](appendix-a.html#chapter-09)

## Additional Resources

- [OpenStax — Simple interest](https://openstax.org/books/contemporary-mathematics/pages/6-3-simple-interest)
- [OpenStax — Compound interest and present value](https://openstax.org/books/contemporary-mathematics/pages/6-4-compound-interest)

<!-- book-navigation:start -->

---

[Previous](part-iii.md) · [Table of Contents](README.md) · [Next](chapter-10.md)

<!-- book-navigation:end -->
