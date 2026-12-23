# Chapter 7 — Pricing and Revenue

**Pricing** is the decision about what to charge for a product. **Sales revenue** is the amount those sales bring in before the shop deducts its costs. The two are connected: a lower price brings in less per item, but customers may buy more items. Start with the price of one item, then look at what a promotion would have to accomplish across a whole sale.

## What you will learn

- Set a selling price from a unit cost and a stated markup on cost.
- Distinguish a percentage of cost from a percentage of selling price.
- Apply a markdown to the price named in an offer.
- Find the whole-unit sales volume needed to reach a revenue target.

## Before you begin

Chapter 4 showed how to find the delivered cost of an item. Use that cost when a pricing policy calls for a markup on delivered cost. From Chapter 2, recall that a percentage is always a share of some base. Ask which dollar amount represents 100% before choosing a multiplier.

A shop setting a regular price might start with what it paid and add a percentage. Another shop might start with the share of the final price it wants to keep after paying for the item. The first approach begins with a known dollar amount.

<p id="chapter-workbook"><a href="assets/data/Ch07-Workbook.xlsx" download="Ch07-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 7 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## 7.1 Markup on Cost

A buyer may know what the shop paid long before anyone prints a price tag. A markup policy gives the buyer a consistent way to turn the unit cost into a regular price.

<section class="scenario" id="scenario-bottle-price" aria-labelledby="scenario-bottle-price-title">
<p class="scenario-title" id="scenario-bottle-price-title">Scenario · Pricing an insulated bottle</p>

An outdoor shop receives bottles at a delivered cost of $16 each. Its pricing policy adds a markup of 50% of delivered cost. What regular selling price should the buyer put on one bottle?

</section>

The **markup amount** is the difference between the selling price and the item’s cost. With **markup on cost**, the item’s cost is the percentage base. The selling price must recover that cost as well as the markup. When the shop sells the bottle, the difference helps cover operating expenses before any net profit can remain.

<!-- problem-solving: bottle-price -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Delivered unit cost (<var>C</var>) = $16 per bottle</div><div>Markup rate (<var>m</var>) = 50% of delivered unit cost</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be the regular selling price of one bottle, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>m</var> · <var>C</var> = markup in dollars based on that cost</div></div>
<p class="model-equation step-result"><var>x</var> = <var>C</var> + <var>m</var> · <var>C</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>16 + 0.50 · 16</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>16 + 8</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>24</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Set the regular price at $24 per bottle. The $8 markup is half the bottle’s cost.</li></ul></li>
</ol>

In {{figure:bottle-markup-cost}}, the $16 cost takes up two equal blocks. Adding one more block increases the price by half of the original cost.

<!-- figure: bottle-markup-cost | The $8 markup is 50% of the $16 cost. All three blocks together make the $24 selling price. -->

![Two $8 blocks represent the bottle’s $16 cost. A third $8 block is the markup.](assets/img/chapter-07/bottle-markup.svg)

<!-- /figure -->

The bottle buyer started from cost and added a percentage of that cost. A buyer who wants to keep a particular share of every sales dollar has to work from the other end.

## 7.2 Target Gross Margin

A **gross margin** tells a retailer what share of its sales revenue remains after the cost of the goods sold. When that share is a pricing target, the unit cost is known but the selling price is still unknown. How can the buyer set a price that leaves the intended share?

<section class="scenario" id="scenario-apron-margin" aria-labelledby="scenario-apron-margin-title">
<p class="scenario-title" id="scenario-apron-margin-title">Scenario · A target margin on an apron</p>

A kitchen store pays $18 per apron. The buyer wants the amount left after recovering that cost to be 25% of the selling price. What price should the buyer set?

</section>

The buyer wants 25 cents of each sales dollar to remain after paying for the apron. Compare the bases in {{figure:bottle-markup-cost}} and {{figure:apron-base}}. For the bottle, $16 of cost represents 100%. For the apron, the entire selling price represents 100%. If a quarter of the strip is the amount left over, the known $18 cost must fill the other three quarters. That relationship lets you recover the whole price even though the percentage is based on an amount you do not yet know.

<!-- figure: apron-base | The full strip represents the unknown selling price. The known unit cost occupies three quarters of it. -->

![A strip of four equal parts represents the selling price. Three parts together cover the $18 cost; the final part is the target 25 percent gross margin.](assets/img/chapter-07/price-base.svg)

<!-- /figure -->

<!-- problem-solving: apron-margin -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Unit cost (<var>C</var>) = $18 per apron</div><div>Target gross margin (<var>m</var>) = 25% of selling price</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be the selling price of one apron, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>x</var> − <var>C</var> = gross profit per apron after recovering its cost</div>
<div><var>m</var> · <var>x</var> = target gross profit per apron based on the selling price</div></div>
<p class="model-equation step-result"><var>x</var> − <var>C</var> = <var>m</var> · <var>x</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var> − 18</span><span>=</span><span>0.25<var>x</var></span></div>
<div class="equation-row"><span><var>x</var> − 0.25<var>x</var></span><span>=</span><span>18</span></div>
<div class="equation-row"><span>0.75<var>x</var></span><span>=</span><span>18</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>18</mn></mrow><mrow><mn>0.75</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>24</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Price the apron at $24. The $6 left after covering its cost is 25% of the selling price.</li></ul></li>
</ol>

### Markup on cost and gross margin on sales

Keep the apron’s **$18 cost** the same. Only the base of the percentage changes.

- **25% markup on cost.** The shop adds 0.25 · $18 = $4.50 to cost. The selling price is $18 + $4.50 = **$22.50**.
- **25% gross margin.** Cost accounts for 100% − 25% = 75% of the selling price.

<span class="display-equation">Selling price = <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>18</mn></mrow><mrow><mn>0.75</mn></mrow></mfrac></math> = **$24**</span>

Check the second price. The shop keeps $24 − $18 = $6 in gross profit, exactly 0.25 · $24. Before setting a price, identify whether the percentage applies to **cost** or **selling price**.

## 7.3 Markdowns

A sign can describe a discount on one product, one unit, or an entire purchase. Read it as a set of instructions for the register. Which price changes, and which prices stay at their listed amounts?

<section class="scenario" id="scenario-poster-offer" aria-labelledby="scenario-poster-offer-title">
<p class="scenario-title" id="scenario-poster-offer-title">Scenario · A two-poster promotion</p>

A museum shop sells two different posters at $20 each. Its sign reads, “Buy one poster at full price and get 30% off the second poster.” A visitor buys one of each. What merchandise total should the register show before sales tax?

</section>

A **markdown** reduces an existing selling price. In this offer only the second poster receives the reduction. Keeping 70% of its price gives its sale price directly. The first poster still enters the total at its full price.

<!-- problem-solving: poster-offer -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>First poster price (<var>P</var><sub>1</sub>) = $20</div><div>Second poster price before discount (<var>P</var><sub>2</sub>) = $20</div><div>Markdown (<var>d</var>) = 30% on the second poster only</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be the merchandise total for both posters, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>d</var> · <var>P</var><sub>2</sub> = discount on the second poster</div>
<div><var>P</var><sub>2</sub> − <var>d</var> · <var>P</var><sub>2</sub> = price paid for the second poster</div></div>
<p class="model-equation step-result"><var>x</var> = <var>P</var><sub>1</sub> + (<var>P</var><sub>2</sub> − <var>d</var> · <var>P</var><sub>2</sub>)</p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>20 + (20 − 20 · 0.30)</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>20 + (20 − 6)</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>34</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Charge $34 before sales tax. Only the second poster earns the $6 discount.</li></ul></li>
</ol>

Read the two bars in {{figure:poster-discount}} like two lines on a receipt. Only the second line includes a discount.

<!-- figure: poster-discount | The customer pays $20 for the first poster and $14 for the second. The $6 discount applies to one poster. -->

![Two $20 bars show $20 paid for the first poster and $14 paid plus $6 discounted for the second.](assets/img/chapter-07/poster-offer.svg)

<!-- /figure -->

**What does the customer pay at the register?** Suppose the shop collects 8.25% sales tax on the discounted subtotal. Round a half cent up to the next cent.

Sales tax = $34 · 0.0825 = $2.805 ≈ **$2.81**

Receipt total = $34 + $2.81 = **$36.81**

The shop collects $2.81 for the taxing authority. Only $34 counts as sales revenue. To judge the promotion, the owner also needs to know how many items customers will buy.

## 7.4 Sales Volume for a Promotion

A successful sales event can still bring in fewer dollars than a regular week. Before approving a lower price, an owner can ask how many units the new price must sell to reach a familiar revenue target.

<section class="scenario" id="scenario-market-candles" aria-labelledby="scenario-market-candles-title">
<p class="scenario-title" id="scenario-market-candles-title">Scenario · A weekend promotion on candles</p>

A market stall usually sells 32 candles at $25 each over a weekend. The owner proposes charging $21 per candle next weekend. Every candle would sell at that price. What is the fewest whole candles the stall must sell to bring in at least its usual weekend sales revenue? Assume no returns or sales tax in these totals.

</section>

**Sales revenue** here is the selling price multiplied by the number of units sold. The usual weekend supplies the target in dollars. At the promotional price, the unknown is a count. The words *at least* allow the total to exceed the target. If division gives part of a candle, test the whole counts on either side.

<!-- problem-solving: market-candles -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Usual price (<var>P</var><sub>u</sub>) = $25 per candle</div><div>Usual volume (<var>q</var><sub>u</sub>) = 32 candles</div><div>Promotional price (<var>P</var><sub>s</sub>) = $21 per candle</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be the number of whole candles sold at the promotional price.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>P</var><sub>s</sub> · <var>x</var> = revenue from candles at the promotional price</div>
<div><var>P</var><sub>u</sub> · <var>q</var><sub>u</sub> = usual weekend revenue the promotion must at least match</div></div>
<p class="model-equation step-result"><var>P</var><sub>s</sub> · <var>x</var> ≥ <var>P</var><sub>u</sub> · <var>q</var><sub>u</sub></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>21<var>x</var></span><span>≥</span><span>32 · 25</span></div>
<div class="equation-row"><span>21<var>x</var></span><span>≥</span><span>800</span></div>
<div class="equation-row"><span><var>x</var></span><span>≥</span><span><math displaystyle="true"><mfrac><mrow><mn>800</mn></mrow><mrow><mn>21</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>≥</span><span>39</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>At 38 candles the stall brings in $798, just short of $800. At 39 it brings in $819.</li>
<li class="step-result">The promotion needs at least 39 candles, seven more than the usual 32.</li>
</ul></li>
</ol>

Find the $800 target in {{figure:candle-sales-target}}. The two dots show the sales totals for the whole-candle counts on either side of the target.

<!-- figure: candle-sales-target | At $21 each, 38 candles fall $2 short of the weekend target. Selling one more candle puts revenue $19 above it. -->

![A revenue number line places $798 for 38 candles below the $800 target and $819 for 39 candles above it.](assets/img/chapter-07/candle-target.svg)

<!-- /figure -->

Meeting this target answers the revenue question. To judge profit, the owner would also need the cost of the extra candles and any additional expenses of the event. Chapter 8 picks up that question.

## Hands-On Practice

A buyer’s price sheet has a cost column, a regular-price column, and a promotion column. Follow the amounts across the sheet, identifying the base each time a percentage appears.

<section class="scenario" id="scenario-journal-promotion" aria-labelledby="scenario-journal-promotion-title">
<p class="scenario-title" id="scenario-journal-promotion-title">Scenario · Reviewing a journal promotion</p>

A stationery store pays $12 per journal and adds a markup of 50% on cost. It plans to mark the resulting regular price down by 20% for a sale. Last Saturday it sold 24 journals at the regular price. Find both prices and the minimum whole journals the store must sell at the sale price to match last Saturday’s revenue. Assume no other discounts or returns.

</section>

The markup starts from unit cost. The markdown starts from the regular price you establish. Use the two selling prices to connect last Saturday’s unit count to this sale’s target.

<details>
<summary>Check the price sheet and volume target</summary>

<!-- problem-solving: journal-promotion -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Unit cost (<var>C</var>) = $12 per journal</div><div>Markup (<var>m</var>) = 50% of cost</div><div>Markdown (<var>d</var>) = 20% of the regular price</div><div>Previous volume (<var>v</var>) = 24 journals at the regular price</div></div>
<p class="variable-definitions step-result">Let <var>r</var> be the regular price per journal, in dollars.<br>
Let <var>s</var> be the sale price per journal, in dollars.<br>
Let <var>q</var> be the number of whole journals sold at the sale price.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>C</var> · <var>m</var> = markup based on unit cost</div>
<div><var>r</var> · <var>d</var> = markdown based on the regular price</div>
<div><var>s</var> · <var>q</var> = revenue at the sale price</div>
<div><var>r</var> · <var>v</var> = regular-price revenue the sale must at least match</div></div>
<p class="model-equation step-result"><var>r</var> = <var>C</var> + <var>C</var> · <var>m</var><br>
<var>s</var> = <var>r</var> − <var>r</var> · <var>d</var><br>
<var>s</var> · <var>q</var> ≥ <var>r</var> · <var>v</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>r</var></span><span>=</span><span>12 + (12 · 0.50) = 18</span></div>
<div class="equation-row"><span><var>s</var></span><span>=</span><span>18 − (18 · 0.20) = 14.40</span></div>
<div class="equation-row"><span>14.40<var>q</var></span><span>≥</span><span>18 · 24</span></div>
<div class="equation-row"><span><var>q</var></span><span>≥</span><span><math displaystyle="true"><mfrac><mrow><mn>432</mn></mrow><mrow><mn>14.40</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>q</var></span><span>≥</span><span>30</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>Selling 29 journals would bring in $417.60. Selling 30 at $14.40 brings in exactly $432.</li>
<li class="step-result">Set the regular price at $18 and the sale price at $14.40. The sale needs at least 30 journals.</li>
</ul></li>
</ol>

</details>

## Common mistakes

One way to catch a pricing error is to read the proposed tag back against the offer. Does it give the intended increase, margin, or discount on the specified amount?

- **Leaving cost out of the price tag.** A markup amount is only the increase. Add it to the unit cost to get the price.
- **Using cost as the base for a target margin.** Underline what the agreement calls 100%. For a margin on sales, that is the selling price.
- **Rounding down a minimum sales target.** Substitute the proposed whole-unit count into the revenue calculation and see whether it reaches the target.

## Check your understanding

Read each offer from the buyer’s or the retailer’s point of view and explain what its wording commits the shop to do.

1. One buyer says “30% markup on cost” and another says “30% gross margin on the sale.” What amount is the base for each instruction?
2. An offer reads “15% off every notebook in this order.” The order also includes a stapler. Which merchandise belongs in the markdown base?
3. A shop matches its usual revenue by selling more units at a lower price. What additional information would help you decide whether the promotion earned as much profit?

<details>
<summary>Compare your reasoning</summary>

1. Markup on cost uses the item’s cost as its base.<br>
   Gross margin on the sale uses the selling price.
2. Use the combined regular prices of the notebooks.<br>
   The stapler remains at its listed price.
3. Find the cost of the units sold under each plan.<br>
   Include any change in operating expenses, such as staffing for the promotion.

</details>

## Chapter Summary

A percentage on a price sheet has meaning only when you know its base. Mark up the cost named in the policy, mark down the items named in the offer, and use the price customers actually pay to estimate revenue. If a promotion must match a revenue target, check the minimum whole-unit count on the register before recommending it. Revenue tells the owner how much the sales brought in. In Chapter 8, you’ll use the cost of those sales and the shop’s other expenses to find out how much it earned.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Work through the following five business scenarios. You may work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Shelf Price</h3>
<p>A lamp costs $32. Store policy calls for a 25% markup on cost.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Which amount is the base?</li>
<li><strong class="exercise-number">1-2.</strong> Find the markup and selling price.</li>
<li><strong class="exercise-number">1-3.</strong> A tag describes the $8 as a 25% gross margin. Check it.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Margin Target</h3>
<p>A bag costs $36. A buyer wants a 40% gross margin.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> What share of the price must cover cost?</li>
<li><strong class="exercise-number">2-2.</strong> Find the required price and verify the margin.</li>
<li><strong class="exercise-number">2-3.</strong> A colleague suggests $50.40. How did they get it and why does it fall short?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Pair Offer</h3>
<p>A store offers 40% off the less expensive item when a customer buys two. A shopper buys a $50 shirt and a $30 belt.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Which price is the base for the markdown?</li>
<li><strong class="exercise-number">3-2.</strong> Find the amount due before tax.</li>
<li><strong class="exercise-number">3-3.</strong> A receipt shows 20% off the entire purchase. Does that give the same result?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Weekend Promotion</h3>
<p>A shop normally sells 45 sets at $28 each. This weekend it will charge $23 per set and has 54 sets available.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> What revenue would match a normal weekend?</li>
<li><strong class="exercise-number">4-2.</strong> How many sets must sell at the new price to reach that amount?</li>
<li><strong class="exercise-number">4-3.</strong> Can the shop reach its goal with current stock? Quantify the gap.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Mixed Sales</h3>
<p>A store sells 30 scarves at $20 each and 50 more at 20% off. Its daily revenue goal is $1,500.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Which scarves receive the markdown and what do they sell for?</li>
<li><strong class="exercise-number">5-2.</strong> Did the store meet its goal?</li>
<li><strong class="exercise-number">5-3.</strong> How many more discounted scarves must sell? Check one fewer.</li>
</ol>
</section>

[View Chapter 7 Exercise Solutions in Appendix A](appendix-a.html#chapter-07)

## Additional Resources

- [OpenStax — Worked examples of markups and discounts](https://openstax.org/books/prealgebra-2e/pages/6-3-solve-sales-tax-commission-and-discount-applications)

<!-- book-navigation:start -->

---

[Previous](chapter-06.md) · [Table of Contents](README.md) · [Next](chapter-08.md)

<!-- book-navigation:end -->
