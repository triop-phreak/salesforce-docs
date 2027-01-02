---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b368636d959d38ba90fb32647b8cfb547d5460f1c4c1f3e7ff888187e50e55c8
title: Calculate Values Across Multiple Rows
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/en-gb/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ca878a620d2927a64b1cd75c919c93163359dfa9d85614f095d00bf5f011e89
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[Skip to main content](#main-content)

# Calculate Values Across Multiple Rows

**Note**: Starting in version 2020.4.1, you can create and edit flows in Tableau Server and Tableau Cloud. The content in this topic applies to all platforms, unless noted. For more information about authoring flows on the web, see **Tableau Prep on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-gb/prep_web_auth.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-gb/prep_web_auth.htm) help.

Multi-row calculations let you compute values between multiple rows of data in your flow. While similar to table calculations in Tableau, multi-row calculations apply to your entire data set when you run your flow. You can also build on the results using other types of calculations.

**Note**: When creating a calculated field, don't use the reserved name ‘Number of Records’. Using this reserved name will result in a permission-related error.

In Tableau, table calculations only apply to values in your visualisation. While you can build on the result, you must use another table calculation to do so. For more information about using table calculations in Tableau, see [Transform Values with Table Calculations](https://help.tableau.com/current/pro/desktop/en-gb/calculations_tablecalculations.htm) in the Tableau help.

Performing table calculations during data preparation can provide greater flexibility when analysing data in Tableau. You can easily reuse the calculation when building your view and the underlying calculation isn't impacted by filtering. Workbook load times for large data sets can be faster as the table calculation isn't recalculated after the query runs.

Tableau Prep currently supports the following multi-row calculations:

- Difference from: Computes the difference between the current row value and another value.
- Percent difference from: Computes the difference between the current row value and another value as a percentage.
- Moving calculations: Returns the sum or average of a numeric field within a flexible set of rows.
- Fill Down calculations: Computes and fills in missing data from the rows above.
- Running calculations: Computes the sum or average of values in a column.

Use the visual calculation editor to quickly generate the calculation, or write your own custom calculation in the calculation editor.

## Calculate Difference From

_Supported in Tableau Prep Builder 2023.2 and later and on the web in Tableau Cloud. Also supported in Tableau Server 2023.3 and later._

A Difference From calculation computes the difference between the current value and a value N rows before or after the current row.

#### Visual calculation editor

Select fields from a list and Tableau Prep builds the calculation for you as you make your selections. A preview of the new field results is shown in the left pane and you can review the calculation results in the far right of the pane.

1. In a profile card or results pane, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Difference From.
    
    ![In a flow step on a Profile card, the Create Calculated Field sub menu with the Difference From menu item highlighted.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_menu2.png)
2. In the Group by section, select the fields with rows that you want to include in the calculation. This partitions your table when performing the calculation. To apply the calculation to all rows in the table, accept the default value Full table.
    
    After you select your first field, click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Group by fields to your partition. To reorder or remove fields, right-click or Ctrl-click (MacOS) and select an action from the menu.
    
    ![The reorder menu in the Difference From dialog used to change the order of selected fields.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_reorder_menu.png)
3. In the Order by section, select the fields that you want to use as the sort order. This field is used to specify how the `LOOKUP` function orders the rows in your table.
    
    If the field where you selected the Create Calculated Field >Difference From menu option is a date or time field, then this field is added by default, but you can change it.
    
    Click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Order by fields to your calculation. Click the sort icon ![The Sort icon. Changes the Order by field order from ascending (ASC) to descending (DESC).](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_sort.png) to change the order from ascending (ASC) to descending (DESC). You can also right-click or Ctrl-click (MacOS) and select an action from the menu to reorder or remove fields.
4. In the Compute using section, select the field with the values that you want to use to calculate your results.
5. In the Difference From section, select the rows to use to calculate the difference. For example select Previous Value, 2 to calculate the difference between the current value and a value 2 rows before that value. Annotations highlight the rows used to perform the calculation.
    
    By default, the calculation preview will show you the first non-null row. However, you can click on any row in the results table and see an updated preview of the selected value.
    
    ![The Difference From dialog showing a preview of the calculation results.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from.png)
    
    If the calculation can't be performed with the current settings, the annotation Not enough values is shown. To resolve this issue, either select a different current value or change the configuration in the Difference From section.
    
    ![The Difference From dialog showing a tooltip "Not enough values" when there are not enough values available to calculate the difference between rows.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_no_values.png)
6. In the left pane, double-click in the field header and enter a name for your calculation.
7. Click Done to add your new calculated field. In the Changes pane, you can see the calculation that Tableau Prep generated. Click Edit to open the visual calculation editor to make any changes.
    
    ![The Changes pane in a flow showing the formula for a Difference From calcuation generated by Tableau Prep.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_changes_pane.png)

#### Calculation editor

If you want to write your own calculation to calculate the difference between two values, use the `LOOKUP` function in the Calculation editor.

1. In the Profile pane toolbar, click Create Calculated Field, or in a profile card or data grid, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
    
    ![In a flow step on a Profile card, the Create Calculated Field sub menu with the Custom Calculation menu item highlighted.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_custom.png)
2. In the Calculation editor, enter the expression. For example, to find the difference between current sales and the previous day's sales by region, create a calculation like the one shown below.
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![The Calculation Editor showing the syntax to calculate the difference in daily sales between regions.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_syntax.png)
3. Enter a name for your calculation, and click Save.

## Calculate Percent Difference From

_Supported in Tableau Prep Builder 2023.2 and later and on the web in Tableau Cloud. Also supported in Tableau Server 2023.3 and later._

A Percent Difference From calculation computes the difference between the current value and a value N rows before or after the current row as a percentage. For example `Value1-Value2/Value2`.

#### Visual Calculation editor

Select fields from a list and Tableau Prep builds the calculation for you as you make your selections. A preview of the new field results is shown in the left pane and you can review the calculation results in the far right of the pane.

1. In a profile card or results pane, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Percent Difference From.
    
    ![In a flow step on a Profile card, the Create Calculated Field sub menu with the Percent Difference From menu item highlighted.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_pct_diff_from_menu.png)
2. In the Group by section, select the fields with rows that you want to include in the calculation. This partitions your table when performing the calculation. To apply the calculation to all rows in the table, accept the default value Full table.
    
    After you select your first field, click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Group by fields to your partition. To reorder or remove fields, right-click or Ctrl-click (MacOS) and select an action from the menu.
    
    ![The reorder menu in the Difference From dialog used to change the order of selected fields.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_reorder_menu.png)
3. In the Order by section, select the fields that you want to use as the sort order. This field is used to specify how the `LOOKUP` function orders the rows in your table.
    
    If the field where you selected the Create Calculated Field > Percent Difference From menu option is a date or time field, then this field is added by default, but you can change it.
    
    Click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Order by fields to your calculation. Click the sort icon ![The Sort icon. Changes the Order by field order from ascending (ASC) to descending (DESC).](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_sort.png) to change the order from ascending (ASC) to descending (DESC). You can also right-click or Ctrl-click (MacOS) and select an action from the menu to reorder or remove fields.
4. In the Compute using section, select the field with the values that you want to use to calculate your results.
5. In the Percent Difference From section, select the rows to use to calculate your result. For example select Previous Value, 2 to calculate the percent difference between the current value and a value 2 rows before that value. Annotations highlight the rows used to perform the calculation.
    
    By default, the calculation preview will show you the first non-null row. However, you can click on any row in the results table and see an updated preview of the selected value.
    
    ![The Percent Difference From dialog showing a preview of the results of the percent difference calculation between two rows.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    If the calculation can't be performed with the current settings, you will see the annotation Not enough values. To resolve this, either select a different current value or change the configuration in the Percent Difference From section.
    
    ![The Percent Difference From dialog showing a tooltip "Not enough values" when there are not enough values available to calculate the percent difference.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_pct_diff_from_no_values.png)
6. In the left pane, double-click in the field header and enter a name for your calculation.
7. Click Done to add your new calculated field. In the Changes pane, you can see the calculation that Tableau Prep generated. Click Edit to open the visual calculation editor to make any changes.
    
    ![The Changes pane showing the formula generated by Tableau Prep for calculating the percent difference from a previous period for Sales data.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_pct_diff_from_changes_pane.png)

#### Calculation editor

If you want to write your own calculation to calculate the percent difference between two values, use the `LOOKUP` function in the Calculation editor.

1. In the Profile pane toolbar, click Create Calculated Field, or in a profile card or data grid, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
    
    ![In a flow step on a Profile card, the Create Calculated Field sub menu with the Custom Calculation menu item highlighted.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_custom.png)
2. In the Calculation editor, enter the expression. For example, to find the percent difference between current sales and previous days sales by region, create a calculation like the one shown below.
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![The Calculation Editor showing the calculation syntax to find the percent difference between current sales and previous days sales by region.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_pct_diff_from_syntax.png)
3. Enter a name for your calculation, and click Save.

## Calculate Moving Average or Sum

_Supported in Tableau Prep Builder 2023.2 and later and on the web in Tableau Cloud. Also supported in Tableau Server 2023.3 and later._

Create a moving calculation to better understand trends in your data and reduce overall fluctuations. In Tableau Prep you can calculate a moving average or sum across a specified number of values before or after the current value. For example tracking the three month moving average of sales per region.

#### Visual Calculation editor

Select fields from a list and Tableau Prep builds the calculation for you as you make your selections. A preview of the new field results is shown in the left pane and you can review the calculation results in the far right of the pane.

1. In a profile card or results pane, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Moving Calculation.
    
    ![In a flow step on a Profile card, the Create Calculated Field sub menu with the Moving Calculation menu item highlighted.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_moving_avg_menu.png)
2. In the Group by section, select the fields with rows that you want to include in the calculation. This partitions your table when performing the calculation. To apply the calculation to all rows in the table, accept the default value Full table
    
    After you select your first field, click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Group by fields to your calculation. To reorder or remove fields, right-click or Ctrl-click (MacOS) and select an action from the menu.
    
    ![The reorder menu in the Difference From dialog used to change the order of selected fields.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_reorder_menu.png)
3. In the Order by section, select the fields that you want to use as the sort order. This field is used to specify how the `LOOKUP` function orders the rows in your table.
    
    If the field where you selected the Create Calculated Field > Moving Calculation menu option is a date or time field, then this field is added by default, but you can change it.
    
    Click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Order by fields to your calculation. Click the sort icon ![The Sort icon. Changes the Order by field order from ascending (ASC) to descending (DESC).](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_sort.png) to change the order from ascending (ASC) to descending (DESC). You can also right-click or Ctrl-click (MacOS) and select an action from the menu to reorder or remove fields.
4. In the Compute using section, select the field with the values that you want to use to calculate your results.
5. In the Results section, select the aggregation you want to perform (sum or average), the number of rows to include in the calculation, and whether to include the current row or exclude it.
    
    To change the results setting, click the drop-down in the Values field. For example, to calculate the moving average of sales across the current month and the previous 2 months, set the Previous values to 2 and close the dialog.
    
    ![The Moving Calculation dialog showing the settings menu where you can adjust the number of values used in the calculation.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_moving_avg_settings.png)
6. By default, the calculation preview shows you the first non-null row. However, you can click on any row in the results table and see an updated preview of the selected value. Annotations highlight the rows used to perform the calculation.
    
    ![The Moving Calculation dialog showing a preview of the results for a three-month moving average of sales data.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_moving_avg.png)
    
    If the calculation can't be performed with the current settings, you will see the annotation Not enough values. To resolve this, click the drop-down in the Values field to change the configuration in the Results Settings.
    
    ![The Moving Calculation dialog showing a tooltip "Not enough values" when there are not enough values available to calculate the moving average.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_moving_avg_no_values.png)
7. In the left pane, double-click in the field header and enter a name for your calculation.
8. Click Done to add your new calculated field. In the Changes pane, you can see the calculation that Tableau Prep generated. Click Edit to open the visual calculation editor to make any changes.
    
    ![The Changes pane showing the formula for a three-month moving average that Tableau Prep generated.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_moving_avg_changes_pane.png)

#### Calculation editor

If you want to write your own calculation to calculate the moving average or sum, use the `LOOKUP` function in the Calculation editor.

1. In the Profile pane toolbar, click Create Calculated Field, or in a profile card or data grid, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
    
    ![In a flow step on a Profile card, the Create Calculated Field sub menu with the Custom Calculation menu item highlighted.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_custom.png)
2. In the Calculation editor, enter the expression. For example, to find the three month moving average of sales per region, create a calculation like the one shown below.
    
    **Note**: This example assumes that the data set is at the correct level of detail, one row for each month. If your data set is not at the correct level of detail, consider using an aggregation step to change this before applying the calculation.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![The Calculation Editor showing the calculation syntax to find the three-month moving average of sales per region.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_moving_avg_syntax.png)
3. Enter a name for your calculation, and click Save.

## Get Previous Value

_Supported in Tableau Prep Builder 2023.2 and later and on the web in Tableau Cloud. Also supported in Tableau Server 2023.3 and later._

If you need to create a field with the value from a previous row, you can create a custom calculation using the `LOOKUP` function.

1. In the Profile pane toolbar, click Create Calculated Field, or in a profile card or data grid, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
    
    ![In a flow step on a Profile card, the Create Calculated Field sub menu with the Custom Calculation menu item highlighted.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_custom.png)
2. In the Calculation editor, enter the expression. For example, to find the previous sales value by order date, create a calculation like the one shown below.
    
    **Note**: This example assumes that the data set is at the correct level of detail, one row for each day. If your data set is not at the correct level of detail, consider using an aggregation step to change this before applying the calculation.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![The Calculation Editor showing the calculation syntax to find the previous sales value by order date using the LOOKUP expression.](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_LOOKUP.png)
3. Enter a name for your calculation, and click Save.

## Fill Down Calculation

_Supported in Tableau Prep Builder 2023.3 and later, Tableau Server 2023.3 and later, and on the web in Tableau Cloud._

A Fill Down calculation computes and fills in missing data so that null values are replaced with the values from the rows above, allowing for the data to be easily visualised. The example below shows the results of a fill down calculation by replacing the null values from the Student field with values based on the rows above.

![Two tables display student grades, the second table groups common students.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_int.png)

#### Prep Visual calculation editor

1. In a profile card or results pane, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu, and select Create Calculated Field > Fill Down.

![The Create Calculated Field, Fill Down menu option.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_create.png)

3. In the Group by section, you can select fields to partition the data when performing the calculation. If you don't want your data to be partitioned, accept the default value of Full table.

After you select your first field, you can add additional Group by fields to your partition by clicking the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon. To reorder or remove fields, right-click or Ctrl-click (MacOS) and select an action from the menu.

![The right-click menu to reorder or remove fields.](/tableau/current/en-gb/prep/en-gb/Img/prep_filldown_reorder_menu.png)

6. In the Order by section, select one or more fields that you want to use for the sort order. This field is used to specify the order of rows in a table.

You can also add a source row number in the input step of text, CSV or Excel files to sort the data in the data source order.

8. Click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Order by fields to your calculation. You must choose at least one field. Click the sort icon ![The Sort icon. Changes the Order by field order from ascending (ASC) to descending (DESC).](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_sort.png) to change the order from ascending (ASC) to descending (DESC). You can also right-click or Ctrl-click (MacOS) and select an action from the menu to reorder or remove fields.
9. In the Compute using section, select the field with the values that you want to fill down. The Results field shows the filled down values in bold.
    
    ![The Visual Calculation editor showing the results of the fill down calculation.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_results.png)
10. In the left pane, double-click in the field header and enter a name for your calculation.
11. Click Done to add your new calculated field. In the Changes pane, you can see the calculation that Tableau Prep generated. Click Edit to open the visual calculation editor to make any changes.

![The Changes pane showing the Fill Down calculation syntax.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_syntaxCalc.png)

#### Calculation editor

1. In the Profile pane toolbar, click Create Calculated Field, or in a profile card or data grid, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
2. In the Calculation editor, enter the expression.
3. Enter a name for your calculation, and click Save.

#### Examples

Fill down example with a partition: Based on the following data, you can fill down the missing values in the Sensor Category field using the `LAST_VALUE` function. In this example, _Sensor ID_ is used to partition the data, _Time Stamp_ is used to order the data, and _Sensor Category_ is used to compute the data.

![A table of sensor ID, time stamp, sensor category and observation is displayed.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_sensorId.png)

![The Calculation Editor dialog showing how to use the Last\_Value function to do a fill down calculation with a partition.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_lastValue.png)

The fill down results is highlighted in the calculation pane.

![A table of sensor data, including time stamp, sensor category and observation values with blank rows filled in.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_syntaxResults.png)

Fill down example without a partition: Based on the following data, you can fill down the missing values of the _Student_ field. The _Source Row Number_ field has been added in an input step and is used to order the data in the source order. _Student_ is used to compute the data.

![A table of students, their subjects and their corresponding grades.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_int1.png)

![The Calculation Editor dialog showing how to use the Last\_Value function to do a fill down calculation without a partition.](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_withoutPart.png)

The fill down results is highlighted in the calculation pane.

![The Fill Down results filling in the missing values of the Student field](/tableau/current/en-gb/prep/en-gb/Img/prep_fillDown_calcResults.png)

## Running Calculation

_Supported in Tableau Prep Builder 2023.3 and later, Tableau Server 2023.3 and later, and on the web in Tableau Cloud._

A Running Calculation computes the cumulative sum or average of a value and all previous values in the column. The example below shows the results of a running calculation for the sum of Sales over time.

![A Table with the Sum of Sales.](/tableau/current/en-gb/prep/en-gb/Img/prep_runnngSum_int1.png)

![A running calculation of Sum of Sales.](/tableau/current/en-gb/prep/en-gb/Img/prep_runningSum_int2.png)

#### Prep Visual calculation editor

1. In a profile card or results pane, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu, and select Create Calculated Field > Fill Down.

![Create a Running Calculation.](/tableau/current/en-gb/prep/en-gb/Img/prep_runningCalc_create.png)

3. In the Group by section, you can select fields to partition the data when performing the calculation. If you don't want your data to be partitioned, accept the default value of Full table.

After you select your first field, you can add additional Group by fields to your partition by clicking the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon. To reorder or remove fields, right-click or Ctrl-click (MacOS) and select an action from the menu.

![The right-click menu to reorder or remove fields.](/tableau/current/en-gb/prep/en-gb/Img/prep_filldown_reorder_menu.png)

6. In the Order by section, select one or more fields that you want to use for the sort order. This field is used to specify the order of rows in a table.

You can also add a source row number in the input step of text, CSV or Excel files to sort the data in the data source order.

8. Click the plus ![A button with a plus sign.](/tableau/current/en-gb/prep/en-gb/Img/prep_addicon.png) icon to add any additional Order by fields to your calculation. You must choose at least one field. Click the sort icon ![The Sort icon. Changes the Order by field order from ascending (ASC) to descending (DESC).](/tableau/current/en-gb/prep/en-gb/Img/prep_calc_diff_from_sort.png) to change the order from ascending (ASC) to descending (DESC). You can also right-click or Ctrl-click (MacOS) and select an action from the menu to reorder or remove fields.
9. In the Results section, select the aggregation you want to perform (SUM or AVG), for a running sum or a running average
10. Click the rows in the results table to see an updated preview of the selected value. Annotations highlight the rows used to perform the calculation..
    
    ![The sum of a running calculation of Sales.](/tableau/current/en-gb/prep/en-gb/Img/prep_runningCalc_sum.png)
11. In the left pane, double-click in the field header and enter a name for your calculation.
12. Click Done to add your new calculated field. In the Changes pane, you can see the calculation that Tableau Prep generated. Click Edit to open the visual calculation editor to make any changes.

![A running calculation editor displaying calculations.](/tableau/current/en-gb/prep/en-gb/Img/prep_runningCalc_syntax.png)

#### Calculation editor

1. In the Profile pane toolbar, click Create Calculated Field, or in a profile card or data grid, click the More options![The More Options menu represented by three dots.](/tableau/current/en-gb/prep/en-gb/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
2. In the Calculation editor, enter the expression. For example, based on the following data, you can calculate the total of _Sales_ over time using the `RUNNING_SUM` function. The data isn’t partitioned and is grouped using Full table. The _Order_ field is used to sort in chronological order, and _Sales_ is used to compute the data.
    
    ![A Table with the Sum of Sales.](/tableau/current/en-gb/prep/en-gb/Img/prep_runnngSum_int1.png)
    
    ![A calculation using a Running Sum.](/tableau/current/en-gb/prep/en-gb/Img/prep_runningCalc_withOutPart.png)
3. Enter a name for your calculation, and click Save.
    
    The running sum results are highlighted in the calculation pane.
    
    ![A running calculation of Sum of Sales.](/tableau/current/en-gb/prep/en-gb/Img/prep_runningCalc_sumOfSales.png)