---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98cc1fc433d5b7fc6c0c523b4a45b3dbd3132c05f0a31dae4b568453a0ba5efa
title: RecordAggregationResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recordaggregationresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recordaggregationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d54f9f163a5965f3916f854e680c4371282cb23aee9b57ce36f6b1014b6e2c3
products:
  - Salesforce Platform
---

# RecordAggregationResult

Represents a data aggregation from one record to another record based on the record aggregation definition for the corresponding objects. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecordAggregationResult in the *Record Rollup Definitions Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateFromRecordId`|Aggregate From Record ID|reference| |18| | |
|`AggregateToRecordId`|Aggregate To Record ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Record Aggregation Result Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RecordAggregationDefinitionId`|Record Aggregation Definition ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RecordAggregationResultShare

Sharing for RecordAggregationResult.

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

