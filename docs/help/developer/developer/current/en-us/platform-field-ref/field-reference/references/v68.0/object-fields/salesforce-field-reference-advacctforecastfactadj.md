---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2233913c7891b13fe670761192af047fabc91f7b4990250ce50416015a381cb5
title: AdvAcctForecastFactAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-advacctforecastfactadj.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-advacctforecastfactadj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1d9d6537182883c796a9081660d36c66dbcf17159efd5bdda66ffd20b901dd5
products:
  - Salesforce Platform
---

# AdvAcctForecastFactAdj

Represents information about adjustments made to advanced account forecast fact records. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AdvAcctForecastFactAdj in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedById`|User ID|reference| |18| | |
|`AdvAcctForecastFactId`|Advanced Account Forecast Fact ID|reference| |18| | |
|`Comment`|Comment|textarea| |2000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Advanced Account Forecast Fact Adjustment ID|id| |18| | |
|`InitialValue`|Initial Value|double| | |18|6|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UpdatedValue`|Updated Value|double| | |18|6|

## AdvAcctForecastFactAdjShare

Sharing for AdvAcctForecastFactAdj.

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

