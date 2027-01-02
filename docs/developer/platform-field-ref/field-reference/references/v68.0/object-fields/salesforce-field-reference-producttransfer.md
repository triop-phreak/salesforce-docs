---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 153d9b73d74f3ef3a5f1e0a73625491a501e35a59eefa49e7c146b94edaf2bac
title: ProductTransfer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-producttransfer.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-producttransfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee3673cc50f6c7051c93cf336359bd36f3b5c675126efbdef04bb6ce69f371df
products:
  - Salesforce Platform
---

# ProductTransfer

Represents the transfer of inventory between locations in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductTransfer](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_producttransfer.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DestinationLocationId`|Destination Location ID|reference| |18| | |
|`ExpectedPickupDate`|Expected Pickup Date|datetime| | | | |
|`Id`|Product Transfer ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProduct2Serialized`|Serialized|boolean| | | | |
|`IsReceived`|Received|boolean| | | | |
|`IsSent`|Sent|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Product2Id`|Product ID|reference| |18| | |
|`Product2TransferRecordMode`|Transfer Record Mode|picklist| |255| | |
|`ProductRequestId`|Product Request ID|reference| |18| | |
|`ProductRequestLineItemId`|Product Request Line Item ID|reference| |18| | |
|`ProductTransferNumber`|Product Transfer Number|string| |255| | |
|`ProductionBatchId`|Production Batch ID|reference| |18| | |
|`QuantityReceived`|Quantity Received|double| | |18|2|
|`QuantitySent`|Quantity Sent|double| | |18|2|
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`ReceivedById`|Received by ID|reference| |18| | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`ReturnOrderLineItemId`|Return Order Line Item ID|reference| |18| | |
|`ShipmentExpectedDeliveryDate`|Shipment Expected Delivery Date|datetime| | | | |
|`ShipmentId`|Shipment ID|reference| |18| | |
|`ShipmentStatus`|Shipment Status|picklist| |40| | |
|`ShipmentTrackingNumber`|Shipment Tracking Number|string| |255| | |
|`ShipmentTrackingUrl`|Shipment Tracking URL|url| |255| | |
|`SourceLocationId`|Source Location ID|reference| |18| | |
|`SourceProductItemId`|Source Product Item ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductTransferFeed

Feed tracking for ProductTransfer.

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

## ProductTransferHistory

History for tracked fields of ProductTransfer.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Transfer History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductTransferId`|Product Transfer ID|reference| |18| | |

## ProductTransferShare

Sharing for ProductTransfer.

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

