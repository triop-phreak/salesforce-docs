---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a4106e72856c3c9a82c718144962ffb3eeb53df023aea14353f0b2faf36a73
title: Decode the Fact Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/analytics/apex-analytics-fact-map.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-analytics-fact-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28ac801fe31f0a3b30bf6a7cdfeb76e33603867d64b9cd822dc2cd6841c1b882
products:
  - Salesforce Platform
---

# Decode the Fact Map

The fact map contains the summary and record-level data values for a report.

Depending on how you run a report, the fact map in the report results can contain values for only summary or both summary and detailed data. The fact map values are expressed as keys, which you can programmatically use to visualize the report data. Fact map keys provide an index into each section of a fact map, from which you can access summary and detailed data.

The pattern for the fact map keys varies by report format as shown in this table.

| Report format | Fact map key pattern                                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Tabular       | _T!T_: The grand total of a report. Both record data values and the grand total are represented by this key.           |
| Summary       | _\<First level row grouping_second level row grouping_third level row grouping>!T_: _T_ refers to the row grand total. |
| Matrix        | _\<First level row grouping_second level row grouping>!\<First level column grouping_second level column grouping>_.   |

Each item in a row or column grouping is numbered starting with `0`. Here are some examples of fact map keys:

| Fact Map Key | Description                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------- |
| `0!T`        | The first item in the first-level grouping.                                                  |
| `1!T`        | The second item in the first-level grouping.                                                 |
| `0_0!T`      | The first item in the first-level grouping and the first item in the second-level grouping.  |
| `0_1!T`      | The first item in the first-level grouping and the second item in the second-level grouping. |

Let’s look at examples of how fact map keys represent data as it appears in a Salesforce tabular, summary, or matrix report.

## Tabular Report Fact Map

Here’s an example of an opportunities report in tabular format. Since tabular reports don’t have groupings, all of the record level data and summaries are expressed by the `T!T` key, which refers to the grand total.

![Tabular Report Fact Map Keys](https://developer.salesforce.com/media/apex-dev/analyticsapi_tabularfactmap.png)

## Summary Report Fact Map

This example shows how the values in a summary report are represented in the fact map.

![Summary Report Fact Map Keys](https://developer.salesforce.com/media/apex-dev/analyticsapi_summaryfactmap.png)

|                  |                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------- |
| **Fact Map Key** | **Description**                                                                               |
| `0!T`            | Summary for the value of opportunities in the Prospecting stage.                              |
| `1_0!T`          | Summary of the probabilities for the Manufacturing opportunities in the Needs Analysis stage. |

## Matrix Report Fact Map

Here’s an example of some fact map keys for data in a matrix opportunities report with a couple of row and column groupings.

![Matrix Fact Map Keys](https://developer.salesforce.com/media/apex-dev/analyticsapi_matrixfactmap.png)

| **Fact Map Key** | **Description**                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------ |
| `0!0`            | Total opportunity amount in the Prospecting stage in Q4 2010.                                          |
| `0_0!0_0`        | Total opportunity amount in the Prospecting stage in the Manufacturing sector in October 2010.         |
| `2_1!1_1`        | Total value of opportunities in the Value Proposition stage in the Technology sector in February 2011. |
| `T!T`            | Grand total summary for the report.                                                                    |
