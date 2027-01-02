---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5ed8b1e4da76ad3854ea6c803a9a3f4449ac817bf6ef616ca689fc0aefb7ec5
title: FulfillmentLineSourceRel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentlinesourcerel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentlinesourcerel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8caead9d72ed049e8db177e9ec04107b0756a6784a12e0e608b9ad6ee687579
products:
  - Salesforce Platform
---

# FulfillmentLineSourceRel

Represents the relationship between a fulfillment order line and its decomposition source. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentLineSourceRel in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Action|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FulfilmentOrderLineId`|Fulfillment Order Product ID|reference| |18| | |
|`Id`|Fulfillment Line Source Rel ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SourceItemIdentifier`|Source Item Identifier|string| |18| | |
|`SourceLineItemId`|Source Line Item ID|reference| |18| | |
|`SourceType`|Source Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueIdentifier`|Unique Identifier|string| |255| | |

## FulfillmentLineSourceRelShare

Sharing for FulfillmentLineSourceRel.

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

