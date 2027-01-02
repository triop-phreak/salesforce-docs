---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f1fbb52ff62143ea211bfa451bd589be5e9a4fb92070767b08b384f4bc4cbda
title: Dates and Times
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/dates.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35d10c5e0f2d4218d56a5a692697b14213fe78d0e93c05b989db55e20869bb56
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Dates and Times

How you work with dates in Tableau depends on whether you're using a relational or cube (multidimensional) data source. This section discusses the differences.

## Dates in Relational Data Sources

For relational data sources, dates and times are dimensions and are identified by the date ![Date values icon.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_date.png) or date-time ![date and time values.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_datetime.png) icon. For example, the Order Date and Ship Date dimensions from an Excel data source are shown here.

![Data pane with two fields under the order table highlighted: Order Date and Ship Date.](/tableau/current/en-us/pro/desktop/en-us/Img/dates_2.png)

When you place a relational date on a shelf, the field name is automatically modified to reflect the default date level. Tableau defines the default date level to be the level at which there are multiple instances. For example, if the date field includes multiple years, the default level is year. However, if the date field contains data for just one year but includes multiple months, then the default level is month.

If you don't want Tableau to select a date level automatically and prefer a continuous field, you can right-click (control-click on Mac) the field in the Data pane and select Convert to Continuous. The dimension then turns green in the Data pane; now when you use that dimension in a view, it will be continuous. You can easily revert by selecting Convert to Discrete from the field's context menu in the Data pane. You can also convert a field in the view to continuous while it is on a shelf by selecting Continuous on its context menu (right-click (control-click on Mac) the field). The field on the shelf turns green but the field in the Data pane is still discrete.

## Dates in Cube (Multidimensional) Data Sources

In Tableau Desktop, cube (multidimensional) data sources are supported only in Windows.

For cube data sources, dates dimensions are usually organized into hierarchies that contain levels such as year, quarter, and month. In addition, some multidimensional data sources have time intelligence enabled, which makes it possible to look at data levels different ways, such as Months by Quarter, Weekends, and so on These levels are represented as attributes of the hierarchy. Hierarchies and attributes are defined when the cube is created and you can't modify them in Tableau. For example, the Year dimension from an Oracle Essbase data source is shown here.

![The dimensions menu with options for scenario, market, product, and year.](/tableau/current/en-us/pro/desktop/en-us/Img/dates_1.png)

When you place a multidimensional date on a shelf, the field is treated like any other dimension. For example, you can drill down, drill up, and so on.

## Other articles in this section