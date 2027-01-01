---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3057795ae47ed5e92b5067fb4701452776b40855cf28caae0ec66ed425aae8f1
title: Custom Four-Column Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/faq_dashboards_how_to_create_4_column_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.faq_dashboards_how_to_create_4_column_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d9524162c6e8b8388970f654ae99aec185220663980bef061bb36587d4e8bcd
description: Table visuals are useful to list values of several items against some criteria. The fields you add to the source report chart are the ones available for the table columns in dashboards.
products:
  - Cross Cloud
release: "264"
---
# Custom Four-Column Table

Table visuals are useful to list values of several items against some criteria. The fields you add to the source report chart are the ones available for the table columns in dashboards.

Tables show two columns of data by default. They can show totals and up to four columns of data if you customize. You can also personalize the table and show users’ Chatter photos as long as the table doesn’t have more than 20 rows.

Before you customize a table, make sure your source report is in matrix or summary format and _contains_ a chart.

- To create a four-column table, edit a table component on a dashboard and click the Customize Table link . Customized tables allow null values in the results. Default two-column tables do not.
    
    ![Settings for a default Two-Column Dashboard Table Visual](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/TwoColumnTable_Dashboard.png)
- Which fields you can use in the table depends on the fields you picked in the source report chart:
    
    ![Source report combination bar chart settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/source_report_combo_chart.png)
    
    - The chart must contain groupings and at least one summary.
    - The first grouping in the report chart becomes the first column of the table. To show a different field as the first column in the table, select the desired grouping in the report chart.
    - Use a combination vertical bar or a scatter chart in the report to make more fields available for the table.

## Example

You can use a table to show:

- Top sales reps for the quarter with the number of opportunities each won.
- Number of cases by product in the last three months.
- Number of accounts by region, the total number of opportunities available, and those won.

Look at this customized four-column table that shows the top sales reps by region with the number and value of opportunities they won.

![A customized four-column table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/fourcolumnTable_dashboard.png)