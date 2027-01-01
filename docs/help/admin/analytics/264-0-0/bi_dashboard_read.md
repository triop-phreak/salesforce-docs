---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95a61ed10cc2905efab5e99051f47246af3ca85900e893d7006f835ca6a9dd39
title: Key Elements of a CRM Analytics Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_read.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_read.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca6b50a4f24c222b91b60a23b881201faf5636d54c71d813fde15acafcdb50c5
description: A dashboard isn’t just for reading. It’s for carrying on a conversation based on one or more datasets that matter to your company. Don’t only look at the pictures—use the tools on the dashboard to dive deeper into the data that you care about. Go ahead, click around, and explore!
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Key Elements of a CRM Analytics Dashboard

A dashboard isn’t just for reading. It’s for carrying on a conversation based on one or more datasets that matter to your company. Don’t only look at the pictures—use the tools on the dashboard to dive deeper into the data that you care about. Go ahead, click around, and explore!

![Example of a dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_read.png)

You read a Salesforce CRM Analytics dashboard interactively by clicking its displayed elements. Every element is a picture of a live, filtered query.

## Selection-Based Filters

A selection-based filter lets you apply whatever filters you wish while viewing the dashboard. For example, set the minimum and maximum values in a range widget to make the dashboard show the amounts that fall within that range. These types of filters are often tied to each other so that you can progressively drill deeper. For example, use one filter to look at sales of a product. Then use the next to filter sales by region. Finally, use another to filter sales by account. The dashboard shows the results based on all three filters. Dashboard selections automatically reset each time you change a query grouping. There are different types of selection-based filter widgets: date, list, range, toggle, and charts.

## Key Performance Indicators

Some information is best measured by a single number, also known a key performance indicator. Some number elements can be filtered based on selections in charts and filters. For example, in a bar chart that shows individual salespeople’s pipelines, click a bar to focus on a particular person’s pipeline. Notice that the number changes from showing the total value for all salespeople to show the value for the selected person.

## Charts

A rich variety of charts shows you data from multiple angles. Many parts of a chart are interactive. For example, click a bar in a bar chart and watch what happens. Clicking a bar filters the query that the bar chart represents. Your revision changes other values in this chart, values in other charts, and number displays.

## Tables

A table provides the record-level details. For example, a chart can show you a performance summary for each region, but the table can show you the opportunity-specific details. You can sort tables to show the top and bottom records. You can also create calculated columns in tables to compute values based on existing data.