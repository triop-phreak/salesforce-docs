---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a0d3b6dc933f3eb0e7e29ba000c16c4825ffc34d9a3c4cbf70315679dc2a9e5
title: WorkReportLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workreportlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workreportlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9611d32e60de87dac9aa7964b570a57905bac3626e62c6d5cd69fe366b50a2d0
products:
  - Salesforce Platform
---

# WorkReportLineItem

Represents one measure of work performed by a contractor business for a consumer at a location within a program. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see WorkReportLineItem in the *Energy and Utilities Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ContractorAccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomerFirstName`|Customer First Name|string| |255| | |
|`CustomerLastName`|Customer Last Name|string| |255| | |
|`Description`|Description|string| |255| | |
|`ExternalDocumentIdentifier`|External Document Identifier|string| |255| | |
|`HasError`|Error|boolean| | | | |
|`Id`|Work Report Line Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LaborCost`|Labor Cost|currency| | |18|2|
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`LocationStreetAddress`|Customer Street Address|string| |255| | |
|`MaterialCost`|Material Cost|currency| | |18|2|
|`Measure`|Measure|string| |255| | |
|`Name`|Name|string| |255| | |
|`OtherCost`|Other Cost|currency| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessingStatus`|Processing Status|picklist| |255| | |
|`ProductQuantity`|Product Quantity|int|9| | | |
|`ProgramProductId`|Program Product ID|reference| |18| | |
|`ProjectName`|Project Name|string| |255| | |
|`ServiceDate`|Service Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCost`|Total Cost|currency| | |18|2|
|`UploadedById`|User ID|reference| |18| | |
|`WorkReportId`|Work Report ID|reference| |18| | |

## WorkReportLineItemFeed

Feed tracking for WorkReportLineItem.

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

## WorkReportLineItemHistory

History for tracked fields of WorkReportLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Work Report Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WorkReportLineItemId`|Work Report Line Item ID|reference| |18| | |

## WorkReportLineItemShare

Sharing for WorkReportLineItem.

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

