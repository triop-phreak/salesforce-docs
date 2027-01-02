---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71a04bafca9c2df3e93f4597478365959fb03f3a7191c13d84bdd95862acb956
title: PartyRelationshipGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyrelationshipgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyrelationshipgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 508af8d4418a8f43d01f9d6119f2350147857efcbe596a9e1e77bd28edb5962b
products:
  - Salesforce Platform
---

# PartyRelationshipGroup

Represents a group of people living together such as a household, or a group of people affiliated with each other. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyRelationshipGroup in the *Automotive Cloud Developer Guide*, *Industries Common Resources Developer Guide*, and *Nonprofit Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EndDate`|End Date|date| | | | |
|`GroupIncome`|Group Income|currency| | |18|2|
|`GroupSize`|Group Size|int|9| | | |
|`HousingType`|Housing Type|picklist| |40| | |
|`Id`|Party Relationship Group ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PrimaryAddress`|Primary Address|address| | | | |
|`PrimaryCity`|Primary Address City|string| |40| | |
|`PrimaryCountry`|Primary Address Country|string| |80| | |
|`PrimaryGeocodeAccuracy`|Primary Address Geocode Accuracy|picklist| |40| | |
|`PrimaryLatitude`|Primary Address Latitude|double| | |18|15|
|`PrimaryLongitude`|Primary Address Longitude|double| | |18|15|
|`PrimaryPostalCode`|Primary Address Postal Code|string| |20| | |
|`PrimaryState`|Primary Address State|string| |80| | |
|`PrimaryStreet`|Primary Address Street|textarea| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`Subtype`|Subtype|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

## PartyRelationshipGroupFeed

Feed tracking for PartyRelationshipGroup.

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

## PartyRelationshipGroupHistory

History for tracked fields of PartyRelationshipGroup.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Relationship Group History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyRelationshipGroupId`|Party Relationship Group ID|reference| |18| | |

