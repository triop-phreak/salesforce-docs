---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1980dd16383a25b1941c968e4e2fcab4c84351e9352c6b0ec328b07d8c2f467d
title: ScorecardMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-scorecardmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-scorecardmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53f912c675af6e8dde2aa939e5ebfc122e5bbb2ac3b312fdf3fdd1bd0d611611
products:
  - Salesforce Platform
---

# ScorecardMetric

Stores information about a Salesforce report that is run and summarized to get a single value. The stored value is added as a metric to the related Scorecard object. This object is available in API version 40.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ScorecardMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_scorecardmetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |255| | |
|`Id`|Scorecard Metric Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ReportId`|Report ID|reference| |18| | |
|`ScorecardId`|Scorecard ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

