---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b01888019001561d171884a7807bf09bb8fb022b07f0a6fb51f5abf0eefd0ebd
title: Change Date Levels
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dd0b95af51986a0adac60c87974cac7af8fbb41feadd3f4193499b42c1feb8e
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Skip to main content](#main-content)

# Change Date Levels

To change the date level of a field, drag it to Rows or Columns (or another shelf), click its context menu and then select a level.

Each level has a preview to indicate the effect of the setting.

![Select data level.](/tableau/current/en-gb/public/desktop/en-gb/Img/date_level_selection.gif)

**Learn more**: For related concepts about dates, see [Dates in Tableau make me want to tear my hair out!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) in the [VizPainter](https://vizpainter.com/) blog by Tableau Visionary, Josh Milligan. For an in-depth demonstration of how date parts and date values work, see the free video presentation [Greatest of All Time Analytics: Conquering Date Calculations](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 minutes).

In Tableau Desktop, cube (multidimensional) data sources are supported only in Windows. For cube (multidimensional) dates, the levels available in the context menu are given by the levels defined in the date hierarchy.

## Date level settings

The date level settings are organised by sections for date parts and date values.

Date parts give you data aggregated to the level of a specific part of a date. For example, the month of May for any year or the eighth day of any month.

![dropdown menu with the following date options highlighted: year, quarter, month, day and more.](/tableau/current/en-gb/public/desktop/en-gb/Img/date_level_date_part.png)

_Date Parts_

Date values give you the actual date, truncated to a specific level, such as May 2015 or 8 May 2015.

![dropdown menu with the following date values highlighted: year, quarter, month, week number, day and more.](/tableau/current/en-gb/public/desktop/en-gb/Img/date_level_date_value.png)

Date Values (also known as truncated dates or Date Truncs)

To get the most granular level of detail, which is also known as row-level or record-level data, you can select Exact Date.

![dropdown menu with the exact date option highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/date_level_exact.png)

Exact Date

When you select a particular level, Tableau performs a computation on the date field. Suppose a particular row in your data source has a date entry of 23/01/16. The year is 2016, the quarter is 1 because January falls in the first quarter, and the week number is 4 because 23rd January falls in the fourth week.

How the date level is computed depends on how Date Properties are configured for the data source. For more information, see [Date Properties for a Data Source](https://help.tableau.com/current/public/desktop/en-gb/date_properties.htm).

**Note:** Not all date levels are always relevant. For example, if the date format doesn’t include time information such as hour, minute or second, then these options don't add any data to your view.

## Use multiple date levels in the same viz

You can work with dates at varying levels of detail simultaneously. To do so, click the ![A plus symbol.](/tableau/current/en-gb/public/desktop/en-gb/Img/symbol_plusminus.png) control on a date field in the view. This is known as drilling into a date. For example, if you drill into a discrete date YEAR(Order Date), Tableau adds a second field to the right of the initial date, QUARTER(Order Date). You can continue drilling down until you reach the finest available granularity for the date field.

You can also drag date fields to the Rows or Columns shelf multiple times to nest them and to drill down into them at varying levels of detail.

For example, this view drills down from the year level to display the quarter level as well.

![A line chart displaying profit and sales by quarter from 2012 to 2015.](/tableau/current/en-gb/public/desktop/en-gb/Img/dates_3.png)

By removing one of the date fields, and then selecting Month from the remaining date field’s context menu, you can look at each month across all years.

![A line chart that displays profit and sales by month.](/tableau/current/en-gb/public/desktop/en-gb/Img/dates_4.png)

To display even finer granularity, select Month from the lower, continuous section of the field's context menu.

![A field context menu with options to filter data by month, quarter, year and more.](/tableau/current/en-gb/public/desktop/en-gb/Img/dates_4point5.png)

Tableau then displays the dates across the range of available years, at a month-by-month level of granularity.

![A line chart that displays profit and sales trends.](/tableau/current/en-gb/public/desktop/en-gb/Img/dates_5.png)