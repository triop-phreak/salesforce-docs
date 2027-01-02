---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2963306838f9596c92fa240b823d755b99e3ada4c04907058d631af9a81697d2
title: ProductItemAddlTrxn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productitemaddltrxn.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productitemaddltrxn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cec94d7971a0a474fe3e64d713d7cb4b6f1ae9512b38a2675bea250b87da9a3d
products:
  - Salesforce Platform
---

# ProductItemAddlTrxn

Represents an individual transaction that records a change in the state and quantity of a specific product item. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductItemAddlTrxn in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|Product Item Additional Transaction ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductBatchItemId`|Product Batch Item ID|reference| |18| | |
|`ProductItemId`|Product Item ID|reference| |18| | |
|`ProductItemState`|Product Item State|picklist| |255| | |
|`Quantity`|Quantity|double| | |16|2|
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionDate`|Transaction Date|datetime| | | | |
|`TransactionStatus`|Transaction Status|picklist| |255| | |
|`TransactionStatusMessage`|Transaction Status Message|textarea| |1000| | |
|`TransactionType`|Transaction Type|picklist| |255| | |

## ProductItemAddlTrxnHistory

History for tracked fields of ProductItemAddlTrxn.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Item Additional Transaction History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductItemAddlTrxnId`|Product Item Additional Transaction ID|reference| |18| | |

## ProductItemAddlTrxnShare

Sharing for ProductItemAddlTrxn.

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

