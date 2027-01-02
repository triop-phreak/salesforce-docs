---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e581511b86342b15a5f34f8ed0d4e61ceb650551895ccb076b2d20af3ab6bd3b
title: ServiceTerritoryMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-serviceterritorymember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-serviceterritorymember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94ebe0da133a04169cf5b9a0be5cdfcd025627ce4a578990505645fa874d821d
products:
  - Salesforce Platform
---

# ServiceTerritoryMember

Represents a service resource who can be assigned in a service territory in Field Service, Salesforce Scheduler, or Workforce Engagement. This object is available in API version 38.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ServiceTerritoryMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceterritorymember.htm) in the *Automotive Cloud Developer Guide*, *Education Cloud Developer Guide*, *Field Service Developer Guide*, *Object Reference for the Salesforce Platform*, and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`City`|City|string| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataPyRef__c`|DataPyRef|string| |50| | |
|`DataPyTag__c`|DataPyTag|double| | |4|1|
|`EffectiveEndDate`|End Date|datetime| | | | |
|`EffectiveStartDate`|Start Date|datetime| | | | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Resource Territory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`Longitude`|Longitude|double| | |18|15|
|`MemberNumber`|Member Number|string| |255| | |
|`OperatingHoursId`|Operating Hour ID|reference| |18| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`Role`|Role|picklist| |40| | |
|`ServiceResourceId`|Resource ID|reference| |18| | |
|`ServiceTerritoryId`|Territory ID|reference| |18| | |
|`State`|State/Province|string| |80| | |
|`Street`|Address|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TerritoryType`|Territory Type|picklist| |255| | |
|`TravelModeId`|Travel Mode ID|reference| |18| | |

## ServiceTerritoryMemberFeed

Feed tracking for ServiceTerritoryMember.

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

## ServiceTerritoryMemberHistory

History for tracked fields of ServiceTerritoryMember.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Service Territory Member History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ServiceTerritoryMemberId`|Resource Territory ID|reference| |18| | |

