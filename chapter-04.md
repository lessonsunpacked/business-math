# Chapter 4 — Inventory Costs

A business needs to know how much it has invested in the goods it holds for sale. These goods are its **inventory**. Knowing what one item cost helps a manager set a selling price. Knowing what the unsold items cost tells the manager how much money is still tied up in stock.

Even identical items can cost different amounts if a supplier changes its price between orders. Consider the decision facing a campus shop after two deliveries.

<section class="scenario" id="scenario-tote-deliveries" aria-labelledby="scenario-tote-deliveries-title">
<p class="scenario-title" id="scenario-tote-deliveries-title">Scenario · Two deliveries of totes</p>

Ahead of orientation, a campus shop receives two shipments of the same canvas tote. The first 250 bags cost $8 each. The next 750 cost $12 each, including shipping. By Friday, customers have bought 400 totes. The manager knows how many bags went out the door. What cost should she enter next to those sales, and what value belongs to the bags still on the shelf?

</section>

## What you will learn

- Find production cost per unit from the costs assigned to a batch.
- Determine the net purchase price and include buyer-paid freight in the delivered cost per unit.
- Use FIFO, LIFO, and weighted average to divide the cost of available goods between units sold and units remaining.
- Check both the unit count and the dollar total before interpreting an inventory valuation.

<p id="chapter-workbook"><a href="assets/data/Ch04-Workbook.xlsx" download="Ch04-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 4 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## Before you begin

Recall two skills from Part I. A rate such as *dollars per bag* tells you what belongs in the denominator. A discount percentage needs a base: identify the charge that receives the discount before you multiply. Use [DMSI](chapter-03.html#problem-solving-process) to show your reasoning throughout this chapter.

Businesses can make the products they sell or buy finished goods from a supplier for resale. How a business gets its products determines which costs it includes in inventory. For a manufacturer, inventory cost starts with the cost of the raw materials used, including any freight it pays to bring them to the workshop. Making the product adds labor and a share of the workshop’s production overhead. A business that buys a finished product starts with the purchase price after discounts and adds any shipping it pays to bring the goods in.

## 4.1 Manufacturing

**Manufacturing** means turning materials into finished goods. A workshop that cuts canvas and sews it into tote bags is a manufacturer. The owner may have one record of what it cost to make a whole batch. How can that record tell her what it cost to make one bag?

<section class="scenario" id="scenario-tote-production" aria-labelledby="scenario-tote-production-title">
<p class="scenario-title" id="scenario-tote-production-title">Scenario · Making tote bags</p>

A workshop makes 1,000 identical tote bags. It pays a materials supplier $2,700 for the canvas and handles, and a carrier $300 to bring those materials to the workshop. It uses the entire shipment for this batch. Direct labor costs $4,000, and the workshop assigns $1,000 of overhead to the batch. How much did one tote cost to make?

</section>

The canvas and handles that go into these bags are **direct materials**. Their cost includes the $300 the workshop pays to bring them in. Because this batch uses the entire shipment, it takes the full freight charge. The wages for cutting and sewing them are **direct labor**. The workshop also uses electricity and keeps its sewing machines in working order. Those shared production costs are **manufacturing overhead**. Here the workshop has already assigned this batch its share. Spread the cost of the materials, labor, and overhead across the finished bags.

<!-- problem-solving: tote-production -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Batch size (<var>q</var>) = 1,000 bags</div><div>Canvas and handles (<var>M</var>) = $2,700</div><div>Inbound freight on materials (<var>F</var>) = $300</div><div>Labor (<var>L</var>) = $4,000</div><div>Overhead (<var>O</var>) = $1,000</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be the cost of making one bag, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div>(<var>M</var> + <var>F</var> + <var>L</var> + <var>O</var>) = total cost of making the batch</div></div>
<p class="model-equation step-result"><var>x</var> = <math displaystyle="true"><mfrac><mrow><mi>M</mi><mo>+</mo><mi>F</mi><mo>+</mo><mi>L</mi><mo>+</mo><mi>O</mi></mrow><mrow><mi>q</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>Batch cost</span><span>=</span><span>2,700 + 300 + 4,000 + 1,000 = 8,000</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>8,000</mn></mrow><mrow><mn>1,000</mn></mrow></mfrac></math> = 8</span></div>
</div></li>
<li><strong>Interpret.</strong><ul><li class="step-result">The workshop spent $8 to make each tote in this batch.</li></ul></li>
</ol>

The workshop now has 1,000 finished totes at a production cost of $8 each, including the freight on the materials. The campus shop orders 750 of those totes. For the shop, the starting figure is the price the workshop charges for the finished bags.

## 4.2 Purchasing for Resale

**Purchasing for resale** means buying finished goods to sell to customers. The campus shop’s buyer orders totes by the case, and the supplier offers a discount on that quantity. To find the purchase cost, the buyer needs to read both the price and the discount terms.

<section class="scenario" id="scenario-tote-discount" aria-labelledby="scenario-tote-discount-title">
<p class="scenario-title" id="scenario-tote-discount-title">Scenario · Discount on a tote order</p>

For the campus shop’s later shipment, the workshop lists 750 totes at $12 each and gives the shop a 10% trade discount. The carrier will bill the shop separately for freight. What dollar amount belongs on the merchandise line of the invoice?

</section>

The **list price** is the supplier’s quoted price before discounts. A **trade discount** reduces that price. Here the 10% discount applies to all 750 bags, so the shop owes 90% of their list total. That amount is the **net purchase price** of the merchandise.

<!-- problem-solving: tote-discount -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Quantity (<var>q</var>) = 750 bags</div>
<div>List price (<var>P</var>) = $12 per bag</div>
<div>Trade discount (<var>d</var>) = 10% of the merchandise list total</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var> be the price of the shipment after the discount and before freight, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>q</var> · <var>P</var> = list price for the entire shipment</div>
<div><var>q</var> · <var>P</var> · <var>d</var> = discount on that list total</div></div>
<p class="model-equation step-result"><var>x</var> = <var>q</var> · <var>P</var> − (<var>q</var> · <var>P</var> · <var>d</var>)</p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>List total</span><span>=</span><span>750 · 12 = 9,000</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>9,000 − (9,000 · 0.10)</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>9,000 − 900 = 8,100</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Enter $8,100 on the merchandise line of the invoice before freight.</li></ul></li>
</ol>

The $8,100 in Section 4.2 covers the totes themselves. To finish the receiving record, the shop also needs to account for the trip from the supplier to its door.

## 4.3 Freight and Shipping

The totes involve two shipments. Before production, a carrier brings canvas and handles from the materials supplier to the workshop. The $300 delivery fee in Section 4.1 is the **freight charge** for that first trip. After production, a carrier takes 750 finished totes from the workshop to the campus shop. Who pays for this second trip, and how does it affect the shop’s cost per tote?

<section class="scenario" id="scenario-tote-freight" aria-labelledby="scenario-tote-freight-title">
<p class="scenario-title" id="scenario-tote-freight-title">Scenario · Who pays the freight on 750 totes?</p>

The shop’s purchase order for the 750 totes reads **FOB shipping point**. The discounted merchandise costs $8,100, and the carrier bills the shop $900 for the pallet shipment. What delivered cost per bag should the shop record? The manager also asks what that cost would have been under **FOB destination** if the merchandise price stayed at $8,100 and the supplier paid the carrier without billing the shop for delivery.

</section>

| Shipment | Freight bill | Who pays under the actual orders? |
|---|---:|---|
| Materials supplier → workshop: canvas and handles for 1,000 bags | $300 | The workshop includes it in the cost of the materials used to make the batch. |
| Workshop → campus shop: 750 finished bags | $900 | The campus shop adds it to the purchase cost of the 750 bags it receives. |

The workshop has already accounted for the $300 materials delivery in its production cost. The shop starts with the workshop’s merchandise invoice and checks the delivery terms for the second trip.

FOB stands for **free on board**. In this domestic purchase, the named place tells you where responsibility for the goods passes from seller to buyer. Under **FOB shipping point**, that happens when the goods are handed to the carrier at the supplier’s shipping point. The shop pays the $900 as **freight-in**, the cost of bringing purchased goods to its location. Under the **FOB destination** terms in the manager’s comparison, the workshop would pay the $900 as the cost of delivering finished goods to its customer. The campus shop would record only the agreed merchandise price. The truck makes the same trip in both cases. What changes is whose records carry the freight charge.

<!-- problem-solving: tote-freight -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Quantity received (<var>q</var>) = 750 bags</div>
<div>Merchandise after discount (<var>M</var>) = $8,100 under either set of terms</div>
<div>Shipping point: freight charged to shop (<var>F</var><sub>S</sub>) = $900</div>
<div>Destination: freight charged to shop (<var>F</var><sub>D</sub>) = $0</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var><sub>S</sub> be the shop’s delivered cost per bag under FOB shipping point, in dollars.<br>
Let <var>x</var><sub>D</sub> be the shop’s delivered cost per bag under FOB destination, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div>(<var>M</var> + <var>F</var><sub>S</sub>) = delivered cost of the shipment under FOB shipping point</div>
<div>(<var>M</var> + <var>F</var><sub>D</sub>) = delivered cost of the shipment under FOB destination</div></div>
<p class="model-equation step-result"><var>x</var><sub>S</sub> = <math displaystyle="true"><mfrac><mrow><mi>M</mi><mo>+</mo><msub><mi>F</mi><mi>S</mi></msub></mrow><mrow><mi>q</mi></mrow></mfrac></math><br>
<var>x</var><sub>D</sub> = <math displaystyle="true"><mfrac><mrow><mi>M</mi><mo>+</mo><msub><mi>F</mi><mi>D</mi></msub></mrow><mrow><mi>q</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var><sub>S</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>8,100</mn><mo>+</mo><mn>900</mn></mrow><mrow><mn>750</mn></mrow></mfrac></math> = 12.00</span></div>
<div class="equation-row"><span><var>x</var><sub>D</sub></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>8,100</mn><mo>+</mo><mn>0</mn></mrow><mrow><mn>750</mn></mrow></mfrac></math> = 10.80</span></div>
<div class="equation-row step-result"><span><var>x</var><sub>S</sub> − <var>x</var><sub>D</sub></span><span>=</span><span>12.00 − 10.80 = 1.20</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>The $900 freight bill adds $1.20 per bag to the shop’s actual purchase. Across 750 bags, that accounts for the whole bill.</li>
<li>Under the destination terms in the comparison, the shop would record $10.80 per bag. The supplier would pay the $900.</li>
<li class="step-result">The signed order says FOB shipping point. Enter $12 per bag, or $9,000 for the later shipment, in the receiving record.</li>
</ul></li>
</ol>

When the workshop sells the 750 totes, it records their $6,000 production cost (750 bags at $8 each) as **cost of goods sold (COGS)**. That amount already includes the bags’ share of the $300 materials delivery. Under the FOB destination alternative, the workshop would also record the $900 trip to the shop as a **delivery expense**. Its COGS for the sale would still be $6,000.

Now look at the same shipment from the shop’s side. At receiving, the totes are inventory. As customers buy them, the shop transfers the cost assigned to the bags sold from inventory to its own COGS. How much of Friday’s sale comes from each shipment?

## 4.4 Inventory Valuation

**Inventory valuation** assigns costs to the goods still on hand. When identical bags arrive at different prices, counting the bags left on the shelf gives you their quantity but leaves their dollar value unresolved. To assign a cost to Friday’s sales, start with the receiving record. The shop tracked both deliveries, and all bags were available before any were sold. There was no beginning stock, no loss, and no return. Each shipment creates a **cost layer**: a group of units received at the same unit cost.

| Receiving record | Units available | Delivered cost per bag |
|---|---:|---:|
| Earlier shipment | 250 | $8 |
| Later shipment | 750 | $12 |

The cost assigned to bags that have been sold is **cost of goods sold (COGS)**. The cost still attached to unsold bags is **ending inventory**. The selling price never enters this calculation. Each bag belongs to one of these two groups.

The shop could assign the oldest purchase costs first, assign the newest costs first, or average the costs of all available bags. The following methods show what each choice does to the *same* sale. The method determines which costs leave inventory. A customer could take a bag from the front of the shelf without anyone knowing which shipment it physically came from.

### First in, first out (FIFO)

Start with the oldest cost layer. Use as many units from it as the sale requires. If that layer runs out, fill the rest of the sale from the next layer. Here, selling 400 bags uses all 250 units from the earlier lot and 150 units from the later lot.

<!-- problem-solving: tote-deliveries -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Earlier lot quantity (<var>q</var><sub>1</sub>) = 250 bags</div>
<div>Earlier unit cost (<var>c</var><sub>1</sub>) = $8 per bag</div>
<div>Later lot quantity (<var>q</var><sub>2</sub>) = 750 bags</div>
<div>Later unit cost (<var>c</var><sub>2</sub>) = $12 per bag</div>
<div>Sold after both deliveries (<var>s</var>) = 400 bags</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var> be the cost of the 400 bags sold, in dollars.<br>
Let <var>y</var> be the cost of the bags left in inventory, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>q</var><sub>1</sub> · <var>c</var><sub>1</sub> = cost of the earlier bags sold</div>
<div><var>s</var> − <var>q</var><sub>1</sub> = additional bags needed from the later lot</div>
<div>(<var>s</var> − <var>q</var><sub>1</sub>) · <var>c</var><sub>2</sub> = cost of those later bags</div>
<div>(<var>q</var><sub>2</sub> − (<var>s</var> − <var>q</var><sub>1</sub>)) · <var>c</var><sub>2</sub> = cost of the later bags still on hand</div></div>
<p class="model-equation step-result"><var>x</var> = <var>q</var><sub>1</sub> · <var>c</var><sub>1</sub> + (<var>s</var> − <var>q</var><sub>1</sub>) · <var>c</var><sub>2</sub><br>
<var>y</var> = (<var>q</var><sub>2</sub> − (<var>s</var> − <var>q</var><sub>1</sub>)) · <var>c</var><sub>2</sub></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>(250 · 8) + ((400 − 250) · 12)</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>2,000 + 150 · 12</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>3,800</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>(750 − (400 − 250)) · 12</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>(750 − 150) · 12</span></div>
<div class="equation-row step-result"><span><var>y</var></span><span>=</span><span>7,200</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>The sold group contains 250 earlier units and 150 later units. All 600 remaining units carry the later cost.</li>
<li>$3,800 + $7,200 = $11,000, the cost of both shipments combined.</li>
<li class="step-result">Under FIFO, assign $3,800 to goods sold and $7,200 to ending inventory.</li>
</ul></li>
</ol>

You can now trace the shop’s $900 freight bill through Friday’s records. Each bag in the later lot carries $1.20 of freight. Under FIFO, only 150 bags from that lot have sold, so $180 of freight is in COGS. The other 600 bags still carry $720 of freight in ending inventory. Had the workshop paid for delivery under FOB destination at the same merchandise price, the shop’s Friday COGS would have been $3,620 instead of $3,800. The $180 difference is the freight on the bags from that lot counted as sold.

FIFO used up the earlier, lower-priced layer. What would the records show if the shop charged the newest costs to the sale first?

### Last in, first out (LIFO)

Start with the most recent cost layer and work backward if necessary. The shop received 750 bags in its later shipment, enough to cover the entire sale of 400. The earlier layer therefore stays intact in the ending inventory calculation.

<!-- problem-solving: tote-deliveries -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Earlier lot quantity (<var>q</var><sub>1</sub>) = 250 bags</div>
<div>Earlier unit cost (<var>c</var><sub>1</sub>) = $8 per bag</div>
<div>Later lot quantity (<var>q</var><sub>2</sub>) = 750 bags</div>
<div>Later unit cost (<var>c</var><sub>2</sub>) = $12 per bag</div>
<div>Sold after both deliveries (<var>s</var>) = 400 bags</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var> be the cost of the 400 bags sold, in dollars.<br>
Let <var>y</var> be the cost of the bags left in inventory, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>s</var> · <var>c</var><sub>2</sub> = cost of bags sold, all from the later lot</div>
<div><var>q</var><sub>1</sub> · <var>c</var><sub>1</sub> = cost of the entire earlier lot still on hand</div>
<div>(<var>q</var><sub>2</sub> − <var>s</var>) · <var>c</var><sub>2</sub> = cost of the unsold bags from the later lot</div></div>
<p class="model-equation step-result"><var>x</var> = <var>s</var> · <var>c</var><sub>2</sub><br>
<var>y</var> = <var>q</var><sub>1</sub> · <var>c</var><sub>1</sub> + (<var>q</var><sub>2</sub> − <var>s</var>) · <var>c</var><sub>2</sub></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>400 · 12</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>4,800</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>(250 · 8) + ((750 − 400) · 12)</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>2,000 + 350 · 12</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>2,000 + 4,200</span></div>
<div class="equation-row step-result"><span><var>y</var></span><span>=</span><span>6,200</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>The later lot alone covers all 400 sold units. The remaining stock carries 250 earlier costs and 350 later costs.</li>
<li>$4,800 + $6,200 accounts for the same $11,000.</li>
<li class="step-result">Under LIFO, assign $4,800 to goods sold and $6,200 to ending inventory.</li>
</ul></li>
</ol>

Both methods so far have kept the two purchase prices separate. A shop can also give every available bag a share of the combined cost of the two deliveries.

### Weighted-average cost

A weighted average gives each **bag** equal weight, so a larger shipment contributes more to the average. Divide the **total cost available** by the **total units available**, then use that unit rate for both the sold and unsold bags. Simply averaging the two price tags would give each shipment equal influence even though one brought in three times as many bags. If a unit rate repeats as a decimal, carry the unrounded rate through the calculation and round the final dollar amounts to cents.

<!-- problem-solving: tote-deliveries -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Earlier lot quantity (<var>q</var><sub>1</sub>) = 250 bags</div>
<div>Earlier unit cost (<var>c</var><sub>1</sub>) = $8 per bag</div>
<div>Later lot quantity (<var>q</var><sub>2</sub>) = 750 bags</div>
<div>Later unit cost (<var>c</var><sub>2</sub>) = $12 per bag</div>
<div>Sold after both deliveries (<var>s</var>) = 400 bags</div>
</div>
<p class="variable-definitions step-result">Let <var>u</var> be the weighted-average cost of one bag, in dollars.<br>
Let <var>x</var> be the cost of the 400 bags sold, in dollars.<br>
Let <var>y</var> be the cost of the bags left in inventory, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>q</var><sub>1</sub> · <var>c</var><sub>1</sub> = total cost of the earlier lot</div>
<div><var>q</var><sub>2</sub> · <var>c</var><sub>2</sub> = total cost of the later lot</div>
<div><var>q</var><sub>1</sub> + <var>q</var><sub>2</sub> = bags sharing the combined cost</div>
<div><var>s</var> · <var>u</var> = cost of bags sold at the average unit cost</div>
<div>(<var>q</var><sub>1</sub> + <var>q</var><sub>2</sub> − <var>s</var>) · <var>u</var> = cost of unsold bags at the same average</div></div>
<p class="model-equation step-result"><var>u</var> = <math displaystyle="true"><mfrac><mrow><msub><mi>q</mi><mn>1</mn></msub><mo>·</mo><msub><mi>c</mi><mn>1</mn></msub><mo>+</mo><msub><mi>q</mi><mn>2</mn></msub><mo>·</mo><msub><mi>c</mi><mn>2</mn></msub></mrow><mrow><msub><mi>q</mi><mn>1</mn></msub><mo>+</mo><msub><mi>q</mi><mn>2</mn></msub></mrow></mfrac></math><br>
<var>x</var> = <var>s</var> · <var>u</var><br>
<var>y</var> = (<var>q</var><sub>1</sub> + <var>q</var><sub>2</sub> − <var>s</var>) · <var>u</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>u</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mo>(</mo><mn>250</mn><mo>·</mo><mn>8</mn><mo>)</mo><mo>+</mo><mo>(</mo><mn>750</mn><mo>·</mo><mn>12</mn><mo>)</mo></mrow><mrow><mn>250</mn><mo>+</mo><mn>750</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>u</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>2,000</mn><mo>+</mo><mn>9,000</mn></mrow><mrow><mn>1,000</mn></mrow></mfrac></math></span></div>
<div class="equation-row"><span><var>u</var></span><span>=</span><span>11</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>400 · 11 = 4,400</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>(1,000 − 400) · 11</span></div>
<div class="equation-row step-result"><span><var>y</var></span><span>=</span><span>600 · 11 = 6,600</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>More units cost $12 than $8, so the weighted average of $11 is closer to $12.</li>
<li>$4,400 + $6,600 accounts for the full $11,000.</li>
<li class="step-result">At $11 per bag, assign $4,400 to goods sold and $6,600 to ending inventory.</li>
</ul></li>
</ol>

The manager now has three answers for Friday’s sale. What accounts for the difference?

### Comparison of inventory valuation methods

In every case, the shop had $11,000 of totes available, sold 400 bags, and kept 600. Read across each row to see which costs went to the sale and how much cost remained on the shelf.

<!-- figure: tote-cost-layers | Each bar represents 400 bags sold. Segment widths show the number of bags assigned to each unit cost. -->

<div style="max-width:32rem;margin:1rem auto;padding:0.6rem 1rem 1rem;color:#153747">
<strong>FIFO</strong>
<div style="display:flex;text-align:center;margin:.25rem 0 .8rem"><span style="width:62.5%;background:#cce6f6;padding:.55rem 0">250 bags<br>at $8</span><span style="width:37.5%;background:#f8e5c9;padding:.55rem 0">150 bags<br>at $12</span></div>
<strong>LIFO</strong>
<div style="text-align:center;background:#f8e5c9;margin:.25rem 0 .8rem;padding:.55rem 0">400 bags<br>at $12</div>
<strong>Weighted average</strong>
<div style="text-align:center;background:#d8f1e8;margin:.25rem 0;padding:.55rem 0">400 bags<br>at $11</div>
</div>

<!-- /figure -->

| Method | Costs assigned to the 400 bags sold | COGS | Ending inventory (600 bags) |
|---|---|---:|---:|
| FIFO | 250 bags at $8, then 150 at $12 | $3,800 | $7,200 |
| LIFO | 400 bags at $12 | $4,800 | $6,200 |
| Weighted average | 400 bags at the pooled cost of $11 each | $4,400 | $6,600 |

The later shipment cost more per bag. FIFO uses the earlier $8 cost first, so it gives the lowest COGS here. LIFO uses the later $12 cost first, so it gives the highest. Weighted average falls between them. In each row, COGS and ending inventory still add up to the same $11,000.

**Before calculating COGS or ending inventory, identify the inventory method the business uses or the problem specifies.** If you know only that 400 bags sold, you know the quantity. When purchase costs differ, you also need the method to determine which dollar amount to report.

## Hands-On Practice

Now put the receiving and sales records together. The cost you enter when a shipment arrives will help you work out the cost to assign when some of those mugs sell.

<section class="scenario" id="scenario-mug-stock" aria-labelledby="scenario-mug-stock-title">
<p class="scenario-title" id="scenario-mug-stock-title">Scenario · Receiving and selling mugs</p>

The campus shop is now receiving mugs. It has 12 earlier mugs at a delivered cost of $5 each. A new carton holds 18 mugs listed at $10 each. The supplier discounts the new merchandise by 20%. The shop pays the carrier $18 for the carton. After delivery, it sells 15 mugs. Use DMSI to complete the receiving record first, then the sales record.

1. Find the delivered cost per mug for the new lot. Mark the amount that receives the discount.
2. Using FIFO, find COGS and ending inventory. Check that the two amounts account for the cost of every mug available.

</section>

<details>
<summary>Check the receiving record</summary>

<!-- problem-solving: mug-stock -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>New order (<var>q</var>) = 18 mugs</div>
<div>List price (<var>P</var>) = $10 per mug</div>
<div>Discount (<var>d</var>) = 20% on merchandise</div>
<div>Buyer-paid inbound freight (<var>F</var>) = $18</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var> be the delivered cost of one mug in the new lot, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>q</var> · <var>P</var> = list price for all mugs</div>
<div>1 − <var>d</var> = share of the list price the shop pays</div>
<div><var>q</var> · <var>P</var> · (1 − <var>d</var>) = merchandise cost after discount</div></div>
<p class="model-equation step-result"><var>x</var> = <math displaystyle="true"><mfrac><mrow><mi>q</mi><mo>·</mo><mi>P</mi><mo>·</mo><mo>(</mo><mn>1</mn><mo>−</mo><mi>d</mi><mo>)</mo><mo>+</mo><mi>F</mi></mrow><mrow><mi>q</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span>List total</span><span>=</span><span>18 · 10 = 180</span></div>
<div class="equation-row"><span>After discount</span><span>=</span><span>180 − (180 · 0.20) = 144</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>144</mn><mo>+</mo><mn>18</mn></mrow><mrow><mn>18</mn></mrow></mfrac></math> = 9</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Use $9 per mug for the new lot. That includes $1 of freight per mug.</li></ul></li>
</ol>

</details>

<details>
<summary>Check the FIFO sales record</summary>

<!-- problem-solving: mug-stock -->

<ol>
<li><strong>Define.</strong>
<div class="givens">
<div>Earlier lot quantity (<var>q</var><sub>1</sub>) = 12 mugs</div>
<div>Earlier unit cost (<var>c</var><sub>1</sub>) = $5 per mug</div>
<div>New lot quantity (<var>q</var><sub>2</sub>) = 18 mugs</div>
<div>New unit cost (<var>c</var><sub>2</sub>) = $9 per mug</div>
<div>Sold after both lots arrived (<var>s</var>) = 15 mugs</div>
</div>
<p class="variable-definitions step-result">Let <var>x</var> be the FIFO cost of the mugs sold, in dollars.<br>
Let <var>y</var> be the FIFO cost of the mugs remaining, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>q</var><sub>1</sub> · <var>c</var><sub>1</sub> = cost of all earlier mugs assigned to sales</div>
<div>(<var>s</var> − <var>q</var><sub>1</sub>) · <var>c</var><sub>2</sub> = cost of the additional mugs sold from the new lot</div>
<div>(<var>q</var><sub>2</sub> − (<var>s</var> − <var>q</var><sub>1</sub>)) · <var>c</var><sub>2</sub> = cost of the new mugs left after the sale</div></div>
<p class="model-equation step-result"><var>x</var> = <var>q</var><sub>1</sub> · <var>c</var><sub>1</sub> + (<var>s</var> − <var>q</var><sub>1</sub>) · <var>c</var><sub>2</sub><br>
<var>y</var> = (<var>q</var><sub>2</sub> − (<var>s</var> − <var>q</var><sub>1</sub>)) · <var>c</var><sub>2</sub></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>(12 · 5) + ((15 − 12) · 9)</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>60 + 3 · 9</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>87</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>(18 − (15 − 12)) · 9</span></div>
<div class="equation-row"><span><var>y</var></span><span>=</span><span>(18 − 3) · 9</span></div>
<div class="equation-row step-result"><span><var>y</var></span><span>=</span><span>135</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>Fifteen units remain, all at $9. Total cost is $60 + $162 = $222, which matches $87 + $135.</li>
<li class="step-result">Assign $87 to goods sold and carry $135 forward in inventory.</li>
</ul></li>
</ol>

</details>

## Common mistakes

Two inventory records can agree on the number of items and disagree on their value. If that happens, trace the costs from the supplier’s invoice through the receiving record to the sale.

- **Discounting the freight.** Identify the discount base on the invoice. In the mug order, the carrier sent a separate bill and the supplier discounted merchandise only.
- **Dividing by units sold to find acquisition cost per unit.** At the receiving desk, the freight belongs to the whole shipment, including units still on the shelf.
- **Switching to the selling price when valuing inventory.** A price tag tells customers what to pay. A receiving record tells the shop what it spent to obtain the item.
- **Starting a new layer too soon.** Cross out the units used from the first layer before assigning units from the next one.

## Check your understanding

For each decision, identify which record supplies the cost and which units share it.

1. A workshop gives you the delivered cost of the materials used and the direct labor cost for an entire batch. What other two pieces of information do you need to find manufacturing cost per finished unit using this chapter’s method?
2. Suppose the tote order had been FOB destination at the same merchandise price, with delivery included. Whose records would show the carrier’s $900 charge? What would happen if the shop also added it to inventory?
3. Imagine both tote shipments had arrived at the same unit cost. Would FIFO and LIFO give different COGS for the same sale? Explain.

<details>
<summary>Compare your reasoning</summary>

1. Find the overhead assigned to the batch so you can complete the batch cost.<br>
   Find the number of finished units so you can divide that cost among them.
2. The supplier would record the $900 freight charge.<br>
   Adding it to the shop’s inventory as well would overstate the shipment cost by $900.
3. FIFO and LIFO would give the same cost of goods sold.<br>
   Each bag sold carries the same unit cost whichever shipment supplies it.

</details>

## Chapter Summary

Follow the shipment and ask whose records you are checking. The workshop includes the delivery of raw materials in its production cost. The campus shop starts with the net price of the finished totes and adds any freight it bears to bring those totes to its door. Once units from different cost layers are sold, the valuation method tells you how to split the available cost. Your last check is always the same: units sold plus units remaining account for all available units, and COGS plus ending inventory account for their full cost. Chapter 5 turns to the people who do the work and the records a business uses to pay them.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Workshop Batch</h3>
<p>A shop makes 60 stools. Wood costs $900, delivery of the wood $60, direct labor $480 and factory overhead $360. A retailer later pays $120 to ship the stools to its store.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Which delivery belongs to the workshop’s production cost?</li>
<li><strong class="exercise-number">1-2.</strong> Find the workshop’s batch and unit costs.</li>
<li><strong class="exercise-number">1-3.</strong> If the same batch costs produce only 50 usable stools, what changes?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Wholesale Quote</h3>
<p>A supplier lists 80 mugs at $5 each with a 15% trade discount. The buyer pays $28 freight after the discount.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Which amount receives the discount?</li>
<li><strong class="exercise-number">2-2.</strong> Find the net merchandise price and cost per mug including freight.</li>
<li><strong class="exercise-number">2-3.</strong> A clerk discounts the entire $428. How far off is the result?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Freight Terms</h3>
<p>For 100 caps, East quotes $6 each plus $55 buyer-paid freight. West quotes $6.40 each and pays the freight itself.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Which quote looks cheaper from the merchandise price alone?</li>
<li><strong class="exercise-number">3-2.</strong> Compare the buyer’s full costs per cap.</li>
<li><strong class="exercise-number">3-3.</strong> How high could East’s freight be for the quotes to tie?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Two Cost Layers</h3>
<p>A store has 10 lamps at $12 each and buys 15 more at $14 each. It then sells 18 lamps.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> How many lamps remain and what was the total available cost?</li>
<li><strong class="exercise-number">4-2.</strong> Under FIFO, find cost of goods sold and ending inventory.</li>
<li><strong class="exercise-number">4-3.</strong> Under LIFO, which amount changes and which total stays fixed?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Unequal Shipments</h3>
<p>A kiosk buys 20 chargers at $6 and 60 at $10 before selling 50. It uses weighted-average cost.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Why might $8 per charger be too low?</li>
<li><strong class="exercise-number">5-2.</strong> Find the weighted cost per charger.</li>
<li><strong class="exercise-number">5-3.</strong> A report shows $450 in COGS and $240 left. Which line needs correction?</li>
</ol>
</section>

[View Chapter 4 Exercise Solutions in Appendix A](appendix-a.html#chapter-04)

## Additional Resources

- [OpenStax: Freight and shipping terms](https://openstax.org/books/principles-financial-accounting/pages/6-5-discuss-and-record-transactions-applying-the-two-commonly-used-freight-in-methods)
- [OpenStax: Inventory valuation methods and cost flow](https://openstax.org/books/principles-financial-accounting/pages/10-summary)

<!-- book-navigation:start -->

---

[Previous](part-ii.md) · [Table of Contents](README.md) · [Next](chapter-05.md)

<!-- book-navigation:end -->
