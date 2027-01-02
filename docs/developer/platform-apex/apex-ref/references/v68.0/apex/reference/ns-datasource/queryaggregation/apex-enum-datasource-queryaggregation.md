---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f80c187155d406ad54f8d6cb3b842a1b65ada3d8ebf0a94b5e3a738cc00004d9
title: QueryAggregation Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/queryaggregation/apex-enum-datasource-queryaggregation.md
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

