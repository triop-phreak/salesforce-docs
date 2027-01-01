---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 067d0b411e4d1bae8f88afab16096d748315bac02250196e33cb8f4cb0d63aa7
title: Column Charts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/chart_column.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.chart_column.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bbcf96f546b422050f2285b78b268911e17eb8fd4776375b216e2c7639bb09f
description: A column chart is very much like a bar chart, but it can be a better format for showing relative counts of things, such as leads or dollars. Use a column chart when you have a summary report with a single grouping, or you only want to display one grouping.
products:
  - Cross Cloud
release: "264"
---
# Column Charts

A column chart is very much like a bar chart, but it can be a better format for showing relative counts of things, such as leads or dollars. Use a column chart when you have a summary report with a single grouping, or you only want to display one grouping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Vertical column chart icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/chart_col_sml.png)

For example, to see the number of leads by lead source in a report, set record count as the Y-axis and source as the X-axis. The chart displays one column for each source, with the height proportional to the total number of leads. The width of column charts is constrained by dashboard column size and report chart size. Horizontal bar charts may be better for large numbers of groupings. Column charts are good when showing values by date, since dates traditionally run along the X-axis.

1. **[Grouped Column Charts](https://help.salesforce.com/s/articleView?id=analytics.chart_column_grouped.htm&release=264.0.0&type=5)**  
    Use a grouped column chart when you have multiple groupings, and you want to compare values within a secondary grouping, but not the totals.
2. **[Stacked Column Charts](https://help.salesforce.com/s/articleView?id=analytics.chart_column_stacked.htm&release=264.0.0&type=5)**  
    Use a stacked column chart when you have multiple groupings and you’re interested in the proportions between values in each grouping, as well as each grouping's total.
3. **[Stacked Bar Charts](https://help.salesforce.com/s/articleView?id=analytics.chart_bar_stacked.htm&release=264.0.0&type=5)**  
    Use a stacked bar chart when you have multiple groupings and are interested in the proportions between values in each grouping, as well as each grouping's total.
4. **[Column Chart Stacked to 100 Percent](https://help.salesforce.com/s/articleView?id=analytics.chart_column_stacked_100.htm&release=264.0.0&type=5)**  
    Use a column chart stacked to 100 percent when you have multiple groupings and are interested in the proportions between values in each grouping, as well as each grouping's total.