---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00e62768837cc4479e0e99043abeb99987fba68d504fafbfec87e908109a9227
title: Changes to Resource Property Names
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/reports/sforce-analytics-rest-api-fieldnames-changed.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-fieldnames-changed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31553762e36f22bb63b14f75d64df32dfe0b1e47b84e2173fd3525def6bf4533
products:
  - CRM Analytics
---

# Changes to Resource Property Names

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Resource|Property in version 27.0 was called|Same property in version 28.0 is called|
|--------|-----------------------------------|---------------------------------------|
|Report Describe|`reportAggregateColumnInfo`|`aggregateColumnInfo`|
|Report Describe|`reportDimensionColumnInfo`|`groupingColumnInfo`|
|Report Describe|`displayName`|`masterLabel`|
|Report Describe|`columnSummaryLevel`|`acrossGroupingContext`|
|Report Describe|`rowSummaryLevel`|`downGroupingContext`|
|Report Describe|`devname`|`developerName`|
|Report Describe|`acrossDimensions`|`groupingsAcross`|
|Report Describe|`downDimensions`|`groupingsDown`|
|Report Execute|`aggs`|`aggregates`|

