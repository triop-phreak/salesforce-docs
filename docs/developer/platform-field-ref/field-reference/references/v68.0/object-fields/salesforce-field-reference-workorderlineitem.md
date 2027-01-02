---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dccfbe041e8249f3f3caa553eaf132d8a62377a4e65af63479d48d6bd7b76f5
title: WorkOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4481ee21824426e166ea70dbf7941167e91704e29c1217b68ddc19b33f302fc
products:
  - Salesforce Platform
---

# WorkOrderLineItem

Represents a subtask on a work order in field service. This object is available in API version 36.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkOrderLineItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderlineitem.htm) in the *Energy and Utilities Cloud Developer Guide*, *Field Service Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`AssetId`|Asset ID|reference| |18| | |
|`AssetWarrantyId`|Asset Warranty ID|reference| |18| | |
|`City`|City|string| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Discount`|Discount|percent| | |5|2|
|`Duration`|Duration|double| | |18|2|
|`DurationInMinutes`|Duration in Minutes|double| | |18|2|
|`DurationType`|Duration Type|picklist| |255| | |
|`EndDate`|End Date|datetime| | | | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Work Order Line Item ID|id| |18| | |
|`IsClosed`|Is Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGeneratedFromMaintenancePlan`|Generated from maintenance plan|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LineItemNumber`|Work Order Line Item Number|string| |255| | |
|`ListPrice`|List Price|currency| | |18|2|
|`LocationId`|Location ID|reference| |18| | |
|`Longitude`|Longitude|double| | |18|15|
|`MaintenancePlanId`|Maintenance Plan ID|reference| |18| | |
|`MaintenanceWorkRuleId`|Maintenance Work Rule ID|reference| |18| | |
|`MinimumCrewSize`|Minimum Crew Size|int|9| | | |
|`OrderId`|Order ID|reference| |18| | |
|`ParentWorkOrderLineItemId`|Parent Work Order Line Item ID|reference| |18| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`PricebookEntryId`|Product ID|reference| |18| | |
|`Priority`|Priority|picklist| |40| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductServiceCampaignId`|Product Service Campaign ID|reference| |18| | |
|`ProductServiceCampaignItemId`|Product Service Campaign Item ID|reference| |18| | |
|`Quantity`|Quantity|double| | |12|2|
|`RecommendedCrewSize`|Recommended Crew Size|int|9| | | |
|`ReturnOrderId`|Return Order ID|reference| |18| | |
|`ReturnOrderLineItemId`|Return Order Line Item ID|reference| |18| | |
|`RootWorkOrderLineItemId`|Root Work Order Line Item ID|reference| |18| | |
|`ServiceAppointmentCount`|Service Appointment Count|int|9| | | |
|`ServiceReportTemplateId`|Service Report Layout ID|reference| |18| | |
|`ServiceTerritoryId`|Territory ID|reference| |18| | |
|`StartDate`|Start Date|datetime| | | | |
|`State`|State/Province|string| |80| | |
|`Status`|Status|picklist| |40| | |
|`StatusCategory`|Status Category|picklist| |255| | |
|`Street`|Street|textarea| |255| | |
|`Subject`|Subject|string| |255| | |
|`Subtotal`|Subtotal|currency| | |18|2|
|`SuggestedMaintenanceDate`|Suggested Maintenance Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalPrice`|Total Price|currency| | |18|2|
|`UnitPrice`|Unit Price|currency| | |18|2|
|`WorkOrderId`|Work Order ID|reference| |18| | |
|`WorkTypeId`|Work Type ID|reference| |18| | |

## WorkOrderLineItemFeed

Feed tracking for WorkOrderLineItem.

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

## WorkOrderLineItemHistory

Represents the history of changes made to tracked fields on a work order line item. This object is available in API version 36.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkOrderLineItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorderlineitemhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Work Order Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WorkOrderLineItemId`|Work Order Line Item ID|reference| |18| | |

