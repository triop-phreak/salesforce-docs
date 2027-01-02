---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a449df5c7987545e22e228b63a67b51cbff25177e1813063b4eb31d850716170
title: Build a Bar Chart
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d00c3c676220d45c0380be49e9da17c566eae0d7419ec5b386b2073f7f5ebef
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Skip to main content](#main-content)

# Build a Bar Chart

Use bar charts to compare data across categories. You create a bar chart by placing a dimension on the Rows shelf and a measure on the Columns shelf, or vice versa.

A bar chart uses the Bar mark type. Tableau selects this mark type when the data view matches one of the two field arrangements shown later. You can add additional fields to these shelves. For more information about the Bar mark type, see [Bar mark](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_marktypes.htm#BarMark).

<table align="center" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Creates Vertical Bars</b>
                            </td>
                            <td><b>Creates Horizontal Bars</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/dataview_examples_bar1a.png" alt="Category measure on the Columns shelf and sum of profits measure on the Rows shelf.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/dataview_examples_bar1b.png" alt="Sum of profits measure on the Columns shelf and Category measure on the Rows shelf.">
                            </td>
                        </tr>
                    </tbody>
                </table>

To create a bar chart that shows total sales over a four-year period, follow these steps:

**Note**: At the end of the procedure is an extra step you can take to show totals at the tops of the bars.

1. Connect to the Sample - Superstore data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag the Order Date dimension to Columns and drag the Sales measure to Rows.

Notice that the data is aggregated by year and column headers appear. The Sales measure is aggregated as a sum and an axis is created, while the column headers move to the bottom of the view. Tableau uses Line as the mark type because you added the date dimension.

![A line chart displays the upward trend in sales.](/tableau/current/en-us/public/desktop/en-us/Img/bar_1.png)

5. On the **Marks** card, select Bar from the drop-down list.

![The bar chart dropdown option on the marks card.](/tableau/current/en-us/public/desktop/en-us/Img/bar_2.png)

The view changes to a bar chart.

![A bar chart displaying annual sales figures from 2011 to 2014.](/tableau/current/en-us/public/desktop/en-us/Img/bar_3.png)

The marks (which are bars in this case) are vertical because the axis is vertical. The length of each mark represents the sum of the sales for that year. The actual numbers you see here might not match the numbers you see—the sample data changes from time to time.

![A tooltip displays the year and total sales for the selected bar.](/tableau/current/en-us/public/desktop/en-us/Img/bar_4.png)

11. Drag the Ship Mode dimension to Color on the **Marks** card.

The view shows how different shipping modes have contributed to total sales over time. The ratios look consistent from year to year.

![A stacked bar chart that displays sales by ship mode and year.](/tableau/current/en-us/public/desktop/en-us/Img/bar_21.png)

14. Drag the Region dimension to Rows, and drop it to the left of Sales to produce multiple axes for sales by region.

![A stacked bar chart that displays sales by region and year.](/tableau/current/en-us/public/desktop/en-us/Img/bar_22.png)

16. To view data in the West region only, you can filter out the other regions. To do this, drag the Region dimension again, this time from the Data pane to the Filters shelf.

![The Data pane, the Pages shelf, the Filters shelf, and the Marks card.](/tableau/current/en-us/public/desktop/en-us/Img/bar_23.png)

18. In the Filter \[Region\] dialog box, clear the Central, East, and South checkboxes, and then click OK.

![A stacked bar chart that displays sales by ship mode and year for the West region.](/tableau/current/en-us/public/desktop/en-us/Img/bar_25.png)

This view gives you insight into your data—for example, how the ship mode changed in the West over the four-year period.

## One Step Further: Add Totals To Stacked Bars

Adding totals to the tops of bars in a chart is sometimes as simple as clicking the Show Mark Labels icon in the toolbar. But when the bars are broken down by color or size, each individual segment would labeled, rather than the total for the bar. With a few steps, you can add a total label at the top of every bar even when the bars are subdivided. In the next procedure you'll technically be adding a reference line. But by configuring that "line" in a certain way, you end up with the labels you want.

1. From the Analytics pane, drag a Reference Line into the view and drop it on Cell.
    
    ![The Analytics pane showing the option to add a custom reference line.](/tableau/current/en-us/public/desktop/en-us/Img/bar_26.png)
2. In the dialog, set the aggregation for SUM(Sales) to Sum, set Label to Value, and set Line under Formatting to None:
    
    ![Dialog box for editing the reference line, band, or box of a chart.](/tableau/current/en-us/public/desktop/en-us/Img/bar_27.png)
    
    Then click OK to close the Edit Reference Line, Band, or Box dialog box.

Your view now has currency totals at the top of each bar.

![A stacked bar chart displays sales in the West region by year.](/tableau/current/en-us/public/desktop/en-us/Img/bar_28.png)

You may need to adjust the view to make it look just right. If the bars are too narrow, the numbers are truncated; to fix this, press Ctrl + Right on the keyboard to make the bars wider. Or if you want to center the totals over the bars—by default, they're left-aligned. Do the following:

6. Right-click any of the totals on the bar chart and select Format.
7. In the Format window, in the Reference Line Label area, open the Alignment control and select the Center option for Horizontal alignment:
    
    ![Dialog box to format a reference line and set custom alignment for reference line labels.](/tableau/current/en-us/public/desktop/en-us/Img/bar_29.png)

## Other resources

[Creation of a Grouped Bar Chart](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart): A knowledge base article with embedded videos that describes how to create grouped bar charts, also known as side-by-side bar charts.