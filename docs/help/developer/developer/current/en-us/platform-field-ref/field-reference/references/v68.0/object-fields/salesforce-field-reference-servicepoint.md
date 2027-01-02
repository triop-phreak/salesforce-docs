---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb2de230d4bf843390cb6266218b7d9ac250e20798a3d7f49be49e2259b5bb23
title: ServicePoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-servicepoint.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-servicepoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbf2c5e1ed3841c8a99007c27f6147cf43f331e812edd8617976b08121281e92
products:
  - Salesforce Platform
---

# ServicePoint

Represents an entry point for services to a premises. The service provided to each service point is separately metered (or measured). Useful for energy services including electricity, water and gas services. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ServicePoint in the *Energy and Utilities Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivationDate`|Activation Date|date| | | | |
|`AirPressureArea`|Air Pressure Area|string| |255| | |
|`AverageMonthlyUsage`|Average Monthly Usage|int|9| | | |
|`CalorificValueDistrict`|CV District|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisconnectDate`|Disconnect Date|date| | | | |
|`DisconnectReason`|Disconnect Reason|string| |255| | |
|`DistributionArea`|Distribution Area|picklist| |40| | |
|`Distributor`|Distributor|string| |255| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`FieldServiceClass`|Field Service Class|picklist| |40| | |
|`GasPressureArea`|Gas Pressure Area|string| |255| | |
|`Id`|Service Point ID|id| |18| | |
|`InstallationType`|Installation Type|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOkToEnter`|Ok to Enter|boolean| | | | |
|`IsPremisesInfoOverridden`|Premises Info Overridden|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoadProfile`|Load Profile|picklist| |40| | |
|`MarketIdentifier`|Market Identifier|string| |255| | |
|`MeterReadInstructions`|Meter Read Instructions|string| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PremisesId`|Location ID|reference| |18| | |
|`ReconnectDate`|Reconnect Date|date| | | | |
|`ReconnectReason`|Reconnect Reason|string| |255| | |
|`ServiceType`|Service Type|picklist| |40| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemperatureArea`|Temperature Area|string| |255| | |
|`UtilityProvider`|Utility Provider|string| |255| | |
|`VoltageLevel`|Voltage Level|string| |255| | |
|`WaterPressureArea`|Water Pressure Area|string| |255| | |

## ServicePointFeed

Feed tracking for ServicePoint.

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

## ServicePointHistory

History for tracked fields of ServicePoint.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Service Point History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ServicePointId`|Service Point ID|reference| |18| | |

## ServicePointShare

Sharing for ServicePoint.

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

