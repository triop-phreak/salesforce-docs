---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85a232220a5b8d72c572336b9bb278fa144bead87a34ec00cbc2d5297c23582c
title: LeadLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-leadlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-leadlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b481ef08b7d83a54d6f9cdd39551c3d28bba7f2593e9169991827b7a2de87189
products:
  - Salesforce Platform
---

# LeadLineItem

Represents items such as vehicles, accessories, and parts that a lead is interested in. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LeadLineItem in the *Automotive Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalStatus`|Approval Status|picklist| |255| | |
|`AssetIdentificationNumber`|Asset Identification Number|string| |255| | |
|`Classification`|Classification|picklist| |255| | |
|`Condition`|Condition|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Lead Line Item ID|id| |18| | |
|`InterestType`|Interest Type|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemType`|Item Type|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`PriceType`|Price Type|picklist| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitPrice`|Unit Price|currency| | |18|0|

## LeadLineItemHistory

History for tracked fields of LeadLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Lead Line Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LeadLineItemId`|Lead Line Item ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

