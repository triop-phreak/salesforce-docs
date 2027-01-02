---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 333839c0047626956db5a54e41592ebd93d80ccc70f05e432fb66b85722c98d1
title: FilterType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/filtertype/apex-enum-datasource-filtertype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-datasource-filtertype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eda5e2ba4dc5d9bcf3e5aecbaad6227ca700a3d1f4adc755ceb9179424686c32
products:
  - Salesforce Platform
---

# FilterType Enum

Referenced by the `type` property on a `DataSource.Filter`.

## Usage

Determines how to limit the returned data.

## Enum Values

The following are the values of the `DataSource.FilterType` enum.

|Value|Description|
|-----|-----------|
|`AND_`|This compound filter type returns all rows that match all the subfilters.|
|`CONTAINS`|Simple comparative filter type.|
|`ENDS_WITH`|Simple comparative filter type.|
|`EQUALS`|Simple comparative filter type.|
|`GREATER_THAN`|Simple comparative filter type.|
|`GREATER_THAN_OR_EQUAL_TO`|Simple comparative filter type.|
|`LESS_THAN`|Simple comparative filter type.|
|`LESS_THAN_OR_EQUAL_TO`|Simple comparative filter type.|
|`LIKE_`|Simple comparative filter type.|
|`NOT_`|This compound filter type returns the rows that don’t match the subfilter.|
|`NOT_EQUALS`|Simple comparative filter type.|
|`OR_`|This compound filter type returns all rows that match any of the subfilters.|
|`STARTS_WITH`|Simple comparative filter type.|

