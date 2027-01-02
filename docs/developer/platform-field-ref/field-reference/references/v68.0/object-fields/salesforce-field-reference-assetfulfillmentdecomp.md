---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89be65b9444c595d277b7838300dd1c57cbb925df18cf223c255e54774c07902
title: AssetFulfillmentDecomp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetfulfillmentdecomp.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetfulfillmentdecomp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6a9bf1a6a50a560c0a67f86c6771b89b1d9c29c0c189ad0fd114dbe3c8e1e37
products:
  - Salesforce Platform
---

# AssetFulfillmentDecomp

Represents the relationship between an ordered asset and its corresponding fulfillment asset. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AssetFulfillmentDecomp in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndTime`|End Time|datetime| | | | |
|`FulfillmentSourceAssetId`|Fulfillment Source Asset ID|reference| |18| | |
|`FulfillmentTargetAssetId`|Fulfillment Asset ID|reference| |18| | |
|`Id`|Asset Fulfillment Decomp ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsUsedForFulfmtAssetActivation`|Used For Fulfillment Asset Activation?|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelationshipType`|Relationship Type|picklist| |255| | |
|`SegmentIdentifier`|Segment Identifier|string| |255| | |
|`StartTime`|Start Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## AssetFulfillmentDecompHistory

History for tracked fields of AssetFulfillmentDecomp.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetFulfillmentDecompId`|Asset Fulfillment Decomp ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Asset Fulfillment Decomposition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AssetFulfillmentDecompShare

Sharing for AssetFulfillmentDecomp.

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

