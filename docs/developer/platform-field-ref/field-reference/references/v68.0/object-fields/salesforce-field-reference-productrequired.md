---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4850ddf0a4650dfd1db73dffa20e012c4cee483442c2862b6c0b3decfeb5b5a
title: ProductRequired
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productrequired.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productrequired.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff75221b3deff5ddf06ef13b585ec38a37f5b00f7f1b7e8cc58790b7e2161a5d
products:
  - Salesforce Platform
---

# ProductRequired

Represents a product that is needed to complete a work order or work order line item in field service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductRequired](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrequired.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Field Service Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Product Required ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ParentRecordId`|Parent Record ID|reference| |18| | |
|`ParentRecordType`|Parent Record Type|string| |50| | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProductName`|Product Name|string| |255| | |
|`ProductRequiredNumber`|Product Required Number|string| |255| | |
|`QuantityRequired`|Quantity Required|double| | |18|2|
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductRequiredFeed

Feed tracking for ProductRequired.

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

## ProductRequiredHistory

History for tracked fields of ProductRequired.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Required History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductRequiredId`|Product Required ID|reference| |18| | |

