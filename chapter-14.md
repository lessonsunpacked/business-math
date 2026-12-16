# Chapter 14 — Statistics and Probability

Lakeside Print starts each morning with 20 reams of paper. On some days the shop has paper left over. On others, the owner pays for a rush delivery to finish the day’s orders. Would it cost less to reserve five extra reams every morning?

In [Chapter 13](chapter-13.html#figure-13-2), you saw how much Lakeside had invested in inventory on June 30. To decide how much paper to keep tomorrow, the owner needs a different record. **Statistics** helps us summarize how much paper customers requested each day. **Probability** helps us use that history to estimate the chance of running short.

## What you will learn

- Organize daily records into a frequency table and read a bar chart and a histogram.
- Calculate the mean, median and mode and explain what each tells the owner.
- Compare demand using the range and standard deviation, and explain how useful the mean is for planning daily stock.
- Estimate the probability of running short and the probability of meeting demand.
- Compare stocking plans by their expected daily cost.

<p id="chapter-workbook"><a href="assets/data/Ch14-Workbook.xlsx" download="Ch14-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 14 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## Before you begin

Recall from [Chapter 2](chapter-02.html) that you can express a part of a whole as a fraction, decimal or percentage. Keep probabilities as fractions or unrounded decimals when multiplying by a dollar amount. Round final costs to the nearest cent.

Lakeside measures paper in **reams**, each containing 500 sheets. For this example, customers order in whole reams of one paper type. The shop starts each day with a chosen quantity and can get one rush delivery to cover any shortfall. The example uses 20 fictional business days and assumes the next few weeks have similar customers and order patterns.

<style>
/* Keep the macron when copying. Draw it across the full italic letter at any zoom. */
.lesson-content .x-bar {
  display:inline-block;
  position:relative;
  font-style:italic;
  line-height:1;
  padding-inline:.06em .16em;
}
.lesson-content .x-bar > span {
  position:absolute;
  inset:.065em .025em auto .05em;
  height:0;
  overflow:hidden;
  border-top:max(1px,.09em) solid currentColor;
}
.lesson-content .demand-table { width:min(100%,30rem); table-layout:fixed; }
.lesson-content .demand-table :is(th,td) { text-align:center; vertical-align:middle; padding:.37em .2em; }
.lesson-content .demand-table.totals { width:min(100%,26rem); }
.lesson-content .demand-table.totals th:last-child { width:40%; }
.lesson-content .stats-work { font-variant-numeric:tabular-nums; }
.lesson-content .stats-work :is(td,th) { text-align:center; padding:.38em .6em; vertical-align:middle; }
.lesson-content .stats-work tfoot {background:#eef5fb}
.lesson-content .median-five {width:min(100%,20rem);}
.lesson-content .stats-work.mean-work td {white-space:nowrap;}
.lesson-content .median-five tr > :nth-child(4) { background:#d6f2e9; color:#12534b; font-weight:700; }
.lesson-content .stats-work .number { text-align:right; }
@media(max-width:500px) {
  .lesson-content .stats-work :is(th,td) {padding:.4em .26em;}
  .lesson-content .mean-work :is(th,td) {padding:.4em .24em;}
  .lesson-content .mean-work {font-size:.9em;}
  .lesson-content .demand-table.totals td:last-child {font-size:.93em;}
}
.lesson-content .demand-table.totals tbody th { background:white; font-weight:400; }
.lesson-content .demand-table.totals tfoot :is(th,td) { background:#eef5fb; }
.lesson-content .demand-table.plans { width:auto; table-layout:auto; }
.lesson-content .demand-table.plans :is(th,td) { padding:.46em .75em; }
@media (max-width:500px) {
  .lesson-content .demand-table.plans :is(th,td) { padding:.4em .3em; text-wrap:balance; }
}
</style>

<h2 id="organize-demand">14.1 Frequency Distributions, Bar Charts, and Histograms</h2>

If the shop starts with 20 reams and customers ask for 25, a count of paper taken from the shelf stops at 20. The order log still shows all 25 requested. Use that log to measure **demand**, including requests the shop could not fill immediately.

Each demand value below is one **observation**, the total reams requested on one business day. Read each row from Monday to Friday. Monday of Week 1 is Day 1. Friday is Day 5. The following Monday is Day 6. The day numbers in the spreadsheet follow this order.

<table class="demand-table weekly" id="daily-log">
<caption>Daily demand at Lakeside Print (reams)</caption>
<thead><tr><th scope="col">Week</th><th scope="col">Mon</th><th scope="col">Tue</th><th scope="col">Wed</th><th scope="col">Thu</th><th scope="col">Fri</th></tr></thead>
<tbody>
<tr><th scope="row">1</th><td>16</td><td>18</td><td>25</td><td>12</td><td>16</td></tr>
<tr><th scope="row">2</th><td>18</td><td>30</td><td>16</td><td>12</td><td>25</td></tr>
<tr><th scope="row">3</th><td>25</td><td>16</td><td>12</td><td>16</td><td>18</td></tr>
<tr><th scope="row">4</th><td>16</td><td>25</td><td>18</td><td>30</td><td>16</td></tr>
</tbody>
</table>

<p><a href="assets/data/lakeside-demand.csv" download>Download the 20 daily observations (CSV)</a> to follow along in Excel. Column A numbers the days. Column B holds Lakeside’s demand in <strong>B2 through B21</strong>. Row 1 contains headings, so Day 1 is in row 2. Column C holds demand at Riverside Print, the shop compared with Lakeside in Section 14.3.</p>

### Frequency and relative frequency

In the daily log, 25 is a quantity of paper. To find out how often the shop needed that quantity, count the days marked 25. That count is the **frequency**. A **relative frequency** is that count divided by the total number of observations. Use days for both counts because each observation represents one day.

<section class="scenario" id="scenario-count-days" aria-labelledby="scenario-count-days-title">
<p class="scenario-title" id="scenario-count-days-title">Scenario · Exactly 25 reams</p>

Use the [daily log](#daily-log). What percentage of the 20 business days had total demand of exactly 25 reams?

</section>

Read across one week at a time. The entries of 25 fall on Wednesday of Week 1, Friday of Week 2, Monday of Week 3 and Tuesday of Week 4. That gives us four days to count.

<!-- problem-solving: count-days -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Days with demand of exactly 25 reams (<var>f</var>) = 4 days</div>
<div>Total days (<var>n</var>) = 20 days</div></div>
<p class="variable-definitions step-result">Let <var>r</var> be the relative frequency of 25 reams, as a decimal.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><math displaystyle="true"><mfrac><mrow><mi>f</mi></mrow><mrow><mi>n</mi></mrow></mfrac></math> = share of days with that demand</div></div>
<p class="model-equation step-result"><var>r</var> = <math displaystyle="true"><mfrac><mrow><mi>f</mi></mrow><mrow><mi>n</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>r</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span></span><span>=</span><span>0.20</span></div>
<div class="work-note">Convert the decimal to a percentage. Since 0.20 · 100 = 20, attach the percent sign to 20.</div>
<div class="equation-row step-result"><span><var>r</var></span><span>=</span><span>20%</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">On 4 of the 20 business days (20%), all customer orders for the day added up to exactly 25 reams.</li>
<li>For example, the 25 in Week 1 is Wednesday’s total. That Wednesday counts as one of the four days, regardless of how many orders the shop received.</li></ul></li>
</ol>

Repeat the count and division for each distinct quantity to make a **frequency distribution**. Trace the 25-ream row across the table. The first number measures paper, the second counts days and the last gives the share of days.

<table class="demand-table totals" id="frequency-distribution">
<caption>Frequency distribution of daily demand</caption>
<thead><tr><th scope="col">Demand<br>(reams)</th><th scope="col">Frequency<br>(days)</th><th scope="col">Relative<br>frequency</th></tr></thead>
<tbody>
<tr><th scope="row">12</th><td>3</td><td><math displaystyle="true"><mfrac><mrow><mn>3</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 15%</td></tr>
<tr><th scope="row">16</th><td>7</td><td><math displaystyle="true"><mfrac><mrow><mn>7</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 35%</td></tr>
<tr><th scope="row">18</th><td>4</td><td><math displaystyle="true"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 20%</td></tr>
<tr><th scope="row">25</th><td>4</td><td><math displaystyle="true"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 20%</td></tr>
<tr><th scope="row">30</th><td>2</td><td><math displaystyle="true"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 10%</td></tr>
</tbody>
<tfoot><tr><th scope="row">Total</th><td>20</td><td>100%</td></tr></tfoot>
</table>

### Bar charts and histograms

A **bar chart** uses a separate bar for each distinct value or category. When you graph frequencies, the height of each bar shows how often that value or category occurs.

A **histogram** groups numerical values into intervals. The bars touch because the intervals are adjacent. When the intervals have equal widths, you can use bar height to compare their frequencies.

Compare the charts in {{figure:demand-charts}}. To find the number of days with **exactly 16 reams**, look at the bar labeled 16 on the left. It shows 7 days. For **10 through 19 reams**, the histogram combines three rows from the frequency table.

- 12 reams occurred on 3 days.
- 16 reams occurred on 7 days.
- 18 reams occurred on 4 days.

The first histogram bar therefore represents **3 + 7 + 4 = 14 days**. The next interval, 20–29, contains the four 25-ream days. The last interval, 30–39, contains the two 30-ream days. Together, the bars account for all 14 + 4 + 2 = 20 days.

<!-- figure: demand-charts | A single bar on the right can combine several bars from the left. Both charts count the same days. -->

![The bar chart shows 3, 7, 4, 4 and 2 days at 12, 16, 18, 25 and 30 reams. The histogram groups them into 14 days at 10–19, 4 at 20–29 and 2 at 30–39.](assets/img/chapter-14/demand-charts.svg)

<!-- /figure -->

<h2 id="central-tendency">14.2 Mean, Median, and Mode</h2>

What does a typical day look like at Lakeside? It depends on what the owner wants to know. The **mean**, **median** and **mode** are three **measures of central tendency**. They can give different answers because each uses the daily records in a different way.

- **Mean.** If the shop spread the total demand evenly over all the days, how many reams would each day get?
- **Median.** What is the middle demand value when you sort the quantities from smallest to largest?
- **Mode.** Which daily quantity did the shop see most often?

<h3 id="mean">Mean</h3>

To find the mean, add the quantities for every day and divide by the number of days. The symbol for the mean is <var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var>, pronounced “x-bar.” The bar over the letter distinguishes the average from an individual observation, <var>x</var>.

<section class="scenario" id="scenario-typical-demand" aria-labelledby="scenario-typical-demand-title">
<p class="scenario-title" id="scenario-typical-demand-title">Scenario · Average daily demand</p>

Lakeside’s owner wants to budget for paper. Use the [frequency distribution in Section 14.1](#frequency-distribution) to find total demand for the period and the mean number of reams per business day.

</section>

In the [daily log](#daily-log), look for **12 reams**. You’ll find three entries. They fall on Thursday of Week 1 (Day 4), Thursday of Week 2 (Day 9) and Wednesday of Week 3 (Day 13). Each entry represents the orders for a different day.

- **Add the daily quantities.** The two Thursdays account for 12 + 12 = 24 reams. Adding Wednesday’s orders brings the total to 24 + 12 = **36 reams**.
- **Use the frequency table.** The first row shows 12 reams per day and a frequency of 3 days. Multiply 12 · 3 = **36 reams**.

Those 36 reams cover only the three days when customers requested 12 reams. To find the total for all 20 days, calculate the other row totals and add them together.

<!-- problem-solving: typical-demand -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Daily demand (<var>x</var>) = reams requested in one day</div>
<div>Frequency (<var>f</var>) = number of days with that demand</div>
<div>Number of business days (<var>n</var>) = 20 days</div></div>
<p class="variable-definitions step-result">Let <var>T</var> be total demand for the period, in reams.<br>Let <var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var> be the mean daily demand, in reams per day.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>x</var> · <var>f</var> = total reams for one row of the frequency table</div></div>
<p class="model-equation step-result"><var>T</var> = sum of the row totals in reams<br><var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var> = <math displaystyle="true"><mfrac><mrow><mi>T</mi></mrow><mrow><mi>n</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<p>Multiply across each row. Then add down the last two columns separately.</p>
<table class="stats-work mean-work">
<caption>From daily demand to total reams</caption>
<thead><tr><th scope="col">Daily<br>demand<br>(reams)</th><th scope="col">Frequency<br>(days)</th><th scope="col">Row total<br>(reams)</th></tr></thead>
<tbody>
<tr><th scope="row">12</th><td>3</td><td class="number">12 · 3 = 36</td></tr>
<tr><th scope="row">16</th><td>7</td><td class="number">16 · 7 = 112</td></tr>
<tr><th scope="row">18</th><td>4</td><td class="number">18 · 4 = 72</td></tr>
<tr><th scope="row">25</th><td>4</td><td class="number">25 · 4 = 100</td></tr>
<tr><th scope="row">30</th><td>2</td><td class="number">30 · 2 = 60</td></tr>
</tbody>
<tfoot><tr><th scope="row">Total</th><td>20 days</td><td class="number">380 reams</td></tr></tfoot>
</table>
<div class="working">
<div class="equation-row"><span><var>n</var></span><span>=</span><span>3 + 7 + 4 + 4 + 2 = 20 days</span></div>
<div class="equation-row"><span><var>T</var></span><span>=</span><span>36 + 112 + 72 + 100 + 60</span></div>
<div class="equation-row"><span></span><span>=</span><span>380 reams</span></div>
<div class="equation-row"><span><var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>380</mn><mspace width="0.25em"></mspace><mtext>reams</mtext></mrow><mrow><mn>20</mn><mspace width="0.25em"></mspace><mtext>days</mtext></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span></span><span>=</span><span>19 reams per day</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Lakeside averaged 19 reams per business day.</li>
<li>No day in the log had exactly 19 reams. The owner can use this average to budget for paper across a similar period.</li></ul></li>
</ol>

<h3 id="median">Median</h3>

The **median** is the middle value of a sorted list. Here the quantities are measured in **reams**, so the median is also in reams. Each day supplies one quantity. Keep repeated quantities when you sort, because each one represents a separate observation.

<h4 id="median-odd">Median of an odd number of values</h4>

Use just **Week 2** of the [daily log](#daily-log). From Monday through Friday, customers requested 18, 30, 16, 12 and 25 reams. Arrange those five quantities from smallest to largest.

<table class="stats-work median-five">
<caption>Week 2 sorted by daily demand</caption>
<thead><tr><th scope="col">Position</th><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th></tr></thead>
<tbody><tr><th scope="row">Reams</th><td>12</td><td>16</td><td><strong>18</strong></td><td>25</td><td>30</td></tr></tbody>
</table>

Two values lie on each side of position 3. Read the quantity in that position. **The median is 18 reams.** It came from Monday’s orders, even though Monday was the first day of the week. When there is one middle value, use it as it stands. Do not add the neighboring values or divide by two.

<h4 id="median-even">Median of an even number of values</h4>

Now use **all four weeks**. With 20 quantities, the middle falls between two positions. Find the demand in each of those positions and average just those two quantities.

<section class="scenario" id="scenario-median" aria-labelledby="scenario-median-title">
<p class="scenario-title" id="scenario-median-title">Scenario · Median daily demand</p>

What is the median daily demand, in reams, for the full four weeks?

</section>

First find the **positions**. Split the 20 sorted quantities into two equal groups.
<span class="display-equation">Values in each half = <math displaystyle="true"><mfrac><mrow><mn>20</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> = **10**</span>
The first half ends at position 10, and the second begins at position 10 + 1 = 11.

Now find the **values**. In {{figure:middle-pair}}, the small numbers above the boxes show positions. The numbers inside the boxes show reams. Start with three 12s, followed by seven 16s. That puts the last 16 at position 3 + 7 = 10. The first 18 comes next, at position 11.

<!-- figure: middle-pair | The two highlighted boxes contain 16 and 18 reams. There are nine other observations on either side of the pair. -->

![Sorted demand in reams. Positions 1–3 contain 12, 4–10 contain 16, 11–14 contain 18, 15–18 contain 25, and 19–20 contain 30. Positions 10 and 11 hold the middle values 16 and 18.](assets/img/chapter-14/middle-pair.svg)

<!-- /figure -->

<!-- problem-solving: median -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Demand at position 10 in the sorted list (<var>A</var>) = 16 reams</div>
<div>Demand at position 11 in the sorted list (<var>B</var>) = 18 reams</div></div>
<p class="variable-definitions step-result">Let <var>M</var> be the median daily demand, in reams.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>A</var> + <var>B</var> = total reams for the two middle observations</div></div>
<p class="model-equation step-result"><var>M</var> = <math displaystyle="true"><mfrac><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow><mrow><mn>2</mn></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<p>Average the two demand values, 16 and 18 reams. The frequencies of 7 days and 4 days helped us locate those values. Only the quantities in reams enter the average.</p>
<div class="working">
<div class="equation-row"><span><var>M</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>16</mn><mo>+</mo><mn>18</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>34</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span></span><span>=</span><span>17 reams</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The median is 17 reams. Demand fell below 17 on 10 days and above 17 on the other 10 days.</li>
<li>Check the two halves in the frequency table. Below 17, count 3 + 7 = 10 days. Above 17, count 4 + 4 + 2 = 10 days.</li></ul></li>
</ol>

<h3 id="mode">Mode</h3>

Read down the **Frequency (days)** column in the [frequency distribution](#frequency-distribution). The counts are 3, 7, 4, 4 and 2. The largest count is **7 days**. Read across that row to the demand column. The quantity that occurred seven times was **16 reams**, so 16 reams is the mode.

The mode is useful when the employee preparing paper wants to know the most common daily quantity. If two different quantities tie for the highest frequency and occur more often than the others, both are modes.

### Comparison of the mean, median, and mode

Each measure answers a different question about the same log. You can check the results in Excel by entering each formula in a separate empty cell. Use the 20 daily quantities in column B.

<table class="stats-work">
<caption>Lakeside’s original 20 business days</caption>
<thead><tr><th scope="col">Measure</th><th scope="col">Demand</th><th scope="col">Excel formula</th></tr></thead>
<tbody>
<tr><th scope="row">Mean</th><td>19 reams per day</td><td><code>=AVERAGE(B2:B21)</code></td></tr>
<tr><th scope="row">Median</th><td>17 reams</td><td><code>=MEDIAN(B2:B21)</code></td></tr>
<tr><th scope="row">Mode</th><td>16 reams</td><td><code>=MODE.SNGL(B2:B21)</code></td></tr>
</tbody></table>

<h3 id="outlier">Effects of an outlier on the mean, median, and mode</h3>

The [daily log](#daily-log) has two 30-ream days. Tuesday of Week 2 is **Day 7**. Thursday of Week 4 is **Day 19**. Suppose a convention adds an order for 60 reams on **Day 19 only**. Day 7 stays at 30.

- **Day 19 demand** increases from 30 to 30 + 60 = **90 reams**.
- **Total demand** increases from 380 to 380 + 60 = **440 reams**. The original total already includes Day 19’s original 30 reams.
- **Mean demand.** The log still contains 20 days because the order arrived on an existing business day.
  <span class="display-equation"><var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var> = <math displaystyle="true"><mfrac><mrow><mn>440</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = **22 reams per day**</span>
- **Median demand** stays at **17 reams**. The change affects only the high end of the sorted list. Positions 10 and 11 still hold 16 and 18.
- **Mode** stays at **16 reams**. That quantity still occurs on seven days, more than any other quantity.

The 90-ream day is an **outlier**, a value unusually far from the rest. If the convention is a one-time event, the median may describe an ordinary day better. The owner still needs to include the extra 60 reams when budgeting for a similar event.

**Return to the original log for the rest of the chapter.** Day 19 is back to 30 reams, and the mean is back to 19 reams per day.

<h2 id="dispersion">14.3 Range and Standard Deviation</h2>

How far can demand move away from the average of 19 reams per day? **Dispersion** describes how spread out the observations are. The **range** looks at the two extremes. **Standard deviation (SD)** uses every observation. First measure how far one day’s demand lies from the mean, then combine those measurements for the whole period.

### Range

Use the smallest and largest **daily quantities** in the [frequency distribution](#frequency-distribution). The frequency column will tell you how often each extreme occurred.

<section class="scenario" id="scenario-range" aria-labelledby="scenario-range-title">
<p class="scenario-title" id="scenario-range-title">Scenario · Quiet and busy days</p>

The quietest days required 12 reams each. The busiest days required 30 reams each. What was the difference in demand between these two extremes?

</section>

<!-- problem-solving: range -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Highest daily demand (<var>H</var>) = 30 reams</div>
<div>Lowest daily demand (<var>L</var>) = 12 reams</div></div>
<p class="variable-definitions step-result">Let <var>R</var> be the range of daily demand, in reams.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div>Subtract the lowest daily quantity from the highest.</div></div>
<p class="model-equation step-result"><var>R</var> = <var>H</var> − <var>L</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>R</var></span><span>=</span><span>30 − 12</span></div>
<div class="equation-row step-result"><span></span><span>=</span><span>18 reams</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Lakeside needed 18 more reams on its busiest days than on its quietest days.</li>
<li>The range would be unchanged if the shop had only one 30-ream day. It tells us the size of the gap, but leaves out how often the shop was busy.</li></ul></li>
</ol>

<h3 id="deviations">Deviations from the mean</h3>

A **deviation** tells you how far **one day’s demand** falls above or below the mean. Subtract the mean from that day’s quantity.

In [Section 14.2](#central-tendency), customers requested a total of 380 reams over 20 business days.

<span class="display-equation"><var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var> = <math displaystyle="true"><mfrac><mrow><mn>380</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = **19 reams per day**</span>

Use this mean of 19 reams per day for every observation.

Take Day 7, Tuesday of Week 2. The [daily log](#daily-log) shows **30 reams**. Subtracting the mean gives **30 − 19 = +11 reams**. The positive sign tells us that demand was 11 reams above average.

Now take Day 1, Monday of Week 1. Demand was **16 reams**, so **16 − 19 = −3 reams**. The negative sign tells us that demand was 3 reams below average. Its distance from the mean is 3 reams.

<table class="stats-work">
<caption>Daily demand minus the mean of 19 reams</caption>
<thead><tr><th scope="col">Demand<br>(reams)</th><th scope="col">Deviation<br>(reams)</th><th scope="col">Meaning</th></tr></thead>
<tbody>
<tr><th scope="row">12</th><td>12 − 19 = −7</td><td>7 below</td></tr>
<tr><th scope="row">16</th><td>16 − 19 = −3</td><td>3 below</td></tr>
<tr><th scope="row">18</th><td>18 − 19 = −1</td><td>1 below</td></tr>
<tr><th scope="row">25</th><td>25 − 19 = +6</td><td>6 above</td></tr>
<tr><th scope="row">30</th><td>30 − 19 = +11</td><td>11 above</td></tr>
</tbody></table>

In {{figure:deviation}}, start at the dashed line for 19 reams. Follow the arrow to the day’s demand. Moving left gives a negative deviation. Moving right gives a positive deviation.

<!-- figure: deviation | The length of each arrow shows the distance from 19 reams. The shortest arrow ends at 18, just one ream below the mean. -->

![At Lakeside, the arrows to 12, 16 and 18 reams point left from 19 by 7, 3 and 1 reams. The arrows to 25 and 30 point right by 6 and 11 reams.](assets/img/chapter-14/deviation.svg)

<!-- /figure -->

<h3 id="standard-deviation">Standard deviation</h3>

Day 7’s deviation of **+11 reams** tells us that customers requested 11 more reams than average that day. Was demand close to the average on most other days, or did it often vary by several reams? To answer that question, consider all 20 deviations.

**The mean tells us what to expect on average. The standard deviation tells us how much actual demand tends to vary around that average.**

Standard deviation combines all 20 deviations into a single number measured in reams. A smaller SD means daily quantities tend to stay closer to the mean. A larger SD means they vary more. If demand is exactly the same every day, the SD is zero.

Why use squares? Look at Monday, Wednesday and Friday of [Week 1](#daily-log). On Monday and Friday, demand was 16 reams, so each deviation was 16 − 19 = −3 reams. On Wednesday, demand was 25 reams, so its deviation was 25 − 19 = +6 reams.

- **Add the signed deviations.** The result is −3 + 6 − 3 = 0. The differences cancel even though none of those days had demand of 19 reams.
- **Square each deviation first.** The two negative deviations each give (−3) · (−3) = 9. The positive deviation gives 6 · 6 = 36. Now all three days contribute to the sum, 9 + 36 + 9 = 54 squared reams.

For the full period, square each deviation, average the squares and take the square root to return to reams.

<h4 id="sd-excel">Population standard deviation in Excel</h4>

The population here consists of **all 20 days in this period**. Use the [downloadable daily log](assets/data/lakeside-demand.csv) to compare Lakeside Print with a second shop, Riverside Print.

1. In an empty cell, enter `=STDEV.P(B2:B21)` for Lakeside. Select all 20 daily quantities, including repeats. Display two decimal places to get **5.48 reams**.
2. In another cell, enter `=STDEV.P(C2:C21)` for Riverside. Column C contains that shop’s 20 daily quantities. The result is **3.07 reams**.

For Lakeside, **+11 reams** describes one day. **5.48 reams** summarizes the spread across all 20 days. A deviation has a direction. SD can never be negative.

**Is 5.48 reams the most demand can differ from the mean?** No. On Day 7, customers requested 30 reams. That was 30 − 19 = **11 reams above the mean**, more than one SD.

The **P** in `STDEV.P` stands for population. If the goal were to estimate variation in a larger population from a sample of days, Excel provides `STDEV.S`.

<details>
<summary>Where does 5.48 come from?</summary>

Start with the deviations above. On a 16-ream day, the deviation is −3. Squaring gives (−3) · (−3) = 9. The [frequency table](#frequency-distribution) shows seven such days, so their combined contribution is 7 · 9 = 63. Repeat this for each daily quantity.

<table class="stats-work">
<caption>Squared deviations for all 20 days</caption>
<thead><tr><th scope="col">Demand<br>(reams)</th><th scope="col">Squared deviation</th><th scope="col">Days · squared deviation</th></tr></thead>
<tbody>
<tr><th scope="row">12</th><td>(−7)² = 49</td><td>3 · 49 = 147</td></tr>
<tr><th scope="row">16</th><td>(−3)² = 9</td><td>7 · 9 = 63</td></tr>
<tr><th scope="row">18</th><td>(−1)² = 1</td><td>4 · 1 = 4</td></tr>
<tr><th scope="row">25</th><td>6² = 36</td><td>4 · 36 = 144</td></tr>
<tr><th scope="row">30</th><td>11² = 121</td><td>2 · 121 = 242</td></tr>
</tbody></table>

1. Add the last column.<br>147 + 63 + 4 + 144 + 242 = 600 squared reams.
2. Divide by the 20 days to find the mean squared deviation, also called the population variance.
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>600</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 30 squared reams</span>
3. Take the square root and round only the final answer.<br>√30 ≈ **5.48 reams**.

</details>

<h3 id="compare-spread">Different levels of variability for the same mean</h3>

Both shops received orders for 380 reams over 20 business days. They had the same mean.
<span class="display-equation"><var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var> = <math displaystyle="true"><mfrac><mrow><mn>380</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = **19 reams per day**</span>
Each had a range of **30 − 12 = 18 reams**. You can check Riverside’s figures with `=SUM(C2:C21)`, `=MIN(C2:C21)` and `=MAX(C2:C21)`.

In {{figure:spread}}, each dot represents one business day. The number above each stack tells you how many days the shop needed that quantity. The dashed lines mark the mean of 19 reams. The shaded area extends one standard deviation (SD) to each side of the mean.

<!-- figure: spread | Lakeside’s wider band reflects its larger SD. At Riverside, more days cluster near 19 reams, even though both shops reached 12 and 30 reams. -->

![Lakeside has 3 days at 12 reams, 7 at 16, 4 at 18, 4 at 25 and 2 at 30. Riverside has 1 day at 12, 11 at 18, 7 at 20 and 1 at 30. Their standard deviations are 5.48 and 3.07 reams, respectively.](assets/img/chapter-14/spread.svg)

<!-- /figure -->

<details>
<summary>How can you find the shaded ranges and percentages?</summary>

**Lakeside.** Subtract 5.48 from 19 to find the lower limit, **13.52 reams**. Add 5.48 to 19 to find the upper limit, **24.48 reams**. Only the stacks at 16 and 18 fall inside. Together they account for 7 + 4 = **11 days**.

<span class="display-equation"><math displaystyle="true"><mfrac><mn>11</mn><mn>20</mn></mfrac></math> = 0.55 = **55%**</span>

**Riverside.** The lower limit is 19 − 3.07 = **15.93 reams** and the upper limit is 19 + 3.07 = **22.07 reams**. The stacks at 18 and 20 account for 11 + 7 = **18 days**.

<span class="display-equation"><math displaystyle="true"><mfrac><mn>18</mn><mn>20</mn></mfrac></math> = 0.90 = **90%**</span>

These percentages describe the 20 observed days. The share of days within one SD can vary from one data set to another.

</details>

**How often was the estimate off by one ream or less?**

Suppose both owners had predicted **19 reams every morning**. This time, use the same margin of **one ream** for both shops. Count only the dots from 19 − 1 = **18 reams** through 19 + 1 = **20 reams**, even if other dots fall inside the shaded band.

- **Riverside, smaller SD (3.07 reams).** It needed 18 reams on 11 days and 20 reams on 7 days. Demand stayed within one ream of the average on **11 + 7 = 18 of 20 days**. The estimate was close on most days.
- **Lakeside, larger SD (5.48 reams).** It needed 18 reams on 4 days and never needed exactly 19 or 20. Only **4 of 20 days** were that close to the average. Daily demand was harder to predict from the mean alone.

<details>
<summary>Where does Riverside’s SD of 3.07 come from?</summary>

Count the dots for each quantity in the lower plot for Riverside. Subtract the mean of 19, square the result and multiply by the number of days at that quantity.

- **12 reams on 1 day.** 12 − 19 = −7, so 1 · (−7)² = 1 · 49 = 49.
- **18 reams on 11 days.** 18 − 19 = −1, so 11 · (−1)² = 11 · 1 = 11.
- **20 reams on 7 days.** 20 − 19 = +1, so 7 · 1² = 7.
- **30 reams on 1 day.** 30 − 19 = +11, so 1 · 11² = 121.

Add the four contributions to get 49 + 11 + 7 + 121 = 188 squared reams. Divide by all 20 days.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>188</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 9.4 squared reams</span>
Take the square root to return to reams.
<span class="display-equation">√9.4 ≈ **3.07 reams**</span>

</details>

<h4 id="sd-planning">Weekly budgets and daily stock levels</h4>

For a five-day week like the ones in the log, both owners can budget for **19 reams per day · 5 days = 95 reams**. Deciding how much paper to have ready each morning is a different question.

Riverside can start with 19 reams as its daily estimate and check for unusually large orders. At Lakeside, the larger SD gives the owner a reason to check advance orders and consider keeping extra paper on hand. **The SD alone cannot tell the owner how many extra reams to reserve.** That decision depends on how often extra stock would prevent a rush delivery and what each option costs.

<h3 id="standardize">Standardized deviations</h3>

Both shops had a 30-ream day. At each shop the deviation was 30 − 19 = **+11 reams**. How large was that gap compared with each shop’s usual variation?

Think back to [investment returns in Chapter 12](chapter-12.html). A $10 gain represents a larger percentage of $100 than of $1,000. The starting investment gives us a way to judge the size of the gain. Here the reference point is each shop’s SD. To **standardize a deviation**, divide the day’s deviation by that shop’s SD. The result tells you how many standard deviations the day’s demand was above or below the shop’s mean. Use the SDs from Excel and round the results to one decimal place.

<table class="stats-work">
<caption>How far above average was a 30-ream day?</caption>
<thead><tr><th scope="col">Shop</th><th scope="col">Deviation<br>divided by SD</th><th scope="col">Above the mean</th></tr></thead>
<tbody>
<tr><th scope="row">Lakeside</th><td><math displaystyle="true"><mfrac><mrow><mn>11</mn><mspace width="0.25em"></mspace><mtext>reams</mtext></mrow><mrow><mn>5.48</mn><mspace width="0.25em"></mspace><mtext>reams</mtext></mrow></mfrac></math></td><td>≈ 2.0 SDs</td></tr>
<tr><th scope="row">Riverside</th><td><math displaystyle="true"><mfrac><mrow><mn>11</mn><mspace width="0.25em"></mspace><mtext>reams</mtext></mrow><mrow><mn>3.07</mn><mspace width="0.25em"></mspace><mtext>reams</mtext></mrow></mfrac></math></td><td>≈ 3.6 SDs</td></tr>
</tbody>
</table>

The reams in the numerator and denominator cancel. The result is a count of standard deviations, with no percent sign. A 30-ream day stood farther above Riverside’s average relative to its usual variation. Its smaller SD makes the same 11-ream gap stand out more.

<h3 id="stock-and-spread">Stock shortages at the same inventory level</h3>

Suppose both owners stock one ream above the mean, or 19 + 1 = **20 reams**. SD includes unusually quiet days as well as unusually busy ones. Only demand **above 20** triggers a rush delivery. Count the dots to the right of 20 on each horizontal axis in {{figure:spread}}.

<table class="stats-work">
<caption>Rush deliveries with 20 reams at opening</caption>
<thead><tr><th scope="col">Shop</th><th scope="col">Days above 20 reams</th><th scope="col">Rush days</th></tr></thead>
<tbody>
<tr><th scope="row">Lakeside</th><td>4 at 25 and 2 at 30</td><td>4 + 2 = 6</td></tr>
<tr><th scope="row">Riverside</th><td>1 at 30</td><td>1</td></tr>
</tbody></table>

Riverside would have needed just one rush delivery, even though it reached the same peak of 30 reams. Lakeside would have needed six. **Use SD to compare variability. Count days above the stock limit to estimate shortage risk.** The next section uses Lakeside’s count to estimate the probability of a shortage.

<h2 id="shortage-probability">14.4 Theoretical and Empirical Probability</h2>

The owner starts each day with 20 reams. How likely is it that the shop will need a rush delivery? First define the **event**, the outcome you want to count. Here the event is a shortage. It occurs whenever daily demand is **greater than** opening stock. If customers request exactly what is available, the shop can fill every order.

A **probability** expresses how likely an event is, from 0 (impossible) to 1 (certain). A probability of 0.30, for example, is 30%.

### Theoretical probability with equally likely outcomes

**Theoretical probability** starts with a model. When outcomes are equally likely, divide the number of outcomes that meet the condition by the total number of possible outcomes.

Imagine shuffling five cards of the same size and shape marked **12, 16, 18, 25 and 30**, one card for each distinct quantity in the [frequency table](#frequency-distribution). Draw one at random. Only the 25 and 30 cards would require more than 20 reams. Two of the five cards meet the condition.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math> = 0.40 = **40%**</span>

That answers the question about the cards. The shop saw 16 reams on seven days but 30 reams on only two. Giving each quantity one card makes them equally likely, even though the daily records show different frequencies.

### Empirical probability of a shortage

**Empirical probability** uses the observed share of days on which an event occurred. Imagine shuffling one card for each of the 20 business days. You would now have seven cards marked 16 and two marked 30. Each day gets equal weight.

<section class="scenario" id="scenario-short-days" aria-labelledby="scenario-short-days-title">
<p class="scenario-title" id="scenario-short-days-title">Scenario · Start with 20 reams</p>

Using Lakeside’s 20-day log, estimate the probability that the shop will run short on a similar day. What is the probability that it will have enough paper?

</section>

Read the two rows for quantities greater than 20 reams in the [frequency distribution](#frequency-distribution). A subscript (the small number below <var>f</var>) tells you which quantity to look up.

- <var>f</var><sub>25</sub> counts the 4 days with demand of 25 reams.
- <var>f</var><sub>30</sub> counts the 2 days with demand of 30 reams.

Either the shop runs short or it has enough. These events are **complements**, so their probabilities add to 1.

<!-- problem-solving: short-days -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Days at 25 reams (<var>f</var><sub>25</sub>) = 4 days</div>
<div>Days at 30 reams (<var>f</var><sub>30</sub>) = 2 days</div>
<div>Total observed (<var>n</var>) = 20 days</div></div>
<p class="variable-definitions step-result">Let <var>p</var> be the estimated probability of a shortage.<br>
Let <var>q</var> be the estimated probability of having enough.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>f</var><sub>25</sub> + <var>f</var><sub>30</sub> = days above the opening stock</div>
<div>1 − <var>p</var> = share of days with enough paper</div></div>
<p class="model-equation step-result"><var>p</var> = <math displaystyle="true"><mfrac><mrow><msub><mi>f</mi><mn>25</mn></msub><mo>+</mo><msub><mi>f</mi><mn>30</mn></msub></mrow><mrow><mi>n</mi></mrow></mfrac></math><br>
<var>q</var> = 1 − <var>p</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>p</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>4</mn><mo>+</mo><mn>2</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>6</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.30 = 30%</span></div>
<div class="equation-row step-result"><span><var>q</var></span><span>=</span><span>1 − 0.30 = 0.70 = 70%</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">At 20 reams, the shop would have run short on 30% of days and had enough on 70%.</li>
<li>Check the covered days by adding the frequencies at 12, 16 and 18 reams. That gives 3 + 7 + 4 = 14 days. Divide by all 20 days.<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>14</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.70 = 70%</span></li></ul></li>
</ol>

### Opening stock and shortage probability

Move the slider from 20 to 24 and then to 25. Each row shows one week, Monday through Friday, just like the [daily log](#daily-log). Watch which days change from short to covered. You can also focus the slider and use the arrow keys.

<style>
#stock-test {border-block:2px solid #b8d9e9;padding:1em 0;margin:1em 0;color:#16364a;break-inside:avoid}
#stock-test label,#stock-test .stock-scale,#stock-test .stock-results {display:flex;justify-content:space-between;align-items:baseline;gap:.4em;flex-wrap:wrap}
#stock-test label {font-weight:700}
#stock-test output {color:#075d91;font-size:1.25em}
#stock-test input {width:100%;margin:0;min-height:36px;accent-color:#075d91;cursor:pointer}
#stock-test input:focus-visible {outline:3px solid #086799;outline-offset:2px}
#stock-test .stock-scale {font-size:.85em;color:#415665}
#stock-test .stock-grid {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:.85em 0}
#stock-test .stock-grid span {font-weight:700;background:#dcf4ed;color:#12534b;text-align:center;padding:.4em 0}
#stock-test .stock-grid .short {background:#ffead8;color:#923907;box-shadow:inset 0 -3px #b44b09}
#stock-test .stock-results {font-size:.95em}
#stock-test .stock-results b {display:block;font-size:1.25em}
#stock-test .stock-results div:first-child {color:#923907}
#stock-test .stock-results div:last-child {color:#12534b}
@media print {#stock-test input,#stock-test .stock-scale {display:none}}
</style>

<section id="stock-test" aria-label="Test an opening stock level">
<label for="stock-reams">Opening stock <output id="stock-value" for="stock-reams">20 reams</output></label>
<input type="range" min="10" max="30" value="20" step="1" id="stock-reams" aria-describedby="stock-key" disabled>
<div class="stock-scale" aria-hidden="true"><span>10</span><span>15</span><span>20</span><span>25</span><span>30</span></div>
<div class="stock-grid" aria-hidden="true">
<span data-reams="16">16</span>
<span data-reams="18">18</span>
<span data-reams="25" class="short">25 !</span>
<span data-reams="12">12</span>
<span data-reams="16">16</span>
<span data-reams="18">18</span>
<span data-reams="30" class="short">30 !</span>
<span data-reams="16">16</span>
<span data-reams="12">12</span>
<span data-reams="25" class="short">25 !</span>
<span data-reams="25" class="short">25 !</span>
<span data-reams="16">16</span>
<span data-reams="12">12</span>
<span data-reams="16">16</span>
<span data-reams="18">18</span>
<span data-reams="16">16</span>
<span data-reams="25" class="short">25 !</span>
<span data-reams="18">18</span>
<span data-reams="30" class="short">30 !</span>
<span data-reams="16">16</span>
</div>
<div id="stock-key">An exclamation mark means demand exceeded opening stock.</div>
<div class="stock-results" role="status" aria-live="polite" aria-atomic="true">
<div>Short<b id="stock-short">6 of 20 days (30%)</b></div>
<div>Covered<b id="stock-cover">14 of 20 days (70%)</b></div>
</div>
<noscript>The grid shows 20 reams. At 25 reams, only the two 30-ream days would be short.</noscript>
</section>

<script src="assets/js/lakeside-stock.js" defer></script>

At **24 reams**, an order total of 25 still leaves the shop one ream short. The same four days at 25 and two days at 30 still require a delivery. Increasing opening stock to **25 reams** covers the four days at 25 exactly.

<table class="stats-work" id="stock-counts">
<caption>Recounting the same 20 business days</caption>
<thead><tr><th scope="col">Opening stock<br>(reams)</th><th scope="col">Shortage days</th><th scope="col">Days with enough</th></tr></thead>
<tbody>
<tr><th scope="row">20</th><td>4 + 2 = 6</td><td>20 − 6 = 14</td></tr>
<tr><th scope="row">24</th><td>4 + 2 = 6</td><td>20 − 6 = 14</td></tr>
<tr><th scope="row">25</th><td>0 + 2 = 2</td><td>20 − 2 = 18</td></tr>
</tbody></table>

With 25 reams on hand, only the two 30-ream days require a rush delivery. Divide each count in the last row by 20, the total number of days in the log.

- **Shortage probability**
  <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.10 = **10%**</span>
- **Probability of having enough**
  <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>18</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.90 = **90%**</span>
- **Drop in shortage probability** = 30% − 10% = **20 percentage points**.

At 30 reams the log shows no shortages. A future order can still exceed 30. The estimates are most useful when future demand resembles these 20 days. Before graduation season, the owner should check records from similar weeks and any advance orders.

<h2 id="expected-cost">14.5 Expected Value and Stocking Costs</h2>

Keeping 25 reams reduces the chance of a rush delivery. Whether that is worth paying for depends on two prices. What does the extra stock cost every day? What does a rush delivery cost on the days the shop runs short?

An **expected value** is the long-run average of possible outcomes, weighted by their probabilities. Multiply each possible cost by its probability and add the products. A fee paid every day counts in full. A fee paid only on shortage days gets multiplied by the probability of a shortage.

<section class="scenario" id="scenario-choose-stock" aria-labelledby="scenario-choose-stock-title">
<p class="scenario-title" id="scenario-choose-stock-title">Scenario · Pay for a reserve or pay for rush delivery?</p>

Lakeside can start each day with 20 reams at no extra charge or reserve five more for a flat $4 per day. Either plan incurs a single $30 rush fee on any day demand exceeds opening stock. The supplier charges the same price per ream used under both plans. Which plan has the lower expected extra cost per day?

</section>

Compare only the costs that change with the choice. Under either plan, the shop buys the same number of reams to fill the orders. The $4 covers the entire five-ream reserve, even on quiet days. The rush fee covers the whole shortfall, whether the shop needs five extra reams or ten.

Each **stocking plan** has two possible bills. The percentages in the table come from [Section 14.4](#stock-counts).

- With **20 reams**, the reserve fee is $0. An ordinary day costs $0 extra. On a shortage day, the extra cost is $0 + $30 = **$30**.
- With **25 reams**, the reserve costs $4 every day. On a shortage day, the extra cost is $4 + $30 = **$34**.

<table class="demand-table plans">
<caption>Extra costs and estimated probabilities by plan</caption>
<thead><tr><th scope="col">Opening stock</th><th scope="col">Enough paper</th><th scope="col">Short of paper</th></tr></thead>
<tbody>
<tr><th scope="row">20 reams</th><td>$0 on 70% of days</td><td>$30 on 30% of days</td></tr>
<tr><th scope="row">25 reams</th><td>$4 on 90% of days</td><td>$34 on 10% of days</td></tr>
</tbody>
</table>

The $4 reserve fee appears in both possible bills for the 25-ream plan. Count it once per day. The $30 rush fee applies only on shortage days, so multiply it by the shortage probability. The subscript on each symbol gives the opening stock in reams.

<!-- problem-solving: choose-stock -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Daily reserve fee for 20 reams (<var>F</var><sub>20</sub>) = $0</div>
<div>Daily reserve fee for 25 reams (<var>F</var><sub>25</sub>) = $4</div>
<div>Rush fee per shortage day (<var>C</var>) = $30</div>
<div>Shortage probability at 20 reams (<var>p</var><sub>20</sub>) = <math displaystyle="true"><mfrac><mrow><mn>6</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.30</div>
<div>Shortage probability at 25 reams (<var>p</var><sub>25</sub>) = <math displaystyle="true"><mfrac><mrow><mn>2</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.10</div></div>
<p class="variable-definitions step-result">Let <var>E</var><sub>20</sub> be the expected extra cost per day at 20 reams, in dollars.<br>
Let <var>E</var><sub>25</sub> be the expected extra cost per day at 25 reams, in dollars.<br>
Let <var>S</var> be the expected daily savings from switching to 25 reams, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>p</var><sub>20</sub> · <var>C</var> = average daily rush cost at 20 reams</div>
<div><var>p</var><sub>25</sub> · <var>C</var> = average daily rush cost at 25 reams</div>
<div><var>E</var><sub>20</sub> − <var>E</var><sub>25</sub> = expected daily savings</div></div>
<p class="model-equation step-result"><var>E</var><sub>20</sub> = <var>F</var><sub>20</sub> + <var>p</var><sub>20</sub> · <var>C</var><br>
<var>E</var><sub>25</sub> = <var>F</var><sub>25</sub> + <var>p</var><sub>25</sub> · <var>C</var><br>
<var>S</var> = <var>E</var><sub>20</sub> − <var>E</var><sub>25</sub></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>E</var><sub>20</sub></span><span>=</span><span>$0 + 0.30 · $30</span></div>
<div class="equation-row"><span></span><span>=</span><span>$0 + $9 = $9 per day</span></div>
<div class="equation-row"><span><var>E</var><sub>25</sub></span><span>=</span><span>$4 + 0.10 · $30</span></div>
<div class="equation-row"><span></span><span>=</span><span>$4 + $3 = $7 per day</span></div>
<div class="equation-row step-result"><span><var>S</var></span><span>=</span><span>$9 − $7 = $2 per day</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Start with 25 reams. The reserve saves an estimated $2 per day under these terms.</li>
<li>Check the 25-ream plan by weighting its two possible bills.<br>Enough paper on 90% of days gives 0.90 · $4 = $3.60.<br>A shortage on 10% of days gives 0.10 · $34 = $3.40.<br>Together, $3.60 + $3.40 = $7 per day.</li></ul></li>
</ol>

Follow the orange portions of {{figure:expected-cost}}. Average rush charges fall from $9 to $3 per day, a reduction of **$9 − $3 = $6**. Subtract the daily reserve fee to get **$6 − $4 = $2** in expected savings per day.

<!-- figure: expected-cost | The cost of the reserve is fixed. The average rush cost depends on how often demand exceeds opening stock. -->

![The 20-ream plan has an average rush cost of $9. The 25-ream plan has a $4 daily reserve fee plus $3 in average rush charges, totaling $7.](assets/img/chapter-14/expected-cost.svg)

<!-- /figure -->

**Will the owner ever see a $7 bill for the day?** Under the 25-ream plan, the only possible extra charges are $4 and $34. The $7 helps budget across many similar days. Tomorrow’s actual bill depends on the orders that arrive.

<h3 id="two-stock-decisions">Expected stocking costs at a second shop</h3>

Give Riverside the same prices. In [Section 14.3](#stock-and-spread), only one day exceeded 20 reams, and that day required 30. Raising opening stock to 25 would still leave the shop 30 − 25 = 5 reams short that day. Either plan requires one rush delivery in 20 days.

- **At 20 reams**, just one of the 20 days required a delivery.
  <span class="display-equation">Shortage probability = <math displaystyle="true"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.05</span>
  Expected extra cost is $0 + 0.05 · $30 = **$1.50 per day**.
- **At 25 reams**, the same 0.05 probability gives $4 + 0.05 · $30 = $4 + $1.50 = **$5.50 per day**.

**Keep 20 reams at Riverside.** The reserve costs $5.50 − $1.50 = $4 more per day and would have prevented no rush deliveries. **Reserve 25 at Lakeside.** It had four days at 25 reams, so the reserve would have prevented four deliveries. The difference between the shops comes down to how often those extra five reams would have covered the day’s orders.

## Hands-On Practice

A supplier offers a third choice. Use the [opening stock slider](#stock-test) to check the shortage count, then decide whether the extra protection justifies the fee. Write your recommendation before opening the solution.

<section class="scenario" id="scenario-third-plan" aria-labelledby="scenario-third-plan-title">
<p class="scenario-title" id="scenario-third-plan-title">Scenario · Cover the busiest day on record</p>

The supplier will reserve 30 reams for a total daily fee of $8, with the same $30 rush fee if demand exceeds 30. None of the 20 recorded days exceeded 30. As shown in [Section 14.5](#expected-cost), the 25-ream plan costs $7 per day on average. Using the same records, which plan costs less on average? What does the other plan buy?

</section>

<details>
<summary>Compare your solution</summary>

<!-- problem-solving: third-plan -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Days above 30 reams (<var>f</var>) = 0 days</div>
<div>Total observed (<var>n</var>) = 20 days</div>
<div>Daily reserve fee at 30 reams (<var>F</var><sub>30</sub>) = $8</div>
<div>Rush fee per shortage day (<var>C</var>) = $30</div>
<div>Expected daily cost at 25 reams (<var>E</var><sub>25</sub>) = $7</div></div>
<p class="variable-definitions step-result">Let <var>p</var><sub>30</sub> be the estimated probability of a shortage at 30 reams.<br>
Let <var>E</var><sub>30</sub> be the expected extra cost per day at 30 reams, in dollars.<br>
Let <var>D</var> be the added daily cost of going from 25 to 30 reams, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><math displaystyle="true"><mfrac><mrow><mi>f</mi></mrow><mrow><mi>n</mi></mrow></mfrac></math> = share of days above 30</div>
<div><var>p</var><sub>30</sub> · <var>C</var> = average daily rush cost at 30 reams</div>
<div><var>E</var><sub>30</sub> − <var>E</var><sub>25</sub> = added daily cost</div></div>
<p class="model-equation step-result"><var>p</var><sub>30</sub> = <math displaystyle="true"><mfrac><mrow><mi>f</mi></mrow><mrow><mi>n</mi></mrow></mfrac></math><br>
<var>E</var><sub>30</sub> = <var>F</var><sub>30</sub> + <var>p</var><sub>30</sub> · <var>C</var><br>
<var>D</var> = <var>E</var><sub>30</sub> − <var>E</var><sub>25</sub></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>p</var><sub>30</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>0</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0 = 0%</span></div>
<div class="equation-row"><span><var>E</var><sub>30</sub></span><span>=</span><span>$8 + 0 · $30</span></div>
<div class="equation-row"><span></span><span>=</span><span>$8 + $0 = $8 per day</span></div>
<div class="equation-row step-result"><span><var>D</var></span><span>=</span><span>$8 − $7 = $1 per day</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Keep the 25-ream plan to minimize expected cost.</li>
<li>The extra $1 per day would have covered both 30-ream days, Day 7 and Day 19, without a rush delivery. That protection might matter if a delay could cost the shop a customer.</li>
<li>A longer record could include demand above 30. Revisit the choice when the order pattern changes.</li></ul></li>
</ol>

</details>

## Common mistakes

- **Counting only completed sales.** Include requests the shop could not fill from opening stock.
- **Averaging the five distinct quantities.** Count all 20 days. Each quantity contributes once for every day on which it occurred.
- **Averaging the position numbers.** Use positions 10 and 11 to find the two middle quantities in the sorted list. Average those quantities in reams.
- **Reporting the frequency as the mode.** Seven tells you how many days. Sixteen tells you how many reams were requested on each of those days.
- **Treating SD as a stock recommendation.** A quiet day contributes to SD, too. Before paying for extra stock, count the busy days when it would have prevented a rush delivery.
- **Counting a day at the limit as a shortage.** With 25 reams on hand, a request for exactly 25 leaves zero reams and zero unfilled orders.
- **Charging the reserve only on busy days.** Include the reserve fee every day and the rush fee only on shortage days.

## Check your understanding

1. Why does the histogram show 14 days in the 10–19 interval when the bar for 16 reams shows seven?
2. The owner sees “16” and “7” in the same row of the frequency table. Which is the mode? What does the other number mean?
3. Find the median for Week 2 alone. Why do you use just one value for that week and two values for the full four weeks?
4. If a 60-ream order is added to Day 19, what happens to the mean, median and mode?
5. Day 3 required 25 reams. Using the original log, find its deviation from the mean. What does the sign tell you? How does that result differ from the SD of 5.48 reams?
6. Both shops averaged 19 reams. At which shop was 19 a better estimate of daily demand? Use the SDs and the daily records to explain. How many rush deliveries would each shop have avoided by raising stock from 20 to 25 reams?
7. With 25 reams at opening, what is the estimated probability of having enough? How does this compare with drawing one of the five equally likely quantity cards?
8. The supplier raises the daily reserve fee for 25 reams from $4 to $6. All other fees stay the same. Compare the expected daily costs for 20, 25 and 30 reams. Which plan now costs the least?

<details>
<summary>Compare your reasoning</summary>

1. The histogram groups 12, 16 and 18 reams in one interval.<br>The frequencies add to 3 + 7 + 4 = 14 days.<br>The separate bar at 16 counts just the seven days at that quantity.
2. The mode is 16 reams.<br>It occurred on seven days, the highest frequency in the table.
3. Week 2 sorts to 12, 16, 18, 25 and 30 reams.<br>Five values give one middle value, so the median is 18 reams.<br>For all 20 days, find the number of values in each half.
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>20</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> = 10</span>
   The middle positions are 10 and 10 + 1 = 11.<br>The values there are 16 and 18 reams.
   <span class="display-equation">Median = <math displaystyle="true"><mfrac><mrow><mn>16</mn><mo>+</mo><mn>18</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> = <math displaystyle="true"><mfrac><mrow><mn>34</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> = 17 reams</span>
4. Day 19 goes from 30 to 30 + 60 = 90 reams.<br>The total becomes 380 + 60 = 440 reams.
   <span class="display-equation">New mean = <math displaystyle="true"><mfrac><mrow><mn>440</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 22 reams per day</span>
   The two middle quantities stay at 16 and 18, so the median stays at 17.<br>The mode is still 16 reams because it still occurs on seven days.
5. Use the original total of 380 reams over 20 days.
   <span class="display-equation"><var class="x-bar" role="math" aria-label="x bar">x<span>&#772;</span></var> = <math displaystyle="true"><mfrac><mrow><mn>380</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 19 reams per day</span>
   Day 3’s deviation is 25 − 19 = +6 reams.<br>The positive sign means demand was 6 reams above average on Day 3.<br>The SD of 5.48 reams summarizes variation over all 20 days.
6. Riverside’s smaller SD (3.07 reams versus 5.48 at Lakeside) means demand clustered more closely around 19 reams.<br>At Riverside, 11 days at 18 reams and 7 days at 20 reams put 11 + 7 = 18 days within one ream of the estimate. At Lakeside, only the 4 days at 18 reams were that close.<br>Lakeside would have gone from 6 rush deliveries to 2, avoiding 6 − 2 = 4.<br>Riverside’s only shortage was at 30 reams. Both plans would have required a delivery, so it would have avoided 1 − 1 = 0.
7. Only the two days at 30 exceed 25, so 20 − 2 = 18 days were covered.
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>18</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 0.90 = 90%</span>
   Four cards show 25 or less (12, 16, 18 and 25).
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></math> = 0.80 = 80%</span>
   The log counts repeated quantities according to their observed frequencies.
8. Apply the new fee only to the 25-ream plan. Use the same 20 days of demand.<br>
   **20 reams** · Six days required a rush delivery. Expected cost = $0 + 0.30 · $30 = **$9**.<br>
   **25 reams** · Two days required a rush delivery. Expected cost = $6 + 0.10 · $30 = **$9**.<br>
   **30 reams** · No day exceeded 30 reams. Expected cost = $8 + 0 · $30 = **$8**.<br>
   **Start with 30 reams** at the new fees. This plan saves $9 − $8 = **$1 per day** on average under the observed demand pattern.<br>
   A **cost indifference point** is the fee at which two plans have equal expected costs. The 25-ream plan has $3 in expected rush costs. Its reserve fee can reach $9 − $3 = **$6** before it ties the 20-ream plan. It ties the 30-ream plan sooner, at $8 − $3 = **$5**.<br>
   [Section 8.3](chapter-08.html#break-even-analysis) compares revenue with total cost. Equal costs for two plans tell you nothing about whether the shop earns a profit.

</details>

## Chapter Summary

Lakeside averaged **19 reams per day**. The median of **17 reams** split the sorted days in half. The mode of **16 reams** was the quantity the shop saw most often.

Riverside also averaged 19 reams. Its smaller SD (3.07 versus 5.48 reams) meant the average was a closer guide to daily demand there. Both owners could use the mean for a weekly budget. To choose a daily stock level, they also needed to check how often orders exceeded the paper on hand.

At Lakeside, starting with 20 reams would have required six rush deliveries. Starting with 25 would have required only two. The extra five reams would have prevented 6 − 2 = 4 rush deliveries at Lakeside and none at Riverside. At the original fees, Lakeside’s owner could explain the decision this way.

**“I’d start with 25 reams. I expect to spend $4 a day on the reserve and save $6 a day in rush fees. That leaves $2 a day in savings. I’ll check the plan again before graduation season.”**

The balance sheet in Chapter 13 showed what the shop had on hand. The daily orders helped the owner decide what to keep on hand next.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Daily Orders</h3>
<p>Daily orders over eight days were 2, 3, 3, 4, 2, 3, 5 and 2.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Make a frequency table for counts 2 through 5.</li>
<li><strong class="exercise-number">1-2.</strong> What relative frequency belongs to 3 orders?</li>
<li><strong class="exercise-number">1-3.</strong> A histogram groups 2–3 and 4–5 orders. What are the bar heights in days? What detail disappears?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — A Large Order</h3>
<p>Daily demand was 8, 9, 9, 10 and 24 boxes.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Find the mean, median and mode.</li>
<li><strong class="exercise-number">2-2.</strong> Which measure would you use to describe a typical day to a new employee? Explain.</li>
<li><strong class="exercise-number">2-3.</strong> The last entry is corrected to 14. Which measures change?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Two Counters</h3>
<p>The complete four-day records for Counter A are 9, 9, 11, 11 sales. For Counter B they are 6, 6, 14, 14.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Compare the means and ranges.</li>
<li><strong class="exercise-number">3-2.</strong> Find the population standard deviations using the chapter’s spreadsheet method.</li>
<li><strong class="exercise-number">3-3.</strong> Which counter’s mean is a closer daily guide? Explain using the records.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Running Short</h3>
<p>A stand starts each day with 12 sandwiches. Demand over ten days was 10, 12, 13, 11, 14, 12, 9, 15, 12 and 10.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> Does demand of 12 count as a shortage? State the rule.</li>
<li><strong class="exercise-number">4-2.</strong> Estimate the probabilities of shortage and meeting demand.</li>
<li><strong class="exercise-number">4-3.</strong> If the stand starts with 14, which days still run short and what is the new estimate?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Reserve Fees</h3>
<p>Plan A charges $3 every day and has a 20% chance of one rush delivery. Plan B charges $6 every day and has a 5% chance of one rush delivery. Each rush delivery costs $30 extra.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Which cost is certain under each plan?</li>
<li><strong class="exercise-number">5-2.</strong> Compare expected daily costs and recommend a plan on cost alone.</li>
<li><strong class="exercise-number">5-3.</strong> If the rush fee drops to $15, does the recommendation hold? Explain.</li>
</ol>
</section>

[View Chapter 14 Exercise Solutions in Appendix A](appendix-a.html#chapter-14)

## Additional Resources

- [OpenStax — Introductory Business Statistics 2e, Chapters 2–4 (PDF)](https://assets.openstax.org/oscms-prodcms/media/documents/Introductory_Business_Statistics_2e_-_WEB.pdf)
- [Microsoft Support — STDEV.P for an entire population](https://support.microsoft.com/en-us/excel/functions/stdev-p-function)
- [Microsoft Support — STDEV.S for a sample](https://support.microsoft.com/en-us/excel/functions/stdev-s-function)

<!-- book-navigation:start -->

---

[Previous](chapter-13.md) · [Table of Contents](README.md) · [Next](appendix-a.md)

<!-- book-navigation:end -->
