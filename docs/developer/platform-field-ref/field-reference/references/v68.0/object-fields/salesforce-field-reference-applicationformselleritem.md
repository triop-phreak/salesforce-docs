---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e3b4afa63992aca17c98022c06b6e5f8c154753c101712f01aeda9fbe95771e
title: ApplicationFormSellerItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicationformselleritem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicationformselleritem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 914aceeb91ff33c34eea64cdf95b800ac029fcdaa6e773f62e7fa24091366551
products:
  - Salesforce Platform
---

# ApplicationFormSellerItem

Represents a junction between an application form and a seller product. This object is available in API version 61.0 and later. Available with Digital Lending permission set.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicationFormSellerItem in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormProductId`|Application Form Product ID|reference| |18| | |
|`BuiltUpArea`|Built Up Area|int|9| | | |
|`BuiltUpAreaUnit`|Built Up Area Unit|picklist| |40| | |
|`ConstructionStage`|Construction Stage|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EngineNumber`|Engine Number|string| |255| | |
|`Id`|Application Form Seller Item ID|id| |18| | |
|`IntendedUse`|Intended Use|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemCondition`|Item Condition|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Make`|Make|string| |255| | |
|`Mileage`|Mileage|int|9| | | |
|`Model`|Model|string| |255| | |
|`Name`|Name|string| |255| | |
|`PartyFinancialAssetId`|Party Financial Asset ID|reference| |18| | |
|`Price`|Price|currency| | |18|2|
|`PropertyAddress`|Property Address|address| | | | |
|`PropertyAge`|Property Age|double| | |18|2|
|`PropertyCity`|Property City|string| |40| | |
|`PropertyCountry`|Property Country|string| |80| | |
|`PropertyGeocodeAccuracy`|Property Geocode Accuracy|picklist| |40| | |
|`PropertyLatitude`|Property Latitude|double| | |18|15|
|`PropertyLongitude`|Property Longitude|double| | |18|15|
|`PropertyPostalCode`|Property Postal Code|string| |20| | |
|`PropertyState`|Property State|string| |80| | |
|`PropertyStreet`|Property Street|textarea| |255| | |
|`PropertyUnitIdentifier`|Property Unit Identifier|string| |255| | |
|`ReferenceObjectId`|Reference Object ID|reference| |18| | |
|`ScheduledDeliveryDate`|Scheduled Delivery Date|date| | | | |
|`SellerId`|Account ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Trim`|Trim|string| |255| | |
|`Type`|Type|picklist| |40| | |
|`VehicleIdentificationNumber`|Vehicle Identification Number|string| |255| | |
|`VehicleRegistrationNumber`|Vehicle Registration Number|string| |255| | |
|`Year`|Year|int|9| | | |

## ApplicationFormSellerItemFeed

Feed tracking for ApplicationFormSellerItem.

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

## ApplicationFormSellerItemHistory

History for tracked fields of ApplicationFormSellerItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormSellerItemId`|Application Form Seller Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Application Form Seller Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

