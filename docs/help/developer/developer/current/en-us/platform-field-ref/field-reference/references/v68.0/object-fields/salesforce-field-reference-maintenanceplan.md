---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d90ec9c973cd29f973bf8c218b8c1a3c5f3404fdcb70d7e882e0fcebde933e08
title: MaintenancePlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-maintenanceplan.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-maintenanceplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98b110547ccf1e25536a22983c21c97ee06fb30e9e8548cef137448d8d554f72
products:
  - Salesforce Platform
---

# MaintenancePlan

Represents a preventive maintenance schedule for one or more assets in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MaintenancePlan](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_maintenanceplan.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DoesAutoGenerateWorkOrders`|Auto-generate work orders|boolean| | | | |
|`DoesGenerateUponCompletion`|Generate new batch upon completion|boolean| | | | |
|`EndDate`|End Date|date| | | | |
|`GenerationHorizon`|Generation Horizon (Days)|int|9| | | |
|`GenerationTimeframe`|Generation Timeframe|int|9| | | |
|`GenerationTimeframeType`|Generation Timeframe Type|picklist| |255| | |
|`Id`|Maintenance Plan ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`MaintenancePlanNumber`|Maintenance Plan Number|string| |255| | |
|`MaintenancePlanTitle`|Maintenance Plan Title|string| |255| | |
|`MaintenanceWindowEndDays`|Maintenance Window End (Days)|int|9| | | |
|`MaintenanceWindowStartDays`|Maintenance Window Start (Days)|int|9| | | |
|`NextSuggestedMaintenanceDate`|Date of the first work order in the next batch|date| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ServiceContractId`|Service Contract ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SvcApptGenerationMethod`|Service Appointment Generation Method|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WorkOrderGenerationMethod`|Work Order Generation Method|picklist| |255| | |
|`WorkOrderGenerationStatus`|Work Order Generation Status|picklist| |255| | |
|`WorkTypeId`|Work Type ID|reference| |18| | |

## MaintenancePlanFeed

Feed tracking for MaintenancePlan.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## MaintenancePlanHistory

History for tracked fields of MaintenancePlan.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Maintenance Plan History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MaintenancePlanId`|Maintenance Plan ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MaintenancePlanShare

Sharing for MaintenancePlan.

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

