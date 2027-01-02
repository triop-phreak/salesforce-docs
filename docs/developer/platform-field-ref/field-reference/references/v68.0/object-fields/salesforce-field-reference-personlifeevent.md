---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75644bf9ff2881796567098125436741656d1a8565999b8b72adfc9899fd7476
title: PersonLifeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personlifeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personlifeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f54b855d66cfc3974a0d7681be281c0721bfeec64c4de6b8ad5cd64ef7fae6
products:
  - Salesforce Platform
---

# PersonLifeEvent

Represents the life events of an individual, such as marriage, birth of a child, birthday, engagement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PersonLifeEvent in the *Agentforce Health Developer Guide*, *Developer Guide*, *Education Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventDate`|Event Date|datetime| | | | |
|`EventDescription`|Event Description|textarea| |32000| | |
|`EventLocation`|Event Location|address| | | | |
|`EventLocationCity`|Event Location City|string| |40| | |
|`EventLocationCountry`|Event Location Country|string| |80| | |
|`EventLocationGeocodeAccuracy`|Event Location Geocode Accuracy|picklist| |40| | |
|`EventLocationLatitude`|Event Location Latitude|double| | |18|15|
|`EventLocationLongitude`|Event Location Longitude|double| | |18|15|
|`EventLocationPostalCode`|Event Location Postal Code|string| |20| | |
|`EventLocationState`|Event Location State|string| |80| | |
|`EventLocationStreet`|Event Location Street|textarea| |255| | |
|`EventType`|Event Type|picklist| |40| | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`ExpirationDescription`|Expiration Description|textarea| |32000| | |
|`Id`|Person Life Event ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExpired`|Expired|boolean| | | | |
|`IsTentative`|Tentative|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Event Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrimaryPersonId`|Contact ID|reference| |18| | |
|`RelatedPersonId`|Contact ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PersonLifeEventFeed

Feed tracking for PersonLifeEvent.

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

## PersonLifeEventHistory

History for tracked fields of PersonLifeEvent.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Person Life Event History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PersonLifeEventId`|Person Life Event ID|reference| |18| | |

## PersonLifeEventShare

Sharing for PersonLifeEvent.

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

