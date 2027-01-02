---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c3521a715fd0d96b4d7d1f8fb7db75f820ad45670323c30e0364ba95d302206
title: DateGranularity Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/dategranularity/apex-enum-reports-dategranularity.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-reports-dategranularity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dea8af7ad45ea452e3171b6780423e1d1e05c5f40de9b934491bff1b3b0332ba
products:
  - Salesforce Platform
---

# DateGranularity Enum

The `Reports.DateGranularity` enum describes the date interval that is used for grouping.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

The `GroupingInfo.getDateGranularity` method returns a `Reports.DateGranularity` enum value. The `GroupingInfo.setDateGranularity` method takes the enum value as an argument.

## Enum Values

The following are the values of the `Reports.DateGranularity` enum.

|Value|Description|
|-----|-----------|
|`DAY`|The day of the week (Monday–Sunday)|
|`DAY_IN_MONTH`|The day of the month (1–31)|
|`FISCAL_PERIOD`|The fiscal period|
|`FISCAL_QUARTER`|The fiscal quarter|
|`FISCAL_WEEK`|The fiscal week|
|`FISCAL_YEAR`|The fiscal year|
|`MONTH`|The month (January–December)|
|`MONTH_IN_YEAR`|The month number (1–12)|
|`NONE`|No date grouping|
|`QUARTER`|The quarter number (1–4)|
|`WEEK`|The week number (1–52)|
|`YEAR`|The year number (####)|

