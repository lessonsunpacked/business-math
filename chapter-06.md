# Chapter 6 — Expenses

Lakeview Print Services prints and delivers documents for local customers. On January 31, its manager wants to know how much it cost to run the business that month. The bank statement shows $950 for rent, an annual insurance payment, and two payments on a new copier. Which amounts belong in January’s expense report?

An **expense** is the cost of resources used during a period. Lakeview’s rent and copier depreciation are **operating expenses** because they arise from running the business. Interest on the copier loan is a **nonoperating expense** because it arises from financing. Follow Lakeview’s bills and records through the chapter. In Section 6.5 you will classify the expenses. In Section 6.6 you will bring them together in one report.

## What you will learn

- Estimate a period’s total expense from fixed amounts and charges that depend on activity.
- Calculate annual insurance premiums and assign the cost to the months covered.
- Distinguish current assets from fixed assets and use a timeline to track the amount a business reports for its equipment.
- Use salvage value and useful life to calculate straight-line depreciation, then compare the result with two other methods.
- Find monthly interest expense from a lender’s fixed total charge.
- Classify operating and nonoperating expenses by the activity that caused them.
- Use the business’s records to calculate actual monthly expenses, annual expenses, and the average expense per month.

## Before you begin

Recall the delivery agreements in Chapter 3. One fee applied to an entire order, while another charge depended on a count. The same relationship appears in a monthly bill. Write the period beside each given amount before you combine it with another.

To estimate the bill for a busy month, start by looking for two kinds of charges: those that stay the same and those tied to how much work the business does.

<p id="chapter-workbook"><a href="assets/data/Ch06-Workbook.xlsx" download="Ch06-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 6 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## 6.1 Fixed and Variable Charges

The first question in an expense estimate is what makes the bill change. Counting orders helps with a per-order fee. It tells you little about a monthly subscription.

<section class="scenario" id="scenario-dispatch-bill" aria-labelledby="scenario-dispatch-bill-title">
<p class="scenario-title" id="scenario-dispatch-bill-title">Scenario · Lakeview’s January dispatch bill</p>

Lakeview Print Services starts its January budget with $950 for office rent. To schedule deliveries, it also pays $320 per month for dispatch software plus $0.75 for each delivery entered. The manager expects 480 deliveries in January. What software expense should the manager budget alongside the rent?

</section>

A **fixed expense** stays the same in total over the stated period and activity range. A **variable expense** changes in total with activity. Here the monthly subscription is fixed, and the charge per delivery is the variable rate. The software bill combines both. Even in a month with no deliveries, the subscription would still be due.

<!-- problem-solving: dispatch-bill -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Subscription (<var>F</var>) = $320 per month</div><div>Activity charge (<var>r</var>) = $0.75 per delivery</div><div>Expected activity (<var>q</var>) = 480 deliveries in the month</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be the estimated software expense for the month, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>r</var> · <var>q</var> = usage charges for the month’s deliveries</div></div>
<p class="model-equation step-result"><var>x</var> = <var>F</var> + <var>r</var> · <var>q</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>320 + 0.75 · 480</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>320 + 360</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>680</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Budget $680 for dispatch software if Lakeview enters 480 deliveries.</li></ul></li>
</ol>

Lakeview records 480 deliveries as expected and pays the $680 software bill and the $950 rent in January. Both bills cover just that month. Its next bill covers an entire year.

## 6.2 Prepaid Expenses

Lakeview made one payment for 3 policies on January 1. How much protection did it buy, and how much of the bill belongs in January’s expenses?

An insurance **policy** describes the losses it covers, the dates of coverage (the **term**) and the most the insurer will pay for a covered loss (the **limit**). A **premium** is the price of coverage. A **deductible** is the portion of a covered loss the policyholder pays when it applies. Leave it out of the premium calculation.

Lakeview’s policy summary covers January 1 through December 31. The rates are illustrative.

| Coverage | Pricing basis | Annual quote |
| --- | --- | --- |
| Key person life | $120,000 benefit | $3 per $1,000 |
| Fire | $90,000 equipment limit | $0.60 per $100 |
| Auto | $1,000 base premium | 10% discount |

### Key person life insurance

<section class="scenario" id="scenario-key-life" aria-labelledby="scenario-key-life-title">
<p class="scenario-title" id="scenario-key-life-title">Scenario · Protecting the business</p>
<p>Lakeview depends on its lead operator. If the operator dies during the term, Lakeview, the beneficiary, receives the death benefit. What will this coverage cost?</p>
</section>

<!-- problem-solving: key-life -->

<ol>
<li><strong>Define.</strong>
<p>Benefit B = $120,000</p>
<p>Unit size U = $1,000</p>
<p>Annual rate R = $3 per unit</p>
<p class="variable-definitions step-result">Let <var>P</var> be the annual premium in dollars.</p></li>
<li><strong>Model.</strong>
<p>Price each unit of coverage.</p>
<p class="step-result">P = <math displaystyle="true"><mfrac><mtext>B</mtext><mtext>U</mtext></mfrac></math> · R</p></li>
<li><strong>Solve.</strong>
<p>P = <math displaystyle="true"><mfrac><mtext>120,000</mtext><mtext>1,000</mtext></mfrac></math> · 3</p>
<p class="step-result">P = $360</p></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Lakeview pays $360 for a year of life coverage.</li></ul></li>
</ol>

### Fire insurance

<section class="scenario" id="scenario-equipment-fire" aria-labelledby="scenario-equipment-fire-title">
<p class="scenario-title" id="scenario-equipment-fire-title">Scenario · Protecting the printing equipment</p>
<p>The fire policy covers fire damage to the equipment. How does the smaller pricing unit change the calculation?</p>
</section>

<!-- problem-solving: equipment-fire -->

<ol>
<li><strong>Define.</strong>
<p>Equipment limit L = $90,000</p>
<p>Unit size U = $100</p>
<p>Annual rate R = $0.60 per unit</p>
<p class="variable-definitions step-result">Let <var>P</var> be the annual premium in dollars.</p></li>
<li><strong>Model.</strong>
<p>Count the units using the fire policy’s unit size.</p>
<p class="step-result">P = <math displaystyle="true"><mfrac><mtext>L</mtext><mtext>U</mtext></mfrac></math> · R</p></li>
<li><strong>Solve.</strong>
<p>P = <math displaystyle="true"><mfrac><mtext>90,000</mtext><mtext>100</mtext></mfrac></math> · 0.60</p>
<p class="step-result">P = $540</p></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The annual premium covers 900 units at $0.60 each. Using the life policy’s unit size would give only 90 units.</li></ul></li>
</ol>

### Auto insurance

<section class="scenario" id="scenario-van-auto" aria-labelledby="scenario-van-auto-title">
<p class="scenario-title" id="scenario-van-auto-title">Scenario · Insuring the delivery van</p>
<p>Liability coverage pays for covered harm the driver causes to others. Collision coverage applies to damage to the van in a crash. The insurer offers a safe-driving discount on the entire base premium. What will Lakeview pay?</p>
</section>

<!-- problem-solving: van-auto -->

<ol>
<li><strong>Define.</strong>
<p>Base annual premium B = $1,000</p>
<p>Discount rate d = 0.10</p>
<p class="variable-definitions step-result">Let <var>P</var> be the annual premium in dollars.</p></li>
<li><strong>Model.</strong>
<p>Multiply the base premium by the share still due.</p>
<p class="step-result">P = B · (1 − d)</p></li>
<li><strong>Solve.</strong>
<p>P = 1,000 · (1 − 0.10)</p>
<p class="step-result">P = $900</p></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The discount saves Lakeview $100. A collision deductible would matter if the business filed a covered collision claim.</li></ul></li>
</ol>

### From annual premiums to monthly expense

Add the 3 premiums to check the January 1 payment. Use that total in the [Chapter 6 workbook](#chapter-workbook), cell C15 on **Textbook Scenarios**.

$360 + $540 + $900 = **$1,800**

<section class="scenario" id="scenario-gallery-insurance" aria-labelledby="scenario-gallery-insurance-title">
<p class="scenario-title" id="scenario-gallery-insurance-title">Scenario · Lakeview’s annual insurance premium</p>

Lakeview’s payment covers January 1 through December 31 evenly. What insurance expense belongs to January, and how much still covers future months at January 31?

</section>

The portion paid for future coverage is **prepaid insurance**. That coverage is an **asset**, a resource the business controls that provides a future benefit. Coverage to be used within the next year is a **current asset**, just like supplies Lakeview expects to use during that time. Paper on the shelf is supplies on hand. Paper used for office copies becomes supplies expense. How many months of coverage remain after January?

<!-- figure: coverage-months | The January payment buys the entire strip. At January 31, one month of coverage has been used and eleven remain. -->

![Twelve equal monthly cells run from January through December. January is shaded and the eleven future months are outlined.](assets/img/chapter-06/coverage.svg)

<!-- /figure -->

<!-- problem-solving: gallery-insurance -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Premium paid January 1 (<var>P</var>) = $1,800</div><div>Coverage (<var>N</var>) = 12 equal months</div><div>Coverage used by January 31 (<var>k</var>) = 1 month</div></div>
<p class="variable-definitions step-result">Let <var>m</var> be insurance expense for one month, in dollars.<br>
Let <var>p</var> be prepaid insurance remaining at January 31, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><math displaystyle="true"><mfrac><mrow><mi>P</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math> = premium allocated to one month of coverage</div>
<div><var>k</var> · <var>m</var> = cost of coverage already used</div>
<div><var>P</var> − <var>k</var> · <var>m</var> = amount still prepaid</div></div>
<p class="model-equation step-result"><var>m</var> = <math displaystyle="true"><mfrac><mrow><mi>P</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math><br>
<var>p</var> = <var>P</var> − <var>k</var> · <var>m</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>m</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>1,800</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>m</var></span><span>=</span><span>150</span></div>
<div class="equation-row"><span><var>p</var></span><span>=</span><span>1,800 − 150</span></div>
<div class="equation-row step-result"><span><var>p</var></span><span>=</span><span>1,650</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Report $150 of insurance expense for January. The remaining $1,650 covers February through December.</li></ul></li>
</ol>

With insurance, the policy dates tell you how long the purchase will benefit the business. Equipment also serves several periods, but its useful life has to be estimated.

<h2 id="depreciation">6.3 Depreciation of Equipment</h2>

On **January 1 of Year 1**, Lakeview Print Services buys a copier and puts it into service that same day. The manager expects it to make **240,000 copies over four years** and to have a **$600 salvage value** at the end of that time.

Lakeview uses **units-of-production depreciation** for its expense reports because it expects the copier’s wear to depend mainly on how many copies it makes. You’ll also calculate straight-line and double-declining-balance depreciation for this same machine to see how the choice of method changes the amount reported each period.

### Timing of expense recognition

After recording its insurance, Lakeview pays $60 for ten reams of colored cover paper at $6 each. It uses three reams to print internal schedules and reports in January. Only the three reams used count as this month’s **supplies expense**, a total of **$18**. The seven unused reams cost **$42**. That $42 stays in the office’s records as **supplies on hand**, a **current asset** the office expects to use within a year. The $42 is excluded from this month’s expenses. The office records the cost of those reams as an expense when it uses them.

The copier is a **fixed asset**, a physical item the office uses to run its business for more than one year. When the office buys the copier, it records the machine as an asset. As it uses the copier, it records **depreciation expense**. Whatever method the office uses, the depreciation it records for a period is an expense of that period. Land is also a fixed asset. Businesses generally do not depreciate land because it has no expected limit on its useful life.

**Book value (BV)** is the dollar amount the business shows for the copier in its accounting records on a given date. It equals the copier’s initial cost minus all depreciation recorded up to that date. **Market value** is the price the copier could sell for on that same date. Depending on its condition and what buyers will pay, its market value can be higher or lower than its book value.

Depreciation is a **non-cash expense**. Recording depreciation reduces both the copier’s book value and the office’s profit for the period. No cash leaves the bank when the office records that expense. Cash leaves when the office pays for the copier, whether in one payment or in installments.

### Equipment depreciation timeline

The copier’s invoice shows a **$5,000** purchase price and **$400** for installation. Use those figures to follow its value from the day it enters service through the end of its useful life.

- **Purchase price and initial cost.** The purchase price is $5,000. Adding installation gives an **initial cost** of $5,400, the amount recorded for the copier. Other textbooks may call this amount **acquisition cost** or **historical cost**. On January 1, Lakeview pays $1,000 of the installed cost up front and finances the remaining $4,400. Its **initial cash outlay** is the $1,000 it pays at the start. Whether Lakeview pays in full on January 1 or pays in installments, it uses the same $5,400 initial cost to calculate depreciation. Any interest on the loan is a separate expense.
- **Useful life.** This is how long the business expects to use the equipment. Lakeview expects to use its copier for **four years**. Another business might keep the same model longer if it makes fewer copies. For comparison, one company’s published estimates are 3–5 years for computer hardware and 5–7 years for office furniture and fixtures.
- **Book value (BV).** Under the straight-line method, Lakeview would record $1,200 of depreciation on its $5,400 copier in year 1. Its records would then show **$4,200** for the copier ($5,400 − $1,200). A buyer might offer only **$3,800** for it that day.
- **Salvage value (SV).** When Lakeview buys the copier, it asks, “After four years of use, how much could the office still sell it for?” The amount it expects to receive after any selling costs is the copier’s **salvage value**, also called **residual value**. Lakeview estimates **$600**, leaving **$4,800** of the initial cost to spread over four years.

When year 4 ends, the copier’s **market value** depends on its condition and what buyers are willing to pay at that time. Suppose there are no selling costs. Lakeview might sell the copier for **$800** if demand is strong or **$400** if the machine is worn. Either outcome is possible even though Lakeview used **$600** to plan depreciation.

Read {{figure:copier-book-value}} from left to right. Each dot shows the copier’s **book value (BV) on a date**. The dollar drop from one dot to the next shows the **depreciation expense for the year between those dates**. Here the dots drop by the same dollar amount each year because the graph illustrates **straight-line depreciation**.

<!-- figure: copier-book-value | The copier starts at its installed cost. Four equal annual charges bring its book value to the estimated salvage value. -->

![Book value at the start and at the end of years 1 through 4 is $5,400, $4,200, $3,000, $1,800, and $600. Each one-year interval accounts for $1,200 of depreciation.](assets/img/chapter-06/copier-book-value.svg)

<!-- /figure -->

To move from one dot to the next, start with the previous book value and subtract the depreciation expense for the period. Let <var>t</var> stand for the period you are reporting. Then <var>t</var> − 1 means the previous period, and **Dep Exp** stands for depreciation expense.

<p class="model-equation"><var>BV</var><sub>t</sub> = <var>BV</var><sub>t−1</sub> − Dep Exp<sub>t</sub></p>

In this straight-line comparison, the copier ends year 1 at $4,200. Another $1,200 of straight-line depreciation in year 2 brings the next dot to $3,000.

<p class="model-equation"><var>BV</var><sub>2</sub> = $4,200 − $1,200 = <strong>$3,000</strong></p>

To find the expense from the graph, take the difference between those two book values.

<p class="model-equation">Dep Exp<sub>2</sub> = $4,200 − $3,000 = <strong>$1,200</strong></p>

Later in this chapter, you’ll calculate the expense using three methods and see how the same copier can have a different book value at the end of its first year.

### Straight-line depreciation

Look back at {{figure:copier-book-value}}. From the start to year 1, book value falls from $5,400 to $4,200. From year 1 to year 2, it falls to $3,000. Each full year shows the same $1,200 drop. How does Lakeview calculate that annual amount?

<section class="scenario" id="scenario-office-copier" aria-labelledby="scenario-office-copier-title">
<p class="scenario-title" id="scenario-office-copier-title">Scenario · Lakeview compares depreciation methods</p>

Lakeview first considers straight-line depreciation for the $5,400 copier it puts into service on January 1. It expects four years of use and a $600 salvage value. How much straight-line depreciation expense should it include in one full year’s report and in one full month’s report?

</section>

Subtract the $600 salvage value from the $5,400 installed cost. Divide the result by four to find annual depreciation expense, then by 12 to find one full month’s expense.

<!-- problem-solving: office-copier -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Installed cost (<var>C</var>) = $5,400</div><div>Salvage value (<var>SV</var>) = $600</div><div>Useful life (<var>L</var>) = 4 years</div><div>12 months per year</div></div>
<p class="variable-definitions step-result">Let <var>a</var> be depreciation expense for one full year, in dollars.<br>
Let <var>m</var> be depreciation expense for one full month, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>C</var> − <var>SV</var> = installed cost to allocate after allowing for salvage value</div>
<div><math displaystyle="true"><mfrac><mrow><mi>a</mi></mrow><mrow><mn>12</mn></mrow></mfrac></math> = one full month’s share of annual depreciation</div></div>
<p class="model-equation step-result"><var>a</var> = <math displaystyle="true"><mfrac><mrow><mi>C</mi><mo>−</mo><mi>SV</mi></mrow><mrow><mi>L</mi></mrow></mfrac></math><br>
<var>m</var> = <math displaystyle="true"><mfrac><mrow><mi>a</mi></mrow><mrow><mn>12</mn></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>a</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>5,400</mn><mo>−</mo><mn>600</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>a</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>4,800</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math> = 1,200</span></div>
<div class="equation-row"><span><var>m</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>1,200</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>m</var></span><span>=</span><span>100</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Report $1,200 of straight-line depreciation for a full year, or $100 for one full month.</li></ul></li>
</ol>

### Units-of-production depreciation

<section class="scenario" id="scenario-copier-counter" aria-labelledby="scenario-copier-counter-title">
<p class="scenario-title" id="scenario-copier-counter-title">Scenario · A busy month at the same copier</p>

Lakeview now applies the method it chose for its reports. It estimates 240,000 copies over the copier’s life and uses the counter to track each month’s actual output. Using the monthly counts below, how much depreciation expense should it record for January? How much should it record for the full year?

</section>

The **units-of-production method** spreads cost over the expected lifetime output. Divide the $4,800 to be depreciated by the 240,000 copies expected over the copier’s life. The result is **$0.02 per copy**. Multiply each month’s copy count by that rate to find its depreciation expense.

Read January in {{figure:copier-monthly-usage}}: **6,000 copies · $0.02 = $120**. February had 3,200 copies, so its expense was $64. Follow the same calculation across the remaining months.

<!-- figure: copier-monthly-usage | Each column shows one month’s copies and depreciation expense. Adding the twelve monthly expenses gives the full-year expense. -->

![Monthly copies in year 1: Jan 6,000, Feb 3,200, Mar 4,100, Apr 3,600, May 3,900, Jun 3,300, Jul 2,800, Aug 3,700, Sep 4,200, Oct 3,500, Nov 4,000, Dec 2,700. At $0.02 per copy, the monthly expenses are $120, $64, $82, $72, $78, $66, $56, $74, $84, $70, $80, $54 respectively. Total: 45,000 copies and $900.](assets/img/chapter-06/copier-monthly-usage.svg)

<!-- /figure -->

February through December account for **39,000 copies** and **$780** of depreciation. Adding January gives **45,000 copies** and **$900** for the full year.

<!-- problem-solving: copier-counter -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Installed cost (<var>C</var>) = $5,400</div><div>Salvage value (<var>SV</var>) = $600</div><div>Lifetime output (<var>Q</var>) = 240,000 copies</div><div>January output (<var>q</var><sub>m</sub>) = 6,000 copies</div><div>Year 1 output (<var>q</var><sub>y</sub>) = 45,000 copies</div></div>
<p class="variable-definitions step-result">Let <var>r</var> be depreciation per copy, in dollars.<br>
Let <var>m</var> be January depreciation, in dollars.<br>
Let <var>y</var> be year 1 depreciation, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>C</var> − <var>SV</var> = copier cost to allocate over its working life</div>
<div><var>q</var><sub>m</sub> · <var>r</var> = depreciation for January’s copies</div>
<div><var>q</var><sub>y</sub> · <var>r</var> = depreciation for all copies made in year 1</div></div>
<p class="model-equation step-result"><var>r</var> = <math displaystyle="true"><mfrac><mrow><mi>C</mi><mo>−</mo><mi>SV</mi></mrow><mrow><mi>Q</mi></mrow></mfrac></math><br>
<var>m</var> = <var>q</var><sub>m</sub> · <var>r</var><br>
<var>y</var> = <var>q</var><sub>y</sub> · <var>r</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>r</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>5,400</mn><mo>−</mo><mn>600</mn></mrow><mrow><mn>240,000</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>r</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>4,800</mn></mrow><mrow><mn>240,000</mn></mrow></mfrac></math> = 0.02</span></div>
<div class="equation-row"><span><var>m</var></span><span>=</span><span>6,000 · 0.02 = 120</span></div>
<div class="equation-row step-result"><span><var>y</var></span><span>=</span><span>45,000 · 0.02 = 900</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>Each copy adds $0.02 to depreciation expense. Fewer copies mean less depreciation expense for the month.</li>
<li class="step-result">January depreciation expense is $120. Total depreciation expense for year 1 is $900, including January.</li>
</ul></li>
</ol>

The counter recorded 45,000 copies in year 1. To see how use affects book value over all four years, suppose Lakeview makes 90,000 copies in year 2, 75,000 in year 3, and 30,000 in year 4. Together the four years total 240,000 copies. In {{figure:copier-units-book-value}}, year 2 is the busiest. Its 90,000 copies at $0.02 per copy produce $1,800 of depreciation, so book value falls from $4,500 to $2,700.

<!-- figure: copier-units-book-value | Each dot shows book value at the date marked. The copy count below each year explains the size of that year’s drop. -->

![With annual output of 45,000, 90,000, 75,000, and 30,000 copies, book value goes from $5,400 to $4,500, $2,700, $1,200, and $600.](assets/img/chapter-06/copier-units-book-value.svg)

<!-- /figure -->

### Double-declining-balance depreciation

<section class="scenario" id="scenario-copier-declining" aria-labelledby="scenario-copier-declining-title">
<p class="scenario-title" id="scenario-copier-declining-title">Scenario · More benefit in the early years</p>

Lakeview now considers a third method for the same copier. Suppose it does its most valuable work early, before newer equipment replaces some of its functions. Under double-declining-balance depreciation, what expense would it report in the first year? What keeps its book value from dropping below $600 later?

</section>

The **double-declining-balance method** applies twice the straight-line annual rate to the opening book value each year. A four-year life gives a straight-line rate of one-fourth, so the doubled rate is 50%. The first year opens at the full $5,400 cost. Here **SV sets a floor**. If the usual percentage would take book value below $600, reduce that year’s charge to leave $600 on the books.

<!-- problem-solving: copier-declining -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Opening book value (<var>B</var>) = $5,400</div><div>Useful life (<var>L</var>) = 4 years</div><div>Salvage value (<var>SV</var>) = $600</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be year 1 depreciation, in dollars.<br>
Let <var>b</var> be book value at the end of year 1, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><math displaystyle="true"><mfrac><mrow><mn>2</mn></mrow><mrow><mi>L</mi></mrow></mfrac></math> = double the straight-line annual rate</div>
<div>(<math displaystyle="true"><mfrac><mrow><mn>2</mn></mrow><mrow><mi>L</mi></mrow></mfrac></math>) · <var>B</var> = first-year charge on opening book value</div>
<div><var>B</var> − <var>x</var> = book value remaining after that charge</div></div>
<p class="model-equation step-result"><var>x</var> = (<math displaystyle="true"><mfrac><mrow><mn>2</mn></mrow><mrow><mi>L</mi></mrow></mfrac></math>) · <var>B</var><br>
<var>b</var> = <var>B</var> − <var>x</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>Annual rate</span><span>=</span><span>2 · (<math displaystyle="true"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>) = 0.50</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>0.50 · 5,400 = 2,700</span></div>
<div class="equation-row"><span><var>b</var></span><span>=</span><span>5,400 − 2,700</span></div>
<div class="equation-row step-result"><span><var>b</var></span><span>=</span><span>2,700</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>Year 1 depreciation is $2,700. If Lakeview allocates that annual charge evenly across twelve monthly reports, each shows $225.</li>
<li class="step-result">Year 2 starts with a book value of $2,700. At 50%, year 2 depreciation expense is $1,350.</li>
</ul></li>
</ol>

Follow the opening balance down the schedule. In year 4, half of $675 would be $337.50, but only $75 of cost remains above salvage value.

| Year | Opening book value | Depreciation expense | Closing book value |
| :---: | ---: | ---: | ---: |
| 1 | $5,400 | $2,700 | $2,700 |
| 2 | $2,700 | $1,350 | $1,350 |
| 3 | $1,350 | $675 | $675 |
| 4 | $675 | $75 | $600 |

Trace the line in {{figure:copier-declining-book-value}}. The steepest drop comes in year 1, when the rate applies to the full $5,400. The last segment is nearly flat because only $75 separates the opening book value of $675 from the $600 salvage value.

<!-- figure: copier-declining-book-value | Each year starts with a smaller book value. The final charge stops book value at the estimated salvage value. -->

![Year-end book values are $2,700, $1,350, $675, and $600 from an initial $5,400. The largest drop is $2,700 in year 1 and the smallest is $75 in year 4.](assets/img/chapter-06/copier-declining-book-value.svg)

<!-- /figure -->

### Comparison of depreciation methods

The copier went into service on January 1. Both columns below show **depreciation expense**. Read across each row to see how Lakeview calculates the full year’s expense and the amount for January alone. The January amount is already included in the annual total.

<table class="method-comparison" style="width:min(100%,46rem);table-layout:fixed;min-width:42em">
<colgroup><col style="width:20%"><col style="width:40%"><col style="width:40%"></colgroup>
<thead><tr><th scope="col">Method</th><th scope="col">Year 1 depreciation expense (Jan–Dec)</th><th scope="col">January depreciation expense</th></tr></thead>
<tbody>
<tr><td><strong>Straight-line</strong></td><td><span style="white-space:nowrap"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>5,400</mn><mo>−</mo><mo>$</mo><mn>600</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math> = <strong>$1,200</strong></span></td><td>Each full month receives the same amount.<span style="display:block; white-space:nowrap"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>1,200</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> = <strong>$100</strong></span></td></tr>
<tr><td><strong>Units of production</strong></td><td><span style="white-space:nowrap">45,000 copies · $0.02 = <strong>$900</strong></span></td><td>Use January’s actual output at $0.02 per copy.<span style="display:block; white-space:nowrap">6,000 · $0.02 = <strong>$120</strong></span></td></tr>
<tr><td><strong>Double-declining balance</strong></td><td><span style="white-space:nowrap">$5,400 · 50% = <strong>$2,700</strong></span></td><td>In this example, Lakeview spreads the annual charge evenly over 12 months.<span style="display:block; white-space:nowrap"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>2,700</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> = <strong>$225</strong></span></td></tr>
</tbody>
</table>

Why use the copy counter for January? Dividing the $900 annual expense by 12 gives **$75**, the *average* per month for year 1. January’s 6,000 copies used more of the copier than an average month, so January’s expense is **$120**.

## 6.4 Monthly Interest Expense

Lakeview borrowed $4,400 toward the cost of its copier. That amount is the **principal**. The amount the lender charges for borrowing it is **interest**. To find the interest expense for January, the manager checks the terms of the loan.

<section class="scenario" id="scenario-loan-installment" aria-labelledby="scenario-loan-installment-title">
<p class="scenario-title" id="scenario-loan-installment-title">Scenario · Lakeview finances the copier</p>

Lakeview’s lender quotes a total interest charge of $1,200 for the four-year loan starting January 1. The agreement spreads that charge equally over all 48 months. How much interest expense should Lakeview record for January?

</section>

This example uses a **flat interest charge**. Each month carries the same share of the quoted interest. On a declining-balance loan, the lender calculates interest on the principal still owed, so the interest charge falls as Lakeview repays principal, assuming a fixed interest rate and equal-length periods.

<!-- problem-solving: loan-installment -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Total interest for the loan (<var>T</var>) = $1,200</div><div>Loan term (<var>N</var>) = 48 months</div></div>
<p class="variable-definitions step-result">Let <var>I</var> be the interest expense per month, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><math displaystyle="true"><mfrac><mrow><mi>T</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math> = interest expense for one month</div></div>
<p class="model-equation step-result"><var>I</var> = <math displaystyle="true"><mfrac><mrow><mi>T</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>I</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>1,200</mn></mrow><mrow><mn>48</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>I</var></span><span>=</span><span>25</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Lakeview records $25 of interest expense in January and in each remaining month of the agreement.</li></ul></li>
</ol>

### Principal and interest in the first loan payment

Assume the lender also divides the $4,400 principal into 48 equal parts, rounds each payment to cents and adjusts the final payment for rounding.

<span class="display-equation">January principal = <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>4,400</mn></mrow><mrow><mn>48</mn></mrow></mfrac></math> ≈ **$91.67**</span>

<span class="display-equation">January payment = $91.67 + $25 = **$116.67**</span>

The $91.67 reduces the amount Lakeview owes. Only the $25 interest enters January’s expenses. [Chapter 11](chapter-11.html) shows how the split changes when interest depends on the unpaid balance.

<h2 id="expense-types">6.5 Operating and Nonoperating Expenses</h2>

Two charges can relate to the same copier and belong in different parts of Lakeview’s report. To classify a charge, ask what the business was doing when it incurred the cost. Using equipment to fill orders is part of running a print shop. Borrowing money to buy that equipment is a financing activity.

<section class="scenario" id="scenario-expense-types" aria-labelledby="scenario-expense-types-title">
<p class="scenario-title" id="scenario-expense-types-title">Scenario · Lakeview reviews its remaining January records</p>

Lakeview’s manager has two January records left to enter. The shop paid $2,400 in wages to office staff who took orders and scheduled deliveries. It also paid $100 for the electricity used in the office that month. Where do those two expenses belong? Would the copier loan interest belong in the same group?

</section>

### Operating expenses

**Operating expenses** arise from the ordinary work of running the business. Both January records belong here. The employees kept customer orders moving, and electricity kept their workspace running. Other common operating expenses serve different purposes.

| Expense | What the business receives or uses |
|---|---|
| Office wages | Pay employees earn for work such as taking orders, scheduling deliveries, and helping customers. |
| Employee benefits | The employer’s cost of providing benefits to staff, such as its share of health insurance premiums. |
| Rent | The cost of using the office space for the period covered by the lease payment. |
| Utilities | Services the office consumes, such as electricity for lights and computers, water, and heat. |
| Supplies expense | The cost of materials the office uses up during the period, such as the three reams used for January’s internal reports and schedules. |
| Software expense | The cost of access to a service the business uses, such as the dispatch subscription and its per-delivery charges. |
| Business insurance | Protection during the period covered by the policy. |
| Depreciation on office equipment | The portion of the equipment’s depreciable cost assigned to the period. Lakeview’s copy count measures how much of the copier’s useful life it used in January. |
| Repairs and maintenance | Routine service that keeps existing equipment working, such as cleaning and servicing a copier. |
| Advertising | Promotion of the shop’s services, such as a local ad for same-day printing. |

### Nonoperating expenses and losses

**Nonoperating expenses and losses** arise from activities outside the shop’s ordinary work of printing, delivering orders, and running its office.

| Item | Why Lakeview would report it separately from operations |
|---|---|
| Interest expense | The $25 monthly charge from Section 6.4 is the cost of borrowing money. Even though it occurs every month, its source is financing. |
| Loss on the sale of equipment | If Lakeview sold an old copier for less than its book value, it would report a loss on the sale. Selling used equipment falls outside this shop’s usual business. |

Lakeview’s January report includes wages, electricity, and the loan interest. Repairs, advertising, and the equipment sale are examples for classification only. The copier’s down payment and the repayment of loan principal belong in the cash column in Section 6.6. The down payment helps purchase an asset, and repaying principal reduces a debt.

<h2 id="expense-summary">6.6 Monthly and Annual Expenses</h2>

A monthly expense report brings together costs from several records. The manager starts with the bills from Section 6.1, adds the insurance used in Section 6.2, the paper used and copier depreciation from Section 6.3, and the interest from Section 6.4. Section 6.5 supplies the remaining two operating expenses from the payroll records and the electricity bill.

<section class="scenario" id="scenario-flower-studio" aria-labelledby="scenario-flower-studio-title">
<p class="scenario-title" id="scenario-flower-studio-title">Scenario · Lakeview closes January</p>

Lakeview’s manager brings the January records from Sections 6.1–6.5 together. The first copier loan payment included $91.67 of principal plus the interest calculated in Section 6.4. Using these records and the earlier sections, how much expense did Lakeview incur in January? How much cash did it pay?

</section>

**Bring the January records together.** Read the insurance row across. Lakeview paid $1,800 in January, but only $150 of coverage belongs to that month. On the copier rows, the copy counter gives the expense for using the machine, and the loan agreement gives the expense for borrowing.

| January record | Expense for January | Cash paid in January |
|---|---:|---:|
| Office rent (6.1) | $950 | $950 |
| Dispatch software, including delivery charges (6.1) | $680 | $680 |
| Insurance (6.2) | $150 | $1,800 |
| Colored cover paper (6.3) | $18 for 3 reams used | $60 for 10 reams purchased |
| Copier depreciation (6.3) | $120 for 6,000 copies | $0 |
| Copier down payment (6.3) | $0 | $1,000 |
| Principal repaid (loan statement) | $0 | $91.67 |
| Copier loan interest (6.4) | $25 | $25 |
| Office wages (6.5) | $2,400 | $2,400 |
| Electricity (6.5) | $100 | $100 |
| **January total** | **$4,443** | **$7,106.67** |

<!-- problem-solving: flower-studio -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Rent (<var>R</var>) = $950</div><div>Software (<var>S</var>) = $680</div><div>Insurance used (<var>U</var>) = $150</div><div>Supplies used (<var>A</var>) = $18</div><div>Depreciation (<var>D</var>) = $120</div><div>Office wages and electricity (<var>B</var>) = $2,500 ($2,400 wages + $100 electricity)</div><div>Interest (<var>I</var>) = $25</div></div>
<p class="variable-definitions step-result">Let <var>O</var> be January operating expenses, in dollars.<br>
Let <var>N</var> be January nonoperating expenses, in dollars.<br>
Let <var>E</var> be January total expenses, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>R</var> + <var>S</var> + <var>U</var> + <var>A</var> + <var>D</var> + <var>B</var> = total cost of running the business in January</div>
<div><var>O</var> + <var>N</var> = operating and nonoperating expenses combined</div></div>
<p class="model-equation step-result"><var>O</var> = <var>R</var> + <var>S</var> + <var>U</var> + <var>A</var> + <var>D</var> + <var>B</var><br>
<var>N</var> = <var>I</var><br>
<var>E</var> = <var>O</var> + <var>N</var></p></li>
<li><strong>Solve.</strong>
<div class="working"><div class="equation-row"><span><var>O</var></span><span>=</span><span>950 + 680 + 150 + 18 + 120 + 2,500 = 4,418</span></div>
<div class="equation-row"><span><var>N</var></span><span>=</span><span>25</span></div>
<div class="equation-row step-result"><span><var>E</var></span><span>=</span><span>4,418 + 25 = 4,443</span></div></div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Lakeview incurred $4,418 in operating expenses. Interest on the copier loan was its only nonoperating expense for January. Adding that $25 brings total January expenses to $4,443.</li></ul></li>
</ol>

**Check the cash column separately.** January cash payments total **$7,106.67**. They include $1,650 for future insurance coverage, $42 for unused paper, the $1,000 down payment and $91.67 of loan principal. January expenses include $120 of depreciation, which required no cash payment when recorded.

Start with expenses and remove depreciation. Then add the cash paid for future coverage, unused paper, the down payment and principal.

<span class="display-equation">$4,443 − $120 = $4,323</span>

<span class="display-equation">$4,323 + $1,650 + $42 + $1,000 + $91.67 = **$7,106.67**</span>

**Extend the report through December.** At year-end, Lakeview’s records show 4,800 deliveries, 96 reams used, and 45,000 copies made. Payroll records show $28,680 of wages for the year, and electricity bills total $1,320. These counts and amounts include January. The rent, software subscription, insurance, and loan terms stayed the same. What were Lakeview’s total expenses for the year, and what was its average expense per month?

| Expense | Year 1 calculation | Year 1 expense |
|---|---|---:|
| Rent (6.1) | 12 months · $950 | $11,400 |
| Dispatch software (6.1) | (12 months · $320) + (4,800 deliveries · $0.75) | $7,440 |
| Insurance (6.2) | 12 months · $150 | $1,800 |
| Colored cover paper used (6.3) | 96 reams · $6 | $576 |
| Copier depreciation (6.3) | 45,000 copies · $0.02 | $900 |
| Office wages (6.5) | Year’s payroll records | $28,680 |
| Electricity (6.5) | Year’s electricity bills | $1,320 |
| **Operating expenses** | **$11,400 + $7,440 + $1,800 + $576 + $900 + $28,680 + $1,320** | **$52,116** |
| **Nonoperating expenses** | Copier loan interest (6.4), 12 months · $25 | **$300** |
| **Total expenses** | **$52,116 + $300** | **$52,416** |

**Find the monthly average.** Divide the annual total by the number of months it covers.

<p class="model-equation"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>52,416</mn></mrow><mrow><mn>12</mn><mtext> months</mtext></mrow></mfrac></math> = <strong>$4,368 per month</strong></p>

January’s actual expense was **$4,443**, or **$75 above** the monthly average. The January report uses that month’s activity and bills. The average spreads the full year’s expenses evenly across twelve months.

## Hands-On Practice

Now apply Lakeview’s approach to a separate decision. It is considering opening a print-equipment repair counter next year. The proposed counter has its own budget.

<section class="scenario" id="scenario-repair-counter" aria-labelledby="scenario-repair-counter-title">
<p class="scenario-title" id="scenario-repair-counter-title">Scenario · Lakeview budgets for a new repair counter</p>

Lakeview expects the proposed counter to handle 240 repair jobs in its first full month. Space costs $600 per month, and each job uses $1.50 in cleaning supplies. A $960 policy covers twelve equal months. A diagnostic tool cost $2,700, has a $300 estimated salvage value, and uses straight-line depreciation over 40 months. What monthly operating expense should the manager budget for these items? Which amount would change if more jobs came in under the same terms?

</section>

Only one of the four expenses uses the job count. Convert the other figures into amounts for one full month before adding.

<details>
<summary>Check the monthly estimate</summary>

<!-- problem-solving: repair-counter -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Space (<var>R</var>) = $600 per month</div><div>Cleaning supplies (<var>r</var>) = $1.50 per job</div><div>Expected jobs (<var>q</var>) = 240</div><div>Insurance premium (<var>P</var>) = $960</div>
<div>Months of coverage (<var>N</var>) = 12 months</div><div>Tool cost (<var>C</var>) = $2,700</div><div>Salvage value (<var>SV</var>) = $300</div><div>Useful life (<var>L</var>) = 40 months</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be the total estimated monthly expense for these items, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>r</var> · <var>q</var> = cleaning supplies for the month’s jobs</div>
<div><math displaystyle="true"><mfrac><mrow><mi>P</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math> = one month of insurance coverage</div>
<div><math displaystyle="true"><mfrac><mrow><mi>C</mi><mo>−</mo><mi>SV</mi></mrow><mrow><mi>L</mi></mrow></mfrac></math> = one month of tool depreciation</div></div>
<p class="model-equation step-result"><var>x</var> = <var>R</var> + <var>r</var> · <var>q</var> + <math displaystyle="true"><mfrac><mrow><mi>P</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math> + <math displaystyle="true"><mfrac><mrow><mi>C</mi><mo>−</mo><mi>SV</mi></mrow><mrow><mi>L</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>600 + 1.50 · 240 + <math displaystyle="true"><mfrac><mrow><mn>960</mn></mrow><mrow><mn>12</mn></mrow></mfrac></math> + <math displaystyle="true"><mfrac><mrow><mn>2,700</mn><mo>−</mo><mn>300</mn></mrow><mrow><mn>40</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>600 + 360 + 80 + 60</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>1,100</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Budget $1,100 for 240 jobs. Under these terms, each additional job adds $1.50 in cleaning supplies.</li></ul></li>
</ol>

</details>

## Common mistakes

If a monthly estimate looks too high, examine the period covered by each charge and how often you counted it. The arithmetic can be correct even when a bill has been assigned to the wrong month.

- **Multiplying every fee by activity.** Mark the unit on each fee. A monthly charge enters the monthly estimate once.
- **Charging the full annual premium to the first month.** Check the coverage dates and how much coverage the reporting period uses.
- **Counting equipment twice.** For the equipment in these examples, use its monthly depreciation in the expense estimate. Use the purchase payment on the cash budget for the period when it was paid.

## Check your understanding

For each expense, decide what makes it change and when the business receives the benefit.

1. A room costs the same monthly rent whether a class has 10 or 15 learners. If enrollment grows within that range, what happens to total rent and rent per learner?
2. A manager calculating straight-line depreciation divides equipment cost by its useful life and ignores a positive residual value. In which direction does this change the depreciation estimate?
3. A six-month premium was paid in December for coverage starting January 1. What belongs in January’s expense report and January’s cash budget for this policy?
4. A copier has reached its $600 SV. A manager proposes applying the double-declining rate for one more year. What would you tell the manager?
5. Lakeview pays for routine copier maintenance and pays interest on the copier loan. How would you classify each expense, and why?

<details>
<summary>Compare your reasoning</summary>

1. Total rent stays the same.<br>
   Rent per learner falls because more learners share the fixed amount.
2. Monthly depreciation would be too high.<br>
   Subtract the residual value before spreading the cost over the useful life.
3. Record one-sixth of the premium as January insurance expense, assuming equal monthly coverage.<br>
   The December payment has already been made, so this policy requires no January cash payment.
4. Record $0 of additional depreciation expense.<br>
   The copier’s book value already equals its $600 salvage value.
5. Routine maintenance is an operating expense because it keeps the copier available for print jobs.<br>
   Interest is a nonoperating expense because it arises from borrowing.

</details>

## Chapter Summary

Start a monthly estimate by naming the period and the expected level of activity. Enter fixed charges once, apply variable rates to their activity, and allocate longer-term costs to the months that use them. If the question is about cash, return to the payment dates. For depreciation, identify the method and the amount the business expects to recover at the end. [Chapter 11](chapter-11.html) returns to interest expense and shows how a lender splits each installment between interest and principal. In Chapter 7, you’ll consider what a shop can charge its customers and how much revenue a price will bring in.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Work through the following five business scenarios. You may work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Laundry Service</h3>
<p>A café pays $65 per month plus $0.30 per towel washed. It sends 450 towels in May and 600 in June.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> What would the café owe for a month with no towels under this agreement?</li>
<li><strong class="exercise-number">1-2.</strong> Calculate both bills.</li>
<li><strong class="exercise-number">1-3.</strong> Explain the change using only the additional towels.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Annual Coverage</h3>
<p>A studio pays $1,440 on October 1 for 12 months of insurance beginning that day. Coverage is earned evenly.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> How much cash leaves in October, and how much expense belongs to October?</li>
<li><strong class="exercise-number">2-2.</strong> How much coverage has been used by December 31 in dollars?</li>
<li><strong class="exercise-number">2-3.</strong> The owner records $1,440 as this year’s expense. What amount belongs to next year?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Delivery Cart</h3>
<p>A cart costs $6,600 installed. The shop expects $600 salvage value after five years and uses straight-line depreciation.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> How much cost should be spread over the cart’s useful life?</li>
<li><strong class="exercise-number">3-2.</strong> Find annual and monthly depreciation.</li>
<li><strong class="exercise-number">3-3.</strong> The cart enters service April 1. Is $1,200 appropriate through December 31?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Monthly Interest</h3>
<p>A shop pays 9% annual simple interest on the balance at the start of each month, using one twelfth of a year per month. July opens at $8,000 and August at $6,000.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> What monthly rate applies?</li>
<li><strong class="exercise-number">4-2.</strong> Compute both interest expenses.</li>
<li><strong class="exercise-number">4-3.</strong> A manager budgets $60 again for August. Explain the difference using the change in balance.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — June Expense Report</h3>
<p>In June a studio pays $900 rent for June and $600 for six months of software starting June 1. Equipment depreciation is $75 per month. These are the only items.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Which item adds expense without a June payment?</li>
<li><strong class="exercise-number">5-2.</strong> Find June cash paid and June expense.</li>
<li><strong class="exercise-number">5-3.</strong> Explain the gap to the owner.</li>
</ol>
</section>

[View Chapter 6 Exercise Solutions in Appendix A](appendix-a.html#chapter-06)

## Additional Resources

- [OpenStax — Operating expenses and other items on the income statement](https://openstax.org/books/principles-finance/pages/5-1-the-income-statement)
- [OpenStax — Fixed and variable cost behavior](https://openstax.org/books/principles-managerial-accounting/pages/2-2-identify-and-apply-basic-cost-behavior-patterns)
- [OpenStax — Straight-line depreciation and other allocation methods](https://openstax.org/books/principles-financial-accounting/pages/11-3-explain-and-apply-depreciation-methods-to-allocate-capitalized-costs)
- [Example of useful-life estimates in a company’s financial statements](https://www.sec.gov/Archives/edgar/data/1652535/000162828025006992/R24.htm)

<!-- book-navigation:start -->

---

[Previous](chapter-05.md) · [Table of Contents](README.md) · [Next](chapter-07.md)

<!-- book-navigation:end -->
