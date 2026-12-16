# Chapter 10 — Annuities

In Chapter 9, you followed one sum from a starting date to an ending date. Suppose you start from zero and put $100 into a retirement account at the end of every month. When retirement arrives, the first $100 has had years to grow. The last $100 has just arrived. How much will all those deposits be worth together?

A series of equal payments made at regular intervals is called an **annuity**. Retirement planning gives us two ways to use this idea. While you work, the payments can be deposits into your account. After you retire, they can be withdrawals from that same account. The day you retire connects the two calculations.

## What you will learn

- Place equal payments on a timeline and count how long each earns a return.
- Calculate a retirement balance and compare the effects of deposit frequency and starting age.
- Use the retirement balance to find a monthly withdrawal for a specified number of years.

## Before you begin

<p id="chapter-workbook"><a href="assets/data/Ch10-Workbook.xlsx" download="Ch10-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 10 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

In Chapter 9, one compounding period multiplied a deposit by its growth factor, (1 + <var>r</var>). Use that same factor for each month a deposit stays in Maya’s account.

<style>
.process-callout { container-type: inline-size; }
.process-callout .working { grid-template-columns: fit-content(32%) max-content minmax(0, 1fr); }
.process-callout .working.numbered { grid-template-columns: fit-content(32%) max-content minmax(0, 1fr) max-content; }
.process-callout .factor { white-space: nowrap; }
@container (max-width: 32rem) {
  .process-callout .working { grid-template-columns: max-content minmax(0, 1fr); }
  .process-callout .working.numbered { grid-template-columns: max-content minmax(0, 1fr) max-content; }
  .process-callout .equation-row > :first-child { grid-column: 1 / -1; text-align: left; }
  .process-callout .equation-row > :first-child:empty { display: none; }
}
#deposit-schedules :is(td, thead th:not(:first-child)) { text-align: right; }
#deposit-schedules tbody th { background: transparent; font-weight: 500; }
@media (max-width: 540px) {
  #deposit-schedules :is(th, td) { padding: .55em .25em; font-size: .875rem; }
  #deposit-schedules th { hyphens:auto; }
  #deposit-schedules tbody tr:last-child td { white-space: nowrap; }
}
.withdrawal-calculation {
  display: grid;
  grid-template-columns: max-content max-content minmax(0, 1fr);
  gap: .85rem .4rem;
  align-items: baseline;
  margin-block: 1.1rem;
}
.withdrawal-calculation > div { display: contents; }
.withdrawal-calculation > div > :first-child { text-align: right; }
</style>

## 10.1 Future Value of Multiple Deposits

An **ordinary annuity** has a payment at the end of each payment interval. An **annuity due** has its payment at the beginning. Maya chooses month-end deposits. In the model, the balance already in the account grows first, and her new deposit goes in afterward.

<section class="scenario" id="scenario-first-three-deposits" aria-labelledby="scenario-first-three-deposits-title">
<p class="scenario-title" id="scenario-first-three-deposits-title">Scenario · Maya starts saving for retirement</p>

Maya is 25 and has just opened a retirement account with a starting balance of $0. She gets paid every two weeks. She budgets $100 a month for retirement and sets up an automatic transfer at the end of each month until she retires at 65. For her estimate, she assumes a nominal annual return of 6%, compounded monthly. How much is in Maya’s account just after her third deposit? How could she use the same model for any number of month-end deposits?

</section>

Use a constant return to see the effect of time. Actual investment returns vary. Dollar amounts in this model are in future dollars, before fees and taxes, with no adjustment for inflation.

In {{figure:three-deposit-timing}}, each dot marks a $100 deposit. Write <var>d</var> for that deposit and <var>r</var> for the monthly return. Follow each row from its dot to the end of Month 3. Each step to the right gives that deposit one more monthly compounding period.

<!-- figure: three-deposit-timing | Read across each row to see one deposit grow. Read down the Month 3 column to see the three amounts in the account on the same date. -->

![The first deposit grows from d to d times (1 + r), then to d times (1 + r) squared. The second grows from d to d times (1 + r). The third is still d at the end of Month 3.](assets/img/chapter-10/deposit-timing.svg)

<!-- /figure -->

<!-- problem-solving: first-three-deposits -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Starting balance = $0</div>
<div>Month-end deposit (<var>d</var>) = $100</div>
<div>Nominal annual return (<var>R</var>) = 6%</div>
<div>Compounding periods per year (<var>p</var>) = 12</div>
<div>Deposit dates = ends of Months 1, 2, and 3</div></div>
<p class="variable-definitions step-result">Let <var>r</var> be the monthly rate of return.<br>
Let <var>FV</var><sub>3</sub> be the balance in dollars at the end of Month 3.<br>
Let <var>n</var> count the month-end deposits and <var>FV</var><sub><var>n</var></sub> be the balance just after deposit <var>n</var>.</p></li>
<li><strong>Model.</strong>
<span class="display-equation"><var>r</var> = <math displaystyle="true"><mfrac><mrow><mi>R</mi></mrow><mrow><mi>p</mi></mrow></mfrac></math></span>
<p><strong>What is each deposit worth at the end of Month 3?</strong> Start with one row of the timeline at a time.</p>
<p><strong>Deposit 1.</strong> Maya puts in <var>d</var> at the end of Month 1. By the end of Month 2, it has grown to <var>d</var> · (1 + <var>r</var>). It earns a return for one more month.</p>
<p class="model-equation">Month 3 value of deposit 1 = <var>d</var> · (1 + <var>r</var>) · (1 + <var>r</var>) = <var>d</var> · (1 + <var>r</var>)²</p>
<p><strong>Deposit 2.</strong> Maya puts in another <var>d</var> at the end of Month 2. This deposit earns a return for one month.</p>
<p class="model-equation">Month 3 value of deposit 2 = <var>d</var> · (1 + <var>r</var>)</p>
<p><strong>Deposit 3.</strong> Maya puts in the last <var>d</var> just as she reads the balance. It has had zero compounding periods.</p>
<p class="model-equation">Month 3 value of deposit 3 = <var>d</var></p>
<p><strong>Add the three values on the same date.</strong> Read down the Month 3 column. The subscript 3 tells you when each deposit is valued.</p>
<div class="working">
<div class="equation-row"><span><var>FV</var><sub>3</sub></span><span>=</span><span><span class="factor"><var>FV</var><sub>3</sub>(deposit 1)</span> + <span class="factor"><var>FV</var><sub>3</sub>(deposit 2)</span> + <span class="factor"><var>FV</var><sub>3</sub>(deposit 3)</span></span></div>
<div class="equation-row"><span></span><span>=</span><span><var>d</var> · <span class="factor">(1 + <var>r</var>)</span>² + <var>d</var> · <span class="factor">(1 + <var>r</var>)</span> + <var>d</var></span></div>
</div>
<p>The first deposit earns two months of returns, the second earns one, and the third earns none. The annuity formula adds these growth factors in one step.</p>
<details>
<summary>How does the sum of three deposits become the annuity formula?</summary>

<p>Factor out the common deposit, <var>d</var>. The last deposit contributes a 1 inside the brackets because <var>d</var> = <var>d</var> · 1. The numbers (1) and (2) at the right label the two expressions to subtract.</p>
<div class="working numbered">
<div class="equation-row"><span><var>FV</var><sub>3</sub></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span> + 1]</span><span>(1)</span></div>
</div>
<p>The sum in brackets is the <strong>future value factor</strong>. It gives the Month 3 balance for deposits of $1 at each month-end.</p>
<p><strong>Multiply both sides of (1) by (1 + <var>r</var>).</strong> Distribute the growth factor across the three terms. This raises each exponent by one.</p>
<div class="working numbered">
<div class="equation-row"><span><span class="factor">(1 + <var>r</var>)</span> · <var>FV</var><sub>3</sub></span><span>=</span><span><span class="factor">(1 + <var>r</var>)</span> · <var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span> + 1]</span></div>
<div class="equation-row"><span></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span> · <span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span> · <span class="factor">(1 + <var>r</var>)</span> + <span class="factor">(1 + <var>r</var>)</span> · 1]</span></div>
<div class="equation-row"><span></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ + <span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span>]</span><span>(2)</span></div>
</div>
<p><strong>(2) − (1)</strong></p>
<p>Subtract (1) from (2) on each side of the equals sign. Factor out <var>d</var>, then distribute the minus sign across all three terms of (1).</p>
<div class="working">
<div class="equation-row"><span><span class="factor">(1 + <var>r</var>)</span> · <var>FV</var><sub>3</sub> − <var>FV</var><sub>3</sub></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ + <span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span>] − <var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span> + 1]</span></div>
<div class="equation-row"><span></span><span>=</span><span><var>d</var> · [(<span class="factor">(1 + <var>r</var>)</span>³ + <span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span>) − (<span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span> + 1)]</span></div>
<div class="equation-row"><span></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ + <span class="factor">(1 + <var>r</var>)</span>² + <span class="factor">(1 + <var>r</var>)</span> − <span class="factor">(1 + <var>r</var>)</span>² − <span class="factor">(1 + <var>r</var>)</span> − 1]</span></div>
</div>
<p>Group each pair of equal terms. Subtracting the square from itself gives 0, and subtracting the first power from itself also gives 0.</p>
<div class="working">
<div class="equation-row"><span><span class="factor">(1 + <var>r</var>)</span> · <var>FV</var><sub>3</sub> − <var>FV</var><sub>3</sub></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ + (<span class="factor">(1 + <var>r</var>)</span>² − <span class="factor">(1 + <var>r</var>)</span>²) + (<span class="factor">(1 + <var>r</var>)</span> − <span class="factor">(1 + <var>r</var>)</span>) − 1]</span></div>
<div class="equation-row"><span></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ + 0 + 0 − 1]</span></div>
<div class="equation-row"><span></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ − 1]</span></div>
</div>
<p>On the left, expand the product and cancel the two opposite balance terms.</p>
<div class="working">
<div class="equation-row"><span><var>FV</var><sub>3</sub> + <var>r</var> · <var>FV</var><sub>3</sub> − <var>FV</var><sub>3</sub></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ − 1]</span></div>
<div class="equation-row"><span><var>r</var> · <var>FV</var><sub>3</sub></span><span>=</span><span><var>d</var> · [<span class="factor">(1 + <var>r</var>)</span>³ − 1]</span></div>
</div>
<p>Divide both sides by <var>r</var> to isolate the balance (<var>r</var> ≠ 0).</p>
<div class="working">
<div class="equation-row"><span><math displaystyle="true"><mfrac><mrow><mi>r</mi><mo>·</mo><msub><mi>FV</mi><mn>3</mn></msub></mrow><mrow><mi>r</mi></mrow></mfrac></math></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mi>d</mi><mo>·</mo><mrow><mo>[</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mn>3</mn></msup><mo>−</mo><mn>1</mn><mo>]</mo></mrow></mrow><mrow><mi>r</mi></mrow></mfrac></math></span></div>
<div class="equation-row"><span><math displaystyle="true"><msub><mi>FV</mi><mn>3</mn></msub></math></span><span>=</span><span><math displaystyle="true"><mi>d</mi><mo>·</mo><mfrac><mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mn>3</mn></msup><mo>−</mo><mn>1</mn></mrow><mrow><mi>r</mi></mrow></mfrac></math></span></div>
</div>
</details>
<p><strong>Extend the model to <var>n</var> deposits.</strong> The first deposit grows for <var>n</var> − 1 periods and the last earns no return before the balance is measured. For a nonzero periodic rate, multiply the deposit by the sum of the growth factors.</p>
<p class="model-equation step-result"><var>FV</var><sub><var>n</var></sub> = <var>d</var> · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mi>r</mi></mrow><mo>)</mo></mrow><mi>n</mi></msup><mo>−</mo><mn>1</mn></mrow><mi>r</mi></mfrac></math></p>
<p>If the return is zero, add the deposits directly. Then <var>FV</var><sub><var>n</var></sub> = <var>n</var> · <var>d</var>.</p></li>
<li><strong>Solve.</strong>
<span class="display-equation"><var>r</var> = <math displaystyle="true"><mfrac><mrow><mn>0.06</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> = 0.005 = 0.5%</span>
<p>Use the model with three deposits and a monthly rate of 0.005. Keep full precision until the final balance.</p>
<div class="working">
<div class="equation-row"><span><var>FV</var><sub>3</sub></span><span>=</span><span>100 · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mn>1.005</mn><mo>)</mo></mrow><mn>3</mn></msup><mo>−</mo><mn>1</mn></mrow><mn>0.005</mn></mfrac></math></span></div>
<div class="equation-row"><span><var>FV</var><sub>3</sub></span><span>=</span><span>100 · 3.015025</span></div>
<div class="equation-row step-result"><span><var>FV</var><sub>3</sub></span><span>≈</span><span>$301.50</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">Maya deposited $100 at the end of each month for three months, contributing $300 in total. At the end of Month 3, just after her third deposit, her balance was $301.50. The extra $1.50 came from growth on her first two deposits.</p></li>
</ol>

You can check the same answer one month at a time. Month 2 starts with $100. It earns 50 cents before the next $100 goes in.

| Month | Opening balance | Growth during month | Month-end deposit | Closing balance |
|:---:|---:|---:|---:|---:|
| 1 | $0.00 | $0.00 | $100.00 | $100.00 |
| 2 | $100.00 | $0.50 | $100.00 | $200.50 |
| 3 | $200.50 | $1.00 | $100.00 | $301.50 |

## 10.2 Retirement Savings from Regular Deposits

First count what comes out of Maya’s pocket. Forty years means 480 monthly deposits. At $100 each, she will put in **$48,000**. What will those deposits grow to? At the end of Month 480, her first deposit will have grown for 479 months and her last for zero. Use the future value formula from Section 10.1 with <var>n</var> = 480.

<section class="scenario" id="scenario-retirement-balance" aria-labelledby="scenario-retirement-balance-title">
<p class="scenario-title" id="scenario-retirement-balance-title">Scenario · Read the balance on retirement day</p>

Maya makes her 480th $100 deposit as she turns 65. Assuming the same 0.5% monthly return, what is her balance? How much of it came from investment growth?

</section>

<!-- problem-solving: retirement-balance -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Monthly deposit (<var>d</var>) = $100</div>
<div>Monthly return (<var>r</var>) = 0.005</div>
<div>Number of deposits (<var>n</var>) = 480</div></div>
<p class="variable-definitions step-result">Let <var>FV</var><sub>480</sub> be the account balance at age 65, in dollars.<br>
Let <var>G</var> be total investment growth, in dollars.</p></li>
<li><strong>Model.</strong>
<p>First find the balance on the final deposit date. Then subtract the sum of Maya’s own deposits.</p>
<p class="model-equation step-result"><var>FV</var><sub><var>n</var></sub> = <var>d</var> · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mi>r</mi></mrow><mo>)</mo></mrow><mi>n</mi></msup><mo>−</mo><mn>1</mn></mrow><mi>r</mi></mfrac></math><br>
<var>G</var> = <var>FV</var><sub><var>n</var></sub> − <var>n</var> · <var>d</var></p></li>
<li><strong>Solve.</strong>
<p>Apply the growth factor to the monthly deposit and compare the result with the $48,000 Maya contributed.</p>
<div class="working">
<div class="equation-row"><span><var>FV</var><sub>480</sub></span><span>=</span><span>100 · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mn>1.005</mn><mo>)</mo></mrow><mn>480</mn></msup><mo>−</mo><mn>1</mn></mrow><mn>0.005</mn></mfrac></math></span></div>
<div class="equation-row"><span><var>FV</var><sub>480</sub></span><span>≈</span><span>$199,149.07</span></div>
<div class="equation-row"><span><var>G</var></span><span>≈</span><span>$199,149.07 − $48,000.00</span></div>
<div class="equation-row step-result"><span><var>G</var></span><span>≈</span><span>$151,149.07</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">At 65, Maya has about $199,149 from this one habit. She put in $48,000 herself. The other $151,149.07 is growth under the assumed rate.</p></li>
</ol>

### Monthly and semimonthly deposits

Maya could transfer $100 at the end of each month, or transfer $50 halfway through the month and another $50 at month-end. This twice-a-month schedule is called semimonthly. She budgets the same $1,200 per year either way. Will the balances at 65 be equal?

Start each plan at age 25 with $0 and make each deposit at the end of its compounding period. Assume a 6% nominal annual return compounded at the deposit frequency shown. If <var>p</var> is the number of compounding periods per year, divide 6% by <var>p</var> to find the rate per compounding period and multiply 40 years by <var>p</var> to count the deposits. Use the unrounded rate in the future value formula.

<table id="deposit-schedules" aria-label="Monthly and semimonthly savings over 40 years">
<thead><tr><th scope="col">Deposit schedule</th><th scope="col">$100 at month-end</th><th scope="col">$50 twice a month</th></tr></thead>
<tbody>
<tr><th scope="row">Deposits per year</th><td>12</td><td>24</td></tr>
<tr><th scope="row">Deposited per year</th><td>$1,200</td><td>$1,200</td></tr>
<tr><th scope="row">Rate per compounding period</th><td><math displaystyle="true"><mfrac><mrow><mn>6</mn><mo>%</mo></mrow><mrow><mn>12</mn></mrow></mfrac></math> = 0.5%</td><td><math displaystyle="true"><mfrac><mrow><mn>6</mn><mo>%</mo></mrow><mrow><mn>24</mn></mrow></mfrac></math> = 0.25%</td></tr>
<tr><th scope="row">Deposits in 40 years</th><td>480</td><td>960</td></tr>
<tr><th scope="row">Balance at age 65</th><td><strong>$199,149.07</strong></td><td><strong>$199,804.23</strong></td></tr>
</tbody>
</table>

Maya contributes $48,000 over 40 years in both plans. With two deposits a month, the first $50 starts earning halfway through the month. The model also credits growth twice a month. Together these changes give her about $655 more at retirement.

### Effects of delayed saving

Suppose Maya starts saving at age 35 instead of 25. She still deposits $100 at the end of each month, earns the same assumed return, and retires at 65. She now has 30 years to make 360 deposits, so replace 480 with 360 in the exponent.

<p>Balance after 360 deposits = $100 · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mn>1.005</mn><mo>)</mo></mrow><mn>360</mn></msup><mo>−</mo><mn>1</mn></mrow><mn>0.005</mn></mfrac></math><br>
Balance after 360 deposits ≈ $100,451.50</p>

| Start age | Years saving | Own deposits | Balance at 65 |
|:---:|:---:|---:|---:|
| 25 | 40 | $48,000.00 | $199,149.07 |
| 35 | 30 | $36,000.00 | $100,451.50 |

From age 35 on, Maya makes exactly the same deposits in both cases. The extra **$12,000** she puts in during the first ten years stays invested through age 65. Those earlier deposits account for the entire **$98,697.57** difference at retirement.

<aside class="scenario" aria-labelledby="investing-tip">
<p class="scenario-title" id="investing-tip">Getting started with $100 a month</p>
<p><strong>Where could you invest?</strong> A brokerage account lets you buy investments. These providers publish fund details you can compare. Check whether you can start with $100 and schedule a monthly purchase.</p>
<p><a href="https://www.fidelity.com/mutual-funds/fidelity-fund-portfoli">Fidelity — Freedom Funds</a><br>
<a href="https://investor.vanguard.com/investment-products/mutual-funds/target-retirement-funds">Vanguard — Target Retirement Funds</a><br>
<a href="https://www.schwabassetmanagement.com/products/stir">Charles Schwab — Target Index Funds</a></p>
<p><strong>What would you buy?</strong> Suppose you turn 20 in 2026 and plan to retire at 65. You have 45 years to invest (65 − 20 = 45), so your expected retirement year is <strong>2071</strong> (2026 + 45 = 2071). A target-date fund holds a mix of investments and gradually adjusts that mix as retirement approaches. Providers often offer funds in five-year increments, so <strong>2070</strong> is a nearby fund year to explore. Compare what each fund holds, its annual fee, and its minimum initial investment. <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/target-date-funds-investor-bulletin">Investor.gov’s guide to target-date funds</a></p>
<p><strong>How would you start?</strong> Choose a fund that fits your timeline and budget. Set the purchase amount and pick a monthly date that works with your paycheck. After the first purchase, check your account to see what your $100 bought.</p>
</aside>

## 10.3 Monthly Withdrawals in Retirement

Fast-forward to Maya’s 65th birthday. After 40 years of saving, she can start using the money. She can vary her withdrawals as her expenses change. If she chooses to take the same amount at the end of every month, those payments form an ordinary annuity. To find the size of each payment, she first needs to decide how long she wants the money to last.

Maya’s final $100 deposit brings her balance to $199,149.07. On her savings timeline, that balance is <var>FV</var><sub>480</sub>. Her retirement timeline starts on the same day, so the same $199,149.07 becomes <var>PV</var><sub>0</sub>. How much monthly income can that starting balance provide?

<!-- figure: retirement-handoff | Maya’s 65th birthday closes the savings timeline and opens the withdrawal timeline. The first withdrawal comes one month later. -->

![Age 25 to 65 spans 480 monthly deposits. At age 65 the same $199,149.07 ends the savings phase and starts a 240-month withdrawal phase to age 85.](assets/img/chapter-10/retirement-handoff.svg)

<!-- /figure -->

<section class="scenario" id="scenario-retirement-withdrawals" aria-labelledby="scenario-retirement-withdrawals-title">
<p class="scenario-title" id="scenario-retirement-withdrawals-title">Scenario · Turn the balance into monthly income</p>

Maya wants her savings to last from age 65 to age 85. She will make her first withdrawal one month after she retires and her last withdrawal exactly 20 years after retirement. How much can she withdraw at each month-end so that the last withdrawal empties the account?

</section>

**Assumption for the withdrawal years.** To keep the calculation simple, assume Maya makes no more deposits and the balance earns a 0% return after age 65. Only withdrawals change the balance. In an actual retirement account, the money that remains can earn interest or change in value while Maya is taking withdrawals.

<!-- problem-solving: retirement-withdrawals -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Balance on retirement day (<var>PV</var><sub>0</sub>) = $199,149.07</div>
<div>Withdrawal period (<var>y</var>) = 20 years</div>
<div>Withdrawals per year (<var>p</var>) = 12</div>
<div>Target balance immediately after the last withdrawal (<var>FV</var><sub><var>n</var></sub>) = $0</div></div>
<p class="variable-definitions step-result">Let <var>w</var> be the amount in dollars that Maya withdraws at the end of each month.</p></li>
<li><strong>Model.</strong>
<p>The number of withdrawals is <var>n</var> = <var>y</var> · <var>p</var>.</p>
<p>One withdrawal uses <var>w</var> dollars. Over <var>n</var> months, Maya takes out <var>n</var> · <var>w</var> dollars. To end with $0, that total must equal her starting balance.</p>
<p><var>PV</var><sub>0</sub> = <var>n</var> · <var>w</var></p>
<p>Divide both sides by the number of withdrawals to find the amount of one payment.</p>
<p class="model-equation step-result"><var>w</var> = <math displaystyle="true"><mfrac><msub><mi>PV</mi><mn>0</mn></msub><mi>n</mi></mfrac></math></p></li>
<li><strong>Solve.</strong>
<p>First find the number of monthly payments.</p>
<span class="display-equation"><var>n</var> = 20 · 12 = 240</span>
<div class="working">
<div class="equation-row"><span><var>w</var></span><span>=</span><span><math displaystyle="true"><mfrac><mn>199,149.07</mn><mn>240</mn></mfrac></math></span></div>
<div class="equation-row step-result"><span></span><span>≈</span><span>$829.79 per month</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">Maya can withdraw about $829.79 each month for 20 years. With payments rounded to cents, she can withdraw $829.79 for 239 months. At age 85, Maya withdraws the remaining $829.26. Immediately after this 240th withdrawal, her account balance is <var>FV</var><sub>240</sub> = $0.</p></li>
</ol>

<h3 id="withdrawal-growth-comparison">Withdrawals and investment returns in retirement</h3>

Here <var>w</var> is the amount Maya withdraws each month, expressed as a positive number. Suppose the balance earns a steady monthly return, <var>r</var>, greater than zero. The money set aside at retirement for the first withdrawal grows for one month. Discount that withdrawal by one month to find its value at retirement.
<span class="display-equation">Present value = <math displaystyle="true" style="font-family: inherit"><mfrac><mtext><var>w</var></mtext><mrow><mn>1</mn><mo>+</mo><mi>r</mi></mrow></mfrac></math></span>
The second withdrawal is two months away, so discount it for two months. Continuing through month <var>n</var> and adding all the discounted withdrawals gives <var>PV</var><sub>0</sub>, the balance needed at retirement.

<details>
<summary>How does discounting the withdrawals produce the present value formula?</summary>

Section 10.1 gives a shorter way to calculate the same sum. First use the future value factor to value the equal payments on the final withdrawal date. Then divide by (1 + <var>r</var>)<sup><var>n</var></sup> to bring that value back to retirement day.

<p><var>PV</var><sub>0</sub> = <var>w</var> · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mi>r</mi></mrow><mo>)</mo></mrow><mi>n</mi></msup><mo>−</mo><mn>1</mn></mrow><mrow><mi>r</mi><mo>·</mo><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mi>r</mi></mrow><mo>)</mo></mrow><mi>n</mi></msup></mrow></mfrac></math></p>

Divide the numerator and denominator of the factor by (1 + <var>r</var>)<sup><var>n</var></sup>. Start with the numerator. Both terms share the same divisor, so write each term over that divisor and keep the minus sign between them.

<p><math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup><mo>−</mo><mn>1</mn></mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac><mo>=</mo><mfrac><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac><mo>−</mo><mfrac><mn>1</mn><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac></math></p>

The first fraction equals 1 because its numerator and denominator are identical. The second fraction keeps its denominator.

<p><math displaystyle="true"><mfrac><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac><mo>−</mo><mfrac><mn>1</mn><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac></math></p>

Now divide the original denominator by the same growth factor.

<p><math displaystyle="true"><mfrac><mrow><mi>r</mi><mo>·</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac><mo>=</mo><mi>r</mi></math></p>

Put the simplified numerator over <var>r</var>.

<p><var>PV</var><sub>0</sub> = <var>w</var> · <math displaystyle="true"><mfrac><mrow><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac></mrow><mi>r</mi></mfrac></math></p>

Finally, write the reciprocal using a negative exponent. Both forms give the same value.
<span class="display-equation"><math displaystyle="true"><mfrac><mn>1</mn><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup></mfrac></math> = (1 + <var>r</var>)<sup>−<var>n</var></sup></span>

</details>

The **present value factor** combines the discounts for all <var>n</var> month-end withdrawals. Multiply that factor by the amount of each withdrawal to find the balance needed at retirement.

<p><var>PV</var><sub>0</sub> = <var>w</var> · <math displaystyle="true"><mfrac><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mi>r</mi></mrow><mo>)</mo></mrow><mrow><mo>−</mo><mi>n</mi></mrow></msup></mrow><mi>r</mi></mfrac></math></p>

**How much can Maya withdraw each month?** Substitute her retirement balance of $199,149.07, her monthly return of 0.005, and her 240 month-end withdrawals. Evaluate the power first, then subtract and divide. Keep full precision on the calculator until the final payment.

<div class="withdrawal-calculation">
<div><span>$199,149.07</span><span>=</span><span><var>w</var> · <math displaystyle="true"><mfrac><mrow><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mn>0.005</mn><mo>)</mo></mrow><mrow><mo>−</mo><mn>240</mn></mrow></msup></mrow><mn>0.005</mn></mfrac></math></span></div>
<div><span></span><span>≈</span><span><var>w</var> · <math displaystyle="true"><mfrac><mrow><mn>1</mn><mo>−</mo><mn>0.30209614</mn></mrow><mn>0.005</mn></mfrac></math></span></div>
<div><span></span><span>≈</span><span><var>w</var> · <math displaystyle="true"><mfrac><mn>0.69790386</mn><mn>0.005</mn></mfrac></math></span></div>
<div><span></span><span>≈</span><span><var>w</var> · 139.58077168</span></div>
</div>

The **present value factor**, about 139.58077168, is the balance Maya needs at retirement for each dollar of monthly withdrawal. Divide both sides by that factor to find the monthly amount.

<div class="withdrawal-calculation">
<div><span><var>w</var></span><span>≈</span><span><math displaystyle="true"><mfrac><mn>199,149.07</mn><mn>139.58077168</mn></mfrac></math></span></div>
<div><span></span><span>≈</span><span><strong>$1,426.77 per month</strong></span></div>
</div>

With the assumed return, Maya can withdraw about $1,426.77 each month for 20 years. She adjusts the last payment for rounding so that <var>FV</var><sub>240</sub> = $0 immediately after the final withdrawal.

[Section 11.2](chapter-11.html) uses the same relationship to find a loan payment. The starting balance is the amount borrowed, and each payment reduces the balance after interest accrues.

## Hands-On Practice

<section class="scenario" id="scenario-payday-deposits" aria-labelledby="scenario-payday-deposits-title">
<p class="scenario-title" id="scenario-payday-deposits-title">Scenario · Save $50 from every paycheck</p>

Maya starts with $0 at age 25. This time she deposits $50 at the end of every two-week pay period until she turns 65. A year has about 52 weeks. Divide by the two weeks in each pay period.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>52</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> = 26 pay periods per year</span>
Assume a nominal annual return of 6% compounded every two weeks.

1. How much does Maya contribute each year? What balance will she have at 65? How much more or less is that than the balance for the $50 twice-a-month plan in the [Section 10.2 table](#deposit-schedules)? What explains the difference?
2. When Maya retires at 65, she stops making deposits. For both plans, use the assumption from Section 10.3 that the remaining balance earns a 0% return. She withdraws an equal amount at each month-end for 20 years. How much could she withdraw each month from each plan? Would saving every two weeks give her more retirement income per month? By how much?

</section>

<details>
<summary>Check your savings and withdrawal calculations</summary>

**1. Savings at retirement**

<!-- problem-solving: payday-deposits -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Deposit per paycheck (<var>d</var>) = $50</div>
<div>Compounding periods per year (<var>p</var>) = <math displaystyle="true"><mfrac><mrow><mn>52</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> = 26</div>
<div>Years of deposits = 40</div>
<div>Return per two-week compounding period (<var>r</var>) = <math displaystyle="true"><mfrac><mrow><mn>0.06</mn></mrow><mrow><mn>26</mn></mrow></mfrac></math></div></div>
<p class="step-result">Let <var>n</var> count the deposits and <var>FV</var><sub><var>n</var></sub> be the balance just after the last one.</p></li>
<li><strong>Model.</strong>
<p>Each paycheck supplies one deposit. Multiply the deposit by the number of paychecks in a year to find the annual contribution. Use the month-end model from Section 10.1 with one compounding period per paycheck.</p>
<p class="model-equation step-result">Annual contribution = <var>d</var> · <var>p</var><br>
<var>FV</var><sub><var>n</var></sub> = <var>d</var> · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>n</mi></msup><mo>−</mo><mn>1</mn></mrow><mi>r</mi></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>Annual contribution</span><span>=</span><span>$50 · 26</span></div>
<div class="equation-row"><span></span><span>=</span><span>$1,300</span></div>
<div class="equation-row"><span><var>n</var></span><span>=</span><span>40 · 26</span></div>
<div class="equation-row"><span></span><span>=</span><span>1,040 deposits</span></div>
<div class="equation-row"><span><var>FV</var><sub>1040</sub></span><span>=</span><span>50 · <math displaystyle="true"><mfrac><mrow><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mfrac><mn>0.06</mn><mn>26</mn></mfrac><mo>)</mo></mrow><mn>1040</mn></msup><mo>−</mo><mn>1</mn></mrow><mfrac><mn>0.06</mn><mn>26</mn></mfrac></mfrac></math></span></div>
<div class="equation-row"><span></span><span>≈</span><span>$216,509.36</span></div>
</div>
<p>Now compare balances on the same date. Saving $50 every two weeks gives Maya $216,509.36 at age 65. In the <a href="#deposit-schedules">Section 10.2 table</a>, the “Balance at age 65” row shows $199,804.23 for saving $50 twice a month. Subtract that balance from the one you just found.</p>
<div class="working">
<div class="equation-row"><span>Difference at age 65</span><span>=</span><span>$216,509.36 − $199,804.23</span></div>
<div class="equation-row step-result"><span></span><span>=</span><span>$16,705.13</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">Saving $50 every two weeks gives Maya $16,705.13 more at age 65 than saving $50 twice a month. She makes 26 deposits each year instead of 24. The extra $100 per year adds $4,000 of her own money over 40 years. The rest of the difference comes from investment growth.</p></li>
</ol>

**2. Monthly income after retirement**

<!-- problem-solving: payday-deposits -->

<ol>
<li><strong>Define.</strong>
<p>Use the two age-65 balances compared in Question 1. Each becomes the starting balance for withdrawals (<var>PV</var><sub>0</sub>).</p>
<div class="givens"><div>Saving $50 every two weeks gives <var>PV</var><sub>0</sub> ≈ $216,509.36.</div>
<div>Saving $50 twice a month gives <var>PV</var><sub>0</sub> ≈ $199,804.23.</div>
<div>Return after retirement = 0%</div>
<div>Withdrawal period (<var>y</var>) = 20 years</div>
<div>Withdrawals per year (<var>p</var>) = 12</div></div>
<p class="step-result">Let <var>w</var> be the monthly withdrawal that uses up the starting balance over 20 years.</p></li>
<li><strong>Model.</strong>
<p>Find the number of withdrawals, <var>n</var> = <var>y</var> · <var>p</var>. Divide each starting balance by that count.</p>
<p class="model-equation step-result"><var>w</var> = <math displaystyle="true"><mfrac><msub><mi>PV</mi><mn>0</mn></msub><mi>n</mi></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>n</var></span><span>=</span><span>20 · 12 = 240</span></div>
<div class="equation-row"><span><var>w</var> (saved every two weeks)</span><span>=</span><span><math displaystyle="true"><mfrac><mn>216,509.36</mn><mn>240</mn></mfrac></math></span></div>
<div class="equation-row"><span></span><span>≈</span><span>$902.12 per month</span></div>
<div class="equation-row"><span><var>w</var> (saved twice a month)</span><span>=</span><span><math displaystyle="true"><mfrac><mn>199,804.23</mn><mn>240</mn></mfrac></math></span></div>
<div class="equation-row"><span></span><span>≈</span><span>$832.52 per month</span></div>
</div>
<p>Use the same order as in Question 1. Start with the monthly withdrawal funded by saving every two weeks ($902.12). Subtract the monthly withdrawal funded by the twice-a-month plan from Section 10.2 ($832.52).</p>
<div class="working">
<div class="equation-row"><span>Monthly difference</span><span>=</span><span>$902.12 − $832.52</span></div>
<div class="equation-row step-result"><span></span><span>=</span><span>$69.60 per month</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">Saving every two weeks gives Maya about $69.60 more to spend each month for 20 years. To check this against Question 1, assume zero growth after retirement and spread the extra $16,705.13 over 240 withdrawals.<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>16,705.13</mn></mrow><mrow><mn>240</mn></mrow></mfrac></math> ≈ $69.60 per month</span></p></li>
</ol>

</details>

<section class="scenario" id="scenario-retirement-transfer" aria-labelledby="scenario-retirement-transfer-title">
<p class="scenario-title" id="scenario-retirement-transfer-title">Scenario · Choose a transfer after starting later</p>

Suppose Maya starts at age 35 and wants at least $199,149.07 at age 65. Her account starts at zero and earns the same assumed 0.5% per month. What is the smallest equal month-end deposit, in whole cents, that will meet her goal?

</section>

<details>
<summary>Check your solution</summary>

The date of the goal identifies a future value. In Section 10.2 the deposit was known. Here the target is known, so solve the same equation for the deposit.

<!-- problem-solving: retirement-transfer -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Target balance (<var>FV</var><sub>360</sub>) = $199,149.07</div>
<div>Monthly return (<var>r</var>) = 0.005</div>
<div>Number of deposits (<var>n</var>) = 360</div></div>
<p class="variable-definitions step-result">Let <var>d</var> be the required deposit per month, in dollars.</p></li>
<li><strong>Model.</strong>
<p>Divide the known target by the future value factor for 360 deposits.</p>
<p class="model-equation step-result"><var>d</var> = <math displaystyle="true"><mfrac><mrow><msub><mi>FV</mi><mi>n</mi></msub><mo>·</mo><mi>r</mi></mrow><mrow><msup><mrow><mo>(</mo><mrow><mn>1</mn><mo>+</mo><mi>r</mi></mrow><mo>)</mo></mrow><mi>n</mi></msup><mo>−</mo><mn>1</mn></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<p>Find the unrounded amount first. Check the cent amounts on either side against the target.</p>
<div class="working">
<div class="equation-row"><span><var>d</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>199,149.07</mn><mo>·</mo><mn>0.005</mn></mrow><mrow><msup><mrow><mo>(</mo><mn>1.005</mn><mo>)</mo></mrow><mn>360</mn></msup><mo>−</mo><mn>1</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>d</var></span><span>≈</span><span>$198.2539</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p class="step-result">A $198.25 monthly deposit grows to $199,145.11. A $198.26 deposit grows to $199,155.15. Schedule $198.26 per month to meet the target.</p></li>
</ol>

</details>

## Common mistakes

- **Counting the first deposit as if it went in on the starting date.** For 480 month-end deposits, the first earns 479 monthly returns and the last earns zero.
- **Using years with a monthly rate.** Count 480 monthly deposits in the 40-year saving phase and 240 monthly withdrawals in the 20-year spending phase.
- **Carrying the savings rate into the withdrawal years.** Check the return assumed after retirement. At a 0% return, the withdrawals can total exactly the starting balance. A positive return can fund larger payments.

## Check your understanding

1. You deposit $100 at the end of each of three months. If instead you deposit at the beginning of each month, how does that change the growth of each deposit by the end of Month 3?
2. Two people retire at 65. One started investing $100 a month at 25 and the other at 35. Both earn the same positive monthly return. Why does the difference in their final balances exceed the difference in their contributions?
3. At 65, a saver has $199,149.07 and plans 240 month-end withdrawals. What monthly amount would the account support at a zero return? Why does the answer change when the return is positive?

<details>
<summary>Compare your reasoning</summary>

1. Each deposit has one extra monthly compounding period. The three deposits now earn returns for three, two, and one month, respectively.
2. The earlier saver contributes an extra $12,000. That money also earns returns during the remaining years, while both savers continue making the same monthly deposits.
3. At zero return, divide $199,149.07 by 240 to get about $829.79 per month. With positive growth, the money still invested between withdrawals helps fund later payments.

</details>

## Chapter Summary

Pick the date on which the balance matters. To find retirement savings, bring each deposit forward to the retirement date. To find retirement income, treat that balance as the present value of the withdrawals it must fund. The same payment calculation appears again in Chapter 11, where the starting balance is a loan principal.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Three Deposits</h3>
<p>You deposit $100 at the end of each of three months. The account earns 1% per month. Check the balance immediately after the third deposit.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> How many months of growth does each deposit receive?</li>
<li><strong class="exercise-number">1-2.</strong> Find the value of each deposit at the end of month three.</li>
<li><strong class="exercise-number">1-3.</strong> A friend gets $306.03 by growing all $300 for two months. Explain and correct the result.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Savings Goal</h3>
<p>A worker deposits $100 at each month-end for two years at 6% nominal annual interest compounded monthly. The goal is $2,500 immediately after the last deposit.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Identify the periodic rate and payment count.</li>
<li><strong class="exercise-number">2-2.</strong> Find the future value using the chapter’s regular-deposit formula.</li>
<li><strong class="exercise-number">2-3.</strong> How much of the balance is growth? Did growth make the difference in reaching the goal?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Deposit Timing</h3>
<p>One employee deposits $100 each month-end for one year. Another deposits $1,200 at year-end. Both accounts start empty and earn 0.5% monthly. Compare immediately after the last deposit.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> How much does each person contribute?</li>
<li><strong class="exercise-number">3-2.</strong> Which deposits earn interest before the comparison date?</li>
<li><strong class="exercise-number">3-3.</strong> Calculate the difference in balances.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Starting Earlier</h3>
<p>Two coworkers each save $100 per month at month-end until the same retirement date. One starts 20 years before retirement and the other starts 10 years before. Both earn 0.5% monthly.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> How much more does the earlier saver deposit?</li>
<li><strong class="exercise-number">4-2.</strong> Find both retirement balances. Keep full precision until the end.</li>
<li><strong class="exercise-number">4-3.</strong> How much of the difference comes from extra growth? Use the displayed balances.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Retirement Budget</h3>
<p>A retiree starts with $100,000 earning 0.5% per month and plans equal month-end withdrawals for 20 years, ending at zero.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Is $100,000 the present or future value here? Why?</li>
<li><strong class="exercise-number">5-2.</strong> Find the monthly withdrawal to the nearest cent.</li>
<li><strong class="exercise-number">5-3.</strong> Would this cover a $750 monthly expense? Quantify the difference.</li>
</ol>
</section>

[View Chapter 10 Exercise Solutions in Appendix A](appendix-a.html#chapter-10)

## Additional Resources

- [OpenStax — Methods of savings and annuities](https://openstax.org/books/contemporary-mathematics/pages/6-6-methods-of-savings)
- [Investor.gov — Compound interest calculator](https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator)

<!-- book-navigation:start -->

---

[Previous](chapter-09.md) · [Table of Contents](README.md) · [Next](chapter-11.md)

<!-- book-navigation:end -->
