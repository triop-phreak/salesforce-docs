---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b8ac6260e62396f518a5362c73d458f2aaf08f5db9c550ffedbc8cd3c5e448b
title: Decode the Fact Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/reports/sforce-analytics-rest-api-factmap-example.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-factmap-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea38b98d2e347b773497b6cdcc658789b45adb4b03104c7907b00b391c19e1e9
products:
  - CRM Analytics
---

# Decode the Fact Map

Depending on how you run a report, the fact map in the report results can contain values for only summary or both summary and detailed data. The fact map values are expressed as keys, which you can programmatically use to visualize the report data. Fact map keys provide an index into each section of a fact map, from which you can access summary and detailed data.

The pattern for the fact map keys varies by report format as shown in this table.

|Report format|Fact map key pattern|
|-------------|--------------------|
|Tabular|`T!T`: The grand total of a report. Both record data values and the grand total are represented by this key.|
|Summary|`<First level row grouping_second level row grouping_third level row grouping>!T`: T refers to the row grand total.|
|Matrix|`<First level row grouping_second level row grouping>!<First level column grouping_second level column grouping>`.|

Each item in a row or column grouping is numbered starting with `0`. Here are some examples of fact map keys:

|Fact Map Key|Description|
|------------|-----------|
|`0!T`|The first item in the first-level grouping.|
|`1!T`|The second item in the first-level grouping.|
|`0_0!T`|The first item in the first-level grouping and the first item in the second-level grouping.|
|`0_1!T`|The first item in the first-level grouping and the second item in the second-level grouping.|

Let’s look at examples of how fact map keys represent data as it appears in a Salesforce tabular, summary, or matrix report.

## Tabular Report Fact Map

Here’s an example of an opportunities report in tabular format. Since tabular reports don’t have groupings, all of the record level data and summaries are expressed by the `T!T` key, which refers to the grand total.

![Tabular Report Fact Map Keys](https://developer.salesforce.com/media/salesforce_analytics_rest_api/analyticsapi_tabularfactmap.png)

## Summary Report Fact Map

This example shows how the values in a summary report are represented in the fact map.

![Summary Report Fact Map Keys](https://developer.salesforce.com/media/salesforce_analytics_rest_api/analyticsapi_summaryfactmap.png)

|||
|-|-|
|**Fact Map Key**|**Description**|
|`0!T`|Summary for the value of opportunities in the Prospecting stage.|
|`1_0!T`|Summary of the probabilities for the Manufacturing opportunities in the Needs Analysis stage.|

## Matrix Report Fact Map

Here’s an example of some fact map keys for data in a matrix opportunities report with a couple of row and column groupings.

![Matrix Fact Map Keys](https://developer.salesforce.com/media/salesforce_analytics_rest_api/analyticsapi_matrixfactmap.png)

|**Fact Map Key**|**Description**|
|----------------|---------------|
|`0!0`|Total opportunity amount in the Prospecting stage in Q4 2010.|
|`0_0!0_0`|Total opportunity amount in the Prospecting stage in the Manufacturing sector in October 2010.|
|`2_1!1_1`|Total value of opportunities in the Value Proposition stage in the Technology sector in February 2011.|
|`T!T`|Grand total summary for the report.|

**See Also**  


-   [Execute Sync](https://developer.salesforce.com/docs/analytics/reference/reports/sforce-analytics-rest-api-getreportrundata.md)
-   [Execute Async](https://developer.salesforce.com/docs/analytics/reference/reports/sforce-analytics-rest-api-instances-summaryasync.md)

