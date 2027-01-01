---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 524fc6280daa77bfeed86fef92b7242bb93fcbfa298718902dabd2baa4d49660
title: Table Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_table_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_table_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b206ea81868d63c6e8abcf6130fdfa4c1f50b23323e0cd9e3cf408737e2480b
description: Use table properties to control a table's appearance.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Table Properties

Use table properties to control a table's appearance.

## Display Totals and Subtotals

Add totals and subtotals to tables in the table properties panel or from the ![Button for totals and subtotals in the table editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/rn_bi_totals_subtotals_button.png) button.

Measure functions are calculated according to all data in the relevant subgrouping. For example, the Total of _Max Annual Revenue_ returns the maximum annual revenue of the entire column. If the formula for the column is A/B, the subtotal is the _subtotal of A/subtotal of B_. Groups can’t be sorted when subtotals are displayed. Measures can only be sorted within groups (inner sorts) when subtotals are displayed.

![Analytics explorer table properties themes panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_totals_fullscreen.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

Totals and subtotals work by using the rollup statement to calculate totals of grouped data. For more information on the functionality and limitations of totals and subtotals, refer to the rollup section of the group topic in the [Analytics SAQL Developer Guide](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-group.html).

If a time series, a window function, or an unsupported aggregate function is used on the data:

- Totals are determined using a window function grand total or weighted average calculation instead of the rollup.
- Subtotals aren’t calculated or displayed, the setting is ignored.

Because subtotals and grand totals use the rollup statement, which is computed before any aggregate filter is applied, subtotals and totals amounts don’t reflect the filter. For example, if you filter out the rows where the sum or amount is greater than $1000, you don’t see any rows greater than $1000, but the totals still include those rows in their value. An aggregate filter can also filter out the total rows themselves. As a best practice, it’s not recommended to use aggregate filters with totals or subtotals.

## Choose a Table Theme

Click a theme to apply it to a table.

![Analytics explorer table properties totals and subtotals](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_styles.png)

## Set the Spacing for Columns and Rows

To increase or decrease the whitespace in all cells, click a Cell Padding tile.

To set column width, select an option from the **Column Width** dropdown menu, then enter a value or values in **Width in Pixels**. If you choose **Fit to Widget**, all columns are brought into view.

![Analytics explorer table properties spacing panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_styles_spacing.png)

## Resolve Fixed Column Width Warnings

When fixed columns in a table (pivot table, values table, or compare table) exceed the width of the viewport, data beyond the fixed columns becomes inaccessible.

If you add more columns either through the dashboard or through JSON, the scroll bar doesn't appear and you can't scroll.

![Analytics explorer table properties scroll warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_scroll_warning.png)

To resolve the issue, reduce the number of fixed columns or resize columns so that the fixed column area fits within the viewport width.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The warning only appears in view mode, not in authoring mode.

## Set Header Row Style

For the header row, you can set the cell background color, and the color and font size for text.

![Analytics explorer table properties header panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_styles_header.png)

## Set Body Row Text Attributes

For body rows, you can set the font size and color for text, and the number of text lines each row displays.

![Analytics explorer table properties cells panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_styles_cells.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The value you choose in the **Number of Lines per Row** dropdown menu doesn’t affect text wrapping. It sets the number of lines each row displays regardless of the length of the text in each cell.

## Set Border Styles

To style the table's external border, choose a thickness from **Border Thickness** and a color from **Border Color**. For the remaining cell borders, choose colors from **Major Gridlines Color** and **Minor Gridlines Color**.

![Analytics explorer table properties borders panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_styles_borders.png)

## Choose Colors for Body Rows

To set a background color for body rows, choose a color from **Table Background Color**. To alternate row colors, click **Alternate Row Colors**, then choose colors for the odd and even rows.

![Analytics explorer table properties colors panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_styles_colors.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Rows in dimension columns retain the table background color even if you use alternate row colors.

## Add an Index Column to Values Tables

To add or remove an index column from a values table, click **Show Row Index Column**.

![Analytics explorer table properties other panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_table_styles_other.png)

## Dress Up Tables with Images

To add or remove an index column from a values table, click **Show Row Index Column**.

Include reps’ Chatter profile pictures next to their KPIs in leaderboards. Or, add flags to your compare table showing worldwide sales data.

In the column you want to display images, include the Salesforce URLs that point to the images. In Column Properties, set the data type to **Image**. If you set the cell height or width for this column, we ensure that the images maintain their aspect ratio.

![Analytics explorer images in tables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_tables_images.png)