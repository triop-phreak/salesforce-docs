---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22aa635126568d90aed18203945b69f1a94680219fcae65ca9ffaa28dc42e79a
title: Reconciliation Report in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_reconciliation_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_reconciliation_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9602b500e28d7854c8b8829dffc47d6623600c70edd518e5597e009f3e62d4f6
description: Summarize sales, refunds, and discounts to accurately reconcile financial data. Adjust the time frame and time zone, sort columns, and view country or store details to gain insights.
products:
  - Commerce
release: "264"
---
# Reconciliation Report in Point of Sale CMS

Summarize sales, refunds, and discounts to accurately reconcile financial data. Adjust the time frame and time zone, sort columns, and view country or store details to gain insights.

## Access Report

Access the page by going to **Store Management > Analytics > Reconciliation Report**.

## Adjusting the Query

You can adjust the From, To, and Timezones fields to query for a particular time frame.

1. Adjust the From date (All data after this date)
2. Adjust the To date (All data before this date)
3. Adjust the Timezone offset (Default is UTC time)
4. Select **Generate Report**

## Sorting Columns

All columns are sortable by clicking on the column header. There are three sort states.

1. Default: No sort applied
2. Descending: Column Header Text is Blue and Arrow is pointed down
3. Ascending: Column Header Text is Blue and Arrow is pointed up

## Viewing Country Details

Select VIEW DETAILS on any row of data to get a detailed breakdown of a particular country.

### View Store Details

If your Country or Region has store data, select STORE SUMMARY on any row of data to get a detailed breakdown at a Store level. To get further details at a store level, select VIEW STORE DETAILS while viewing a country store summary..

## Viewing All Countries and Regions

By default, the report shows results for the country or region that you're currently using in Point of Sale CMS. To view all of your countries to compare, select the "Include all countries" checkbox and generate a report..

## Download

Based on selected filter conditions, you can also download a CSV file from the top right corner. This provides a CSV extract. This file will have all columns and one row per store per day..

## Field Definitions

For a comprehensive list of updated sales terminology and definitions, see the [glossary](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").

## Reconciliation Report Known Issues and Restrictions

Understand the limitations of Reconciliation Reports in Point of Sale CMS.

- Queries are limited to a 5-week span.
- BORIS return transactions are tracked in the TLog and Electric Journal Reports. However, they aren't part of the reconciliation report.