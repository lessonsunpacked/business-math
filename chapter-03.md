# Chapter 3 — Mathematical Equations in Business

Business agreements describe prices, quantities, and limits in words. An equation lets you express how those quantities fit together. Once you have that relationship, you can use it to estimate a cost, check a bill, or decide how much you can afford.

In this chapter, you’ll learn a four-step way to go from an agreement to a decision: define the quantities, model their relationship, solve, and interpret the result. Start with a purchase where the price per copy tells only part of the story.

<section class="scenario" id="scenario-workbooks" aria-labelledby="scenario-workbooks-title">
<p class="scenario-title" id="scenario-workbooks-title">Scenario · Orientation workbooks</p>

You have $150 for orientation workbooks. The printer charges $8 per copy and $18 to deliver the order. A colleague proposes 18 copies. Before you approve the purchase, how would you check whether the whole order fits the budget?

</section>

## What you will learn

- Use Define, Model, Solve, and Interpret to explain a purchasing decision.
- Translate a business statement into an equation and define what each symbol measures.
- Evaluate a formula and rearrange it to find a missing quantity.
- Check a whole-unit order against a budget and test whether one more item would fit.
- Choose a useful unit for a variable and convert the result to the unit the question asks for.

## Before you begin

Recall how to read a rate from Chapter 1. Multiplying dollars per workbook by a number of workbooks gives dollars. For a percentage fee, use the conversion from Chapter 2. A 5% fee on a merchandise amount is 0.05 times that amount.

Recognizing a rate or a fee gives you the pieces of an agreement. The next task is to put those pieces together so the answer settles the decision in front of you.

<p id="chapter-workbook"><a href="assets/data/Ch03-Workbook.xlsx" download="Ch03-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 3 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

<h2 id="problem-solving-process">3.1 The Four-Step Problem-Solving Process (DMSI)</h2>

**DMSI** (pronounced “DEM-see”) stands for Define, Model, Solve, and Interpret. Before you reach for a calculator, decide what you need to know. Here you need the cost of the proposed order so you can compare it with $150. A **variable** is a symbol for a quantity, such as the total cost. These four steps take you from the printer’s quote to a decision.

<!-- figure: dmsi-overview | The four steps of DMSI take a business question from the given information to a decision. -->

<ol class="setup-flow" role="list">
<li>
<svg viewBox="0 0 64 50" width="64" height="50" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false"><path fill="#e2f3fb" d="M12 4h26l8 8v33H12z"/><path d="M38 4v9h8M18 16h12M18 22h12M18 28h7"/><circle cx="41" cy="31" r="10" fill="white"/><path d="m48.5 38.5 10 9" stroke-width="4"/><path d="M36 31h10" stroke="#2880aa"/></svg>
<div><strong>D — Define</strong><p>Name each quantity you will use. Give it a <a href="how-to-use.html#notation">symbol</a> and a unit, and record its value if you know it.</p></div>
</li>
<li>
<svg viewBox="0 0 64 50" width="64" height="50" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M32 8v32M17 44h30M23 40h18M9 15l46-4"/><circle cx="32" cy="13" r="3" fill="#e6b761"/><path d="m13 15-8 16h16zm38-3-8 16h16z" stroke-width="1.5"/><path fill="#c4e6f6" d="M4 31h18q-2 9-9 9t-9-9zm38-3h18q-2 9-9 9t-9-9z"/></svg>
<div><strong>M — Model</strong><p>Label the parts that combine quantities, then write the full equation or inequality.</p></div>
</li>
<li>
<svg viewBox="0 0 64 50" width="64" height="50" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M15 3h34v43H15z" fill="#e1f1f8"/><path d="M20 8h24v9H20z" fill="white"/><g fill="#b5dcee"><path d="M20 23h5v5h-5zm10 0h5v5h-5zm10 0h4v5h-4zM20 33h5v5h-5zm10 0h5v5h-5z"/></g><path d="M40 33h4v8h-4z" fill="#e6b761"/></svg>
<div><strong>S — Solve</strong><p>Substitute the given values into your model. Calculate or solve for the unknown, keeping its unit in mind.</p></div>
</li>
<li>
<svg viewBox="0 0 64 50" width="64" height="50" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M9 5h29l7 7v32H9z" fill="#e2f3fb"/><path d="M38 5v8h7M15 17h17M15 23h14M15 29h10M15 35h8"/><circle cx="44" cy="33" r="12" fill="white"/><path d="m37.5 33 4.5 4.5 9-10" stroke="#11719a" stroke-width="3.5"/></svg>
<div><strong>I — Interpret</strong><p>Check the result against the situation. Answer the original question in words, using the correct units.</p></div>
</li>
</ol>

<!-- /figure -->

In the Model step, read each term as a part of the bill. For the workbook order, price per copy times number of copies gives the printing charge. Add one delivery fee to get the total. If the question asks whether an order fits a budget, the words “at most” tell you that spending can fall below the limit or equal it.

<!-- problem-solving: workbooks -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Budget = $150</div>
<div>Order size (<var>q</var>) = 18 workbooks</div>
<div>Printing (<var>p</var>) = $8 per workbook</div>
<div>Delivery (<var>F</var>) = $18 per order</div>
</div>
<p class="variable-definitions step-result">Let <var>C</var> be the total cost of the proposed order, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>p</var> · <var>q</var> = printing cost for all workbooks</div></div>
<p class="model-equation step-result"><var>C</var> = <var>F</var> + <var>p</var> · <var>q</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>C</var></span><span>=</span><span>18 + 8 · 18</span></div>
<div class="equation-row"><span><var>C</var></span><span>=</span><span>18 + 144</span></div>
<div class="equation-row step-result"><span><var>C</var></span><span>=</span><span>162</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Decline the 18-copy order. With delivery, the order costs $162, which is $12 over budget.</li></ul></li>
</ol>

<details>
<summary>How many workbooks would fit the budget?</summary>

Set aside the $18 delivery fee first. That leaves $150 − $18 = **$132** for workbooks at $8 each.

<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>132</mn></mrow><mrow><mo>$</mo><mn>8</mn></mrow></mfrac></math> = 16.5</span>

The supplier sells whole workbooks. Rounding up would exceed the budget. Check both whole numbers on either side of 16.5.

- **16 copies** cost 16 · $8 + $18 = **$146**, leaving $4.
- **17 copies** cost 17 · $8 + $18 = **$154**, exceeding the budget by $4.

The largest order the budget covers is **16 workbooks**.

<!-- figure: workbook-budget | The $150 budget covers delivery, sixteen whole workbooks, and $4 left over. -->

![A $150 budget is divided into an $18 delivery fee, sixteen workbooks costing $128 in total, and $4 unused. The unused amount is less than the $8 needed for one more copy.](assets/img/chapter-03/workbook-budget.svg)

<!-- /figure -->

</details>

For the workbook order, *per copy* told you to multiply the price by the number of books. Delivery applied to the whole order. Before you calculate, ask what each charge covers, which quantity you need to find, and whether a limit or a unit affects the answer. The next four sections give you practice making those choices.

<h2 id="business-terms">3.2 Business Terms and Equations</h2>

When you read a price quote, the words around each dollar amount tell you what it pays for. An hourly rate might cover the entire booking, or it might apply only after the first hour. That distinction changes which hours you count when you write the equation.

<section class="scenario" id="scenario-meeting-room" aria-labelledby="scenario-meeting-room-title">
<p class="scenario-title" id="scenario-meeting-room-title">Scenario · Meeting room rental</p>

Your office manager needs a meeting room for a four-hour workshop. A coworking space quotes “$60 for the first hour, plus $25 for each additional hour.” Reservations are for whole hours. What should the manager budget for the room?

</section>

The word *additional* tells you which hours cost $25. If you book four hours, the first hour is already covered. Only three hours are billed at the hourly rate. The same reasoning works for any booking of at least one hour.

| Words in the agreement | Mathematical meaning |
|---|---|
| “$60 for the first hour” | Start with $60. |
| “Each additional hour” | If *h* is the total number of hours, *h* − 1 hours remain after the first. |
| “Plus $25 for each additional hour” | Add 25 · (*h* − 1) dollars to the first-hour charge. |

The **expression** 60 + 25(*h* − 1) describes the charge. To write an **equation**, set the total room cost equal to that expression.

<!-- problem-solving: meeting-room -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>First hour (<var>F</var>) = $60</div>
<div>Each additional hour (<var>r</var>) = $25</div>
<div>Workshop length (<var>h</var>) = 4 hours</div>
</div>
<p class="variable-definitions step-result">Let <var>C</var> be the total room cost, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>h</var> − 1 = hours beyond the first</div>
<div><var>r</var> · (<var>h</var> − 1) = charge for those additional hours</div></div>
<p class="model-equation step-result"><var>C</var> = <var>F</var> + <var>r</var> · (<var>h</var> − 1)</p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>C</var></span><span>=</span><span>60 + 25(4 − 1)</span></div>
<div class="equation-row"><span><var>C</var></span><span>=</span><span>60 + 25 · 3</span></div>
<div class="equation-row"><span><var>C</var></span><span>=</span><span>60 + 75</span></div>
<div class="equation-row step-result"><span><var>C</var></span><span>=</span><span>135</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Budget $135 for the four-hour workshop.</li></ul></li>
</ol>

The room agreement now gives the manager a rule for finding the price of a booking. A rule like this can still be useful when the bill arrives and a different quantity is missing.

<h2 id="formula-direction">3.3 Formula Evaluation and Rearrangement</h2>

When you ask for an estimate, you usually know how much work you need and want to know the price. When you review a bill, you may know the price and want to know how much work you were charged for. The same formula can answer both questions because the agreement stays the same.

<section class="scenario" id="scenario-bicycle" aria-labelledby="scenario-bicycle-title">
<p class="scenario-title" id="scenario-bicycle-title">Scenario · Mobile bicycle repair</p>

A mobile bicycle mechanic charges a $30 service-call fee plus $40 per hour of labor. There are no parts charges on this job. What would a two-hour repair cost? If the final bill comes to $130, how many hours did the mechanic charge?

</section>

Let *C* be the total bill, in dollars.

Let *h* be the hours of labor billed.

<p class="model-equation"><strong><var>C</var> = 30 + 40<var>h</var></strong></p>

When you know the hours, **substitute** that number for *h* and calculate the bill. What should the customer expect to pay for two hours of work?

<!-- problem-solving: bicycle -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Service-call fee (<var>F</var>) = $30</div>
<div>Labor rate (<var>r</var>) = $40 per hour</div>
<div>Estimated labor (<var>h</var>) = 2 hours</div>
</div>
<p class="variable-definitions step-result">Let <var>C</var> be the estimated bill, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>r</var> · <var>h</var> = estimated labor charge</div></div>
<p class="model-equation step-result"><var>C</var> = <var>F</var> + <var>r</var> · <var>h</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>C</var></span><span>=</span><span>30 + 40 · 2</span></div>
<div class="equation-row"><span><var>C</var></span><span>=</span><span>30 + 80</span></div>
<div class="equation-row step-result"><span><var>C</var></span><span>=</span><span>110</span></div></div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Budget $110 for a two-hour repair, including the service call.</li></ul></li>
</ol>

Now work backward. The final bill is $130. How many hours did the mechanic actually charge? Use **inverse operations** to undo the calculation. Subtract the service fee from both sides to find the labor charge, then divide by the hourly rate.

<!-- problem-solving: bicycle -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Final bill (<var>C</var>) = $130</div>
<div>Service-call fee (<var>F</var>) = $30</div>
<div>Labor rate (<var>r</var>) = $40 per hour</div>
</div>
<p class="variable-definitions step-result">Let <var>h</var> be the hours of labor on the final bill.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>r</var> · <var>h</var> = charge for the hours actually worked</div></div>
<p class="model-equation step-result"><var>F</var> + <var>r</var> · <var>h</var> = <var>C</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>30 + 40<var>h</var></span><span>=</span><span>130</span></div>
<div class="equation-row"><span>40<var>h</var></span><span>=</span><span>130 − 30</span></div>
<div class="equation-row"><span>40<var>h</var></span><span>=</span><span>100</span></div>
<div class="equation-row"><span><var>h</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>100</mn></mrow><mrow><mn>40</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>h</var></span><span>=</span><span>2.5</span></div></div></li>
<li><strong>Interpret.</strong>
<ul><li>At $40 per hour, 2.5 hours of labor cost $100. The service-call fee brings the bill to $130.</li><li class="step-result">The mechanic billed 2 hours and 30 minutes.</li></ul></li>
</ol>

You can also **rearrange** the formula before substituting numbers. Let *F* be the service-call fee in dollars and *r* the labor rate in dollars per hour. Starting from *C* = *F* + *rh*, subtract *F* from both sides, then divide by the positive hourly rate. The result works for any bill with those terms.

<p class="model-equation"><strong><var>h</var> = <math displaystyle="true"><mfrac><mrow><mi>C</mi><mo>−</mo><mi>F</mi></mrow><mrow><mi>r</mi></mrow></mfrac></math></strong></p>

The parentheses matter. Only the labor portion of the bill buys hours.

An exact bill lets you recover one number of hours. A spending limit poses a different question because more than one quantity might be affordable.

<h2 id="work-within-limits">3.4 Limits and Whole Units</h2>

Suppose you are planning a purchase and have a spending limit. Several quantities might fit the budget. To recommend the largest purchase you can afford, you need to show both that it fits and that buying one more would put you over the limit.

<section class="scenario" id="scenario-radio" aria-labelledby="scenario-radio-title">
<p class="scenario-title" id="scenario-radio-title">Scenario · Radio advertising</p>

A bakery has $260 to advertise its opening on local radio. The station charges $50 to record the ad and $32 each time it airs. What is the greatest number of airings the bakery can book?

</section>

Here $260 is a **budget limit**. The station can bill less than $260, and it sells only complete airings. Use ≤ (“less than or equal to”) to model the spending limit, then check which whole number the bakery can actually buy.

<!-- problem-solving: radio -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Advertising budget (<var>B</var>) = $260</div>
<div>Recording fee (<var>F</var>) = $50</div>
<div>Broadcast rate (<var>r</var>) = $32 per airing</div>
</div>
<p class="variable-definitions step-result">Let <var>n</var> be the number of airings booked.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>r</var> · <var>n</var> = cost of all airings</div></div>
<p class="model-equation step-result"><var>F</var> + <var>r</var> · <var>n</var> ≤ <var>B</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>50 + 32<var>n</var></span><span>≤</span><span>260</span></div>
<div class="equation-row"><span>32<var>n</var></span><span>≤</span><span>260 − 50</span></div>
<div class="equation-row"><span>32<var>n</var></span><span>≤</span><span>210</span></div>
<div class="equation-row"><span><var>n</var></span><span>≤</span><span><math displaystyle="true"><mfrac><mrow><mn>210</mn></mrow><mrow><mn>32</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>n</var></span><span>≤</span><span>6.5625</span></div></div></li>
<li><strong>Interpret.</strong>
<ul><li>Six airings cost $242 including recording. Seven would cost $274, which is $14 over budget.</li><li class="step-result">Book at most 6 airings. The bakery will have $18 left.</li></ul></li>
</ol>

Rounding 6.5625 to the nearest whole number would give seven. Testing the cost of that seventh airing explains why the largest affordable count is six.

For the radio order, the station sold airings and the bakery asked for airings. Other orders can be easier to price in one unit even though the person asking wants an answer in another.

<h2 id="variable-and-answer-units">3.5 Variables and Units of Measurement</h2>

A supplier and a customer can count the same order in different units. The supplier may price it by the bag, while the customer needs to know how many people it will serve. The supplier’s unit can make the equation easier to set up, even when you need a different unit for the answer.

<section class="scenario" id="scenario-badges" aria-labelledby="scenario-badges-title">
<p class="scenario-title" id="scenario-badges-title">Scenario · Badges for check-in</p>

A school paid $185 for an order of name badges. The supplier charges $24 per sealed bag of 10 badges and $17 to deliver the order. The event coordinator needs to know how many **badges** will be available at check-in.

</section>

Which quantity would you use in the equation? The supplier prices each **bag**, so multiplying $24 by the number of bags gives the merchandise cost in dollars. Multiplying $24 by the number of individual badges would charge the price of a whole bag for every badge. Use bags in **Define**, then use the pack size in **Interpret** to give the coordinator the count they need.

<!-- problem-solving: badges -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Invoice total (<var>T</var>) = $185</div>
<div>Delivery (<var>F</var>) = $17 per order</div>
<div>Price (<var>p</var>) = $24 per bag</div>
<div>Pack size = 10 badges per bag</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var> be the number of bags in the order.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>p</var> · <var>x</var> = cost of all bags of badges</div></div>
<p class="model-equation step-result"><var>F</var> + <var>p</var> · <var>x</var> = <var>T</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>17 + 24<var>x</var></span><span>=</span><span>185</span></div>
<div class="equation-row"><span>24<var>x</var></span><span>=</span><span>185 − 17</span></div>
<div class="equation-row"><span>24<var>x</var></span><span>=</span><span>168</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>168</mn></mrow><mrow><mn>24</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>7</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The seven bags hold 7 · 10 = 70 badges for check-in.</li></ul></li>
</ol>

## Hands-On Practice

A delivery quote gives you a chance to practice translating a charge into an equation. Start with the Model step on its own.

<section class="scenario" id="scenario-breakfast" aria-labelledby="scenario-breakfast-title">
<p class="scenario-title" id="scenario-breakfast-title">Scenario · Breakfast delivery</p>

A caterer charges $12 to deliver a breakfast order plus $3 per pastry box. Let <var>F</var> be the delivery fee in dollars, <var>p</var> the price per box in dollars, <var>q</var> the number of boxes, and <var>C</var> the total cost in dollars. Write an equation for <var>C</var>.

</section>

<details>
<summary>Check your model</summary>

<div class="model-terms"><div><var>p</var> · <var>q</var> = food charge for all pastry boxes</div></div>

<p class="model-equation"><strong><var>C</var> = <var>F</var> + <var>p</var> · <var>q</var></strong></p>

</details>

<section class="scenario" id="scenario-shirts" aria-labelledby="scenario-shirts-title">
<p class="scenario-title" id="scenario-shirts-title">Scenario · Volunteer shirts</p>

A community center has $210 for volunteer shirts. A shop charges a $24 setup fee per order and $12 per shirt, with no other charges. The coordinator requests 16 shirts. Write down your own decision before opening the explanation.

Use DMSI to find the largest affordable order and tell the coordinator whether to approve 16 shirts.

</section>

<details>
<summary>Check the shirt order</summary>

<!-- problem-solving: shirts -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Budget (<var>B</var>) = $210</div>
<div>Setup fee (<var>F</var>) = $24 per order</div>
<div>Shirt price (<var>p</var>) = $12 per shirt</div>
<div>Quantity requested = 16 shirts</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var> be the number of shirts ordered.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>p</var> · <var>x</var> = cost of all shirts</div></div>
<p class="model-equation step-result"><var>F</var> + <var>p</var> · <var>x</var> ≤ <var>B</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>24 + 12<var>x</var></span><span>≤</span><span>210</span></div>
<div class="equation-row"><span>24 + 12<var>x</var> − 24</span><span>≤</span><span>210 − 24</span></div>
<div class="work-note">Subtract 24 from both sides to remove the setup fee.</div>
<div class="equation-row"><span>12<var>x</var></span><span>≤</span><span>186</span></div>
<div class="equation-row"><span><math><mfrac><mrow><mn>12</mn><mi>x</mi></mrow><mn>12</mn></mfrac></math></span><span>≤</span><span><math><mfrac><mn>186</mn><mn>12</mn></mfrac></math></span></div>
<div class="work-note">Divide both sides by 12, the price per shirt.</div>
<div class="equation-row step-result"><span><var>x</var></span><span>≤</span><span>15.5</span></div>
</div></li>
<li><strong>Interpret.</strong><ul>
<li>Shirts are sold in whole units. The largest whole number at or below 15.5 is 15.</li>
<li>15 shirts cost $24 + 15 · $12 = $204, leaving $6. The requested 16 cost $24 + 16 · $12 = $216, which is $6 over budget.</li>
<li class="step-result">Approve a maximum of 15 shirts.</li>
</ul></li></ol>

</details>

<section class="scenario" id="scenario-mugs" aria-labelledby="scenario-mugs-title">
<p class="scenario-title" id="scenario-mugs-title">Scenario · Comparing mug suppliers</p>

Try a comparison with two variables. A shop needs 20 mugs. Supplier A quotes $80 for the mugs plus $12 shipping. Supplier B quotes $88 including shipping. Which supplier should the owner choose, and how much would the shop save?

</section>

<details>
<summary>Compare the two suppliers</summary>

<!-- problem-solving: mugs -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Order size (<var>q</var>) = 20 mugs</div><div>Supplier A order price (<var>P</var><sub>A</sub>) = $80</div>
<div>Supplier A shipping (<var>F</var><sub>A</sub>) = $12</div><div>Supplier B order price (<var>P</var><sub>B</sub>) = $88</div>
<div>Supplier B shipping (<var>F</var><sub>B</sub>) = $0 (included)</div></div>
<p class="variable-definitions step-result">Let <var>x</var><sub>A</sub> be the delivered cost of one mug from Supplier A, in dollars.<br>
Let <var>x</var><sub>B</sub> be the delivered cost of one mug from Supplier B, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>P</var><sub>A</sub> + <var>F</var><sub>A</sub> = delivered cost of Supplier A’s order</div>
<div><var>P</var><sub>B</sub> + <var>F</var><sub>B</sub> = delivered cost of Supplier B’s order</div></div>
<p class="model-equation step-result"><var>x</var><sub>A</sub> = <math displaystyle="true"><mfrac><mrow><msub><mi>P</mi><mi>A</mi></msub><mo>+</mo><msub><mi>F</mi><mi>A</mi></msub></mrow><mrow><mi>q</mi></mrow></mfrac></math><br>
<var>x</var><sub>B</sub> = <math displaystyle="true"><mfrac><mrow><msub><mi>P</mi><mi>B</mi></msub><mo>+</mo><msub><mi>F</mi><mi>B</mi></msub></mrow><mrow><mi>q</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var><sub>A</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>80</mn><mo>+</mo><mn>12</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>x</var><sub>A</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>92</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 4.60</span></div>
<div class="equation-row"><span><var>x</var><sub>B</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>88</mn><mo>+</mo><mn>0</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>x</var><sub>B</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>88</mn></mrow><mrow><mn>20</mn></mrow></mfrac></math> = 4.40</span></div>
<div class="equation-row step-result"><span><var>x</var><sub>A</sub> − <var>x</var><sub>B</sub></span><span>=</span><span>4.60 − 4.40 = 0.20</span></div>
</div></li>
<li><strong>Interpret.</strong><ul><li class="step-result">Choose Supplier B. Saving $0.20 on each of the 20 mugs saves $4 on the order.</li></ul></li>
</ol>

</details>

## Common mistakes

If a result disagrees with the original agreement, check how you wrote the agreement as well as how you solved it. A missing one-time fee can survive every algebraic step.

- **Using the same letter for two quantities.** Give each variable one meaning and a unit. If *p* stands for dollars per item, the count needs its own symbol.
- **Dividing the whole budget by the item price.** Reserve the fixed charge first. On a calculator, enter the subtraction inside parentheses or finish it before pressing divide.
- **Assuming every budget covers at least one item.** With a $20 budget, $18 delivery, and $8 per workbook, even one copy costs $26. The feasible purchase is zero copies, with no order placed.

## Check your understanding

Each question asks you to use a price agreement in a slightly different way. Decide what is known and what you want the equation to tell you.

1. A copy shop charges $15 per order plus $0.40 per page. Write a cost equation and use it to find the total for 80 pages.
2. A delivery invoice is $93 for seven identical cartons and one $9 handling fee. What price did the supplier charge per carton? Verify your answer.
3. A café has $150 for paper cups, including an $8 delivery fee. Cups come in sleeves of 25 at $18 per sleeve. How many **cups** can the café order? Show why another sleeve would exceed the budget.
4. A supplier charges a service fee equal to 5% of the merchandise amount. There are no other charges. An invoice totals $84. Write an equation and find the merchandise amount. Which amount is the base for the fee?

<details>
<summary>Compare your reasoning</summary>

**1. Copy order**

<!-- problem-solving -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Service fee (<var>F</var>) = $15 per order</div>
<div>Printing (<var>r</var>) = $0.40 per page</div>
<div>Order size (<var>q</var>) = 80 pages</div>
</div>
<p class="variable-definitions step-result">Let <var>C</var> be the total cost of the order, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>r</var> · <var>q</var> = printing charge for all pages</div></div>
<p class="model-equation step-result"><var>C</var> = <var>F</var> + <var>r</var> · <var>q</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>C</var></span><span>=</span><span>15 + 0.40 · 80</span></div>
<div class="equation-row"><span><var>C</var></span><span>=</span><span>15 + 32</span></div>
<div class="equation-row step-result"><span><var>C</var></span><span>=</span><span>47</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">An 80-page order costs $47, including the service fee.</li></ul></li>
</ol>

**2. Carton invoice**

<!-- problem-solving -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Invoice total (<var>T</var>) = $93</div>
<div>Handling (<var>F</var>) = $9 per order</div>
<div>Quantity (<var>q</var>) = 7 cartons</div>
</div>
<p class="variable-definitions step-result">Let <var>p</var> be the price per carton, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>q</var> · <var>p</var> = merchandise charge for all cartons</div></div>
<p class="model-equation step-result"><var>F</var> + <var>q</var> · <var>p</var> = <var>T</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>9 + 7<var>p</var></span><span>=</span><span>93</span></div>
<div class="equation-row"><span>7<var>p</var></span><span>=</span><span>93 − 9</span></div>
<div class="equation-row"><span>7<var>p</var></span><span>=</span><span>84</span></div>
<div class="equation-row"><span><var>p</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>84</mn></mrow><mrow><mn>7</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>p</var></span><span>=</span><span>12</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li>Seven cartons at $12 plus $9 handling gives $93.</li><li class="step-result">The supplier charged $12 per carton.</li></ul></li>
</ol>

**3. Sleeves of paper cups**

<!-- problem-solving -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Budget (<var>B</var>) = $150</div>
<div>Delivery (<var>F</var>) = $8 per order</div>
<div>Price (<var>p</var>) = $18 per sleeve</div>
<div>Pack size (<var>k</var>) = 25 cups per sleeve</div>
</div>
<p class="variable-definitions step-result">Let <var>q</var> be the number of whole sleeves in the largest affordable order.<br>
Let <var>c</var> be the number of cups in the largest affordable order.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>p</var> · <var>q</var> = cost of the whole sleeves ordered</div>
<div><var>k</var> · <var>q</var> = cups in those sleeves</div></div>
<p class="model-equation step-result"><var>F</var> + <var>p</var> · <var>q</var> ≤ <var>B</var><br>
<var>c</var> = <var>k</var> · <var>q</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>8 + 18<var>q</var></span><span>≤</span><span>150</span></div>
<div class="equation-row"><span>18<var>q</var></span><span>≤</span><span>150 − 8</span></div>
<div class="equation-row"><span>18<var>q</var></span><span>≤</span><span>142</span></div>
<div class="equation-row"><span><var>q</var></span><span>≤</span><span><math displaystyle="true"><mfrac><mrow><mn>142</mn></mrow><mrow><mn>18</mn></mrow></mfrac></math></span></div>
<div class="work-note">The quotient is between 7 and 8, so the largest whole sleeve count is 7.</div>
<div class="equation-row"><span><var>c</var></span><span>=</span><span>25 · 7</span></div>
<div class="equation-row step-result"><span><var>c</var></span><span>=</span><span>175</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li>Seven sleeves cost $134 delivered.</li><li>Eight sleeves would cost $152, which is $2 over budget.</li><li class="step-result">The café can order at most 175 cups.</li></ul></li>
</ol>

**4. Service fee**

<!-- problem-solving -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Invoice total (<var>T</var>) = $84</div>
<div>Service fee (<var>r</var>) = 5% of the merchandise amount</div>
</div>
<p class="variable-definitions step-result">Let <var>m</var> be the merchandise amount before the fee, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>r</var> · <var>m</var> = fee based on the merchandise amount</div></div>
<p class="model-equation step-result"><var>m</var> + <var>r</var> · <var>m</var> = <var>T</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>m</var> + 0.05<var>m</var></span><span>=</span><span>84</span></div>
<div class="equation-row"><span>1.05<var>m</var></span><span>=</span><span>84</span></div>
<div class="equation-row"><span><var>m</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>84</mn></mrow><mrow><mn>1.05</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>m</var></span><span>=</span><span>80</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The fee applies to $80 of merchandise. The $4 fee brings the invoice to $84.</li></ul></li>
</ol>

</details>

## Chapter Summary

A business equation starts with the terms of an agreement. Identify what is charged once, what changes with quantity, and what the question asks you to find. Substitution checks a proposed order. Reversing the operations recovers a missing count or price. When the answer guides a purchase, check the budget and the units the supplier sells. Then read the question once more. If you solved for packages and the buyer needs individual items, use the pack size to finish the answer. In Chapter 4, you will use these same skills to find the cost per unit after supplier discounts and freight.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Work through the following five business scenarios. You may work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Room Booking</h3>
<p>A hall charges $45 per booking plus $12 per hour. The bill was $129.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Define the unknown and write an equation.</li>
<li><strong class="exercise-number">1-2.</strong> A clerk divides 129 by 12. What does this overlook?</li>
<li><strong class="exercise-number">1-3.</strong> Find the booking length and verify it.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Badge Budget</h3>
<p>A conference has $100 for badges. Setup costs $16 and each badge costs $2.50.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Write the total cost for b badges.</li>
<li><strong class="exercise-number">2-2.</strong> Can the organizer order 34 badges?</li>
<li><strong class="exercise-number">2-3.</strong> Find the largest possible order and the money left.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Missing Rate</h3>
<p>A courier charges a flat $8 plus a rate per mile. A 15-mile trip costs $32.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Write a formula for total cost C using miles m and rate r.</li>
<li><strong class="exercise-number">3-2.</strong> Rearrange for r and find the rate.</li>
<li><strong class="exercise-number">3-3.</strong> Would a 30-mile trip cost twice as much? Explain.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Supply Cartons</h3>
<p>A school needs 94 folders. Folders come in cartons of 12 at $9 per carton. Delivery is $6 per order.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> What does <math displaystyle="true"><mfrac><mtext>94</mtext><mtext>12</mtext></mfrac></math> measure?</li>
<li><strong class="exercise-number">4-2.</strong> Find the smallest order that works. Give both units.</li>
<li><strong class="exercise-number">4-3.</strong> Is $75 enough? Show the bill.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Printing Plans</h3>
<p>Plan A costs $30 plus $0.10 per page. Plan B costs $12 plus $0.25 per page.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Which plan costs less for 80 pages?</li>
<li><strong class="exercise-number">5-2.</strong> The shop says both plans cost the same for 120 pages. Check its claim.</li>
<li><strong class="exercise-number">5-3.</strong> Which plan would you choose for 150 pages? Explain what changed.</li>
</ol>
</section>

[View Chapter 3 Exercise Solutions in Appendix A](appendix-a.html#chapter-03)

<!-- book-navigation:start -->

---

[Previous](chapter-02.md) · [Table of Contents](README.md) · [Next](part-ii.md)

<!-- book-navigation:end -->
