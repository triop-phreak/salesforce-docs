---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57f8501f9d2294f31e31453fcd628e25743752dd466966e473e0812dee000cd5
title: Dimensions and Measures, Blue and Green
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf43e9ad0c73fd0480a6cc2ce9ca657d4bc2d750338a0466e7c2fefba28ea3a2
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Skip to main content](#main-content)

# Dimensions and Measures, Blue and Green

Tableau identifies each field as a dimension or measure in the Data pane, depending on the type of data the field contains. You use these fields to build your analysis.

For related resources and videos, see [Dimension and Measures vs. Continuous and Discrete Variables](https://www.tableau.com/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089).

## About data field roles and types

Data fields are made from the columns in your data source. Each field is automatically assigned a data type such as integer, string, or date, and a role: a discrete dimension or continuous measure (or less commonly, a continuous dimension or discrete measure).

- _Dimensions_ group or segment the data. Dimensions typically contain qualitative values (such as names, dates, or geographical data). You can use dimensions to categorize your data. Dimensions affect the level of detail in the view.
- _Measures_ are aggregated. Measures typically contain numeric, quantitative values that you can measure. When you drag a measure into the view, Tableau applies an aggregation on the field.
    - To learn more about aggregation, see [List of Predefined Aggregations in Tableau](https://help.tableau.com/current/pro/desktop/en-us/calculations_aggregation.htm#AggFuncs) and [Aggregate Functions in Tableau](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_aggregate_create.htm).

### Blue versus green fields

Tableau represents data differently in the view depending on whether the field is discrete or continuous). _Continuous_ and _discrete_ are mathematical terms.

- _Continuous_ means "forming an unbroken whole, without interruption." These fields are colored green. When a continuous field is put on the Rows or Columns shelf, an axis is created in the view.
- _Discrete_ means "individually separate and distinct." These fields are colored blue. When a discrete field is put on the Rows or Columns shelf, a header is created in the view.

### Possible types of fields in Tableau

This table shows examples of what the four different types of fields look like in the view. To learn more about the difference between these field types, watch the [Dimensions and Measures vs. Discrete and Continuous](https://www.tableau.com/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) training video (3 mins).

<table class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Discrete Dimensions</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/discrete_dim.png" alt="A blue button labeled &quot;Product Name&quot;">
                                
                            </td>
                        </tr>
                        <tr>
                            <td>Continuous Dimensions*</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/continuous_dim.png" alt="A green continuous dimension pill.">
                                
                            </td>
                        </tr>
                        <tr>
                            <td>Discrete Measures</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/discrete_meas.png" alt="A blue button labeled &quot;SUM(Profit)&quot;">
                                
                            </td>
                        </tr>
                        <tr>
                            <td>Continuous Measures</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/continuous_meas.png" alt="A green continuous measure pill.">
                                
                            </td>
                        </tr>
                    </tbody>
                </table>

\*Dimensions with a data type of String or Boolean can't be continuous. Dates are the most common continuous dimension.

### Recognize a measure

A visual cue when a field is a measure is that the instance of the field in the view (the "pill") is aggregated with a function. The aggregation is indicated before the field name, such as `AVG([Age])`.

But there are exceptions:

- Dates usually have granularity indicators, such as "week" in `WEEK([Order Date])` even when they're dimensions.
- Dimensions can sometimes be aggregated with specific aggregations such as CNT or ATTR, which effectively turns them into measures.
- Table calculations are measures. They show a delta icon and may or may not have an aggregation: ![](/tableau/current/en-us/pro/desktop/en-us/Img/field_tablecalc.png "A green field indicator with a triangle icon")
- If the entire view is disaggregated, then by definition the fields are all dimensions. For details, see [How to Disaggregate Data](https://help.tableau.com/current/pro/desktop/en-us/calculations_aggregation.htm#DisAggData).
- If you're using a multidimensional data source, fields are aggregated in the data source and the aggregation isn't shown on the pill.
    - With a cube (multidimensional) data source, the options for changing data roles are limited. In Tableau Desktop, cubes are supported only on Windows. You can change some measures from continuous to discrete, but in general, you can't change data roles for fields in cube data sources. For related details, see [Cube Data Sources](https://help.tableau.com/current/pro/desktop/en-us/cubes.htm).

> [!TIP]
> 
>  You can set the default aggregation and other properties and settings for fields. For details on customizing the fields in the Data pane, see: [Organize and Customize Fields in the Data Pane](https://help.tableau.com/current/pro/desktop/en-us/datafields_dwfeatures.htm), [Edit Default Settings for Fields](https://help.tableau.com/current/pro/desktop/en-us/datafields_fieldproperties.htm) and [Work with Data Fields in the Data Pane](https://help.tableau.com/current/pro/desktop/en-us/datafields_understanddatawindow.htm).

## Examples of continuous and discrete fields used in a view

For details on converting fields between continuous and discrete, see [Convert Fields between Discrete and Continuous](https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles_convertdisctocont.htm).

In the example on the left, because the Quantity field is **Continuous**, it creates a horizontal axis along the bottom of the view. The green field and the axis help you to see that it's a continuous field.

In the example on the right, the **Quantity** field is Discrete. It creates a horizontal headers instead of an axis. The blue field and the horizontal headers help you to see that it's discrete.

<table class="table--plain">
                    <colgroup><col style="width: 417px;">
                    <col style="width: 12px;">
                    <col style="width: 420px;">
                    </colgroup><tbody>
                        <tr>
                            <td style="text-align: center;"><b>Continuous</b> Quantity field</td>
                            <td style="text-align: center;">&nbsp;</td>
                            <td style="text-align: center;"><b>Discrete</b> Quantity field</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/cont_disct_1.png" alt="A line chart of  sales versus quantity.">
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/cont_disct_2.png" alt="A bar chart of  sales by volume.">
                            </td>
                        </tr>
                    </tbody>
                </table>

In both examples, the **Sales** field is set to **Continuous**. It creates a vertical axis because it's continuous and on the Rows shelf. If it was on the Columns shelf the axis would be horizontal. The SUM aggregation indicates that it's a measure.

The absence of an aggregation function in the **Quantity** field name indicates that it's a dimension.

## Dimension fields in the view

Often, fields from the Dimension area are discrete when you add them to a view, with a blue background. Date dimensions and numeric dimensions can be discrete or continuous, and all measures can be discrete or continuous.

When you drag a discrete dimension field to Rows or Columns, Tableau creates column or row headers.

![Category dimension with column headers for Furniture, Office Supplies, and Technology](/tableau/current/en-us/pro/desktop/en-us/Img/dim_meas1.png)

After you drag a dimension to Rows or Columns, you can change the field to a measure. Click the field and choose Measure then select an aggregation. Now the view contains a continuous axis instead of column or row headers, and the field is green:

![A horizontal bar chart displaying the continuous axis for a count of three categories](/tableau/current/en-us/pro/desktop/en-us/Img/dim_meas2.png)

Date dimensions can be discrete or continuous. Dimensions containing strings or Boolean values can't be continuous.

Tableau doesn't aggregate dimensions. For a discussion of the different types of aggregation Tableau can perform, see [List of Predefined Aggregations in Tableau](https://help.tableau.com/current/pro/desktop/en-us/calculations_aggregation.htm#AggFuncs).

In Tableau queries, dimensions in the view are expressed in SQL as "Group By" clauses.

## How dimensions affect the level of detail in the view

The level of detail in a view refers to how granular the data is given the dimension and measure data in the view.

As you add dimensions to Rows or Columns, the number of marks in the view may increase.

To understand why adding dimensions increases the number of marks in the view, do the following:

1. Drag Segment to Columns.
    
    The status bar at the bottom of the Tableau window shows you that there are now three marks in the view:
    
    ![The data source tab showing 3 marks and a table of 1 row by 3 columns.](/tableau/current/en-us/pro/desktop/en-us/Img/add_dims1.png)
    
    Those marks contain placeholder text, `Abc`, because you're only building the view's structure at this point.
2. Drag Region to Columns.
    
    Now there are 12 marks. Three values in Segment multiplied by four values in Region is 12.
3. Drag \[Ship Date\] to Rows.
    
    The total is now 57 marks (three segments by four regions by five years is 60, but three possible combinations have no data).
    
    We could continue adding dimensions to Rows and Columns to see the number of total marks continues to increase. Encoding a dimension by a property on the Marks card (such as Color or Size) increases the number of marks without adding headers. This use of dimensions to determine the breakdown of marks is known as setting the _level of detail_.
    
    Adding a dimension to any of the following locations in Tableau affects the level of detail:
    
    ![Shelves and viz sections related to LOD expressions are highlighted in an empty Tableau dashboard. Highlighted areas are pages, columns, rows, sheet area, and the following marks in the marks card: color, size, label, detail, and path.](/tableau/current/en-us/pro/desktop/en-us/Img/calculations_lod_shelves.png)
4. The view now contains 57 separate instances of `Abc`—the view is all structure and no content. Drag Sales to Text to see the values. The view can now be considered complete:
    
    ![A Tableau worksheet with a text table of Sum of Sales by Segment and Region year over year.](/tableau/current/en-us/pro/desktop/en-us/Img/add_dims2.png)

### Notes

- Sometimes, adding a measure to the view can increase the number of marks in the view. For example, with Sales on Rows, the number of marks is 57. But if Profitis also put on Rows, the number of marks increases to 114. But this isn't the same as changing the view's level of detail.
- The number of marks in the view isn't always the same as multiplying the number of members of each dimension. There are multiple reasons why the number of marks could be lower. To force a mark to show for every possible combination you can Show Missing Values. For more information about how to show missing values, see [Show or Hide Missing Values or Empty Rows and Columns](https://help.tableau.com/current/pro/desktop/en-us/missing_values.htm).
    
    ![Context menu for an axis with options to keep only, exclude, hide, drill down, format, rotate label, show header, and show missing values.](/tableau/current/en-us/pro/desktop/en-us/Img/add_dims3.png)

## Measure fields in the view

When you drag a measure to the view, it's aggregated by default. The type of aggregation varies depending on the type of view. Always check the aggregation and change it if necessary. For details, see "Change the default aggregation" in [Edit Default Settings for Fields](https://help.tableau.com/current/pro/desktop/en-us/datafields_fieldproperties.htm). For more details about aggregation, see [Data Aggregation in Tableau](https://help.tableau.com/current/pro/desktop/en-us/calculations_aggregation.htm).

When you drag a continuous field from the Data pane to Rows or Columns, Tableau creates a continuous axis for that field.

![A horizontal bar chart displaying sales by the categories of Furniture, Office Supplies, and Technology](/tableau/current/en-us/pro/desktop/en-us/Img/dim_meas3.png)

If you click the field and change it to Discrete, the values become column headers.

![Table of discrete sales data by category](/tableau/current/en-us/pro/desktop/en-us/Img/dim_meas4.png)

Tableau continues to aggregate values for the field. Even though the field is now discrete, it's still a measure, and Tableau aggregates measures by default.

In cases where Tableau has misclassified a field as a dimension or a measure, you can convert it and change its role. If a measure isn't supposed to be aggregated (such as numeric IDs), convert the field to a dimension.

For related details, see [Convert a Measure to a Dimension](https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles_convertdimtomeas.htm).

For details on converting fields between continuous and discrete, see [Convert Fields between Discrete and Continuous](https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles_convertdisctocont.htm).

## How continuous and discrete fields change the view

_Continuous_ and _discrete_ are mathematical terms. Continuous means "forming an unbroken whole, without interruption"; discrete means "individually separate and distinct."

Fields can be either continuous or discrete. When you drag a green field to Columns or Rows, the values are continuous and Tableau creates an axis. When you drag a blue field to Columns or Rows, the values are discrete and Tableau creates column or row headers.

### Continuous fields produce axes

If a field has values that are numbers that can be added, averaged, or otherwise aggregated, it's added as a measure field in the Data pane when you first connect to a data source. Tableau is assuming that the values are continuous.

Tableau shows an axis when you drag a continuous field to Rows or Columns. An axis is a measuring line that shows values between a minimum and a maximum. Rulers and analog thermometers are examples of physical objects that have an axis in this sense.

While there are value labels on a continuous axis (0, 0.5, ... 3.0 in the following image), the data marks don't have to align with these tick marks. For example, in this image, the blue bar extends to 6.940 on the horizontal axis, not 7.0 exactly.

![A bar chart depicting the average IMDb ratings](/tableau/current/en-us/pro/desktop/en-us/Img/dim_meas5.png)

The number of potential values for continuous fields is impossible to anticipate. For example, if you have a field named Ratings and the initial values are 1, 3, 3.5, 3.6, and 4, that's five distinct values. But if you bring Ratings to Rows, the aggregated value is a sixth value (3.02) that didn't exist until you added the field to the view. And if you then applied a filter that eliminated two of the initial values, the average changes to a different value. And then if you changed the aggregation, ... You get the idea. The number of potential values is, if not infinite, then immense.

The fact that a field contains numbers doesn't automatically indicate that those values are continuous. Postal codes are the classic example: though they're often composed entirely of numbers, they're actually string values that shouldn't be added or averaged. If Tableau assigns such a field as a measure to the Data pane, drag it to a dimensions area to change it to a dimension.

### Discrete fields create headers

If a field contains values that aren't numbers, it's identified as a dimension in the Data pane. Tableau treats the values as discrete.

Tableau creates headers when you drag a discrete field to Columns or Rows. The individual values for a discrete field become the row or column headings.

### Discrete versus continuous fields on filters

- When you drop a discrete dimension field on the Filters shelf, Tableau prompts you to choose which members of the discrete field to include in the view.
    
    ![The General tab on the Filter settings dialog.](/tableau/current/en-us/pro/desktop/en-us/Img/cont_disct4.png)
- When you drop a Date field on Filters, the result can be a discrete filter or a continuous filter. For more information, see [Filter dates](https://help.tableau.com/current/pro/desktop/en-us/filtering.htm#FilterDates) .
- When you drop a continuous measure on Filters, Tableau first prompts you to choose an aggregation for the filter.
- When you drop a continuous dimension on Filters (other than a Date), Tableau prompts you to specify how to filter the continuous range of values.

For more on filtering various types of fields, see [Drag dimensions, measures, and date fields to the Filters shelf](https://help.tableau.com/current/pro/desktop/en-us/filtering.htm#Drag) .

### Discrete versus continuous fields on color

When you drop a discrete field on Color in the Marks card, Tableau uses a categorical palette with color assigned to each value of the field.

When you drop a continuous field on Color, Tableau uses a quantitative legend with a continuous range of colors.

For more information about color palettes, see [Color Palettes and Effects](https://help.tableau.com/current/pro/desktop/en-us/viewparts_marks_markproperties_color.htm).