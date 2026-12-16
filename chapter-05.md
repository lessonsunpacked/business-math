# Chapter 5 — Payroll

**Payroll** is the process a business uses to work out what employees have earned, make deductions, and pay them. Employees may earn an hourly wage, receive a salary, or earn a commission on sales. The way someone is paid determines what records you need to check their earnings. Once you know those earnings, you can trace what came out before the deposit reached the bank. A business may also hire a freelancer for a particular job. You’ll also follow the employee and the freelancer through their year-end federal tax forms.

## What you will learn

- Reconstruct gross earnings from hours, salary, or a commission agreement.
- Apply an overtime rate to the hours that earn it.
- Reconcile gross pay, itemized deductions, and net pay for one pay period.
- Price a freelance job and compare a client’s annual payment record with Form 1099-NEC.
- Use a dated federal tax bracket schedule and distinguish annual income tax from withholding.
- Trace sole proprietorship profit through Schedule C and estimate self-employment tax using Schedule SE.

## Before you begin

Chapter 2 introduced rates and percentage bases. In payroll, dollars per hour is a rate, while a commission percentage needs a dollar amount to act on. Chapter 3’s [DMSI process](chapter-03.html#problem-solving-process) helps you keep track of which amount you are checking.

Start with the document that brings the calculation together. Even if the bank deposit looks right, you may want to check which hours the employer paid and which deductions it took.

<p id="chapter-workbook"><a href="assets/data/Ch05-Workbook.xlsx" download="Ch05-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 5 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## 5.1 The Pay Statement

A deposit tells you how much arrived. A pay statement lets you trace that amount back to the work that earned it. Start with a week in which every paid hour earns the same rate.

<section class="scenario" id="scenario-gallery-pay" aria-labelledby="scenario-gallery-pay-title">
<p class="scenario-title" id="scenario-gallery-pay-title">Scenario · A gallery assistant’s Friday deposit</p>

Rae’s approved timecard shows 32 paid hours at $20 per hour. On Friday, $484 reaches her bank account. Use her pay stub below to check whether she was paid for all 32 hours and to explain the difference between her earnings and her deposit.

</section>

<!-- figure: rae-pay-stub | Read down the Current column to trace this week’s earnings to the deposit. The Year to date column includes earlier pay periods. -->

![Sample Illinois pay stub for Rae. Current gross pay is $640, elected deductions total $75, taxes withheld total $81, and the net deposit is $484. Year-to-date net pay is $3,872.](assets/img/chapter-05/rae-pay-stub.svg)

<!-- /figure -->

**Gross pay** is what Rae earned before deductions. Start at the top of the **Current** column and follow two groups of amounts on the way to **net pay**, the money deposited for this pay period.

First come the **employee-elected deductions** for benefits Rae chose through work. The **health insurance premium** ($35) pays her share of the cost of coverage. The **traditional 401(k) contribution** ($25) goes into her retirement account. The **health savings account (HSA) contribution** ($15) sets aside money in her own account for qualified medical expenses. All three reduce Friday’s deposit. The retirement and HSA contributions are still Rae’s savings.

Next come the taxes her employer sends on her behalf. **Federal income tax** ($15.86) and **Illinois income tax** ($20) are payments toward her income taxes for the year. **Social Security** ($36.58) and **Medicare** ($8.56) are payroll taxes that help fund those programs. Both Medicare tax and the health insurance premium appear on the stub because they pay for different things.

Why does the stub show two taxable wage amounts? In this example, Rae pays the health premium and HSA contribution through a qualifying pre-tax plan. Those amounts reduce the wages used for both federal income tax and Social Security and Medicare. Her traditional 401(k) contribution also reduces wages for federal income tax, bringing that base to **$565**. It stays in wages for Social Security and Medicare, so their base is **$590**. These two figures explain how payroll determined the taxes. To check the deposit, use the deductions and taxes actually shown in the Current column.

<!-- problem-solving: gallery-pay -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Paid time (<var>h</var>) = 32 hours</div><div>Hourly rate (<var>r</var>) = $20 per hour</div><div>Employee-elected deductions (<var>D</var>) = $75</div><div>Taxes withheld (<var>T</var>) = $81</div><div>Reported earnings = $640</div><div>Bank deposit = $484</div></div>
<p class="variable-definitions step-result">Let <var>g</var> be gross pay for the week, in dollars.<br>
Let <var>n</var> be net pay for the week, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>h</var> · <var>r</var> = earnings for all paid hours</div>
<div><var>g</var> − <var>D</var> − <var>T</var> = pay remaining after deductions and withholding</div></div>
<p class="model-equation step-result"><var>g</var> = <var>h</var> · <var>r</var><br>
<var>n</var> = <var>g</var> − <var>D</var> − <var>T</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>g</var></span><span>=</span><span>32 · 20</span></div>
<div class="equation-row"><span><var>g</var></span><span>=</span><span>640</span></div>
<div class="equation-row"><span><var>n</var></span><span>=</span><span>640 − 75 − 81</span></div>
<div class="equation-row step-result"><span><var>n</var></span><span>=</span><span>484</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>The 32 paid hours account for the $640 earnings line.</li>
<li class="step-result">The $484 deposit matches net pay. The other $156 went to Rae’s elected benefits ($75) and taxes ($81).</li>
</ul></li>
</ol>

Rae’s hours all earned the same rate. If part of a week earns a premium, a correct timecard total can still lead to the wrong paycheck when hours go into the wrong category.

## 5.2 Regular and Overtime Pay

When a week includes hours at two rates, the total hours alone cannot tell you gross pay. A split timecard makes it easier to see which dollars belong to which hours.

<section class="scenario" id="scenario-warehouse-hours" aria-labelledby="scenario-warehouse-hours-title">
<p class="scenario-title" id="scenario-warehouse-hours-title">Scenario · Closing the warehouse on Saturday</p>

A warehouse employee works 46 paid hours in one workweek at a regular rate of $18 per hour. For this employee, the first 40 hours earn the regular rate and hours above 40 earn 1.5 times that rate. There are no other earnings. What gross pay should payroll record?

</section>

The **overtime rate** in this agreement is the full rate paid for each overtime hour. You can divide the week into regular hours and overtime hours, then add the earnings from the two groups. Every hour belongs to exactly one group in this setup.

<!-- figure: split-timecard | Split the timecard at hour 40. Each of the 46 paid hours appears in one group. -->

![A proportional strip divides the workweek into 40 hours at the regular rate and 6 hours at the overtime rate.](assets/img/chapter-05/workweek.svg)

<!-- /figure -->

<!-- problem-solving: warehouse-hours -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Paid time (<var>h</var>) = 46 hours in one workweek</div><div>Regular time threshold (<var>H</var>) = 40 hours</div><div>Regular rate (<var>r</var>) = $18 per hour</div><div>Overtime multiplier (<var>k</var>) = 1.5</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be gross pay for the week, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>H</var> · <var>r</var> = pay for regular hours</div>
<div><var>h</var> − <var>H</var> = hours above the regular-time threshold</div>
<div><var>k</var> · <var>r</var> = hourly overtime rate</div>
<div>(<var>h</var> − <var>H</var>) · (<var>k</var> · <var>r</var>) = pay for the overtime hours</div></div>
<p class="model-equation step-result"><var>x</var> = <var>H</var> · <var>r</var> + (<var>h</var> − <var>H</var>) · (<var>k</var> · <var>r</var>)</p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>(40 · 18) + (46 − 40) · (1.5 · 18)</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>(40 · 18) + (6 · 27)</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>720 + 162</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>882</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Record $882 in gross pay, including six overtime hours paid at $27 per hour.</li></ul></li>
</ol>

An hourly worker can check earnings against a timecard. Some job offers state pay as an amount for a full year, which gives the employee a different starting point.

## 5.3 Annual Salary and Pay Periods

An annual offer and a pay statement describe different spans of time. To check the earnings on one statement, find the number of payments in the agreement.

<section class="scenario" id="scenario-studio-salary" aria-labelledby="scenario-studio-salary-title">
<p class="scenario-title" id="scenario-studio-salary-title">Scenario · A design studio’s offer letter</p>

An offer letter states an annual base salary of $49,920, paid in 24 equal installments. A new designer works a full pay period and receives no additional earnings. The earnings line shows $2,080. Does it agree with the offer?

</section>

A **semimonthly** schedule pays twice each month, giving 24 checks per year. A **biweekly** schedule pays every two weeks, commonly giving 26 checks. For a salary problem, use the number specified for that payroll year. A base-salary installment gives you the earnings amount before deductions.

<!-- problem-solving: studio-salary -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Annual base salary (<var>A</var>) = $49,920</div><div>Installments (<var>N</var>) = 24 equal payments</div><div>Reported earnings = $2,080</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be base salary for one full pay period, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><math displaystyle="true"><mfrac><mrow><mi>A</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math> = base pay for one period</div></div>
<p class="model-equation step-result"><var>x</var> = <math displaystyle="true"><mfrac><mrow><mi>A</mi></mrow><mrow><mi>N</mi></mrow></mfrac></math></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span><math displaystyle="true"><mfrac><mrow><mn>49,920</mn></mrow><mrow><mn>24</mn></mrow></mfrac></math></span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>2,080</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The $2,080 earnings line agrees with the annual salary paid in 24 equal installments.</li></ul></li>
</ol>

A fixed salary tells an employee what to expect for a full pay period. In a sales job, part of the next check may depend on what customers bought during that period.

## 5.4 Sales Commissions

A **commission** is pay based on sales. Some employees earn it in addition to a fixed base amount. Reading the agreement carefully matters when an order is canceled or merchandise is returned.

<section class="scenario" id="scenario-lighting-sales" aria-labelledby="scenario-lighting-sales-title">
<p class="scenario-title" id="scenario-lighting-sales-title">Scenario · Returned fixtures on a commission report</p>

Maya works for a lighting showroom as a sales employee. Her pay agreement provides $650 in regular base pay for the pay period plus a commission of 4% on eligible sales. The agreement excludes returns. Maya sold $8,500 in merchandise before a customer returned a $500 fixture. What gross earnings should appear on this statement if there are no other earnings?

</section>

The return changes Maya’s commission because her agreement bases it on sales the customers keep. Her $650 base pay stays the same. Payroll adds the two earnings lines before withholding taxes or making deductions.

<!-- problem-solving: lighting-sales -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Base earnings (<var>B</var>) = $650</div><div>Recorded merchandise sales (<var>S</var>) = $8,500</div><div>Returns (<var>R</var>) = $500</div><div>Commission rate (<var>r</var>) = 4% of eligible sales</div></div>
<p class="variable-definitions step-result">Let <var>x</var> be gross earnings for the pay period, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>S</var> − <var>R</var> = sales eligible for commission after returns</div>
<div><var>r</var> · (<var>S</var> − <var>R</var>) = commission on those eligible sales</div></div>
<p class="model-equation step-result"><var>x</var> = <var>B</var> + <var>r</var> · (<var>S</var> − <var>R</var>)</p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>x</var></span><span>=</span><span>650 + 0.04(8,500 − 500)</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>650 + 0.04 · 8,000</span></div>
<div class="equation-row"><span><var>x</var></span><span>=</span><span>650 + 320</span></div>
<div class="equation-row step-result"><span><var>x</var></span><span>=</span><span>970</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">The statement should show $970 in gross earnings, including $320 in commission.</li></ul></li>
</ol>

Maya earns her commission as part of the showroom’s payroll. When the same showroom needs a flyer for a weekend sale, it can also hire someone who runs a design business. How would that person know what to bill and what to expect in the bank?

<h2 id="freelance-jobs">5.5 Freelance Pay</h2>

A freelancer can take on a small project for a client and agree on a fee for the finished work. The agreement might cover one item, such as a flyer, and set a separate price for extras. Once you deliver the work, an **invoice** tells the client what you completed and how much it owes.

<section class="scenario" id="scenario-freelance-flyer" aria-labelledby="scenario-freelance-flyer-title">
<p class="scenario-title" id="scenario-freelance-flyer-title">Scenario · A weekend design job</p>

Sam runs a freelance design business. In December 2026, the lighting showroom hires Sam to create one sale flyer for $180 and two matching social media graphics for $30 each. The showroom supplies the sale details and a deadline. Sam chooses how to do the work and delivers all three items. There are no other charges. What should Sam invoice?

The showroom pays the invoice in full by bank transfer before year-end. It had already paid Sam $2,100 for earlier jobs that year. After year-end, it sends Sam a Form 1099-NEC showing $2,340 in Box 1a. Does that figure agree with Sam’s payment records?

</section>

Sam works for the showroom as an **independent contractor** on this project. A client generally pays a contractor’s invoice without employee payroll withholding. The deposit is business revenue. Sam still needs to account for business expenses and any income or self-employment taxes due. A per-job fee alone does not establish contractor status. The working relationship, including who controls how the work is done, matters.

An employee like Maya generally receives a **Form W-2** summarizing wages and taxes withheld for the year. For reportable payments to a contractor, a business uses **Form 1099-NEC**. Sam receives **Copy B**, the recipient’s copy. On the 2026 form below, the lighting showroom is the payer and Sam is the recipient. Read across to **Box 1a, Nonemployee compensation**. It shows what that one client paid Sam for services over the calendar year. To check it, use the dates payments arrived, including payment for this last job. An invoice records a bill, a bank transfer records a payment, and the year-end form summarizes reportable payments already received.

<!-- figure: sam-1099-nec | Read the calendar year and Box 1a together. The $2,340 covers all of the showroom’s payments to Sam in 2026, including the December job. -->

![Classroom example on IRS Form 1099-NEC, Copy B for the recipient. The lighting showroom is the payer, Sam is the recipient, and Box 1a shows $2,340.00 for 2026.](assets/img/chapter-05/sam-1099-nec.svg)

<!-- /figure -->

[View the complete blank IRS Form 1099-NEC and recipient instructions (PDF).](https://www.irs.gov/pub/irs-pdf/f1099nec.pdf)

<!-- problem-solving: freelance-flyer -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Flyer (<var>F</var>) = $180 for one</div><div>Graphics delivered (<var>q</var>) = 2</div><div>Fee per graphic (<var>r</var>) = $30</div><div>Earlier payments from this client (<var>A</var>) = $2,100</div><div>Amount reported in Box 1a = $2,340</div></div>
<p class="variable-definitions step-result">Let <var>i</var> be the invoice amount for the December job, in dollars.<br>
Let <var>p</var> be the total this client paid Sam during the year, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>q</var> · <var>r</var> = fees for all the graphics</div>
<div><var>A</var> + <var>i</var> = total paid by this client for the year, including the December job</div></div>
<p class="model-equation step-result"><var>i</var> = <var>F</var> + <var>q</var> · <var>r</var><br>
<var>p</var> = <var>A</var> + <var>i</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>i</var></span><span>=</span><span>180 + 2 · 30</span></div>
<div class="equation-row"><span><var>i</var></span><span>=</span><span>180 + 60</span></div>
<div class="equation-row"><span><var>i</var></span><span>=</span><span>240</span></div>
<div class="equation-row"><span><var>p</var></span><span>=</span><span>2,100 + 240</span></div>
<div class="equation-row step-result"><span><var>p</var></span><span>=</span><span>2,340</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Box 1a agrees with Sam’s payment records. The $2,340 includes the $240 December payment.</li></ul></li>
</ol>

<h2 id="personal-income-tax">5.6 Federal Individual Income Tax Brackets</h2>

Rae’s employer withheld federal income tax from each paycheck. At year-end, how can she tell whether those payments cover her federal income tax? Follow three forms from payroll to filing.

| Form | Who uses it? | What does it tell you? |
| --- | --- | --- |
| Form W-4, Employee’s Withholding Certificate | The employee gives it to the employer. | The employer uses it to figure federal income tax withholding from each paycheck. |
| Form W-2, Wage and Tax Statement | The employer gives it to the employee after year-end. | Box 1 shows annual federal taxable wages from that employer. Box 2 shows federal income tax already withheld. |
| Form 1040, U.S. Individual Income Tax Return | The individual files it with the IRS. | The return brings together income, deductions, taxes, credits, and payments to determine a refund or balance due. |

**Taxable income** is the annual amount left after applicable deductions. For an employee whose only income is wages, start with Box 1 from each W-2. Add those wages together, then subtract the applicable deduction once to find the income that enters the brackets.

**2026 federal income tax brackets for a single filer.** These are the ordinary-income rates. Read the table from the top. Fill each bracket before moving to the next one. Filing status matters, and the thresholds can change each tax year. Use the IRS schedule for the year and filing status in the problem.

> **About the tax examples in this chapter.** These simplified federal examples teach how the calculations work. Your actual tax can differ depending on your filing status, income sources, deductions, credits, and tax year. State taxes follow separate rules.

| Annual taxable income range | How much income fits in this bracket? | Rate on that portion |
| --- | --- | ---: |
| First $12,400 | $12,400 − $0 = **$12,400** | 10% |
| Over $12,400 through $50,400 | $50,400 − $12,400 = **$38,000** | 12% |
| Over $50,400 through $105,700 | $105,700 − $50,400 = **$55,300** | 22% |
| Over $105,700 through $201,775 | $201,775 − $105,700 = **$96,075** | 24% |
| Over $201,775 through $256,225 | $256,225 − $201,775 = **$54,450** | 32% |
| Over $256,225 through $640,600 | $640,600 − $256,225 = **$384,375** | 35% |
| Over $640,600 | All taxable income above $640,600 (no upper limit) | 37% |

The middle column shows how much income fills each bracket. If taxable income ends partway through a bracket, use only the amount above its lower limit.

<section class="scenario" id="scenario-rae-brackets" aria-labelledby="scenario-rae-brackets-title">
<p class="scenario-title" id="scenario-rae-brackets-title">Scenario · Rae’s 2026 federal income tax estimate</p>

Rae’s W-2 from the gallery shows $42,100 in Box 1 for 2026. A second employer reports $28,000 in Box 1 on another W-2. Rae files as single, has no other income or adjustments, and takes the $16,100 basic standard deduction. What is her taxable income? How much reaches the 22% bracket, and what is her estimated federal income tax before credits and payments?

</section>

First combine the wages from both jobs and subtract the standard deduction. Then read {{figure:rae-2026-brackets}} from left to right. The first bracket ends at $12,400 and the second ends at $50,400. Only the income above $50,400 enters the third bracket in Rae’s example.

<!-- figure: rae-2026-brackets | The three portions add to $54,000 of taxable income. Multiply each portion by its own rate, then add the three tax amounts. -->

![Of Rae’s $54,000 of taxable income, $12,400 at 10% gives $1,240 in tax, $38,000 at 12% gives $4,560, and $3,600 at 22% gives $792. Total estimated tax is $6,592.](assets/img/chapter-05/individual-income-brackets.svg)

<!-- /figure -->

Let <var>I</var> be Rae’s taxable income. Add her two W-2 wage amounts and subtract her standard deduction once. That gives <var>I</var> = $54,000. To build the tax equation, read the three parts of the figure from left to right.

- **Bracket 1 (10%).** The first $12,400 fills this bracket. Its tax is 0.10 · 12,400.
- **Bracket 2 (12%).** The $50,400 threshold includes the first $12,400 already counted in bracket 1. Subtract those dollars to find the amount in bracket 2 alone. Here, $50,400 − $12,400 = $38,000. Its tax is 0.12 · (50,400 − 12,400).
- **Bracket 3 (22%).** The first two brackets together account for $50,400 of Rae’s taxable income. Subtract $50,400 from <var>I</var> to find what remains. Here, $54,000 − $50,400 = $3,600. Its tax is 0.22 · (<var>I</var> − 50,400).

Add the three tax amounts to get <var>T</var>, Rae’s estimated federal income tax before credits and payments.

<!-- problem-solving: rae-brackets -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Tax year and filing status = 2026, single</div><div>Gallery W-2 wages (<var>W</var><sub>1</sub>) = $42,100</div><div>Second-job W-2 wages (<var>W</var><sub>2</sub>) = $28,000</div><div>Standard deduction (<var>D</var>) = $16,100</div>
<div>First bracket upper limit (<var>b</var><sub>1</sub>) = $12,400</div>
<div>Second bracket upper limit (<var>b</var><sub>2</sub>) = $50,400</div>
<div>First bracket rate (<var>r</var><sub>1</sub>) = 10%</div>
<div>Second bracket rate (<var>r</var><sub>2</sub>) = 12%</div>
<div>Third bracket rate (<var>r</var><sub>3</sub>) = 22%</div></div>
<p class="variable-definitions step-result">Let <var>I</var> be Rae’s annual taxable income, in dollars.<br>
Let <var>T</var> be her estimated federal income tax before credits and payments, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>W</var><sub>1</sub> + <var>W</var><sub>2</sub> = combined wages from both jobs</div>
<div><var>r</var><sub>1</sub> · <var>b</var><sub>1</sub> = tax on income in the first bracket</div>
<div><var>r</var><sub>2</sub> · (<var>b</var><sub>2</sub> − <var>b</var><sub>1</sub>) = tax on the slice between the first and second limits</div>
<div><var>r</var><sub>3</sub> · (<var>I</var> − <var>b</var><sub>2</sub>) = tax on Rae’s income above the second limit</div></div>
<p class="model-equation step-result"><var>I</var> = <var>W</var><sub>1</sub> + <var>W</var><sub>2</sub> − <var>D</var><br>
<var>T</var> = <var>r</var><sub>1</sub> · <var>b</var><sub>1</sub> + <var>r</var><sub>2</sub> · (<var>b</var><sub>2</sub> − <var>b</var><sub>1</sub>) + <var>r</var><sub>3</sub> · (<var>I</var> − <var>b</var><sub>2</sub>)</p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>I</var></span><span>=</span><span>42,100 + 28,000 − 16,100</span></div>
<div class="equation-row"><span><var>I</var></span><span>=</span><span>70,100 − 16,100 = 54,000</span></div>
<div class="equation-row"><span><var>T</var></span><span>=</span><span>0.10 · 12,400 + 0.12 · (50,400 − 12,400) + 0.22 · (54,000 − 50,400)</span></div>
<div class="equation-row"><span><var>T</var></span><span>=</span><span>0.10 · 12,400 + 0.12 · 38,000 + 0.22 · 3,600</span></div>
<div class="equation-row step-result"><span><var>T</var></span><span>=</span><span>1,240 + 4,560 + 792 = 6,592</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>Only $3,600 falls in the 22% bracket. Rae’s <strong>marginal rate</strong> is 22% because that rate applies to her next dollar of ordinary taxable income.</li>
<li class="step-result">On $54,000 of taxable income, Rae’s estimated federal income tax is $6,592 before credits and payments.</li>
</ul></li>
</ol>

Withholding is a payment toward the annual tax. Compare the year’s total tax after credits with withholding and any other payments to find the balance due or refund. This exercise uses the rate schedule for an estimate. When filing, follow the Form 1040 instructions for the year, including the IRS Tax Table when required.

### Tax withholding and refunds

Rae’s **$6,592** estimate tells her the tax for the year. To see how much she has already paid, add the federal income tax withheld in **Box 2** of both W-2s. Assume no credits or other payments. Consider two possible withholding totals.

| Combined withholding | Difference | Estimated outcome |
| ---: | --- | --- |
| $6,800 | $6,800 − $6,592 = $208 | Rae receives a $208 refund. |
| $6,300 | $6,592 − $6,300 = $292 | Rae owes another $292. |

The tax estimate stays the same in both cases. The amount already paid determines who owes the difference.

<h2 id="self-employment-tax">5.7 Self-Employment Tax for a Sole Proprietor</h2>

Sam operates the design business as a **sole proprietor**, an individual who owns an unincorporated business. Sam files an individual **Form 1040**. On **Schedule C (Form 1040)**, Sam reports business receipts from all clients and deducts allowable business expenses to find net profit. That profit enters Sam’s individual income tax calculation along with income from other sources. Include payments from clients even when they do not issue a Form 1099-NEC.

**Self-employment tax (SE tax)** pays for Social Security and Medicare. It is calculated separately from federal individual income tax. A sole proprietor generally owes SE tax when combined **net earnings from self-employment** reach $400 for the year. Under the usual calculation, **Schedule SE (Form 1040)** uses 92.35% of Schedule C net profit to find those net earnings.

<section class="scenario" id="scenario-sam-se-tax" aria-labelledby="scenario-sam-se-tax-title">
<p class="scenario-title" id="scenario-sam-se-tax-title">Scenario · Sam’s first year in business</p>

Suppose the showroom was Sam’s only client in 2026. It paid $2,340, and Sam had $340 of deductible business expenses. Sam had no employee wages or other income. Estimate Sam’s SE tax.

</section>

For Sam, the SE tax rate is **15.3%**, which combines 12.4% for Social Security and 2.9% for Medicare. Sam’s earnings are below the annual Social Security limit, so the full rate applies here.

<!-- problem-solving: sam-se-tax -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Annual business receipts (<var>R</var>) = $2,340</div><div>Deductible business expenses (<var>D</var>) = $340</div><div>Net earnings factor (<var>f</var>) = 92.35%</div><div>Applicable SE tax rate (<var>r</var>) = 15.3%</div></div>
<p class="variable-definitions step-result">Let <var>p</var> be Schedule C net profit, in dollars.<br>
Let <var>e</var> be net earnings subject to SE tax, in dollars.<br>
Let <var>s</var> be estimated SE tax, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>R</var> − <var>D</var> = business profit after deductible expenses</div>
<div><var>f</var> · <var>p</var> = net earnings subject to self-employment tax</div>
<div><var>r</var> · <var>e</var> = estimated tax on those net earnings</div></div>
<p class="model-equation step-result"><var>p</var> = <var>R</var> − <var>D</var><br>
<var>e</var> = <var>f</var> · <var>p</var><br>
<var>s</var> = <var>r</var> · <var>e</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>p</var></span><span>=</span><span>2,340 − 340</span></div>
<div class="equation-row"><span><var>p</var></span><span>=</span><span>2,000</span></div>
<div class="equation-row"><span><var>e</var></span><span>=</span><span>0.9235 · 2,000 = 1,847</span></div>
<div class="equation-row step-result"><span><var>s</var></span><span>=</span><span>0.153 · 1,847 ≈ 282.59</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul>
<li>The $2,340 is annual revenue. Schedule C net profit is $2,000, and Schedule SE uses $1,847 of net earnings.</li>
<li class="step-result">Sam’s estimated SE tax is $282.59.</li>
</ul></li>
</ol>

A sole proprietor can owe SE tax even when deductions reduce federal individual income tax to zero. Generally, one-half of SE tax is deductible in figuring adjusted gross income for individual income tax. Owners who need to make estimated payments during the year can use **Form 1040-ES**.

## Hands-On Practice

This time you have a timecard and a proposed bank deposit. Build the earnings lines before you look at the deductions.

<section class="scenario" id="scenario-bakery-pay" aria-labelledby="scenario-bakery-pay-title">
<p class="scenario-title" id="scenario-bakery-pay-title">Scenario · Checking a bakery pay period</p>

Nia works 43 paid hours in one week. The first 40 pay $16 per hour. Each additional hour pays 1.5 times the regular rate. Her only deductions are $78 in taxes withheld and $18 for transit. Payroll proposes depositing $608. Find the gross pay and the correct deposit. How should payroll respond?

</section>

The bank receives the amount left after deductions. If a deposit is off, use the timecard to establish the earnings first, then use the deduction lines to locate the difference.

<details>
<summary>Check the pay statement</summary>

<!-- problem-solving: bakery-pay -->

<ol>
<li><strong>Define.</strong>
<div class="givens"><div>Paid time (<var>h</var>) = 43 hours</div><div>Regular hours (<var>H</var>) = 40 hours</div>
<div>Regular hourly rate (<var>r</var>) = $16 per hour</div><div>Overtime rate (<var>k</var>) = 1.5 times the regular rate</div><div>Taxes withheld (<var>T</var>) = $78</div>
<div>Transit deduction (<var>D</var>) = $18</div><div>Proposed deposit = $608</div></div>
<p class="variable-definitions step-result">Let <var>g</var> be gross pay for the week, in dollars.<br>
Let <var>n</var> be the correct deposit, in dollars.</p></li>
<li><strong>Model.</strong>
<div class="model-terms"><div><var>H</var> · <var>r</var> = regular pay</div>
<div>(<var>h</var> − <var>H</var>) · (<var>k</var> · <var>r</var>) = overtime pay</div>
<div><var>g</var> − <var>T</var> − <var>D</var> = deposit after withholding and the transit deduction</div></div>
<p class="model-equation step-result"><var>g</var> = <var>H</var> · <var>r</var> + (<var>h</var> − <var>H</var>) · (<var>k</var> · <var>r</var>)<br>
<var>n</var> = <var>g</var> − <var>T</var> − <var>D</var></p></li>
<li><strong>Solve.</strong>
<div class="working">
<div class="equation-row"><span><var>g</var></span><span>=</span><span>(40 · 16) + (43 − 40) · (1.5 · 16)</span></div>
<div class="equation-row"><span><var>g</var></span><span>=</span><span>640 + 3 · 24</span></div>
<div class="equation-row"><span><var>g</var></span><span>=</span><span>712</span></div>
<div class="equation-row"><span><var>n</var></span><span>=</span><span>712 − 78 − 18</span></div>
<div class="equation-row"><span><var>n</var></span><span>=</span><span>712 − 96</span></div>
<div class="equation-row step-result"><span><var>n</var></span><span>=</span><span>616</span></div>
</div></li>
<li><strong>Interpret.</strong>
<ul><li class="step-result">Record $712 in gross pay and increase the proposed deposit by $8 so Nia receives $616.</li></ul></li>
</ol>

</details>

## Common mistakes

When an employee questions a check, first locate the difference. An earnings error traces back to the pay agreement or the timecard. A deduction error shows up between gross pay and the deposit.

- **Counting an overtime hour twice.** When using the full overtime rate, use only regular hours in the regular-pay line.
- **Using net pay to check an hourly rate.** Reconcile hours and earnings before you look at the bank deposit.
- **Applying a commission rate to the wrong sales.** Check the agreement for returns, exclusions, and the relevant pay period.
- **Applying one rate to all taxable income.** Apply each bracket rate only to the dollars in that bracket.

## Check your understanding

Decide which entry on the statement or which term in the agreement would settle each question.

1. A salary agreement promises two equal payments each month. Which number of installments should you use to check a full-period earnings line?
2. A pay statement shows both current and year-to-date health premiums. Which figure helps you reconcile this week’s deposit?
3. A sales associate says that a return always reduces commission. What would you need to read before deciding?
4. Sam invoices the showroom for another job in late December, but the showroom pays in January. Which calendar year’s payment records should Sam check for that transfer?
5. A single filer’s 2026 taxable income rises from $12,400 to $12,401. How much extra tax does the bracket estimate give?
6. Which forms would Sam use to report annual business profit and calculate SE tax?

<details>
<summary>Compare your reasoning</summary>

1. Use 24 installments. Two payments in each of twelve months make a semimonthly schedule.
2. Use the current premium.<br>
   The year-to-date amount includes deductions from earlier checks.
3. Read the commission agreement’s definition of eligible sales.<br>
   A return changes commission when the agreement excludes that sale from the base.
4. Check the year that includes January.
   The invoice shows when Sam billed the client. The January bank transfer shows when the client paid.
5. Only the additional $1 enters the 12% bracket, adding $0.12 to estimated income tax.
6. Sam uses Schedule C for business profit and Schedule SE for SE tax, with the individual Form 1040.

</details>

## Chapter Summary

A pay statement is easier to check in two passes. Trace the earnings back to hours, salary installments, or eligible sales. Then trace gross pay through each current deduction to the deposit. For a freelance job, use the agreed fees to prepare the invoice and the client’s actual payments to check the year-end total. At year-end, apply individual tax brackets to annual taxable income. For a sole proprietor, calculate SE tax separately from income tax. In Chapter 6, you’ll look at the same workplace from the manager’s side and decide which expenses belong to a month.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Try these five scenarios before taking the Chapter Quiz. Work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning. These exercises are ungraded. You do not need to submit them.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — Pay Statement</h3>
<p>A statement shows $960 current gross pay, $110 current withholding, $45 current insurance and $880 year-to-date withholding. The deposit is $805.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Which withholding figure belongs in the deposit calculation?</li>
<li><strong class="exercise-number">1-2.</strong> Reconcile the deposit.</li>
<li><strong class="exercise-number">1-3.</strong> Next time insurance rises by $12. All else stays the same. What changes?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — Extra Shift</h3>
<p>A worker earns $18 per hour for the first 40 hours each week and 1.5 times that rate beyond 40. This week the worker logged 46 hours.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> How many hours receive each rate?</li>
<li><strong class="exercise-number">2-2.</strong> Find gross pay.</li>
<li><strong class="exercise-number">2-3.</strong> Payroll entered 46 × $18 plus 6 × $27. Explain and correct the error.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Pay Schedule</h3>
<p>An annual salary of $62,400 moves from 24 equal checks to 26 equal checks a year.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> Which schedule gives a larger gross check? Why?</li>
<li><strong class="exercise-number">3-2.</strong> Find both gross checks.</li>
<li><strong class="exercise-number">3-3.</strong> An employee expects to lose $400 a year because two checks in a month now total $400 less. Check the annual effect.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — Sales Returns</h3>
<p>A salesperson earns $500 plus 4% of sales after returns. Sales were $9,000, including $750 later returned in the same pay period.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> What is the commission base?</li>
<li><strong class="exercise-number">4-2.</strong> Find commission and gross pay.</li>
<li><strong class="exercise-number">4-3.</strong> A statement shows $860 gross. What likely happened?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — Freelance Records</h3>
<p>A designer bills $300 per logo and $40 per revision. One December invoice covers two logos and three revisions. The client pays $500 in December and the rest in January. Other payments received that year total $4,100.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> Find the invoice total.</li>
<li><strong class="exercise-number">5-2.</strong> How much remains unpaid on December 31?</li>
<li><strong class="exercise-number">5-3.</strong> A year-end list of payments received shows $4,820. Correct it and explain the timing.</li>
</ol>
</section>

[View Chapter 5 Exercise Solutions in Appendix A](appendix-a.html#chapter-05)

## Additional Resources

- [IRS — 2026 federal income tax brackets, Revenue Procedure 2025-32, Table 3](https://www.irs.gov/irb/2025-45_IRB)
- [IRS — Annual standard deductions and 2026 adjustments](https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers)
- [IRS — Form 1040 and individual filing instructions](https://www.irs.gov/forms-pubs/about-form-1040)
- [IRS — Schedule C and Schedule SE for sole proprietors](https://www.irs.gov/faqs/small-business-self-employed-other-business/schedule-c-schedule-se/schedule-c-schedule-se-1)
- [IRS — Self-employment tax and the annual Social Security limit](https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes)
- [IRS — Form 1040-ES for estimated payments](https://www.irs.gov/forms-pubs/about-form-1040-es)

- [Internal Revenue Service — About Form 1099-NEC](https://www.irs.gov/forms-pubs/about-form-1099-nec)
- [Internal Revenue Service — Independent contractor or employee?](https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee)
- [U.S. Department of Labor — Overtime Pay Requirements](https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay)
- [Internal Revenue Service — Tax Withholding](https://www.irs.gov/payments/tax-withholding)
- [Internal Revenue Service — How retirement contributions affect withholding](https://www.irs.gov/retirement-plans/retirement-plan-faqs-regarding-contributions-are-retirement-plan-contributions-subject-to-withholding-for-fica-medicare-or-federal-income-tax)
- [Internal Revenue Service — Employer’s Tax Guide to Fringe Benefits](https://www.irs.gov/publications/p15b)

<!-- book-navigation:start -->

---

[Previous](chapter-04.md) · [Table of Contents](README.md) · [Next](chapter-06.md)

<!-- book-navigation:end -->
