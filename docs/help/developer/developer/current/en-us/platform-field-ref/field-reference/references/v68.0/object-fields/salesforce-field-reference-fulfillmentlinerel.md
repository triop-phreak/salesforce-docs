---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f0b9319babba98a8a5da2a23ab38e979d44c6bc6944c62ef46a345d455a9bd
title: FulfillmentLineRel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentlinerel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentlinerel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b13b70b53c591b25901b2f513b7c493dc6e1fbea94c1f8062ebd18e6d34d3c23
products:
  - Salesforce Platform
---

# FulfillmentLineRel

Represents a relationship between two fulfillment order lines. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentLineRel in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedFoItemInventory`|Associated Fulfillment Order Item Inventory|picklist| |255| | |
|`AssociatedFulfillOrderItemId`|Fulfillment Order Product ID|reference| |18| | |
|`AssociatedLineRole`|Associated Fulfillment Order Item Role|picklist| |255| | |
|`AssociatedQuanScaleMethod`|Associated Quantity Scale Method|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FulfillmentOrderId`|Fulfillment Order ID|reference| |18| | |
|`Id`|Fulfillment Order Line Relationship ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MainFulfillOrderItemRole`|Main Fulfillment Order Item Role|picklist| |255| | |
|`MainFulfillmentOrderItemId`|Fulfillment Order Product ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ProductRelationshipTypeId`|Product Relationship Type ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

