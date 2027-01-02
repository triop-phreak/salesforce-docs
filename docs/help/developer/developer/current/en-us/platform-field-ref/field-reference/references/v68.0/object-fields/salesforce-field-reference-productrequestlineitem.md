---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ea040d26cf56c1eccd2048027cc2ae7dc224bd5356c21687de5f91c69613cc2
title: ProductRequestLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productrequestlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productrequestlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a031e8532414f164129d3205b4e392bcca1ffe77a7ce5eb1d78a6da29a1fb44d
products:
  - Salesforce Platform
---

# ProductRequestLineItem

Represents a request for a part in field service. Product request line items are components of product requests.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductRequestLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrequestlineitem.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CareProgramEnrolleeId`|Care Program Enrollee ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DestinationLocationId`|Destination Location ID|reference| |18| | |
|`Id`|Product Request Line Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`NeedByDate`|Need By Date|datetime| | | | |
|`ParentId`|Product Request ID|reference| |18| | |
|`ProcessingStatus`|Processing Status|picklist| |255| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductRequestLineItemNumber`|Product Request Line Item Number|string| |255| | |
|`QuantityRequested`|Quantity Requested|double| | |18|2|
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`ShipToAddress`|Ship To Address|address| | | | |
|`ShipToCity`|City|string| |40| | |
|`ShipToCountry`|Country|string| |80| | |
|`ShipToGeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`ShipToLatitude`|Latitude|double| | |18|15|
|`ShipToLongitude`|Longitude|double| | |18|15|
|`ShipToPostalCode`|Zip/Postal Code|string| |20| | |
|`ShipToState`|State/Province|string| |80| | |
|`ShipToStreet`|Address|textarea| |255| | |
|`ShipmentType`|Shipment Type|picklist| |40| | |
|`SourceLocationId`|Source Location ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WorkOrderId`|Work Order ID|reference| |18| | |
|`WorkOrderLineItemId`|Work Order Line Item ID|reference| |18| | |

## ProductRequestLineItemFeed

Feed tracking for ProductRequestLineItem.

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

## ProductRequestLineItemHistory

History for tracked fields of ProductRequestLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Request Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductRequestLineItemId`|Product Request Line Item ID|reference| |18| | |

