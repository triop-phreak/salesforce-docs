---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ac501a12c1e1adc1c5df0193a8dbbacc83b987283bce79d3d0e1024c4435ce9
title: OrderSummaryRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ordersummaryrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ordersummaryrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a93fb5f25361a3810463c5a51bbc0a90e1d0ea13da3e329b87fb02eca5efce15
products:
  - Salesforce Platform
---

# OrderSummaryRelationship

Junction object used to track how an original order summary (created before any exchanges have occurred) relates to other order summary objects in a chain of exchange orders. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderSummaryRelationship](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ordersummaryrelationship.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssociatedOrderSummaryId`|Order Summary ID|reference| |18| | |
|`AssociatedOrderSummaryStatus`|Associated Order Summary Status|picklist| |40| | |
|`AssociatedRelationshipType`|Relationship Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Order Summary Relationship Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MainAttachedToId`|Main Attached To ID|reference| |18| | |
|`MainOrderSummaryId`|Order Summary ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`RootOrderSummaryId`|Order Summary ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

