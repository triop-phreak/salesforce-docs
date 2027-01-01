---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a61efa70bcdb9f81f6d33605a42429bc3da4c43bb6d8405aa89f1368e2fd4f3
title: "Formula Transformation: Create a Calculated Column Based on an Expression"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_recipe_transformation_formula.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_formula.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd419cb6d1c20607a8a4bb50a746e97653c31a1ac4089ce1486acb95e21ad6ab
description: In CRM Analytics, create a column in a Data Prep recipe that displays values based on a formula calculation. The calculation can include input from other fields in the same row or across rows. For example, you can create a Profit column based on input from Revenue and Cost columns. Enter formulas in EA-SQL format. EA-SQL is a collection of standard and custom functions for numeric, string, and date data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Formula Transformation: Create a Calculated Column Based on an Expression

In CRM Analytics, create a column in a Data Prep recipe that displays values based on a formula calculation. The calculation can include input from other fields in the same row or across rows. For example, you can create a Profit column based on input from Revenue and Cost columns. Enter formulas in EA-SQL format. EA-SQL is a collection of standard and custom functions for numeric, string, and date data.

### Required Editions

## Formula Transformation: Create a Calculated Column Based on an Expression

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124356e39">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e39 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e39 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. In a Transform node of a Data Prep recipe, select a column in the Preview tab.
2. To create the formula for the calculated column, select the Formula button (![Formula button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_transformation_formula.png)) in the Transform toolbar and select **Custom Formula**.
    
    ![The Data Prep recipe editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_formula_editor.png)
3. In the formula editor, enter the formula and add parameters using the correct syntax.
    
    As you type in the formula editor, functions and columns matching the name appear for you to select to add to the formula.
    
    ![Start typing in the formula editor to see matching fields and functions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_formula_suggest.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The best practice is to use double quotes around all column names. For a value that is a string literal, use single quotes. .
    
    Double quotes are required when referencing dataset columns that share a name with reserved keywords.
    
    To get help, check out all functions and columns in the Functions and Columns tabs. To add one to the formula, select it and click **+**.
    
    Functions are listed in the Functions tab by category: Window Functions, String Functions, Numeric Functions, Date/Time Functions, and Additional Functions. To view the window functions, enable **Multiple row formula**.
4. For formulas with window functions, specify the column used to partition the rows in **Partition By**, column used to sort the data in **Order By**, and sort direction in **Sort Direction**.
    
    For example, set Partition By to Opportunity Name, Order By to Last Modified Date, and Sort Direction to Ascending. Based on these settings, the transformation combines all records into partitions (think buckets) based on the same opportunity name. It then sorts the records in each partition in ascending order based on the last modified date.
5. Identify each column in the formula by its API name. Type in the API name or select the column from the **Columns** tab.
    
    ![Select a function to view guidance about it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_formula_columns.png)
6. In **Output Type**, select whether the calculated column’s data is text, numeric, date, or datetime.
7. Based on the output type, you can set these attributes. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:17.064846416382252%">
              <col style="width:82.93515358361775%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124356e140">Attribute</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124356e142">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e140 ">Precision</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e142 ">
                  <p style="margin-bottom:0;">The maximum number of digits in a numeric (measure) column. Includes all
                    numbers to the left and to the right of the decimal point (but excludes the
                    decimal point character). Enter an integer from 1 through 18, inclusive. If a
                    numeric value exceeds the specified precision, the value is set to 0 or null,
                    depending on whether null measure handling is enabled. For example, if
                    precision is set to 5 and null measure handling is enabled, the numeric value
                    123456.78 is replaced with null.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e140 ">Scale</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e142 ">
                  <p style="margin-bottom:0;">The number of digits to the right of the decimal point in a numeric column.
                    Enter an integer from 0 through 17, inclusive. The scale must be less than the
                    precision. For example, if the numeric value is 123456.789 and you set the
                    scale to 2, the number appears as 123456.78. </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e140 ">Length</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e142 ">
                  <p style="margin-bottom:0;">The maximum number of characters in a text (dimension) column. Enter an
                    integer from 1 through 32000, inclusive. The default length is 255
                    characters.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e140 ">Date Format</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124356e142 ">
                  <p style="margin-bottom:0;">The date format of a date column.</p>
                </td>
              </tr>
            </tbody>
          </table>
8. In **Default Value**, choose the value to show if your expression returns no results.
9. If needed, you can change the label of the calculated column.
10. To add the formula as a step in the Transform node, click **Apply**.
    
    The calculated column appears in the recipe preview.
11. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_collapse.png)).
12. Save the recipe.

You can bucket a formula column or reference it in later formulas defined in the recipe. Common functions have their own buttons in the Transform toolbar that automatically fill in the formula with the column and predefined syntax. The toolbar shows appropriate functions based on the type and number of selected columns. To use one, click the function button in the Transform toolbar (1). The formula is started for you (2), using the column and function you selected.

![The Transformation toolbar shows all applicable transformations for the selected column type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_transformation_ceiling.png)

- **[Date Functions for Formulas](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_datefunctions.htm&release=264.0.0&type=5)**  
    In CRM Analytics, use date functions to adjust or calculate values from dates in your recipe. For example, you can add time, find time until, and extract a day of the week from date fields. The arguments for date functions are date columns.
- **[Numeric Operators and Functions for Formulas](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_numericfunctions.htm&release=264.0.0&type=5)**  
    In CRM Analytics, use numeric functions to calculate values from numbers in your recipe. For example, you can round, truncate, and determine the absolute value of a number. The arguments for numeric functions can be number values or columns.
- **[String Functions for Formulas](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_stringfunctions.htm&release=264.0.0&type=5)**  
    In CRM Analytics, use string functions to create values based on other strings. For example, you can change the casing of text strings, concatenate values from multiple columns, and replace values. The arguments for string functions must be text strings or fields.
- **[Window Functions for Formulas](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_windowfunctions.htm&release=264.0.0&type=5)**  
    In CRM Analytics, use window functions in a Data Prep recipe to perform calculations across rows. For each row of input data, perform a calculation on a selection—or window—of related rows. Unlike aggregation that groups rows, window functions return a result for each row. For example, you can calculate the changes to the opportunity amount throughout the stages of each opportunity to see if you can hit your sales target.
- **[Multivalue Functions for Formulas](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_multivaluefunctions.htm&release=264.0.0&type=5)**  
    In CRM Analytics, use multivalue functions with your multivalue data. For example, look for a specific value, count how many values there are, create a new multivalue by combining other text, convert a multivalue to a string, or split a string and return a multivalue. The arguments for multivalue functions must be text strings or fields.
- **[Additional Functions for Formulas](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_additionalfunctions.htm&release=264.0.0&type=5)**  
    In CRM Analytics, these versatile functions can be used with the data types text, number, date\_only, and datetime to build logic into your formulas.
- **[Upgrade or Edit Formulas for Converted Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_simple_formula.htm&release=264.0.0&type=5)**  
    You see a different formula editor if your recipe was converted from Data Prep Classic to Data Prep and your formulas couldn’t automatically upgrade. You’re still able to edit and use these formulas, but to get the most formula options through EA-SQL and best experience, recreate the formula in the Data Prep recipe editor.