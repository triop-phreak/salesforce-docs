---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc3a547cd96989ed4cd04186aac6533b7d09bd220ac9af87241ae7faf34495d8
title: Building Line Charts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad03a13901b0221e29e109a83aa7761331f9574d9e7a393754743759dd12c70f
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Building Line Charts

Line charts connect individual data points in a view. They provide a simple way to visualise a sequence of values and are useful when you want to see trends over time, or to forecast future values. For more information about the line mark type, see [Line mark](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_marktypes.htm#LineMark).

**Note**: In views that use the line mark type, you can use the Path property in the Marks card to change the type of line mark (linear, step or jump), or to encode data by connecting marks using a particular drawing order. For details, see [Path properties](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties.htm#PathProp) in the [Control the Appearance of Marks in the View](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties.htm)

To create a view that displays the sum of sales and the sum of profit for all years, and then uses forecasting to determine a trend, follow these steps:

1. Connect to the Sample - Superstore data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag the Ship Date dimension to Columns. Tableau aggregates the date by year, and creates column headers.
3. Drag the Sales measure to Rows. Tableau aggregates Sales as SUM and displays a simple line chart.
4. Drag the Profit measure to Rows and drop it to the right of the Sales measure. Tableau creates separate axes along the left margin for Sales and Profit.
    
    ![Line chart with separate axes on the left margin for Sales and Profit.](/tableau/current/en-gb/public/desktop/en-gb/Img/line_1.png)

Notice that the scale of the two axes is different – the Sales axis scales from $0 to $700,000, whereas the Profit axis scales from $0 to $100,000. This can make it hard to see that sales values are much greater than profit values.

You can create a line chart with discrete or continuous dimensions.

- _Continuous_ dimensions visualise data with a linear, continuous axis. These charts are useful for displaying trends and proportional changes, especially when data points aren't evenly spaced.
- _Discrete_ dimensions visualise data with discrete, categorical headers. These charts are helpful for showing incremental data, such as fiscal periods.

To learn more about discrete and continuous data types, see [Dimensions and Measures, Blue and Green.](https://help.tableau.com/current/pro/desktop/en-gb/datafields_typesandroles.htm)

When you are displaying multiple measures in a line chart, you can align or merge axes to make it easier for users to compare values.

- For more information about aligning the axes, see [Compare two measures using dual axes](https://help.tableau.com/current/public/desktop/en-gb/multiple_measures.htm#Dual).
- For more information about enforcing a single axis across multiple measures, see [Blend axes for multiple measures into a single axis](https://help.tableau.com/current/public/desktop/en-gb/multiple_measures.htm#Blended).

With either of these options, you can create a combination chart to change the mark type for one of your measures. For more information, see [Create a combo chart (assign different mark types to measures)](https://help.tableau.com/current/public/desktop/en-gb/multiple_measures.htm#Combo).

1. Drag the SUM(Profit) field from Rows to the Sales axis to create a blended axis. The two pale green parallel bars indicate that Profit and Sales will use a blended axis when you release the mouse button.
    
    ![Two pale green parallel bars indicating that Profit and Sales will use a blended axis in the viz.](/tableau/current/en-gb/public/desktop/en-gb/Img/line_8.png)
    
    The view updates to look like this:
    
    ![Line chart with Profit and Sales using a blended axis.](/tableau/current/en-gb/public/desktop/en-gb/Img/line_9.png)
    
    The view is rather sparse because we are looking at a summation of values on a per-year basis. Additionally, the trend seems to dip at the end because there is limited data for 2025.
2. Click the drop-down arrow in the YEAR(\[Ship Date\]) field on the Columns shelf and select Month in the lower part of the context menu to see a continuous range of values over the four-year period.
    
    ![Context menu for the YEAR(\[Ship Date) measure with the month option highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/line_10.png)
    
    The resulting view is a lot more detailed than the original view:
    
    ![Line chart showing a continuous range of values over a four-year period for order profits and sales.](/tableau/current/en-gb/public/desktop/en-gb/Img/line_11.png)
    
    Notice that the values seem to go much higher just before the end of each year. A pattern like that is known as _seasonality_. If we turn on the forecasting feature in the view, we can see whether we should expect that the apparent seasonal trend will continue in the future.
3. To add a forecast, in the Analytics pane, drag the Forecast model to the view, and then drop it on Forecast.
    
    ![Forecast model dragged from the Analytics pane to a view.](/tableau/current/en-gb/public/desktop/en-gb/Img/line_13.png)
    
    We then see that, according to Tableau forecasting, the seasonal trend does continue into the future:
    
    ![Line chart showing a continuous range of values over a four-year period for order profits and sales with forecasting applied to show a seasonal trend in the future.](/tableau/current/en-gb/public/desktop/en-gb/Img/line_12.png)