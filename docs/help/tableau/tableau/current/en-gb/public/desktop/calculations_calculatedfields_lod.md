---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b295864a39addf5b91948c585638560c32cba9f3cc4662cd174ac83ea1e2fb26
title: Level of Detail Expressions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/calculations_calculatedfields_lod.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_lod.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9402130d23c02148492ab7a08f6b744ade9ea1f807e37c2b32702535373fd2b1
description: Create Level of Detail (LOD) expressions to compute values at INCLUDE, EXCLUDE, or FIXED granularity.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Skip to main content](#main-content)

# Create Level of Detail Expressions in Tableau

Level of Detail expressions (also known as LOD expressions) allow you to compute values at the data source level and the visualisation level. However, LOD expressions let you control the granularity you want to compute. They can be performed at a more granular level (INCLUDE), a less granular level (EXCLUDE), or an entirely independent level (FIXED).

This article explains the types of LOD expressions you can use in Tableau, when to use them and how to format them.

## How to create LOD expressions

Follow along with the steps to learn how to create and use an LOD expression in Tableau.

### Step 1: Set up the Visualisation

1. Open Tableau Desktop and connect to the **Sample-Superstore** saved data source.
2. Navigate to a new worksheet.
3. From the **Data** pane, drag Region to the Columns Shelf.
4. From the **Data** pane, drag Sales to the Rows Shelf.
    
    A bar chart showing the sum of sales for each region will appear.
    
    ![A bar chart showing the sum of sales in four regions.](/tableau/current/en-gb/public/desktop/en-gb/Img/lod_calcs1.png)

### Step 2: Create the LOD expression

Instead of the sum of all sales per region, you might want to also see the average sales per customer for each region. You can use an LOD expression to do this.

1. Select Analysis \> Create Calculated Field.
2. In the Calculation editor that opens, do the following:
    - Name the calculation, Sales Per Customer.
    - Enter the following LOD expression:
        
        `{ INCLUDE [Customer Name] : SUM([Sales]) }`
3. When finished, click OK.
    
    The newly created LOD expression is added to the Data pane. To learn more about the types of LOD expressions you can use, see the [Types of LOD expressions](#Types) section.

### Step 3: Use the LOD expression in the visualisation

1. From the **Data** pane, drag Sales per Customer to the Rows shelf and place it to the left of SUM(Sales).
2. On the Rows shelf, right-click Sales Per Customer and select Measure (Sum) > Average.
    
    You can now see both the sum of all sales and the average sales per customer for each region. For example, you can see that in the Central region, the sales totalled approximately $500,000 with an average sale for each customer being approximately 800 USD.
    
    ![A viz showing the sum of all sales and the average sales per customer in four regions.](/tableau/current/en-gb/public/desktop/en-gb/Img/lod_calcs2.png)

## Use a Quick LOD expression

You can create a FIXED LOD expression without needing to enter the full calculation into the calculation dialog.

There are two ways to create a quick LOD calculation.

1. In the **Data pane**, control-click drag the measure you want to aggregate onto the desired dimension. A new field appears as a FIXED LOD calculation.
    
    The aggregation in the aggregate expression will come from the default aggregation on the measure. This is usually SUM. To change the aggregation or otherwise edit the LOD, right click on the new field and edit the calculation.
2. Or, in the **Data pane**, select the measure you want to aggregate and then control-click the dimension you want to aggregate on.
    
    - Right-click on the selected fields and select Create > LOD Calculation...
    - (Optional) Modify the LOD in the calculation editor.
    - Select OK .
    
    ![A gif showing the process of creating a quick LOD calculation.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_quick2.gif)

## LOD expression syntax

A level of detail expression has the following structure:

{\[FIXED | INCLUDE | EXCLUDE\] <_dimension declaration_ > **:** <_aggregate expression_\>}

### { }

The entire level of detail expression is enclosed in curly brackets.

### \[FIXED | INCLUDE | EXCLUDE\]

The first element after the opening curly bracket is one of the following scoping keywords:

#### FIXED

- FIXED level of detail expressions compute values using the specified dimensions without reference to the view level of detail – that is, regardless of other dimensions in the view.
- FIXED level of detail expressions ignore all the filters in the view other than context filters, data source filters and extract filters.

Example: `{ FIXED [Region] : SUM([Sales]) }`

For more information about FIXED level of detail expressions, and for some example FIXED level of detail scenarios, see the [FIXED](#FIXED) section.

#### INCLUDE

- INCLUDE level of detail expressions compute values using the specified dimensions in addition to whatever dimensions are in the view.
- INCLUDE level of detail expressions are most useful when including a dimension that isn’t in the view.

Example: `{ INCLUDE [Customer Name] : SUM([Sales]) }`

For more information about INCLUDE level of detail expressions, and for some example INCLUDE level of detail scenarios, see the [INCLUDE](#INCLUDE) section.

#### EXCLUDE

- EXCLUDE level of detail expressions explicitly remove dimensions from the expression i.e. they subtract dimensions from the view level of detail.
- EXCLUDE level of detail expressions are most useful for eliminating a dimension in the view.

Example: `{EXCLUDE [Region]: SUM([Sales])}`

For more information about EXCLUDE level of detail expressions, and for some example EXCLUDE level of detail scenarios, see the [EXCLUDE](#EXCLUDE) section.

#### Table-scoped

- For a table-scoped level of detail expression, no scoping keyword is required. For more information, see the [Table-Scoped](#Table) section.

### <_dimension declaration_\>

Specifies one or more dimensions that set the scope of the aggregate expression, according to the keyword.

- FIXED \[Name\]

Use commas to separate multiple dimensions.

- `[Segment], [Category], [Region]`

You can use any expression that evaluates as dimension, including Date expressions.

- `{FIXED YEAR([Order Date]) : SUM(Sales)}` aggregates the sum of Sales at the Year level.
- `{INCLUDE DATETRUNC('day', [Order Date]) : AVG(Profit)}` aggregates the sum of Sales for \[Order Date\] truncated to the day date part. Because it’s an INCLUDE expression, it also uses the dimensions in the view to aggregate the value.

**Note**: It's recommended that you drag fields into the calculation editor when creating dimension declarations, instead of typing them. For example, if you see YEAR(\[Order Date\]) on a shelf and then type that as the dimension declaration, it won’t match the field on the shelf. But if you drag the field from the shelf into the expression, it becomes DATEPART('year', \[Order Date\]), and that matches the field on the shelf.

With calculations saved to the Data pane Tableau can't match the name of a calculation to its contents. For example:

- Create a calculation: `**MyCalculation** = YEAR([Order Date])`
- Create an EXCLUDE level of detail expression `{EXCLUDE YEAR([Order Date]) : SUM(Sales)}`

If you use both calculations in the view, **MyCalculation** isn't excluded. The LOD doesn't understand that YEAR(\[Order Date\]) is the same thing as **MyCalculation**.

Similarly, if the EXCLUDE expression specified MyCalculation ( `{EXCLUDE MyCalculation : SUM(Sales)}`), then YEAR(\[Order Date\]) isn't excluded.

### : (a colon)

A colon separates the dimension declaration from the aggregate expression.

### <_aggregate expression_\>

The aggregate expression is the calculation that is performed. For example, `SUM(Sales)` or `AVG(Discount)`. The results of the calculation in the aggregate expression depend on the dimension declaration and keyword.

The aggregate expression must be aggregated. The ATTR aggregation isn’t supported, however. It doesn't have to be a simple aggregation, it can contain calculations, including other LOD expressions: `{FIXED [Question] : AVG(IF [Answer] = "Red" THEN 1 ELSE 0 END )}`

Table calculations aren’t permitted in the aggregate expression.

Table-scoped LODs contain only the aggregate expression inside the braces, such as `{MIN(Grade)}`.

## Types of LOD expressions

There are three types of LOD expressions you can create in Tableau:

- [FIXED](#FIXED)
- [INCLUDE](#INCLUDE)
- [EXCLUDE](#EXCLUDE)

You can also scope an LOD expression to the table. This is called a [Table-Scoped](#Table) LOD expression.

### FIXED

FIXED level of detail expressions compute a value using the specified dimensions, without reference to the dimensions in the view.

#### Example

The following FIXED level of detail expression computes the sum of sales per region:

`{FIXED [Region] : SUM([Sales])}`

This level of detail expression, named \[Sales by Region\], is then placed on Text to show total sales per region.

The view level of detail is \[**Region**\] and \[**State**\]. But FIXED level of detail expressions don't look at the dimensions in the view, only the dimensions specified in the calculation (here, **Region**). Therefore, the values for the individual states in each region are identical. For more information, see [Aggregation and Level of Detail Expressions](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_lod_overview.htm#reconsile).

![A table showing sum of sales by US state, organised by region.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_fixed_states.png)

If the keyword had been INCLUDE instead of FIXED, the values would be different for each state. INCLUDE uses the dimension in the expression (\[Region\]) and any additional dimensions in the view (\[State\]) when evaluating the expression.

![A table showing state populations by region.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_fixed_states_include.png)

### INCLUDE

INCLUDE level of detail expressions compute values using the specified dimensions in addition to whatever dimensions are in the view.

INCLUDE can be useful when you want to calculate at a fine level of detail in the database, but reaggregate at a coarser level of detail in your view. Fields based on INCLUDE level of detail expressions change as you add or remove dimensions from the view.

#### Example 1

This INCLUDE level of detail expression computes total sales per customer:

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

With the LOD on the Rows shelf, aggregated as AVG, and \[Region\] on the Columns shelf, the view shows the average customer sales amount per region:

![A bar chart showing the average sales per customer by region.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_include_ex1.png)

#### Example 2

This INCLUDE level of detail expression calculates sum of sales on a per-state basis:

`{ INCLUDE [State] : SUM(Sales)}`

The calculation is placed on the Rows shelf and is aggregated as an average. The resulting visualisation averages the sum of sales by state across categories.

![A bar chart that displays average sales by category.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_include_ex2a.png)

When Segment is added to the Columns shelf and the calculation is moved to Label, the LOD expression results update. Now you can see how the average sum of sales per state varies across categories and segments.

![A bar chart that shows average sales by segment and category.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_include_ex2.png)

### EXCLUDE

EXCLUDE level of detail expressions declare dimensions to omit from the view level of detail.

EXCLUDE is useful for 'percent of total' or 'difference from overall average' scenarios. They're comparable to Totals and Reference Lines.

EXCLUDE can't be used in row-level expressions (where there are no dimensions to omit). They can modify a view-level calculation or other LODs.

#### Example 1

The following EXCLUDE level of detail expression computes the average sales total per month then excludes the month.

1. First, create a field for Month/Year of Order Date.
    - Right-click "Order Date" in the **Data** pane and select Create > Create Custom Date.
    - From the Detail list, select "Month / Year". Leave the selection as discrete.
2. Then, create an LOD expression named "average of sales by month":
    
    `{EXCLUDE [Order Date (Month / Year)] : AVG({FIXED [Order Date (Month / Year)] : SUM([Sales])})}`
    
    Notice that this is a nested level of detail expression – that is, a level of detail expression within another level of detail expression.
3. The calculation can then be subtracted from the sum of sales per month with an ad-hoc calculation on the Rows shelf:
    
    ![An LOD formula to calculate the difference between total sales and the average monthly sales.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_exclude_ex1.png)
4. Put **Month(\[Order Date\])** on the Columns shelf

The resulting view that shows the difference between actual sales per month and the average monthly sales for the entire four-year period:

![A bar chart that visually represents the deviation from the monthly average.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_exclude_ex1a_806x446.png)

#### Example 2

Create a level of detail expression, named "ExcludeRegion", that excludes \[Region\] from the sum of \[Sales\]:

`{EXCLUDE [Region]: SUM([Sales])}`

Consider the following view, which breaks out the sum of sales by region and by month:

![A bar chart that displays sales across months and regions.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_exclude_ex2.png)

Putting\[ExcludeRegion\] on Colour shades the view to show total sales by month without the regional component:

![A bar chart displaying sales figures by month and region.](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_exclude_ex2a.png)

### Table-Scoped

It’s possible to define a level of detail expression at the table level without using any of the scoping keywords. For example, the following expression returns the minimum (earliest) order date for the entire table:

`{MIN([Order Date])}`

This is equivalent to a FIXED level of detail expression with no dimension declaration:

`{FIXED : MIN([Order Date])}`

## See Also

[Introduction to Level of Detail Expressions](https://www.tableau.com/en-gb/about/blog/2015/2/introduction-level-detail-expressions-36655)

[A Deeper Look at LOD Expressions](https://www.tableau.com/en-gb/about/blog/2015/2/deeper-look-lod-expressions-week-2-36885)

[Diving into LOD Expressions](https://www.tableau.com/en-gb/about/blog/2015/3/diving-lod-expressions-week-3-37071)

[Top 15 LOD Expressions](https://www.tableau.com/en-gb/about/blog/LOD-expressions)

[Understanding LOD Expressions](https://www.tableau.com/en-gb/learn/whitepapers/understanding-lod-expressions)

[How Level of Detail Expressions Work in Tableau](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_lod_overview.htm)

## Other articles in this section