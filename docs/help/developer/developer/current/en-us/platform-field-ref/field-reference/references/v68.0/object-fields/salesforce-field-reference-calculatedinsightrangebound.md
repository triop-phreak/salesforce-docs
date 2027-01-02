---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f33de37d83792e64cad58aa85a83732cf9c16965ee59f570ef2b1657b997532b
title: CalculatedInsightRangeBound
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-calculatedinsightrangebound.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-calculatedinsightrangebound.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dede9ee613619b7d5e3184b791353005f71adfdf1cb6b44cf76bf3ecad337d6
products:
  - Salesforce Platform
---

# CalculatedInsightRangeBound

Stores the information required to calculate a range-bound data insight. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CalculatedInsightRangeBound](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_calculatedinsightrangebound.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Calculated Insight Range Bound ID|id| |18| | |
|`InsightName`|Insight Name|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowerBoundRange`|Lower Bound|double| | |18|0|
|`Name`|Name|string| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SalesStoreId`|Store ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UpperBoundRange`|Upper Bound|double| | |18|0|

## CalculatedInsightRangeBoundShare

Sharing for CalculatedInsightRangeBound.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

