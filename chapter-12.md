# Chapter 12 — Stocks and Bonds

An investor can receive money while holding an investment and can gain or lose money when selling it. To compare a stock with a bond over the same period, you’ll bring the income and the change in price together and relate the result to the amount invested.

## What you will learn

- Distinguish the issuer’s role from the investor’s role for stocks and bonds.
- Combine dividends and a stock price change to calculate a holding-period return.
- Use face value to calculate coupon income and purchase price to calculate a bondholder’s return.
- Find the stock sale price needed to match a bond’s one-year total return.

## Before you begin

<p id="chapter-workbook"><a href="assets/data/Ch12-Workbook.xlsx" download="Ch12-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 12 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

A percentage change needs a starting amount. For an investor, that amount is the cash paid to buy the investment. The **holding period** runs from purchase to the date the investment is sold or valued. The examples use fictional prices and cash payments and leave out trading fees and taxes. Compare the cash income and the sale proceeds for each position over the same year. Assume cash distributions earn no additional return.

## 12.1 The Issuer and the Investor

Suppose a company needs money to expand its warehouse. It can sell a share of ownership in the business or borrow money that it promises to repay. In either case, the company raising the money is the **issuer**. Imagine you buy one of its newly issued shares or bonds. You supply some of the money for the expansion, so you are the **investor**. What do you receive in exchange?

<style>
#issuer-investor th[scope="row"] { background: transparent; }
#issuer-investor .instrument-label { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem .45rem; }
#issuer-investor .instrument-label svg { width: 1.8rem; height: 1.8rem; flex: none; }
#issuer-investor .instrument-label span { flex: 1 1 5rem; }
</style>

<table id="issuer-investor">
<caption style="text-align:left;font-weight:700;padding-bottom:.5em">Two ways to fund the warehouse expansion</caption>
<thead><tr><th scope="col">What is issued?</th><th scope="col">Company raising money (issuer)</th><th scope="col">You as the buyer (investor)</th></tr></thead>
<tbody>
<tr><th scope="row"><span class="instrument-label"><svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><g stroke="#19566c" stroke-width="1.7" stroke-linejoin="round"><path d="M15 3a12 12 0 1 0 12 12H15Z" fill="none"/><path d="M18 1.8a12 12 0 0 1 12 12H18Z" fill="#8fc5bc"/></g></svg><span>Common stock</span></span></th><td>The company sells a share of ownership. It may declare a dividend.</td><td>You become a part owner. You may receive dividends and can sell your share at its market price.</td></tr>
<tr><th scope="row"><span class="instrument-label"><svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><g stroke="#19566c" stroke-width="1.6" stroke-linejoin="round"><rect x="2" y="5" width="27" height="20" rx="1" fill="none"/><path d="M6 9h16M6 13h9M6 17h6" fill="none" stroke-linecap="round"/><path d="m19 21-1 8 3-2 3 2-1-8" fill="#f7e6ba"/><circle cx="21" cy="19" r="4" fill="#eac777"/></g></svg><span>Fixed-rate corporate bond</span></span></th><td>The company borrows money. It promises interest payments and repayment of the bond’s face value at maturity.</td><td>You become a lender. If the company pays as promised, you receive interest and, at maturity, face value. You can also sell the bond earlier at its market price.</td></tr>
</tbody>
</table>

**Who gets your money if you buy an existing share or bond?** Suppose you buy a share from another investor a year after the warehouse expansion. Your purchase money goes to the seller. You now own the share and have the same rights as any other holder of that class of stock. The same idea applies when an existing bond changes hands.

To see how you did as an investor, follow your money in order. First, record what you paid. Next, record any dividends or interest you received. Finally, record what you received when you sold the investment or when the bond matured. Add the two amounts you received and subtract what you paid to find your dollar gain or loss.

## 12.2 Cash Dividends and Stock Price Changes

A company may distribute part of its earnings to shareholders as a **dividend**. The dividends in these examples are paid in cash. How much dividend income can you expect from a share of stock?

<h3 id="common-and-preferred-stock">Common and preferred stock</h3>

Both **common stock** and **preferred stock** give you an ownership interest in a company. The type of share you own affects your voting rights and how the company pays you dividends.

<table>
<caption>What you can expect as a shareholder</caption>
<thead><tr><th scope="col">Your rights</th><th scope="col">Common stock</th><th scope="col">Preferred stock</th></tr></thead>
<tbody>
<tr><th scope="row">Voting</th><td>You usually vote on matters such as electing directors.</td><td>You usually have no voting rights.</td></tr>
<tr><th scope="row">Dividend amount</th><td>The board decides whether to pay a dividend and how much to pay.</td><td>The shares often have a <strong>fixed dividend</strong> per share, but payment is not guaranteed.</td></tr>
<tr><th scope="row">Dividend priority</th><td>You receive dividends after preferred shareholders.</td><td>You have priority over common shareholders.</td></tr>
</tbody>
</table>

Why is preferred stock often called a **hybrid**? Like common stock, it gives you a share of ownership. Its dividend is often set in advance, much like the interest on a fixed-rate bond. The company can still suspend dividends.

<h3>Holding-period return on a stock</h3>

Use the dividends you actually received during the holding period. A stock can pay a dividend during a year in which its price falls. To measure your **holding-period return**, combine the dividends with the gain or loss from the price change and divide by the amount you invested at the start.

<section class="scenario" id="scenario-stock-income" aria-labelledby="scenario-stock-income-title">
<p class="scenario-title" id="scenario-stock-income-title">Scenario · Read a shareholder’s year-end record</p>

An investor bought 40 shares of common stock for $50 each. During the year the company paid total dividends of $2 per share. The investor then sold all 40 shares at $49.50 each. What were the dollar gain or loss and the percentage return?

</section>

Start with one share. The $50 purchase price marks the beginning of the holding period. The $49.50 sale price marks its end. To measure the actual price change over that year, subtract the original purchase price directly from the sale price. Add the dividend to see where the investor stands on that share. Next scale up to all 40 shares. Once you have the total gain or loss in dollars, divide by the dollars initially invested to express the result as a return.

<!-- problem-solving: stock-income -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Shares held (<var>q</var>) = 40 shares</div>
<div>Purchase price (<var>B</var>) = $50 per share</div>
<div>Sale price (<var>S</var>) = $49.50 per share</div>
<div>Dividends received (<var>D</var>) = $2 per share over the year</div></div>
<p class="variable-definitions step-result">Let <var>g</var> be the gain or loss on one share, in dollars per share.<br>
Let <var>G</var> be the gain or loss on all the shares, in dollars.<br>
Let <var>h</var> be the one-year return, expressed as a decimal.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>S</var> − <var>B</var> = price change per share</div>
<div><var>q</var> · <var>B</var> = original amount invested</div></div>
<p class="model-equation step-result"><var>g</var> = (<var>S</var> − <var>B</var>) + <var>D</var><br>
<var>G</var> = <var>q</var> · <var>g</var><br>
<var>h</var> = <math displaystyle="true"><mfrac><mrow><mi>G</mi></mrow><mrow><mi>q</mi><mo>·</mo><mi>B</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>g</var></span><span>=</span><span>($49.50 − $50.00) + $2.00 = $1.50 per share</span></div>
<div class="equation-row"><span><var>G</var></span><span>=</span><span>40 · $1.50 = $60</span></div>
<div class="equation-row step-result"><span><var>h</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>60</mn></mrow><mrow><mn>40</mn><mo>·</mo><mo>$</mo><mn>50</mn></mrow></mfrac></math> = 0.03 = 3%</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The investor earned $60, a 3% return for the year. The $80 in dividends more than covered the $20 decline in share value.</li></ul></li>
</ol>

**When would you discount the cash flows?** Here you used the actual prices and cash dividend to find the return the investor earned. If you wanted to know what those future receipts were worth on the purchase date, you would choose a discount rate and discount each receipt from its payment date.

## 12.3 Bond Income and Return

Use the same purchase, income, and sale entries as in the stock example. For a bond, the purchase and sale prices go into the same places. To find the income entry, first read the bond’s terms. A bond has a **face value**, the amount the issuer promises to repay at maturity. A fixed **coupon rate** is applied to face value to find annual coupon interest. A buyer may pay more or less than face value. That purchase price determines how much of the buyer’s own money was invested.

<section class="scenario" id="scenario-bond-income" aria-labelledby="scenario-bond-income-title">
<p class="scenario-title" id="scenario-bond-income-title">Scenario · Sell a bond before maturity</p>

An investor pays $980 for one bond with a $1,000 face value and a fixed 5% annual coupon rate. The bond pays interest every six months. The investor receives two coupon payments, then sells the bond for $970 immediately after the second payment, before maturity. What did the investor earn in dollars and as a percentage of the purchase price?

</section>

Which of the three dollar amounts belongs in each calculation? Apply 5% to the $1,000 face value to find the coupon. Compare the $970 sale proceeds with the $980 purchase price to find the change in value. Add those two results before calculating the return on the $980 invested.

<!-- problem-solving: bond-income -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Face value (<var>V</var>) = $1,000</div>
<div>Annual coupon rate (<var>c</var>) = 5% of face value</div>
<div>Purchase price (<var>B</var>) = $980</div>
<div>Sale price (<var>S</var>) = $970</div></div>
<p class="variable-definitions step-result">Let <var>C</var> be coupon interest received for the year, in dollars.<br>
Let <var>G</var> be the total gain or loss, in dollars.<br>
Let <var>h</var> be the one-year return, expressed as a decimal.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>V</var> · <var>c</var> = full year’s coupon interest</div>
<div><var>S</var> − <var>B</var> = price change during the holding period</div></div>
<p class="model-equation step-result"><var>C</var> = <var>V</var> · <var>c</var><br>
<var>G</var> = <var>C</var> + <var>S</var> − <var>B</var><br>
<var>h</var> = <math displaystyle="true"><mfrac><mrow><mi>G</mi></mrow><mrow><mi>B</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>C</var></span><span>=</span><span>$1,000 · 0.05 = $50 for the year</span></div>
<div class="equation-row"><span><var>G</var></span><span>=</span><span>$50 + ($970 − $980) = $40</span></div>
<div class="equation-row step-result"><span><var>h</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>40</mn></mrow><mrow><mo>$</mo><mn>980</mn></mrow></mfrac></math> ≈ 4.08%</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The investor earned $40, or about 4.08% over the year. A $10 loss on the sale reduced the $50 coupon income.</li></ul></li>
</ol>

### Fixed coupon payments and changes in bond prices

**Follow the coupon payments.** This bond promises $50 per year, paid in two equal installments.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>50</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math> = **$25 every six months**</span>
As long as the issuer pays as promised, holding the bond for one full year brings in 2 × $25 = $50. Holding it for two full years before maturity would bring in 4 × $25 = $100. The total grows because the investor collects more payments. Each payment stays at $25.

**Compare the purchase price with face value.** Suppose three buyers consider the same bond at different market prices. The $1,000 face value is the reference point for naming the price and the basis for calculating the coupon.

| Price paid for the bond | How the purchase is described | Coupon every six months |
|---|---|---:|
| $980 (below face value) | Bought at a **discount** | $25 |
| $1,000 (equal to face value) | Bought **at par** | $25 |
| $1,020 (above face value) | Bought at a **premium** | $25 |

**Why would the market price change?** Suppose new bonds with similar risk and maturity pay 6% at par. Buyers can now earn $60 a year on a new $1,000 bond, so they will generally offer less than $1,000 for the older bond that still pays $50. If comparable new bonds pay only 4%, buyers may pay a premium for that same $50 a year. Credit risk also matters. If buyers become less confident that the issuer can pay on time, they may demand a lower price.

**Is the bond an annuity?** Only its coupon payments form an **ordinary annuity**. Each $25 coupon is interest paid at the end of a six-month interval. After each coupon, the issuer still owes the full $1,000 principal. At maturity, the issuer promises to repay that principal in one **lump sum** along with the last coupon.

In the worked example, the investor sold the bond for $970 after the second coupon. To see both components, suppose instead that the bond has two years left at purchase and the investor holds it to maturity. Start at Month 0 in {{figure:bond-timeline}}. The investor pays $980 to buy the bond, so the first cash flow is −$980. Follow the coupon payments to Month 24, when the issuer also repays the $1,000 face value.

<!-- figure: bond-timeline | The four $25 coupons form the annuity. In Month 24, the last coupon and the $1,000 principal repayment arrive together. -->

![Investor cash flows from purchase to maturity. At Month 0 the investor pays $980. The investor receives $25 in Months 6, 12, and 18. In Month 24, the $25 coupon plus $1,000 of principal gives a final receipt of $1,025.](assets/img/chapter-12/bond-timeline.svg)

<!-- /figure -->

## 12.4 Equal Returns on a Stock and a Bond

In [Section 12.2](#scenario-stock-income), the stock investor earned $60 on $2,000 in one year, a 3% total return. In [Section 12.3](#scenario-bond-income), the bond investor earned $40 on $980 over the same year, a total return of about 4.08%. The stock earned more dollars. The bond earned more per dollar invested.

<section class="scenario" id="scenario-one-year-comparison" aria-labelledby="scenario-one-year-comparison-title">
<p class="scenario-title" id="scenario-one-year-comparison-title">Scenario · Match the bond’s return with a different stock</p>

Suppose you bought 20 shares of another company at $98 per share. Over the year, you received $1 per share in cash dividends. You are ready to sell at the end of the year and want to know how your investment compares with the bond in Section 12.3. That investor earned $40 on $980 over the same year.

**At what price per share would you need to sell to earn the same one-year total return as the bond investor?**

</section>

In {{figure:one-year-investments}}, the bond row shows the transaction from Section 12.3. In the stock row, the year-end sale price per share is still unknown. Selling all 20 shares at a price of *S* dollars per share would bring in 20 · *S* dollars.

<!-- figure: one-year-investments | The bond sets the target return. The stock’s purchase price and dividends are known. What sale price would give both investors the same percentage return? -->

![The 20 shares cost $1,960 and pay $20 in dividends. Stock sale proceeds equal 20 times the unknown price per share. The bond costs $980, pays $50 in coupons, and sells for $970 after one year.](assets/img/chapter-12/one-year-investments.svg)

<!-- /figure -->

<!-- problem-solving: one-year-comparison -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Stock purchase price per share (<var>B</var>) = $98</div>
<div>Cash dividend per share (<var>D</var>) = $1</div>
<div>Stock sale price per share at the end of the year (<var>S</var>) = unknown</div></div>
<p>The bond earned $40 on $980 in one year. Use its return as the target for the stock.</p>
<p class="step-result">Bond’s one-year total return (<var>h</var>) = <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>40</mn></mrow><mrow><mo>$</mo><mn>980</mn></mrow></mfrac></math> = 4.08163…%</p></li>
<li><strong>Model.</strong>
<p>Set the stock’s one-year total return equal to the bond’s one-year total return. Work with one share. Its dollar gain is the dividend plus the change in price. Divide that gain by the purchase price to get the stock’s return.</p>
<p class="model-equation step-result"><math displaystyle="true"><mfrac><mrow><mi>D</mi><mo>+</mo><mo>(</mo><mi>S</mi><mo>−</mo><mi>B</mi><mo>)</mo></mrow><mrow><mi>B</mi></mrow></mfrac></math> = <var>h</var></p></li>
<li><strong>Solve.</strong>
<p>Substitute the $1 dividend, the $98 purchase price, and the bond’s return of 4.08163…%. The only unknown is the sale price, <var>S</var>.</p>
<p><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>1</mn><mo>+</mo><mo>(</mo><mi>S</mi><mo>−</mo><mo>$</mo><mn>98</mn><mo>)</mo></mrow><mrow><mo>$</mo><mn>98</mn></mrow></mfrac></math> = 4.08163…%</p>
<p>Multiply both sides by $98. This tells you how many dollars one share must earn to match the bond’s return. Use the full rate on your calculator.</p>
<p>$1 + (<var>S</var> − $98) = $98 · 4.08163…% = $4</p>
<p>The dividend accounts for $1 of that $4. Subtract it to find how much the share price must rise.</p>
<p><var>S</var> − $98 = $4 − $1 = $3</p>
<p>Add the $3 increase to the purchase price.</p>
<p class="step-result"><var>S</var> = $98 + $3 = $101 per share</p></li>
<li><strong>Interpret.</strong>
<p class="step-result">At a sale price of $101, the $3 price gain and the $1 dividend earn you $4 on a $98 share. Compare that return with the bond investor’s $40 gain on $980.<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>4</mn></mrow><mrow><mo>$</mo><mn>98</mn></mrow></mfrac></math> = <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>40</mn></mrow><mrow><mo>$</mo><mn>980</mn></mrow></mfrac></math> ≈ 4.08%</span>Both investments earned about 4.08% for the year.</p></li>
</ol>

## Hands-On Practice

<section class="scenario" id="scenario-two-investments" aria-labelledby="scenario-two-investments-title">
<p class="scenario-title" id="scenario-two-investments-title">Scenario · Compare two one-year records</p>

Two investors held different investments over the same year.

**Record A · Common stock**

One investor bought 10 shares at $100 per share. Over the year, the investor received $3 per share in dividends and then sold all 10 shares at $95 per share.

**Record B · Corporate bond**

The other investor bought a 10-year corporate bond at par when it was issued. The bond has a $1,000 face value and a 3% annual coupon rate, with interest paid semiannually. The investor sold the bond for $990 immediately after receiving the second coupon payment.

**If you could have held only one of these investments that year, which would you have chosen and why?**

</section>

<details>
<summary>Check your solution</summary>

Start with the full position in each record. Subtract its purchase cost from the sum of its cash income and sale proceeds. Use that dollar result as the numerator when you calculate the return.

<!-- problem-solving: two-investments -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Stock purchase price (<var>P</var>) = $100 per share</div>
<div>Share count (<var>q</var>) = 10 shares</div>
<div>Stock dividend (<var>D</var>) = $3 per share</div>
<div>Stock sale price (<var>S</var>) = $95 per share</div>
<div>Bond face value (<var>V</var>) = $1,000</div>
<div>Bond purchase price = face value (bought at par)</div>
<div>Annual coupon rate (<var>c</var>) = 3%</div>
<div>Coupon payments per year = 2</div>
<div>Bond sale proceeds (<var>S</var><sub>B</sub>) = $990</div></div>
<p class="variable-definitions step-result">Let <var>B</var> be the total purchase cost of the shares.<br>
Let <var>C</var> be the total coupon income received over the holding year.<br>
Let <var>G</var><sub>A</sub> and <var>G</var><sub>B</sub> be the dollar gains or losses for records A and B, respectively.<br>
Let <var>a</var> be the stock’s one-year return, in decimal form.<br>
Let <var>b</var> be the bond’s one-year return, in decimal form.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>B</var> = <var>q</var> · <var>P</var> = purchase cost of all shares</div>
<div><var>q</var> · (<var>D</var> + <var>S</var>) = dividends plus sale proceeds for all the shares</div>
<div><var>C</var> = <var>V</var> · <var>c</var> because the investor received both coupons for the year</div>
<div><var>C</var> + <var>S</var><sub>B</sub> = coupon income plus bond sale proceeds</div></div>
<p class="model-equation step-result"><var>G</var><sub>A</sub> = <var>q</var> · (<var>D</var> + <var>S</var>) − <var>B</var><br>
<var>a</var> = <math displaystyle="true"><mfrac><mrow><msub><mi>G</mi><mi>A</mi></msub></mrow><mrow><mi>B</mi></mrow></mfrac></math><br>
<var>G</var><sub>B</sub> = <var>C</var> + <var>S</var><sub>B</sub> − <var>V</var><br>
<var>b</var> = <math displaystyle="true"><mfrac><mrow><msub><mi>G</mi><mi>B</mi></msub></mrow><mrow><mi>V</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>B</var></span><span>=</span><span>10 · $100 = $1,000</span></div>
<div class="equation-row"><span><var>G</var><sub>A</sub></span><span>=</span><span>10 · ($3 + $95) − $1,000 = −$20</span></div>
<div class="equation-row"><span><var>a</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mo>−</mo><mo>$</mo><mn>20</mn></mrow><mrow><mo>$</mo><mn>1,000</mn></mrow></mfrac></math> = −0.02 = −2%</span></div>
<div class="equation-row"><span>Each coupon</span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>1,000</mn><mo>·</mo><mn>0.03</mn></mrow><mn>2</mn></mfrac></math> = $15</span></div>
<div class="equation-row"><span><var>C</var></span><span>=</span><span>2 · $15 = $30</span></div>
<div class="equation-row"><span><var>G</var><sub>B</sub></span><span>=</span><span>$30 + $990 − $1,000 = $20</span></div>
<div class="equation-row step-result"><span><var>b</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>20</mn></mrow><mrow><mo>$</mo><mn>1,000</mn></mrow></mfrac></math> = 0.02 = +2%</span></div>
</div></li>
<li><strong>Interpret.</strong>
<p><strong>Record A (stock).</strong> The 10 shares cost $1,000 and sold for $950. The $30 in dividends covered part of the $50 price loss, leaving a net loss of $20 and a one-year return of −2%.</p>
<p><strong>Record B (bond).</strong> The bond cost $1,000 and sold for $990. The $30 in coupon income covered the $10 price loss, leaving a net gain of $20 and a one-year return of +2%.</p>
<p class="step-result">I would have chosen the bond for that year. Including income and sale proceeds, my $1,000 would have grown to $1,020 with the bond. The stock would have left me with $980.</p></li>
</ol>

</details>

The bond did better during this particular year. A different sale price could reverse the result. One year of returns cannot show how much either investment’s return varies over time or which will perform better next year.

## Common mistakes

- **Applying the coupon rate to the sale price.** Use the bond’s face value for coupon income.
- **Comparing one share with a whole position.** Multiply per-share prices and dividends by the number of shares when calculating total dollars.
- **Dropping a negative price change.** Sale proceeds below purchase cost reduce the total return, even when cash income was positive.

## Check your understanding

1. A company issues a bond to finance a warehouse. Who is the borrower, and who is the lender?
2. A bond with a $1,000 face value costs an investor $980. Which amount goes into the coupon calculation? Which goes into the denominator of the investor’s holding-period return?
3. Could two investments pay the same dollar income and earn different percentage returns?

<details>
<summary>Compare your reasoning</summary>

1. The issuing company borrows. The bond investor lends.
2. Apply the coupon rate to the $1,000 face value.<br>Divide the investor’s total gain or loss by the $980 purchase cost.
3. Yes. Either a different price change or a different initial investment can change the return.

</details>

## Chapter Summary

Follow the cash from the investor’s point of view. Combine income and the signed price change, then divide by the original investment to compare results over a common period. For investments held over the same year, compare the income per $100 paid and then include the price change to compare total returns. In Part IV, you will read the business’s financial statements to see how financing and operating decisions appear in company records.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Raising Funds</h3>
<p>A company issues 100 new shares at $20 each and two $1,000 face-value bonds at par. Each bond has a 5% annual coupon. The company declares a $0.60 annual dividend per share.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Which investors are owners and which are lenders?</li>
<li><strong class="exercise-number">1-2.</strong> How much does the company raise from each group?</li>
<li><strong class="exercise-number">1-3.</strong> Compare the year’s dividend and coupon payments from the company’s perspective.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Dividend Check</h3>
<p>An investor buys 25 shares at $40 each, receives $2 per share in dividends over one year and sells at $39 per share.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Find total income and the signed price change for all shares.</li>
<li><strong class="exercise-number">2-2.</strong> Calculate dollar gain and percentage return.</li>
<li><strong class="exercise-number">2-3.</strong> A friend says the investor lost money because the price fell. What sale price would give exactly zero total return?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Bond Below Par</h3>
<p>An investor pays $960 for a 10-year bond with $1,000 face value and a 6% annual coupon. After one year the investor has received a full year of coupons and sells for $948.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Which amount determines the coupon? Find the income.</li>
<li><strong class="exercise-number">3-2.</strong> Find the one-year dollar result and total return.</li>
<li><strong class="exercise-number">3-3.</strong> Why does the coupon rate differ from the total return?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Income or Return</h3>
<p>Over one year, a $1,000 stock investment pays $50 dividends and ends at $940. A $1,000 face-value bond bought at par pays a 3% annual coupon and sells for $990 after the annual coupon.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> Which investment produces more cash income and by how much?</li>
<li><strong class="exercise-number">4-2.</strong> Compare the two total returns.</li>
<li><strong class="exercise-number">4-3.</strong> Explain why the rankings differ.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Matching a Bond</h3>
<p>A bond earns a 4% total return over one year. A stock investor buys 20 shares at $50 each and receives $1.50 per share in dividends during that year.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> What dollar gain would match the bond’s rate on the stock investment?</li>
<li><strong class="exercise-number">5-2.</strong> How much must come from the price change across all shares?</li>
<li><strong class="exercise-number">5-3.</strong> Find the required sale price per share and check the return.</li>
</ol>
</section>

[View Chapter 12 Exercise Solutions in Appendix A](appendix-a.html#chapter-12)

## Additional Resources

- [Investor.gov — Stocks](https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks)
- [Investor.gov — Corporate bonds](https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products)

<!-- book-navigation:start -->

---

[Previous](chapter-11.md) · [Table of Contents](README.md) · [Next](part-iv.md)

<!-- book-navigation:end -->
