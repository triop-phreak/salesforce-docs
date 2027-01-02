---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ad4b2840fcc72a6b96a1b4ed3e4b57b2b84de0dab2ef6ab03366a65c822aeee
title: OrderItemSummaryRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemsummaryrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemsummaryrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 711db3370c1bc8fc1f1d26b65e8d64188ed8b4fe929fdaa86992d5ad6c7d6b46
products:
  - Salesforce Platform
---

# OrderItemSummaryRelationship

Junction object used to track how an original order summary (created before any exchanges have occurred) relates to other order summary objects in a chain of exchange orders. This object is available in API version 60.0 and later. An exchange order is an OrderSummary object whose SourceProcess property is set to Exchange. An original order summary can have an exchange order, which in turn can have yet another exchange order, and so on. The OrderSummaryRelationship object maintains this relationship between OrderSummary objects.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItemSummaryRelationship](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummaryrelationship.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedOrderItemInventory`|Associated Order Product Summary Inventory|picklist| |255| | |
|`AssociatedOrderItemSumPricing`|Associated Order Product Summary Pricing|picklist| |255| | |
|`AssociatedOrderItemSummaryId`|Order Product Summary ID|reference| |18| | |
|`AssociatedOrderItemSummaryRole`|Associated Order Product Summary Role|picklist| |255| | |
|`AssociatedQuanScaleMethod`|Associated Order Product Summary Quantity Scale Method|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Order Product Summary Relationship Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MainOrderItemSummaryId`|Order Product Summary ID|reference| |18| | |
|`MainOrderItemSummaryRole`|Main Order Product Summary Role|picklist| |255| | |
|`MainOrderSummaryId`|Order Summary ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OrderItemRelationshipId`|Order Product Relationship ID|reference| |18| | |
|`ProductRelatedComponentId`|Product Related Component ID|reference| |18| | |
|`ProductRelationshipTypeId`|Product Relationship Type ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

