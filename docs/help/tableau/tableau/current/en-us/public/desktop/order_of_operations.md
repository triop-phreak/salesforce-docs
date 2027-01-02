---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93c00662fac18c0cd70843e74810646e22238fa1352be5cf13ff09d48e5b4855
title: Tableau's Order of Operations
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/order_of_operations.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/order_of_operations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc4226cf438a7373405b88a23e56a61567144f89e479c20c5a62c8383627c278
description: Understand Tableau's order of operations (query pipeline) for filters and calculations.
---
[Skip to main content](#main-content)

# Tableau's Order of Operations

The order of operations in Tableau, sometimes called the query pipeline, is the order in which Tableau performs various actions. Actions are also known as operations. Many operations apply filters, which means that as you build a view and add filters, those filters always execute in the order established by the order of operations.

**Watch a Video**: To see related concepts demonstrated in Tableau, watch [Understanding Tableau's Order of Operations](https://youtu.be/fyDY0_Ivy54), a 1-hour, free video presentation.

This article includes two scenarios for updating a view to correct problems resulting from the order of operations: converting a dimension filter to a context filter, and converting a table calculation to a FIXED level of detail expression.

## About the order of operations (aka query pipeline)

Sometimes, you might expect Tableau to execute filters in one order, but the order of operations dictates that they be executed in a different order, which gives you unexpected results. When this happens, you can sometimes change the order in which operations are executed in the pipeline.

The Tableau order of operations includes the following, from top to bottom.

![A flowchart of filter types in data analysis.](/tableau/current/en-us/public/desktop/en-us/Img/order_of_operations_overall.png)

**Note**: In the order of operations, the [latest date filter](https://help.tableau.com/current/public/desktop/en-us/filtering.htm#LatestDatePresets) is global to the workbook, while context filters apply per worksheet. The latest date is determined just after the workbook opens for first use, after data source filters, but before context filters. At that point the date is set, and the latest date preset is used as a dimension filter.

## Example 1: Convert a Dimension Filter to a Context Filter

This and the following example use the Sample – Superstore data source provided with Tableau Desktop.

In this example, the view addresses the following question: Who are the top 10 customers, by total sales, in New York City?

The view contains two dimension filters, one that you create on the General tab in the Filters dialog box, and the other on the Top N tab. The problem is that these filters are executing simultaneously, whereas you would like to general filter to be applied before the top n filter, so that the top n filter can act on the results as previously filtered by the general filter. The solution is to redefine one of the filters as a context filter so that a clear order of precedence is established.

Here are the steps for building this view.

1. Drag Sales to Columns.
2. Drag City and \[Customer Name\] to Rows.
3. Drag City from the Data pane again, this time to Filters. On the General tab in the Filter dialog box, set the filter to show just a single value: New York City. Do this by clicking None and then choosing New York City.
    
    This creates a general dimension filter.
4. Click the Sort Descending button (![Sort descending icon.](/tableau/current/en-us/public/desktop/en-us/Img/sort_descend.png)) on the toolbar. Your view now looks like this:
    
    ![A bar chart displaying sales according to customer names in New York City.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations1.png)
    
    Note the first few names in the list: Ashbrook, Fuller, Vernon, etc.
5. Now drag \[Customer Name\] from the Data pane to Filters, and create a Top 10 Filter, to show only the top 10 customers by total sales:
    
    ![A filter menu with options for general, wildcard, condition, and top.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations2.png)
    
    After you apply this second filter, the view looks right, but notice that the names shown are no longer the same as before:
    
    ![A bar chart that displays sales by customer name in New York City.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations3.png)
    
    What happened to Peter Fuller, formerly in second place? The goal was to show the top 10 customers in New York City, but now the view is actually showing the top 10 customers overall.
    
    The problem is that top and general dimension filters are applied simultaneously—they are both dimension filters, and they appear in the same place in the Tableau order of operations:
    
    ![A flowchart illustrating the various types of filters in data analysis.](/tableau/current/en-us/public/desktop/en-us/Img/order_of_operations_filters.png)
    
    The solution is to add the general dimension filter (on City) to context—that is, by turning it into a context filter, which is executed before any other filter that you create in a worksheet.
    
    For details, see [Use Context Filters](https://help.tableau.com/current/public/desktop/en-us/filtering_context.htm).
6. Right-click City on the Filters shelf (Control-click on a Mac) and choose Add to Context. As a context filter, this filter now takes precedence over the dimension filter, and so the view now shows what it’s supposed to:
    
    ![A horizontal bar chart depicting sales by customer name in New York City.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations5.png)

## Example 2: Convert a Table Calculation to a FIXED Level of Detail Expression

In this example, the view addresses the following question: What is the percent of total sales by product sub-category?

The view contains a dimension filter and a table calculation. Tableau applies the dimension filter before executing the table calculation. To invert the order of these operations, use a FIXED level of detail expression instead of a table calculation.

Here are the steps for building this view.

1. In a new worksheet, drag Sales to Columns.
2. Drag Sub-Category to Rows.
3. Right-click SUM(Sales) on Columns and select a quick table calculation – Percent of Total.
4. Click the Sort Descending button (![Sort descending icon.](/tableau/current/en-us/public/desktop/en-us/Img/sort_descend.png)) on the toolbar to sort the categories from most to least.
5. Click the Show Mark Labels button (![Add label icon on the Marks card.](/tableau/current/en-us/public/desktop/en-us/Img/marklabels.png)) on the toolbar to display measure values in the view.
    
    Your view now looks like this:
    
    ![A horizontal bar chart that displays the percentage of total sales for each sub-category.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations10.png)
    
    Note the percentages for the first few items: 14.37%, 14.30%, etc.
6. Right-click Sub-Category on Rows and choose Show Filter.
7. Clear the check mark for Chairs in the filter.
    
    ![A list of subcategories with checkboxes of included data. One sub-category is unchecked.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations11.png)
    
    In the view, the percentages are now different—the highest percentage is now over 16%. In some cases, this may be just the result that you want (that is, for percentages to be recalculated as you work with the quick filter). But in other cases you may want the percentages to hold steady even as you filter items in or out. That’s what we want in this case.
    
    In the order of operations, a dimension filter is applied before a table calculation:
    
    ![A flowchart of filter types in data analysis.](/tableau/current/en-us/public/desktop/en-us/Img/order_of_operations_overall.png)
    
    To have Tableau calculate the percentages before it acts on the quick filter, you create a FIXED level of detail expression, and then use that instead of the table calculation.
    
    FIXED level of detail expressions compute a value using the specified dimensions, without reference to the dimensions in the view. In this case you’ll use it to establish percentages for the various sub-categories—percentages that won’t be affected by your general dimension filter. Why? Because FIXED level of detail expressions are computed before dimension filters are applied.
    
    For details, see [Create Level of Detail Expressions in Tableau](https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_lod.htm).
8. The FIXED level of detail expression must divide the sum of Sales (for a particular measure value) by the total sum of Sales for the view. Because the numerator is aggregated, the denominator must be as well, so the expression you write is:
    
    `SUM([Sales])/SUM({FIXED : SUM([Sales])})`
9. Save that expression as FixedSumOfSales and then drag it from the Data pane to Columns, dropping it to the right of the existing SUM(Sales) field that uses the table calculation. (Keep them both in the view for comparison.) Here is what your view now looks like:
    
    ![A bar chart illustrating sub-category sales in percentages.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations12.png)
    
    The percentage numbers in the chart on the right are now consistent, regardless of which fields you select or don’t select with the quick filter. All that remains is to format the values for FixedSumOfSales so that they show as percentages.
10. Right-click FixedSumOfSales on Columns and choose Format. In the Format pane, choose Numbers and then Percentage:
    
    ![The format numbers pane with option to specify decimal places for scientific numbers.](/tableau/current/en-us/public/desktop/en-us/Img/OrderofOperations8.png)
    
    This gives you the final view:
    
    ![A bar chart that illustrates the percentage of total sales for various sub-categories.](/tableau/current/en-us/public/desktop/en-us/Img/OrderOfOperations9.png)
    
    As you select or clear items in the Sub-Category quick filter, the percentages in the bar chart on the left change, but the percentages in the bar chart on the right do not.