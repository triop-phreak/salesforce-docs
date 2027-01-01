---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e45b827492f56d1857cbe16cadc9efd804e7ced796bb249c4c2577d84c3cd19
title: Returning the First or Last Date from a Data Filter in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_filter_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef44412c16b6ceed84b1764a6780bd9c98a9eea6e34d8e812881a5dc0c30f497
description: Returning the first or last date in a period is helpful when filtering data in Salesforce Spiff. For example, maybe you want to know the date of the first deal closed in a period or the last deal in the quarter.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Returning the First or Last Date from a Data Filter in Salesforce Spiff

Returning the first or last date in a period is helpful when filtering data in Salesforce Spiff. For example, maybe you want to know the date of the first deal closed in a period or the last deal in the quarter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Consider a datasheet that uses the ClosedInPeriod data filter, which returns all closed deals for a specific rep in a specific time period.

![Datasheet with a ClosedInPeriod data filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_filters_datasheet_closedinperiod.png)

To return the date of the first deal in the period, add a formula.

```
=choose(1, transform_list(sort(ClosedInPeriod, CloseDate), CloseDate))
```

- The `sort()` function sorts datasheet rows by CloseDate in ascending order.
- The `transform_list()` function transforms the sorted rows into an array of CloseDate values.
- The `choose()` function selects the first item in the array.

To return the date of the last deal in the period instead, sort datasheet rows by CloseDate in descending order by adding `-1` as an optional third argument for the `sort()` function.

```
=choose(1, transform_list(sort(ClosedInPeriod, CloseDate), CloseDate, -1))
```