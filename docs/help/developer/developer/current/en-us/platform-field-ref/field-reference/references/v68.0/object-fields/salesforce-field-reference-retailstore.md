---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70705fea9203aa1a49a8ce949cb1481f757dd98086b0b6a0fdadc942a915085f
title: RetailStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-retailstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-retailstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14d41753666bf122d7a99ff6ba5549b3ea9a287e1f00d4b6fb4e9cd0eb195336
products:
  - Salesforce Platform
---

# RetailStore

Create records for physical retail stores associated to business accounts. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RetailStore in the *Consumer Goods Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Address`|Address|address| | | | |
|`City`|City|string| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliveryFrequency`|Delivery Frequency|int|9| | | |
|`DeliveryFrequencyType`|Delivery Frequency Type|picklist| |255| | |
|`DeliveryMethod`|Delivery Method|picklist| |40| | |
|`Description`|Description|textarea| |1000| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Retail Store ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LocationId`|Location ID|reference| |18| | |
|`Longitude`|Longitude|double| | |18|15|
|`Name`|Name|string| |255| | |
|`OperatingHoursId`|Operating Hour ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentMethod`|Payment Method|picklist| |40| | |
|`PostalCode`|Postal Code|string| |20| | |
|`PreferredVisitHoursId`|Operating Hour ID|reference| |18| | |
|`PrimaryContactId`|Contact ID|reference| |18| | |
|`Priority`|Priority|picklist| |255| | |
|`RecommendedVisitFrequency`|Recommended Visit Frequency|int|9| | | |
|`RecommendedVisitFrequencyType`|Recommended Visit Frequency Type|picklist| |255| | |
|`RetailLocationGroupId`|Retail Store Group ID|reference| |18| | |
|`State`|State|string| |80| | |
|`StoreType`|Store Type|picklist| |40| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RetailStoreFeed

Feed tracking for RetailStore.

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

## RetailStoreHistory

History for tracked fields of RetailStore.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Retail Store History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RetailStoreId`|Retail Store ID|reference| |18| | |

## RetailStoreShare

Sharing for RetailStore.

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

