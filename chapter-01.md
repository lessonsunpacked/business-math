# Chapter 1 — Math Essentials

A store manager counts fewer items on the shelf than the inventory system shows. A purchasing assistant checks whether a supplier applied a discount to each item or to the entire order. A warehouse employee needs to pack 29 notebooks for shipment.

In each case, a calculation is only part of the decision. If each carton holds 6 notebooks, the employee can fill 4 cartons and still have 5 notebooks left. How many cartons should the employee set aside to ship the entire order?

This chapter reviews the mathematics behind decisions like these. We’ll start with how to read a count, then use arithmetic to check records, plan shipments, and verify charges.

## What you will learn

- Read an integer by place value, locate it on a number line, and describe a range of integer values.
- Add, subtract, multiply, and divide whole-number quantities. Interpret a remainder in the units of the problem.
- Use absolute value to describe the size of a difference. Relate squares and cubes to their roots.
- Evaluate an expression using the order of operations and use parentheses to show which quantities belong together.
- Use an estimate and a reverse calculation to check a result.

## Before you begin

As you work through each example, ask what the numbers measure and what you need to find. A count of items, a change in that count, and a price per item each tell you something different.

Try the calculation before reading the solution. Estimate the result or work backward to check it. You can also use a calculator or spreadsheet. When you finish, explain what your answer means for the person making the decision.

<p id="chapter-workbook"><a href="assets/data/Ch01-Workbook.xlsx" download="Ch01-Workbook.xlsx"><svg aria-hidden="true" focusable="false" width="1.15em" height="1.15em" viewBox="0 0 24 24" style="vertical-align:-.22em;margin-right:.35em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M3 8h18M3 14.5h18M9 8v13M15.5 8v13"/><path d="M3 4h18v4H3z" fill="currentColor" fill-opacity=".17" stroke="none"/></svg>Download Chapter 1 Workbook (.xlsx)</a> to follow along with the examples in Excel or Google Sheets.</p>

## 1.1 Place Value

A supply room has **525 pencils** in stock. The first 5 represents 500 pencils. The last 5 represents just 5 pencils. The position of each digit determines its **place value**.

The decimal system uses ten digits, 0 through 9. Start at the right with the ones place. Each place to the left is worth ten times as much as the place immediately to its right.

Picture five cartons holding 100 pencils each, two bundles holding 10 each, and five loose pencils. **Expanded form** records what each group contributes.

**525 = (5 × 100) + (2 × 10) + (5 × 1) = 500 + 20 + 5**

Read the chart from **right to left** to identify the places. Start with ones, tens, and hundreds. The same pattern repeats in the thousands group before you reach the millions place.

<!-- figure: places-525 | Read each row by place, starting at the ones column on the right. Commas separate the millions, thousands, and units groups. -->

![Seven-column place-value chart from millions to ones. The first row shows 525 as 0,000,525. The second shows 5,250 as 0,005,250. The third shows 2,005,250 with a 2 in the millions place.](assets/img/chapter-01/place-value.svg)

<!-- /figure -->

### Comma placement

In U.S. notation, the comma is a **thousands separator**. Start at the rightmost digit of a whole number. Count three digits, then insert a comma to their left if more digits remain. Repeat as you move left. The leftmost group can have one, two, or three digits.

Try **2005250**. The last three digits are **250**. The next three are **005**. One digit, **2**, remains. Put the groups together as **2,005,250** and read “two million, five thousand, two hundred fifty.” The middle group needs all three digits to keep the 5 in the thousands place.

### Zeros and place value

The chart uses zeros to fill unused places. To see when a zero changes the count, track the positions of the two 5s in 525.

- **On the left.** In a seven-column chart, 525 appears as **0,000,525**. The four leading zeros show unused places. The 5s still occupy the hundreds and ones places, so in ordinary writing you simply write **525**.
- **On the right.** Append a zero to 525 and you get **5,250**. The zero now holds the ones place. Each original digit moves one place left, so the whole number is ten times as large. Append another zero to get **52,500**.
- **In the middle.** If you remove the two bundles from the pencil count, 505 pencils remain. The zero holds the tens place. Dropping that zero would turn **505** into **55**.

**Try it.** Add commas to 3050020, then read the number aloud. Check your grouping from the right: 020, then 050, then 3. The result is **3,050,020**, or three million, fifty thousand, twenty.

The inventory system records both the number of pencils on hand and any adjustments. How would you record a shortage of 3 pencils?

## 1.2 Integers on a Number Line

Suppose the system shows 525 pencils, but you count 522. To correct the record, enter **−3**. If you had counted 528 instead, the adjustment would be **+3**.

The **whole numbers** begin at 0 and continue with 1, 2, 3, and so on. The **integers** include the whole numbers and the negative numbers −1, −2, −3, and so on. You can write a positive adjustment as +3 or 3. Zero is neither positive nor negative.

On a **number line**, mark zero and choose equally spaced tick marks. In the figure below, each step is one unit. Positive integers are to the right of zero and negative integers are to the left. The arrows show that the line continues in both directions.

<!-- figure: integer-line | Values increase as you move right. The highlighted integer range includes both endpoints. -->

![Number line marked from −5 to 5 in steps of one. The integer positions −2, −1, 0, 1, 2, and 3 are highlighted from −2 through 3.](assets/img/chapter-01/integer-line-endpoints.svg)

<!-- /figure -->

An integer farther to the right is greater. For example, **−2 > −5**. A shortage of 2 pencils requires a smaller reduction in the recorded count than a shortage of 5. The same comparison applies to temperature. A freezer that warms from −5°F to −2°F gains 3 degrees even though both readings are below zero.

The adjustments −3 and +3 are **opposites**. Both are 3 steps from zero. The **absolute value** of a number is its distance from zero. Use a vertical bar on each side to show that distance.

**|−3| = 3** and **|+3| = 3**

Both counts are off by 3 pencils. The sign tells you whether to decrease or increase the recorded count.

Suppose the store allows adjustments from **−2 through +3, inclusive**, without a recount. *Inclusive* means both endpoints are allowed. The highlighted **range of allowed values** includes −2, −1, 0, 1, 2, and 3. The shortage of 3 pencils requires a recount because −3 falls below −2. The surplus of 3 falls within the allowed range.

The question determines what to report. “Which integers are allowed?” asks for those six values. “How far apart are the endpoints?” asks for the five steps from −2 to 3. In statistics, the **range of a data set** means the greatest observed value minus the least. If the observed extremes are −2 and 3, that range is 5 units.

Once you’ve checked the counts for individual locations, how do you find the total stock on hand?

## 1.3 Addition

**Addition** combines amounts measured in the same unit. The numbers being added are **addends**, and the result is their **sum**. At another location, one cabinet contains 268 pencils and another contains 157. To find the total, add 268 + 157. Start in the ones column so that any full group of ten can be passed to the next column.

| Place | What you combine | What you record |
|---|---|---|
| Ones | 8 ones + 7 ones = 15 ones | Write 5 ones and carry 1 ten. |
| Tens | 6 tens + 5 tens + 1 carried ten = 12 tens | Write 2 tens and carry 1 hundred. |
| Hundreds | 2 hundreds + 1 hundred + 1 carried hundred = 4 hundreds | Write 4 hundreds. |

The sum is **425 pencils**. “Carrying” is the same exchange you saw with the cartons and bundles. Ten ones have the same value as one ten.

You can check the size of the sum by **rounding** each addend to the nearest ten. Look at the ones digit. For positive numbers, 0 through 4 rounds down to the lower ten and 5 through 9 rounds up to the higher ten. Here, 268 is about 270 and 157 is about 160. The estimate of 430 is close to the exact count of 425. A result of 325 would be worth checking for a missed hundred.

Addition can also apply a signed change. If the count is 12 and a correction of −4 is posted, start at 12 and move four steps left: **12 + (−4) = 8**. Starting at −4 and adding 7 sends you seven steps right. Four steps take you to zero and the remaining three take you to 3.

Once you know the total on hand, you can use it to answer a different question: how many supplies will still be there after someone takes a share?

## 1.4 Subtraction and Differences

**Subtraction** finds the **difference** between two amounts. The two cabinets in Section 1.3 held 425 pencils altogether. After you hand out 168 pencils, how many remain?

To calculate **425 − 168**, start in the ones column. When a column has too few units to subtract, exchange 1 unit from the next place to the left for 10 units in the current place.

| Place | What you regroup | What you subtract |
|---|---|---|
| Ones | Exchange 1 ten for 10 ones. You now have 15 ones and 1 ten left. | 15 − 8 = 7 ones |
| Tens | Exchange 1 hundred for 10 tens. You now have 11 tens and 3 hundreds left. | 11 − 6 = 5 tens |
| Hundreds | Use the 3 hundreds that remain. | 3 − 1 = 2 hundreds |

You have **257 pencils** left. Check by adding back the pencils you handed out.

**257 + 168 = 425 pencils**

Order matters. If the shelf holds 12 units and the record shows 15, the difference *actual minus recorded* is **12 − 15 = −3**. The minus sign identifies a shortage. Subtracting a negative reverses a decrease. If a balance of 8 already includes an incorrect adjustment of −4, removing that adjustment gives **8 − (−4) = 12**.

So far you have worked with individual counts and changes. Supplies often arrive in trays or cartons that all hold the same number. That regularity gives you a shorter way to count.

## 1.5 Multiplication and Equal Groups

**Multiplication** gives the total for equal-sized groups. The numbers multiplied are **factors**, and the result is the **product**. With four trays of six markers each, 4 × 6 means 6 + 6 + 6 + 6, or **24 markers**. Carry the unit through the calculation: trays times markers per tray gives markers.

You can switch the order of the factors and get the same product. This is the **commutative property of multiplication**. Four trays of six markers and six trays of four markers group the markers differently, but both hold 24.

**4 × 6 = 6 × 4 = 24**

Suppose a larger shipment contains 12 trays of 24 markers each. Split the shipment into 10 trays and 2 trays. The first 10 trays hold 240 markers. The other 2 hold 48. Together they hold **288 markers**. This method works because every tray contains the same number of markers.

Multiplication can also represent repeated adjustments. A customer returns 3 items and receives a $4 credit for each one. Each credit reduces the bill, so record each change as −$4.

<span class="display-equation">3 × (−$4) = −$12</span>

The customer’s bill decreases by **$12**.

A packing record may give you the total number of items instead. You can work backward from that total to find the number of groups or the size of each group.

## 1.6 Division and Remainders

**Division** can answer two different questions. If you share 24 notebooks equally among 6 people, each person gets 4 notebooks. If you put 24 notebooks into stacks of 6, you make 4 stacks. Both questions use the same calculation.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>24</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math> = **4**</span>
The question tells you whether 4 counts notebooks per person or stacks.

Sometimes you cannot make one more full group. Suppose you have **29 notebooks** and each carton holds **6 notebooks**. Four cartons hold 4 × 6 = 24 notebooks. A fifth carton would need 5 × 6 = 30. After filling four cartons, 29 − 24 = 5 notebooks remain.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>29</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math> gives **4 remainder 5**</span>

| Division term | Value | Meaning in this example |
|---|---|---|
| Dividend | 29 notebooks | The amount you start with |
| Divisor | 6 notebooks per carton | The size of one full group |
| Quotient | 4 full cartons | The number of complete groups |
| Remainder | 5 notebooks | The amount left over |

To check a whole-number division, **multiply the divisor by the whole-number quotient, then add the remainder**. Here, 6 × 4 + 5 = 29. The remainder must be smaller than the positive divisor. If your answer were “3 remainder 11,” the 11 remaining notebooks could still fill another carton. When the division comes out evenly, the remainder is zero.

The five loose notebooks fill part of a carton that holds six. Write the number left over above the bar and the capacity of one carton below it.
<span class="display-equation">Share of one carton = <math displaystyle="true"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math></span>
Include the four full cartons to express the whole order in cartonfuls.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>29</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math> = 4 + <math displaystyle="true"><mfrac><mrow><mn>5</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math> ≈ **4.83 cartonfuls**</span>
The remainder counts notebooks. The fraction describes how much of one carton they fill. [Chapter 2](chapter-02.html) explains how to express that share as a fraction, decimal, or percentage.

One calculation can support two decisions. “How many cartons can I **fill**?” has the answer 4. “How many cartons do I need to **ship every notebook**?” has the answer 5, because the five loose notebooks need a partly filled carton of their own.

**What if the carton capacity is entered as zero?** A carton that holds no notebooks cannot help you pack the order, no matter how many cartons you have. Division by zero is undefined. Check the capacity before calculating the number of cartons.

### Signs in multiplication and division

For two nonzero numbers, **like signs give a positive result** and **unlike signs give a negative result**. The rule applies to both multiplication and division.

<span class="display-equation">(−3) × (−4) = 12 &emsp; (−3) × 4 = −12</span>

<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>−12</mn></mrow><mrow><mn>−4</mn></mrow></mfrac></math> = 3 &emsp; <math displaystyle="true"><mfrac><mrow><mn>−12</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math> = −3</span>

Check the first quotient by multiplying back. A positive 3 times −4 gives −12.

Equal groups also appear in displays. A square display has as many tiles across as it has down, which makes the same number appear twice in the multiplication.

## 1.7 Powers and Roots

When planning a display, you might know its dimensions and need the total number of items. You can also work backward from the available items to find the dimensions.

### Squares and square roots

A retailer plans a square display with 5 tiles along each side. How many tiles will fill the display?

<span class="display-equation">5² = 5 × 5 = <strong>25 tiles</strong></span>

Read 5² as “five squared.” A **power** is a compact way to write repeated multiplication. The **base** is 5. The **exponent** is 2. A positive whole-number exponent tells you how many copies of the base to multiply together.

Now suppose the retailer has 25 tiles. How many tiles go along each side of the square? The **square root** reverses the calculation.

<span class="display-equation">√25 = <strong>5 tiles per side</strong></span>

The square root symbol gives the nonnegative root. When squaring a negative number, keep the sign inside the parentheses. For example, (−3)² = (−3) × (−3) = **9**. You’ll use this idea when measuring how much demand varies in [Chapter 14](chapter-14.html#dispersion).

### Cubes and cube roots

Beside the tiles, the retailer builds a solid cube with 2 blocks along each edge. Each layer holds 2 × 2 = 4 blocks. There are 2 layers.

<span class="display-equation">2³ = 2 × 2 × 2 = <strong>8 blocks</strong></span>

Read 2³ as “two cubed.” To find the number of blocks along each edge from the total, take the **cube root**.

<span class="display-equation">∛8 = <strong>2 blocks per edge</strong></span>

You’ll use powers again in [Chapter 9](chapter-09.html) to calculate growth over several interest periods. For now, consider what happens when a purchase involves more than one operation.

## 1.8 Order of Operations and Grouping

Your shop needs 4 signs for a sidewalk sale. The print shop charges $12 per sign and lets you choose one coupon.

- **Coupon A** takes $3 off the entire order.
- **Coupon B** takes $3 off each sign.

Which coupon saves more? Both offers use the numbers 4, 12, and 3. The difference is whether you subtract $3 before or after multiplying by 4.

An **expression** combines numbers and operation signs. A shared **order of operations** tells you how to evaluate an expression when it contains several operations.

The usual memory aid is **PEMDAS**. Read the six letters as **four levels**:

| Level | What to evaluate |
|---|---|
| P — Parentheses | Work inside a group first. For nested groups, start with the innermost pair. |
| E — Exponents and roots | Evaluate powers and roots after working inside their groups. For example, 3² = 9 and √25 = 5. |
| MD — Multiplication and division | These have equal priority. Work from left to right. |
| AS — Addition and subtraction | These also have equal priority. Work from left to right. |

First work without parentheses. For **8 + 3 × 4**, multiply 3 × 4 to get 12, then add 8. The value is **20**. For **18 − 2 × 3²**, evaluate 3² = 9, multiply 2 × 9 = 18, then subtract: 18 − 18 = **0**.

Work from left to right when operations have the same priority. Here, evaluate the fraction first, then multiply by 2.
<span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>24</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> × 2 = 8 × 2 = **16**</span>
Likewise, **10 − 4 + 2** gives 6 + 2 = **8**.

### Parentheses and the order of operations

Parentheses let you deliberately change which calculation happens first. Compare **8 + 3 × 4 = 20** with **(8 + 3) × 4 = 44**. The numbers have stayed the same. What changed is the quantity that gets multiplied by four.

Return to the print shop. Which expression subtracts $3 just once? Which one reduces the price of every sign?

| Coupon offer | Expression for the total | Amount |
|---|---|---:|
| Coupon A | 4 × 12 − 3 | $45 |
| Coupon B | 4 × (12 − 3) | $36 |

**Explain your choice.** Which coupon would you use, and how much would you save compared with the other offer?

<details>
<summary>Check your reasoning</summary>

Before either coupon, four signs cost 4 × $12 = $48.<br>
Coupon A subtracts $3 once from the whole order: $48 − $3 = $45.<br>
Coupon B subtracts $3 from each sign first: $12 − $3 = $9 per sign.<br>
Four signs at $9 cost $36. **Coupon B saves $9 more** than Coupon A because $45 − $36 = $9.

</details>

On a coupon, grouping tells you which price changes. On a receipt, it helps you tell the individual purchases and credits apart before checking the final charge.

## Hands-On Practice

You bought supplies for a workshop. Your duplicate receipt shows 3 notebooks at $8 each and a $12 line total for 2 identical packs of pens. The price per pack is missing. The shop applied a $5 return credit. There were no other charges. Your card statement shows $31.

1. How should the credit affect the charge? Write one expression for the amount due.
2. Find the notebook total, the subtotal for all supplies, and the final charge. Does the charge match your statement?
3. Use the $12 line total to recover the missing price per pack.
4. Each pack contains 12 pens. You also have 5 pens left from the previous workshop. If you distribute the pens equally among 6 tables, how many whole pens go to each table? How many stay at the desk?

<details>
<summary>Check your calculations</summary>

1. The credit reduces the amount due. The expression in dollars is **3 × 8 + 12 − 5**.
2. Notebooks cost 3 × $8 = $24.<br>
   Subtotal = $24 + $12 = $36.<br>
   Final charge = $36 − $5 = **$31**, matching the card statement.<br>
   Adding $5 back to $31 recovers the $36 subtotal.
3. Divide the line total by the number of packs.
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>12</mn></mrow><mrow><mn>2</mn><mtext> packs</mtext></mrow></mfrac></math> = $6 per pack</span>
4. The 2 packs contain 2 × 12 = 24 pens.<br>
   With the 5 pens from the previous workshop, you have 24 + 5 = **29 pens**.<br>
   Each table receives **4 pens**, so 6 × 4 = 24 pens go to the tables.<br>
   That leaves 29 − 24 = **5 pens** at the desk.

Compare your purchase calculations with the complete receipt.

<!-- figure: receipt-lines | A multiplication gives each purchase line. Adding the lines and subtracting the credit gives the card charge. -->

![Workshop receipt. Three notebooks at $8 cost $24. Two pen packs at $6 cost $12. A $5 credit reduces the $36 subtotal to $31.](assets/img/chapter-01/workshop-receipt.svg)

<!-- /figure -->

</details>

## Common mistakes

An answer can look reasonable even when a digit has moved one place or a sign has changed. These checks help you trace the error back to the operation that produced it.

- **Losing a place.** When you subtract 52 from 525 on paper, place the 2 under the ones digit and the 5 under the tens digit. That alignment gives 473.
- **Confusing the minus sign with an instruction to subtract.** In −3, the sign belongs to the number. In 5 − 3, it names the operation. Saying “negative three” and “five minus three” aloud makes the distinction easier to hear.
- **Stopping with a remainder large enough for another group.** Compare the remainder with the group size before reporting the number of full groups.
- **Reading PEMDAS as six separate priorities.** Scan for operations on the same level and work through them from left to right.

## Check your understanding

Work each question once, then use the unit, an estimate, or a reverse operation to check your answer.

1. Insert commas in 5000025 and write it in expanded form. What does each 5 contribute? What happens to the value if you append a zero on the right?
2. A counter accepts integer adjustments from −3 through 2, inclusive. List them. How many steps on the number line separate the endpoints?
3. A storeroom has 386 folders, receives 147, and issues 258. Find the closing count. Estimate first by rounding each quantity to the nearest ten. For these positive numbers, a ones digit of 5 through 9 rounds up to the next ten.
4. There are 97 badges and each envelope holds 8. How many envelopes can you fill, how many badges remain, and how many envelopes would you need to mail all 97?
5. Evaluate the expression and show which operations you perform first.
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>36</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math> × 2 + 3²</span>
6. Three staff members share a $24 supply purchase and one $6 delivery fee equally. Write an expression for each person’s share. What different agreement would the following expression describe?
   <span class="display-equation">24 + <math displaystyle="true"><mfrac><mrow><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math></span>
7. The recorded stock is 42 units and the shelf holds 38. Find the signed difference (actual minus recorded) and its absolute value.
8. A square display has 36 tiles. How many tiles lie along one edge? A cube has 3 blocks along each edge. How many blocks does it contain?

<details>
<summary>Compare your reasoning</summary>

1. Group the digits from the right to get 5,000,025.<br>
   Expanded form is (5 × 1,000,000) + (2 × 10) + (5 × 1).<br>
   The first 5 contributes 5,000,000. The last 5 contributes 5.<br>
   Appending a zero gives 50,000,250, ten times the original value.
2. The allowed adjustments are −3, −2, −1, 0, 1, and 2.<br>
   These six positions span five steps on the number line.
3. Estimate first: 390 + 150 − 260 = 280 folders.<br>
   After delivery: 386 + 147 = 533 folders.<br>
   After issuing folders: 533 − 258 = 275 folders.<br>
   The closing count is just 5 folders below the estimate.
4. 12 × 8 = 96 badges fit in 12 full envelopes.<br>
   97 − 96 = 1 badge left over.<br>
   To mail all 97 badges, use a thirteenth envelope.
5. Evaluate the power: 3² = 9.<br>
   Evaluate the fraction.
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mn>36</mn></mrow><mrow><mn>6</mn></mrow></mfrac></math> = 6</span>
   Then multiply: 6 × 2 = 12.<br>
   Finally, add: 12 + 9 = 21.
6. To share the entire order, add both charges before dividing.
   <span class="display-equation"><math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>24</mn><mo>+</mo><mo>$</mo><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> = $10 per person</span>
   In the second agreement, only the delivery fee is split.
   <span class="display-equation">Delivery per person = <math displaystyle="true"><mfrac><mrow><mo>$</mo><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> = $2</span>
   <span class="display-equation">Employee A pays $24 + <math displaystyle="true"><mfrac><mrow><mn>6</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math> = $26</span>
   Employees B and C each pay $2 for delivery. Employee A pays for all the supplies and one-third of the delivery fee.<br>
   Check the combined payment. **$26 + $2 + $2 = $30**, the same total as when all 3 employees pay $10 each.
7. Actual minus recorded: 38 − 42 = −4 units. The shelf is short by 4 units.<br>
   The size of the difference is |−4| = 4 units.
8. Square display: √36 = 6 tiles per edge.<br>
   Check: 6 × 6 = 36 tiles.<br>
   Cube: 3³ = 3 × 3 × 3 = 27 blocks.

</details>

## Chapter Summary

Start a business calculation by identifying what each number represents. Place value helps you read a quantity, and a sign can tell you which way to adjust it. Addition and subtraction help you track changes in stock. Multiplication and division help you find totals, amounts per group, and the number of groups you need. Powers and roots let you work between a display’s dimensions and its total item count.

Use grouping and the order of operations to show how a discount or credit applies. Check your result with an estimate or a reverse calculation, then explain the decision it supports. For the shipment at the start of this chapter, the warehouse employee can fill 4 cartons but needs **5 cartons** to ship all 29 notebooks.

The 5 notebooks left after filling 4 cartons occupy part of the last carton. In [Chapter 2](chapter-02.html), you’ll use fractions, decimals, and percentages to describe parts of a whole and compare quantities.

<h2 id="review-exercises"><span id="chapter-practice">Review Exercises</span></h2>

Work through the following five business scenarios. You may work by hand or use a calculator or spreadsheet. Include units in your answers and explain your reasoning.

<section class="scenario" aria-labelledby="scenario-1">
<h3 class="scenario-title" id="scenario-1">Scenario 1 — The Print Run</h3>
<p>A print shop records 40,604 labels at its main site and 1,387 at a second site. A clerk types 4064 for the main site.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">1-1.</strong> Which place value is missing from the entry? Explain how the error changes the value of the 6.</li>
<li><strong class="exercise-number">1-2.</strong> Estimate the combined count by rounding each site’s count to the nearest ten.</li>
<li><strong class="exercise-number">1-3.</strong> How many labels are there altogether? Check by reversing your calculation.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-2">
<h3 class="scenario-title" id="scenario-2">Scenario 2 — A Stockroom Recount</h3>
<p>A bike shop’s record shows 84 helmets. An employee counts 81. The shop uses actual minus recorded and accepts differences from −2 through +4, inclusive.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">2-1.</strong> Would a difference of −2 require a recount? Explain what “inclusive” means here.</li>
<li><strong class="exercise-number">2-2.</strong> Find the signed difference and its absolute value. Does this count require a recount?</li>
<li><strong class="exercise-number">2-3.</strong> How many integer differences are allowed? How many steps separate the endpoints?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-3">
<h3 class="scenario-title" id="scenario-3">Scenario 3 — Bakery Deliveries</h3>
<p>A bakery loads 9 trays of 14 rolls and adds 5 loose rolls. Each delivery bag holds up to 8 rolls.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">3-1.</strong> What does the remainder represent when the bakery divides the roll count by the bag capacity?</li>
<li><strong class="exercise-number">3-2.</strong> How many rolls are ready for delivery?</li>
<li><strong class="exercise-number">3-3.</strong> How many bags can be filled completely? How many bags are needed to deliver every roll?</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-4">
<h3 class="scenario-title" id="scenario-4">Scenario 4 — A Window Display</h3>
<p>A shop arranges 64 coasters in a square with no gaps. Beside it, the shop builds a solid cube of small boxes with 3 boxes along each edge.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">4-1.</strong> Why do you take a square root to find the side length of the coaster display?</li>
<li><strong class="exercise-number">4-2.</strong> How many coasters are along one edge?</li>
<li><strong class="exercise-number">4-3.</strong> How many boxes does the cube contain? Show how the layers account for your total.</li>
</ol>
</section>

<section class="scenario" aria-labelledby="scenario-5">
<h3 class="scenario-title" id="scenario-5">Scenario 5 — A Shared Equipment Rental</h3>
<p>Four vendors rent 6 tables at $18 each. The rental company takes $12 off the entire order and charges a single $8 delivery fee. The vendors share the bill equally.</p>
<ol class="exercise-items" role="list">
<li><strong class="exercise-number">5-1.</strong> A vendor writes 6 × (18 − 12). What discount would that expression give, and why does it misrepresent the offer?</li>
<li><strong class="exercise-number">5-2.</strong> What is the final bill, including delivery?</li>
<li><strong class="exercise-number">5-3.</strong> How much does each vendor pay? Write one expression and check your answer.</li>
</ol>
</section>

[View Chapter 1 Exercise Solutions in Appendix A](appendix-a.html#chapter-01)

<!-- book-navigation:start -->

---

[Previous](part-i.md) · [Table of Contents](README.md) · [Next](chapter-02.md)

<!-- book-navigation:end -->
