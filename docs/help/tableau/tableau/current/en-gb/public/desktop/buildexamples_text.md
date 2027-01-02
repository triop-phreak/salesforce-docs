---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51de76f9a25ad6cb185252ea3ea0f9f1ab8a5b8cdfee27048de4f586924b6f04
title: Build a Text Table
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3576a6e8e3f5a6b03cf491a0f51a332451d5575c1e470fe91594a65ff76a4492
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build a Text Table

In Tableau, you typically create text tables (also called cross-tabs or pivot tables) by placing one dimension on the Rows shelf and another dimension on the Columns shelf. You then complete the view by dragging one or more measures to Text on the Marks card.

A text table uses the text mark type. Tableau uses this mark type automatically if the view is constructed using only dimensions (assuming the mark type is set to Automatic). For more information about the text mark type, see [Text mark](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_marktypes.htm#TextMark).

## Build a text table with raw values

To create a text table that shows sales totals by year and category, follow these steps:

1. Connect to the **Sample - Superstore** data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag the Order Date dimension to Columns.
    
    Tableau aggregates the date by year and creates column headers.
3. Drag the Sub-Category dimension to Rows.
    
    Tableau creates row headers. Columns with headers plus rows with headers means that a valid table structure now exists. For more information about changing the layout for row and column headers, see [Define Table Structure](https://help.tableau.com/current/public/desktop/en-gb/formatting_tableoptions.htm).
    
    Now you can add a measure to the view to see actual data.
4. Drag the Sales measure to Text on the Marks card.
    
    Tableau aggregates the measure as a sum.
    
    ![A table of sales for each sub-category from 2011 to 2014.](/tableau/current/en-gb/public/desktop/en-gb/Img/text_3.png)
    
    Tableau uses text as the mark type. Each cell in the table displays the sum of sales for a particular year and sub-category. We can see that the chairs and phones sub-categories had the highest sales in every year.
5. Drag the Region dimension to Rows and drop it to the left of Sub-Category. A small triangle will appear to indicate that the new field will be inserted to the left of the existing field.
    
    ![Table details sales by sub-category for 2011 and 2012.](/tableau/current/en-gb/public/desktop/en-gb/Img/text_8.png)
    
    The view now breaks down sales by region, in addition to year and sub-category. Regions are listed alphabetically.
    
    ![A table depicting sales data by region and sub-category from 2011 to 2014.](/tableau/current/en-gb/public/desktop/en-gb/Img/text_9.png)
    
    You can drag Region to the right of Sub-Category to organise the view first by sub-category, and then by region.
    
    ![Table of the sales of office supplies by sub-category and region from 2011 to 2014.](/tableau/current/en-gb/public/desktop/en-gb/Img/text_12.png)

## Change the values to percentages

1. To create a table calculation to show percentages, right-click (control-click on Mac) the SUM(Sales) field on the Marks card, and then select Add Table Calculation.
    
    ![A dropdown menu with options to format, filter or edit a table calculation.](/tableau/current/en-gb/public/desktop/en-gb/Img/text_11.png)
2. In the Table Calculation dialog box, set Calculation Type to Percent of Total.
    
    The options in the dialog box change depending on the type of calculation you choose. For more information about using table calculations, see [Transform Values with Table Calculations](https://help.tableau.com/current/public/desktop/en-gb/calculations_tablecalculations.htm).
    
    ![A table calculation menu for calculating the percentage of total sales.](/tableau/current/en-gb/public/desktop/en-gb/Img/text_13.png)
3. For the Calculation definition, select Pane (Down), and then close the Table Calculation dialog box.
    
    Now we see percentages calculated within each region, per year within each sub-category. The numbers within each pane (the highlighted area) add up to 100%.
    
    ![A table that displays the sum of sales by sub-category for each year from 2020 to 2022.](/tableau/current/en-gb/public/desktop/en-gb/Img/text_14.png)
    
    Pane (Down) is the appropriate choice because it specifies that the calculation should be performed vertically within each pane of the table, or per year.
    
    The table has two vertical dimensions, so Table (Down) would have calculated the percent of total from top to bottom for the entire table, ignoring the Sub-Category dimension:
    
    ![](/tableau/current/en-gb/public/desktop/en-gb/Img/text_14_tabledown.png "A table calc showing Table (Down)")
    
    Pane would compute across the pane, computing across the years:
    
    ![](/tableau/current/en-gb/public/desktop/en-gb/Img/text_14_pane.png "A table calc showing Pane")