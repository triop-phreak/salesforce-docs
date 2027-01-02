---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fc3d8e1a5b0bb96ef92f0c667a9b8d9a778ce14f78a032a57892395d40c86d4
title: Show or Hide Missing Values or Empty Rows and Columns
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fb9c3078844dfe4e05f6cadea2ef6bae17c74bcf58dddf95eb2909365d4937f
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Show or Hide Missing Values or Empty Rows and Columns

When you’re working with dates or numeric bins, Tableau only shows the values that are represented in your data. If your data does not contain the complete range of values, the missing values will not be shown.

Consider the following data set. It contains a column for **Month** and a column for **Size**. There are rows for January through May and September through December, with no data recorded for June, July, or August. If you create a line chart in Tableau, the missing months will not be shown. You can optionally show the missing months to make it clear that there was no data recorded during that time.

![](/tableau/current/en-us/public/desktop/en-us/Img/missing_values_0.png "a small data set with no rows at all for June, July, or August")

## Show missing values from a known range

Tableau can infer the missing months of June, July, and August from this example data set because there's a clearly defined possible domain, such as for dates or numeric bins. If your data contains Monday, Tuesday, Wednesday, Saturday, and Sunday, Tableau can fill in the missing values as Thursday and Friday. However, if your data set was a list of colors such as Teal, Green, Blue, and Yellow, Tableau can't infer the missing values because there's no definitive way to know what the rest of the values should be.

If you don't see the option for Show Missing Values, your data doesn't meet the requirement where Tableau can determine the missing values.

### Toggle missing values

By default, missing header values in a date range or numeric bins are not shown. The x-axis in this example goes from May to September.

![A line chart that displays sales data from January to December.](/tableau/current/en-us/public/desktop/en-us/Img/missing_values1.png)

You can display the missing header values to indicate incomplete data.

- Right-click (control-click on Mac) the date or bin headers and select Show Missing Values.

![A menu with the option to display missing values.](/tableau/current/en-us/public/desktop/en-us/Img/missing_values3.png)

The x-axis in this example updates to include headers for June, July, and August.

![A line chart that illustrates sales trends over a 12-month period, with missing values in the middle.](/tableau/current/en-us/public/desktop/en-us/Img/missing_values2.png)

To go back to the default behavior, you can turn Show Missing Values back off.

- Right-click (control-click on Mac) the date or bin headers and uncheck Show Missing Values.

## Null vs Missing

There's a difference between missing header values and null data. In the example of the missing months, June, July, and August are missing from the data set as entire rows. March is present as a row in the data, but the value for the Size column for March is empty. This is a null value.

![](/tableau/current/en-us/public/desktop/en-us/Img/missing_vs_null.png "a small data set with an empty cell for February and no rows at all for June, July, or August")

In a viz, there is a null indicator only for nulls, not for gaps due to missing header values.

![](/tableau/current/en-us/public/desktop/en-us/Img/missing_vs_null_2.png "A line chart with gaps due to a null and missing values")

You can replace null values with a calculated field using the ZN() function. ZN replaces nulls (but not missing header values) with zeros. Size for March is null, so `ZN(Size)` would put a zero for March. However, there are no rows at all for June, July, or August. ZN would not create rows or add zeros for those months as they are missing rather than null.

![](/tableau/current/en-us/public/desktop/en-us/Img/missing_vs_null_3.png "two bar charts with missing information for several months. One also has a null, the other has a 0")

See [Number Functions](https://help.tableau.com/current/public/desktop/en-us/functions_functions_number.htm) for details about the ZN function, or [Format null values](https://help.tableau.com/current/public/desktop/en-us/formatting_specific_numbers.htm#Format_null_values) for more information about how to handle nulls.

**Note**: You can also perform calculations on missing values that are shown in the view. To do this, open the Analysis menu at the top, and then select Infer Properties from Missing Values. For an example of this, see [Predictive Modeling with Generated Marks](https://help.tableau.com/current/public/desktop/en-us/predictions_generated_marks.htm).

## Show and Hide Empty Rows and Columns

Available in Tableau Desktop only.

When you are working with fields that are not dates or numeric bins, Tableau hides empty rows and columns by default.

For example, imagine you're looking at student clubs and the students who are in those clubs. If there's a student who isn't in a club, that student's name won't appear in a dimension-only viz of student and club. You can show empty rows by selecting Analysis > Table Layout \> Show Empty Rows.  

<table class="table--plain">
                    <colgroup><col style="width: 50%;">
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>Empty Rows Hidden (default)</b>
                                </p>
                                <p>Jay isn't in any clubs, so there's no row for the student Jay. Every row has a placeholder mark (Abc).</p>
                            </td>
                            <td>
                                <p><b>Empty Rows Shown</b>
                                </p>
                                <p>Jay isn't in any clubs, but empty rows are shown so there is a row for Jay with no placeholder mark (Abc). </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/missing_values5.png" alt="A horizontal bar chart of the total hours worked by three employees.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/missing_values4.png" alt="A horizontal bar chart of the total hours worked by four employees.">
                            </td>
                        </tr>
                    </tbody>
                </table>

Similarly, show any empty columns by selecting Analysis > Table Layout \> Show Empty Columns.

**Note**: If you are working with multi-fact relationships in data sources with multiple base tables, there may be more complex logic that determines when nulls are seen in empty rows. For more information, see [About Multi-fact Relationship Data Models](https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_multiple_base_tables.htm).