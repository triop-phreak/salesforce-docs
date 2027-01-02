---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a3d97b7d84f9e3b99e5037b77ea2e493be6536a6000a8f5b2be8737f75b034c
title: AssignedResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assignedresource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assignedresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d93a30d16febf25712c2c9604fb25bd90fe68697d0bd13fdb99f8b316a2a5b22
products:
  - Salesforce Platform
---

# AssignedResource

Represents a service resource who is assigned to a service appointment in Field Service and Lightning Scheduler. Assigned resources appear in the Assigned Resources related list on service appointments. This object is available in API version 38.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssignedResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assignedresource.htm) in the *Field Service Developer Guide*, *Object Reference for the Salesforce Platform*, and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualTravelTime`|Actual Travel Time (Minutes)|double| | |18|2|
|`ApptAssistantInfoUrl`|Appointment Assistant Info URL|textarea| |4000| | |
|`AssignedResourceNumber`|Assigned Resource Number|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EstimatedTravelTime`|Estimated Travel Time (Minutes)|double| | |18|2|
|`EventId`|Activity ID|reference| |18| | |
|`Id`|Assigned Resource ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimaryResource`|Primary Resource|boolean| | | | |
|`IsRequiredResource`|Required Resource|boolean| | | | |
|`IsTravelFromHomeBase`|Travel Is From Home Base|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LocationStatus`|Location Status|picklist| |255| | |
|`Role`|Role|picklist| |40| | |
|`ServiceAppointmentId`|Service Appointment ID|reference| |18| | |
|`ServiceCrewId`|Service Crew ID|reference| |18| | |
|`ServiceResourceId`|Service Resource ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Transaction`|Transaction|string| |255| | |
|`TravelTimeBuffer`|Travel Time Buffer (in minutes)|int|9| | | |

## AssignedResourceFeed

Feed tracking for AssignedResource.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## AssignedResourceHistory

History for tracked fields of AssignedResource.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignedResourceId`|Assigned Resource ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Assigned Resource History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

