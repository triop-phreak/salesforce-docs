---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cc6c37447c9d2073fae290ea6cd7ec38b4ed459e209f15bb7fd72d0a95a31a1
title: ProductFulfillmentDecompRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productfulfillmentdecomprule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productfulfillmentdecomprule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7be04672609e1633b303c4d3ff7f582866ca8b5bf0868c13c8d4bde64f3550bf
products:
  - Salesforce Platform
---

# ProductFulfillmentDecompRule

Represents a rule that determines how an order is broken into sub-orders with specific technical details that help in order fulfillment. It can be applied to a commercial or a technical product. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductFulfillmentDecompRule in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConditionData`|Condition|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DestinationIdentifier`|Destination Identifier|string| |255| | |
|`DestinationProductId`|Product ID|reference| |18| | |
|`ExecuteOnRuleId`|Ruleset ID|reference| |18| | |
|`Id`|Decomposition Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Decomposition Rule Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`SourceClassIdentifier`|Source Class Identifier|string| |255| | |
|`SourceIdentifier`|Source Identifier|string| |255| | |
|`SourceProductClassificationId`|Product Classification ID|reference| |18| | |
|`SourceProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductFulfillmentDecompRuleHistory

History for tracked fields of ProductFulfillmentDecompRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Fulfillment Decomposition Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductFulfillmentDecompRuleId`|Decomposition Rule ID|reference| |18| | |

## ProductFulfillmentDecompRuleShare

Sharing for ProductFulfillmentDecompRule.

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

