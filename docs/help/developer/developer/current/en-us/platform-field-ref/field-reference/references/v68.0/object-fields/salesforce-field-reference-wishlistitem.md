---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fadfdf30ec2bbfd3ba3e1676330e67ea8e244db81d46f6e95d36f6f12d88110f
title: WishlistItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-wishlistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-wishlistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11006d983365a57e356d03987c81912afdf729abc923cc540972691687b33e6c
products:
  - Salesforce Platform
---

# WishlistItem

Represents an item on a Wishlist in a store built with B2B Commerce for Lightning. Available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WishlistItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_wishlistitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Guid`|GUID|string| |255| | |
|`Id`|Wishlist Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Product2Id`|Product ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WishlistId`|Wishlist ID|reference| |18| | |

