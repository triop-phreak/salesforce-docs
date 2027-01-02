---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5038cb8e5a5a060c8e47697272fafb7e00b9fa6471caef9d1bde53aef687cb58
title: QueryAggregation Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/queryaggregation/apex-enum-datasource-queryaggregation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-datasource-queryaggregation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66a1d844448690f85784681b2b00cd5b276ee4272c58cc739e3f63196b637a15
products:
  - Salesforce Platform
---

# QueryAggregation Enum

Specifies how to aggregate a column in a query.

## Usage

Used by the [aggregation](https://developer.salesforce.com/docs/platform/apex-ref/references/columnselection/apex-class-datasource-columnselection.md#aggregation) property on the [DataSource.ColumnSelection](https://developer.salesforce.com/docs/platform/apex-ref/references/columnselection/apex-class-datasource-columnselection.md) class.

## Enum Values

The following are the values of the `DataSource.QueryAggregation` enum.

|Value|Description|
|-----|-----------|
|`AVG`|Reserved for future use.|
|`COUNT`|Returns the number of rows that meet the query criteria.|
|`MAX`|Reserved for future use.|
|`MIN`|Reserved for future use.|
|`NONE`|No aggregation.|
|`SUM`|Reserved for future use.|

