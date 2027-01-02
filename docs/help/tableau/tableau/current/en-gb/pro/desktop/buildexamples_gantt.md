---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0954ad5ca4137179cee64d875bb862a9e0ff304b455b7149ac3b0a3c2be19b4
title: Build a Gantt Chart
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/buildexamples_gantt.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/buildexamples_gantt.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55ef7146f12b01390f773ae33d4e6c29b0712e75c2e810deb5aec938054f2924
description: Build a Gantt chart to show the duration of events or activities over time.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build a Gantt Chart

Use Gantt charts to show the duration of events or activities.

In a Gantt chart, each separate mark (usually a bar) shows a duration. For example, you might use a Gantt chart to display average delivery time for a range of products.

The basic building blocks for a gantt chart are as follows:

- **Mark type**: Automatic or Gantt Bar. For more information about the Gantt bar mark type, see [Gantt Bar mark](https://help.tableau.com/current/pro/desktop/en-gb/viewparts_marks_marktypes.htm#GanttBarMark).
- **Columns shelf**: Date or Time field (continuous measure)
- **Rows shelf**: Dimension(s)
- **Size**: Continuous measure

To create a Gantt chart that shows how many days elapse on average between order date and ship date, follow these steps:

1. Connect to the **Sample - Superstore** data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag the Order Date dimension to Columns. Tableau aggregates the dates by year and creates column headers with labels for the years.
3. On the Columns shelf, click the Year (Order Date) drop-down arrow, and then select Week Number.
    
    ![Dimension context menu.](/tableau/current/en-gb/pro/desktop/en-gb/Img/gantt_5.png)
    
    The column headers change. Individual weeks are indicated by tick marks because there are 208 weeks in a four-year span – too many to show as labels in the view.
    
    ![A Gantt chart that shows the week of the order date.](/tableau/current/en-gb/pro/desktop/en-gb/Img/gantt_6.png)
4. Drag the Sub-Category and Ship Mode dimensions to the Rows shelf. Drop Ship Mode to the right of Sub-Category. This builds a two-level nested hierarchy of dimensions along the left axis.
    
    ![A Gantt chart that displays the distribution of ship mode by sub-category over time.](/tableau/current/en-gb/pro/desktop/en-gb/Img/gantt_7_762x466.png)

Next, we'll size the marks according to the length of the interval between the order date and the ship date. To do this, create a calculated field to capture that interval.

1. In the toolbar menu, click Analysis > Create Calculated Field. You can also right-click (Control-click on Mac) any field in the Data pane and select Create \> Calculated Field.
2. In the calculation dialog box, name your calculated field OrderUntilShip.
3. In the Formula box, enter the following formula and then click OK:
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    The formula creates a custom measure that captures the difference between the Order Date and Ship Date values, in days.
4. Drag the OrderUntilShip measure to Size on the Marks card.

The default aggregation for OrderUntilShip is Sum, but in this case it makes more sense to average the values.

1. Right-click (Control-click on Mac) the SUM(OrderUntilShip) field on the Marks card, and then select Measure (Sum) \> Average.
    
    ![A field context menu changing the measure from Sum to Average.](/tableau/current/en-gb/pro/desktop/en-gb/Img/gantt_9.png)

The view is coming along. But there are too many marks squeezed into the view.

![A Gantt chart that displays order dates by subcategory and ship mode.](/tableau/current/en-gb/pro/desktop/en-gb/Img/gantt_10.png)

We can make our data more readable by filtering down to a smaller time window.

1. Hold down the Ctrl key (Option key on the Mac) and drag the Week(Order Date) field from the Columns shelf to the Filter shelf.
    
    By holding down the Ctrl key (or the Option key), you tell Tableau that you want to copy the field to the new location, with whatever customisations you have added, without removing it from the old location.
2. In the Filter Field dialog box, select Range of Dates and then click Next.
3. Set the range to a three-month time interval, such as 1/1/2021 to 31/3/2021, and then click OK.
    
    It can be difficult to get the exact date using the sliders – it's easier just to enter the numbers you want directly into the date boxes or use the calendar to select the dates.
    
    ![A date filter dialog that allows you to filter by date range, start date, end date or special date filters.](/tableau/current/en-gb/pro/desktop/en-gb/Img/gantt_1.png)
4. Drag the Ship Mode dimension to Colour on the Marks card. Now your view shows you all sorts of information about the lag between order times and ship times.
    
    ![A Gantt chart illustrating the volume of shipments by ship mode and sub-category.](/tableau/current/en-gb/pro/desktop/en-gb/Img/gantt_13.png)
    
    For example, you can see which ship modes are more prone to longer lag times, whether lag times vary by category and whether lag times are consistent over time.

**Note:** If you publish this view to Tableau Server, you can include filters that let users interact with the view by varying the time window, or filtering out various sub-categories or ship modes. For more information, see [Publish Data Sources and Workbooks](https://help.tableau.com/current/pro/desktop/en-gb/publish_overview.htm).