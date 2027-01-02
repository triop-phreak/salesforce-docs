---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1242615b25697a89404900290c375b99e2c2a8c44f9b7b784900d05699dfe73
title: DeliveryEstimationSetup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-deliveryestimationsetup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-deliveryestimationsetup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a244e9007f2f10fad94191cc1ddc5572a57b6fe52625661896567ae7d0a1d815
products:
  - Salesforce Platform
---

# DeliveryEstimationSetup

Shows the configuration options for the commerce delivery service offered through a web store or sales channel. Includes settings such as delivery location group, channel, fulfillment types, and default fulfillment time. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DeliveryEstimationSetup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_deliveryestimationsetup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChannelId`|Channel ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefaultBusinessHoursId`|Business Hours ID|reference| |18| | |
|`DefaultPickupTime`|Default Pickup Time|time| | | | |
|`DefaultProcessingTime`|Default Processing Time|int|9| | | |
|`DefaultProcessingTimeUnit`|Default Processing Time Unit|picklist| |255| | |
|`ExternalReference`|External Reference|string| |255| | |
|`FridayPickUpTime`|Friday Pickup Time|time| | | | |
|`Id`|Delivery Estimation Setup ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnabled`|Is Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSyncedById`|User ID|reference| |18| | |
|`LastSyncedDate`|Last Synced Date|datetime| | | | |
|`LastSyncedMessage`|Last Synced Message|textarea| |10000| | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationGroupId`|Location Group ID|reference| |18| | |
|`MondayPickUpTime`|Monday Pickup Time|time| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SaturdayPickUpTime`|Saturday Pickup Time|time| | | | |
|`ServiceRegion`|Service Region|string| |256| | |
|`SundayPickUpTime`|Sunday Pickup Time|time| | | | |
|`SyncStatus`|Sync Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ThursdayPickUpTime`|Thursday Pickup Time|time| | | | |
|`TuesdayPickUpTime`|Tuesday Pickup Time|time| | | | |
|`WednesdayPickUpTime`|Wednesday Pickup Time|time| | | | |

## DeliveryEstimationSetupFeed

Feed tracking for DeliveryEstimationSetup.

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

## DeliveryEstimationSetupHistory

History for tracked fields of DeliveryEstimationSetup.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DeliveryEstimationSetupId`|Delivery Estimation Setup ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Delivery Estimation Setup History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## DeliveryEstimationSetupShare

Sharing for DeliveryEstimationSetup.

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

