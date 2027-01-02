---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18ee99421360f17852fa095d26d99c048dda8b60fc49c92a81953cf22e528a95
title: FIXED Level of Detail Expressions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 765c7730ddf00cb5e0d4218d80bfded57b1970ed1de1f3538b4b3bc62521f4d2
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Skip to main content](#main-content)

# FIXED Level of Detail Expressions

FIXED level of detail expressions compute a value using the specified dimensions, without reference to the dimensions in the view.

The following examples can be recreated using the Sample - Superstore data source.

## Example 1

The following view shows the interval between a customer’s first purchase date and any subsequent purchase:

![A line chart that displays average sales over time, with a text box pointing to a distinct point in the line chart that reads: "earliest customers tend to make bigger initial purchases and continue to buy more."](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_fixed_ex1_758x524.png)

### Step-by-Step

Here's how to build the view above, using the Sample - Superstore data source provided with Tableau Desktop.

1. Create two calculated fields: a FIXED level of detail expression, and a date subtraction.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Name</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Formula</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">First Purchase Date</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Customer Name] : MIN([Order Date])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Days Since First Purchase</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('day', [Order Date])-DATETRUNC('day', [First Purchase Date])</td></tr></tbody></table>
2. Drag Days Since First Purchase from the Measures area of the Data pane to the Dimensions area.
    
    Because this calculated field contains a subtraction operation, the result is a number, and so Tableau assigns it to the measure category. But you will be using it as a dimension.
3. Drag Days Since First Purchase to Columns.
4. Click Days Since First Purchase on Columns and choose Continuous.
5. Drag Sales to Rows.
6. Change the aggregation for Sales on Rows from SUM to AVG.
7. Add a quick table calculation to Sales on Rows: Running Total.
8. Drag First Purchase Date to Colour.
9. Click the + in the YEAR(First Purchase Date) field on Colour to add the next level down in the date hierarchy: QUARTER(First Purchase Date).
    
    ![A pill in the Marks card is hovered over, revealing a tooltip that reads: "year of first purchase date".](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_fixed_ex1b.png)
10. Tableau won't automatically put two fields on Colour, but you can make it happen by clicking the icon to the left of the QUARTER(First Purchase Date) field and choosing Colour:
    
    ![A dropdown menu next to a pill in the Marks card is expanded, revealing several options, from which Colour is selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_fixed_ex1c.png)
11. Drag the Colour legend over to the left side of the view, below the Marks card.
    
    Your view should now look like this:
    
    ![A line chart that displays the cumulative average sales per quarter from 2013 to 2016.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_fixed_ex1d.png)

The visualisation yields insights as you interact with it. Select individual quarters in the colour legend on the left to see how customers acquired in specific individual quarters continued to spend in subsequent quarters. Notice that customers acquired in the early going (2013) tend to spend at a higher rate, even allowing for the fact that they had more time to do so – thus, the blue lines (for 2013) are higher up on the x-axis than other lines. If you had used a standard date value on the y-axis, the view would have been easier to create, but the lines would not all start at the same coordinates and so it would be more difficult to compare acquisition rates.

You can also drag either YEAR(First Purchase Date) or QUARTER(First Purchase Date) off colour to see seasonal or annual trends more clearly.

## Example 2

The following FIXED level of detail expression computes the sum of sales per region:

`{FIXED [Region] : SUM([Sales])}`

This level of detail expression, named \[Sales by Region\], is then placed on Text to show total sales per region:

![A table showing sum of sales by US state, organised by region.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_fixed_states.png)

The view level of detail is \[**Region**\] plus \[**State**\], but because FIXED level of detail expressions do not consider the view level of detail, the calculation only uses the \[**Region**\] dimension, and so the values for the individual states in each region are identical. See [Level of Detail Expressions and Aggregation](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_lod_replication.htm) for an explanation of why this is so.

If the INCLUDE keyword had been used in the level of detail expression instead of FIXED, the values would be different for each state, because Tableau would add the dimension in the expression (\[Region\]) with any additional dimensions in the view (\[State\]) in determining values for the expression. The result would be:

![A table showing state populations by region.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_fixed_states_include.png)