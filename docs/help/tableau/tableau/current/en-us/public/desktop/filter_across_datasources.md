---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d25a06a0be78291400368ac83b96c3ce46f9d6bcfbf2258ecf0224e8220aa41c
title: Filter Data Across Multiple Data Sources
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/filter_across_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/filter_across_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e33810facc2b1d32ab3e4d95ccb5261fc9a55152d33aa47b45d8c26df17b9f2e
description: Filter data across multiple data sources using a common field and relationships.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Filter Data Across Multiple Data Sources

While working with multiple data sources in a workbook, you might want to compare the data between them using a field they have in common. To do so, you can apply a filter across multiple primary data sources.

For example, the following dashboard shows the order quantity, average sales, and average profit for customers. It has three views. Each of the views uses a different data source as its primary data source, and those data sources all have a field in common: Customer Name. There is also a filter card in the view for Customer Name.

![A bar chart, a column chart, and a list of customer names with checkboxes.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource1.png)

This is an interesting dashboard with a lot of great information, but you might want to update all of the views in the dashboard at the same time by the customer you’re analyzing. For example, maybe you want to see the average sales, profit, and number of orders you’ve received from one of your customers, Aaron Riggs.

To do so, you can filter all three data sources on the Customer Name field.

Follow the steps below to learn how to filter data across multiple data sources.

### Before you start, you might want to know the following:

Starting with version 10.0, you can filter data across multiple primary data sources. You cannot filter data across secondary data sources. Filtering data across a worksheet's secondary data source is not currently supported in Tableau Desktop.

If you want to filter data across secondary data sources, consider the following alternatives:

- Join tables that are in the same data source, instead of blending them. For more information, see [Join Your Data](https://help.tableau.com/current/public/desktop/en-us/joining_tables.htm).
- Create a cross-database join if your tables are in different data sources. For more information, see [Join Your Data](https://help.tableau.com/current/public/desktop/en-us/joining_tables.htm).
- Make the primary data source the secondary data source, and the secondary data source the primary. **Note:** This might not always be feasible given the level of detail you want in the final view.

**Note**: To ensure the data strings with mixed capitalization are treated as case-insensitive in the filter, create a calculated field using the UPPER() string function, and then create the filter relationship using that calculated field.

For more FAQs about cross data-source filters, see the [Cross data-source filtering FAQs](https://community.tableau.com/docs/DOC-9111) forum post in the Tableau Community.

### Define relationships between your data sources

Before you can create relationships between data sources, you must ensure that there is a common field between the data sources you're mapping. The fields do not need to be named the same in each data source, but they should have some data in common.

After you've identified the common fields, you must create relationships between them, or _map the fields_ to one another.

If the fields happen to have the same name, Tableau might recognize them as related automatically. You can modify an existing relationship that was created automatically by Tableau, or create a new relationship between two fields in different data sources, by following the procedure below.

To define a relationship between your two data sources:

1. Select Data \> Edit Relationships.
2. In the Edit Relationships dialog box, do the following:

- Select a data source for Primary data source, and select a data source for Secondary data source.
- Select Custom.
- To define a relationship between fields that have different names, click Add.

To edit an existing relationship, select the fields on the right, and then click Edit.

4. In the Add/Edit Field Mapping dialog box, do the following, and then click OK:

- Under Primary data source field, select a field.
- Under Secondary data source field, select a field with similar data to the field you selected for the primary data source.

For more information about editing relationships, see [Blend Your Data](https://help.tableau.com/current/public/desktop/en-us/multiple_connections.htm#step4relationships).

**Note:** After you define your relationships, you do not need to enable blends (that is, you do not have to click the link icon in the Data pane) to filter across your data sources.

For more information about the difference between primary and secondary data sources, see [Blend Your Data](https://help.tableau.com/current/public/desktop/en-us/multiple_connections.htm#primarysecondary).

### Add a filter to the view

After you have defined relationships between your data sources, go to one of your worksheets and drag a dimension to the Filters shelf. Then select to include or exclude data from the view. For more information about filtering your data, see [Filter Data from Your Views](https://help.tableau.com/current/public/desktop/en-us/filtering.htm).

**Optional Step**: Display a filter card in the view. Right-click the field on the Filters shelf and select Show filter. A filter card for that field appears in the view.

For more information about filter cards (previously known as quick filters), see [Display interactive filters in the view](https://help.tableau.com/current/public/desktop/en-us/filtering.htm#ShowFilter).

### Apply the filter to your worksheets

After you set up your filter, you can apply that filter to all the worksheets in your workbook that use related data sources, or you can apply it to selected worksheets.

- To apply the filter to all worksheets that use related data sources, right-click the field on the Filters shelf and select Apply to worksheets > All using related data sources.

The Customer Name field is added to the Filters shelf on every worksheet that uses a related data source. An icon is added next to the field on the Filters shelf, indicating that the filter is being applied to multiple data sources.

![Icon next to a field on the Filters shelf to indicate that the filter is applied to multiple data sources.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource2.png)

If you hover over the field on the Filters shelf in any worksheet, you can find details about the type of filter, the source field for the filter, and the other sheets the filter applies to.

![Hover text over a field on the Filtes shelf displays details about the type of filter, the source field for the filter, and the other sheets the filter applies to.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource3.png)

- To apply the filter to selected worksheets, right-click the field on the Filters shelf and select Apply to worksheets > Selected worksheets.

The Customer Name field is added to the Filters shelf on the worksheets you selected. An icon is added next to the field on the Filters shelf to indicate that the filter is being applied to select worksheets.

![Icon next to a field on the Filters shelf to indicate that the filter applies to select worksheets.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource12.png)

Now, on the dashboard, when you filter the view down to Aaron Riggs, all three views update and you can see that Aaron made orders in 2010, 2011, and 2013, and spent an average of 3,700 USD. The average profit for these orders was approximately 1,000 USD.

![Three bar charts illustrate order quantity, sales, and profit.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource5.png)

## Source fields and target fields

When you apply a filter to multiple data sources, you create a source field and one or more target fields. Both source fields and target fields appear on the Filter shelf in their respective worksheets.

The source field is the field you're filtering with.

The target field on any given worksheet is a field from another data source that is related to the source field. This is the field that is actually being filtered on that worksheet.

The source field determines the data that is included or excluded from the target fields. For example, let's say you have three worksheets that use three separate data sources (A, B, and C) as their primary data source. Each of the data sources has a field in common (Fruit), and the data is as follows:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"> <col class="Column-Column1"> <col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">Fruit from data source A</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">Fruit from data source B</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">Fruit from data source C</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Apples</td><td class="BodyE-Column1-Body2">Apples</td><td class="BodyD-Column1-Body2">Apples</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oranges</td><td class="BodyE-Column1-Body1">Grapefruit</td><td class="BodyD-Column1-Body1">Grapefruit</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Bananas</td><td class="BodyE-Column1-Body2">Oranges</td><td class="BodyD-Column1-Body2">Oranges</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">&nbsp;</td><td class="BodyE-Column1-Body1">Pears</td><td class="BodyD-Column1-Body1">Tomatoes</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">Bananas</td></tr></tbody></table>

If the Fruit field from data source A is the source field for the cross data source filter, then the data that appears for the target fields is as follows:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"> <col class="Column-Column1"> <col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">Fruit from data source A - Source field</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">Fruit from data source B - Target field</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">Fruit from data source C - Target field</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Apples</td><td class="BodyE-Column1-Body2">Apples</td><td class="BodyD-Column1-Body2">Apples</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oranges</td><td class="BodyE-Column1-Body1">Oranges</td><td class="BodyD-Column1-Body1">Oranges</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Bananas</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">Bananas</td></tr></tbody></table>

Any data that does not match the data in the source field is excluded from the target fields, and will not appear in your worksheets or in your filter cards.

On the Filters shelf, source fields are indicated with either a ![Icon indicating filter is being applied to multiple data sources.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource7.png) icon when the source field applies to all worksheets with a related data source, or a ![Icon indicating that the source field applies to select worksheets.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource10.png) icon when it applies to select worksheets. Target fields are indicated with a ![Target fields icon that appears on the filter card.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource8.png) icon on the field on the Filters shelf. They are also indicated with a ![Icon indicating filter is being applied to multiple data sources.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource9.png) or![Icon indicating that the target field is applied to select worksheets.](/tableau/current/en-us/public/desktop/en-us/Img/cross_datasource11.png) icon next to the field on the Filters shelf.