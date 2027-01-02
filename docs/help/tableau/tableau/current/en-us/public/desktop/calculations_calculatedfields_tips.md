---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1c25929decd336f499b118bfe726b86dc9fd1e21d47b2a0d3b5f763c623fb9e
title: Tips for Working with Calculated Fields in Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1aa71ea3da65ae936131c92924e74627b1039ece3b9d12c2e8fb84293328e2ff
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Tips for Working with Calculated Fields in Tableau

To help you become more efficient with creating and editing calculated fields in Tableau, this article lists several tips for working in the calculation editor.

**Note**: The gifs in this topic show an older version of the UI. The **Data** pane no longer calls out Dimensions and Measures.

## Drag and drop fields into the calculation editor

When creating fields in the calculation editor, you can drag existing fields from the Data pane into the editor at any time.

![Create a calculated field in Tableau.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_tips1.gif)

## Drag and drop formulas from the calculation editor to the Data pane

When typing a calculation in the calculation editor, you can highlight all or part of the formula and drag it to the Data pane to create a new calculated field. You can then rename the field by typing a name. For more information, see [Ad-Hoc Calculations](https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_adhoc.htm).

![Create a calculated field in Tableau.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_tips2.gif)

## Use the functions reference in the calculation editor

When typing a calculation in the calculation editor, you can use the functions reference to browse all the functions available in Tableau.

**To open the functions reference:**

In the calculation editor, click the triangle icon on the right-side of the editor.

![Create a calculated field with operators n Tableau.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_tips7.gif)

To add a function from the reference to a formula:

In the function reference, double-click a function.

![Create a calculated field with operators n Tableau.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_tips3.gif)

## Take advantage of auto-complete for formulas

As you type a formula in the calculation editor, Tableau suggests options to complete items in your formula. Tableau suggests functions, fields in your data source, parameters, sets, and bins that begin with or contain the string you type. The list of suggestions update as you type.

To add an item from auto-complete to a formula:

Press Enter on your keyboard to select the highlighted suggestion. You can use the up and down arrows on your keyboard to move between items in the auto-complete list.

![Create a calculated field with operators n Tableau.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_tips4.gif)

## Drag table calculations into the calculation editor to edit them

When you create a table calculation, you can drag it into the calculation editor to review or make changes to the formula.

**To edit a table calculation in the calculation editor:**

1. In the **Analysis** menu, select **Create Calculated Field...**
2. From the worksheet, drag the table calculation into the calculation editor.
3. When finished, click OK.

![Create a calculated field in Tableau.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_tips5.gif)

## Resize text in the calculation editor

You can adjust the size of the text in the calculation editor as you create or edit calculations.

**To increase text size in the calculation editor:**

Press the `CTRL` and `+` keys on your keyboard (`Command +` on a Mac)

**To decrease text size in the calculation editor:**

Press the `CTRL` and `-` keys on your keyboard (`Command -` on a Mac).

**Note**: Text size persists until you close the editor. The next time you open the editor, text is at the default size.

## See which sheets are using a calculated field

As you edit a calculated field, you can click **Sheets Affected** to see which other sheets are using the field. These sheets will also be updated when you commit your changes.

![Sing of Profit calculation shown with a warning indicating that changes to the calculation might change sheets 2 and 4.](/tableau/current/en-us/public/desktop/en-us/Img/calcs_tips6.png)

## Format numbers and dates

> [!TIP]
> 
> Sometimes a calculation isn't needed, just some formatting.

There are times that a number or date value will be correct but it doesn't appear how you'd like. For example, a date displaying as 2027/02/02 instead of 2Feb27. This doesn't need a date calculation to fix. Instead, [format the date](https://help.tableau.com/current/pro/desktop/en-us/dates_custom_date_formats.htm) to the visual presentation you desire.  

Similarly, the results of the `ROUND()` function can sometimes display oddly due to details of the data source. To control how the results appear, [set the number format](https://help.tableau.com/current/pro/desktop/en-us/formatting_specific_numbers.htm) to specify the number of decimal points.