---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 429a510e3e0ae352b040e6068811dca20927e98c04e11d7f4a16b56e05deac22
title: Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-asset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8b63b45086741eaf2fe86ffbae48d7edecec3eb660649a852ac885b432629d4
products:
  - Salesforce Platform
---

# Asset

Represents an item of commercial value, such as a product sold by your company or a competitor, that a customer has purchased.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Asset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm) in the *Consumer Goods Cloud Developer Guide*, *Field Service Developer Guide*, *Object Reference for the Salesforce Platform*, and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Address`|Address|address| | | | |
|`AssetLevel`|Asset Level|int|9| | | |
|`AssetProvidedById`|Asset Provided By ID|reference| |18| | |
|`AssetServicedById`|Asset Serviced By ID|reference| |18| | |
|`AssetTypeId`|Asset Type ID|reference| |18| | |
|`Availability`|Availability|percent| | |5|2|
|`AverageUptimePerDay`|Average Uptime Per Day|double| | |18|2|
|`BindingInstanceTargetId`|BindingInstanceTarget ID|reference| |18| | |
|`City`|City|string| |40| | |
|`ConsequenceOfFailure`|Consequence Of Failure|picklist| |255| | |
|`ContactId`|Contact ID|reference| |18| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrentAmount`|Current Amount|currency| | |18|2|
|`CurrentLifecycleEndDate`|Current Lifecycle End Date|datetime| | | | |
|`CurrentMrr`|Current Monthly Recurring Revenue|currency| | |18|2|
|`CurrentQuantity`|Current Quantity|double| | |14|2|
|`CurrentQuantityUnitId`|Unit of Measure ID|reference| |18| | |
|`DataPyTag__c`|DataPyTag|double| | |4|1|
|`Description`|Description|textarea| |32000| | |
|`DigitalAssetStatus`|Digital Asset Status|picklist| |255| | |
|`DoesAutomaticallyRenew`|Automatically Renew|boolean| | | | |
|`ExternalIdentifier`|External Id|string| |255| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`HasLifecycleManagement`|Lifecycle-managed asset|boolean| | | | |
|`Id`|Asset ID|id| |18| | |
|`InstallDate`|Install Date|date| | | | |
|`IsCompetitorProduct`|Competitor Asset|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInternal`|Internal Asset|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LifecycleEndDate`|Lifecycle End Date|datetime| | | | |
|`LifecycleStartDate`|Lifecycle Start Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Longitude`|Longitude|double| | |18|15|
|`ManufactureDate`|Manufacture Date|date| | | | |
|`MeanTimeBetweenFailures`|Average Time Between Failures|double| | |18|2|
|`MeanTimeToRepair`|Average Time to Repair|double| | |18|2|
|`Name`|Asset Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent Asset ID|reference| |18| | |
|`PostalCode`|Postal Code|string| |20| | |
|`Price`|Price|currency| | |18|2|
|`PricingSource`|Pricing Source|picklist| |40| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductCode`|Product Code|string| |255| | |
|`ProductDescription`|Product Description|string| |4000| | |
|`ProductFamily`|Product Family|picklist| |255| | |
|`PurchaseDate`|Purchase Date|date| | | | |
|`Quantity`|Quantity|double| | |12|2|
|`Reliability`|Reliability|percent| | |5|2|
|`RenewalTerm`|Renewal Term|double| | |18|2|
|`RenewalTermUnit`|Renewal Term Unit|picklist| |40| | |
|`RootAssetId`|Root Asset ID|reference| |18| | |
|`SerialNumber`|Serial Number|string| |80| | |
|`State`|State|string| |80| | |
|`Status`|Status|picklist| |255| | |
|`StatusReason`|Status Reason|picklist| |255| | |
|`StockKeepingUnit`|Product SKU|string| |180| | |
|`Street`|Street|textarea| |255| | |
|`SumDowntime`|Cumulative Downtime|double| | |18|2|
|`SumUnplannedDowntime`|Cumulative Unplanned Downtime|double| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalLifecycleAmount`|Total Lifecycle Amount|currency| | |18|2|
|`UnitPriceUplift`|Unit Price Uplift|percent| | |5|2|
|`UptimeRecordEnd`|Uptime Record End Date|datetime| | | | |
|`UptimeRecordStart`|Uptime Record Start Date|datetime| | | | |
|`UsageEndDate`|Usage End Date|date| | | | |
|`Uuid`|Unique Identifier|string| |255| | |

## AssetFeed

Feed tracking for Asset.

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

## AssetHistory

History for tracked fields of Asset.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Asset History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AssetShare

Represents a sharing entry on an Asset. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetshare.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetAccessLevel`|Asset Access|picklist| |40| | |
|`AssetId`|Asset ID|reference| |18| | |
|`Id`|Asset Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

