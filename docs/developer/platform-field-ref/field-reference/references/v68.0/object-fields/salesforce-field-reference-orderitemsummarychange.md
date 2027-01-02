---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 078176cca9467007d05d90b29086a5054e595d69a6b21630563adcd5ee4864c9
title: OrderItemSummaryChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemsummarychange.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemsummarychange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caec6b1638740bb1c50335b218da0c899c6b837f4bce04a35becec360cfdb10a
products:
  - Salesforce Platform
---

# OrderItemSummaryChange

Represents a change to an OrderItemSummary, usually a reduction in quantity due to a cancel or return. Corresponds to a change order item. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItemSummaryChange](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemsummarychange.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeOrderItemId`|Order Product ID|reference| |18| | |
|`ChangeType`|Change Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Order Item Summary Change ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPreFulfillment`|Is PreFulfillment|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OrderItemSummaryChangeNumber`|Name|string| |255| | |
|`OrderItemSummaryId`|Order Product Summary ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`Reason`|Reason|picklist| |40| | |
|`ReasonText`|Reason Text|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

