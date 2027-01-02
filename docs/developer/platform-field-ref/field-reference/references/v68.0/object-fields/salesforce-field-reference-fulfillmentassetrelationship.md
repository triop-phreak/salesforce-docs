---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb0cb88bf9c038bbf147ff850b19da4663602cbd8ae46a24c018f4758d09d8d
title: FulfillmentAssetRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentassetrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentassetrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19ed85e5ae78a00ed7c8cf85f78d627f59cc6159882a3e793dd56dcb261eecb9
products:
  - Salesforce Platform
---

# FulfillmentAssetRelationship

Represents a relationship between two fulfillment assets. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentAssetRelationship in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedFulfillAssetRole`|Associated Fulfillment Asset Role|picklist| |255| | |
|`AssociatedFulfillmentAssetId`|Fulfillment Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndTime`|End Time|datetime| | | | |
|`Id`|Fulfillment Asset Relationship ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MainFulfillmentAssetId`|Fulfillment Asset ID|reference| |18| | |
|`MainFulfillmentAssetRole`|Main Fulfillment Asset Role|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`ProductRelationshipTypeId`|Product Relationship Type ID|reference| |18| | |
|`StartTime`|Start Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

