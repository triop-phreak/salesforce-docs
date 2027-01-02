---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d934c03efdd2aa84c0fbbcecb40569b91a6994b47a7157cceb3f96c1e7250221
title: ConnectApi.WishlistItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-wishlist-item-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wishlist-item-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc0e06be582bd2f5e5c2cb7a1c1ba09c38d4efd176a4e22df16b24fb23ace25a
products:
  - Salesforce Platform
---

# ConnectApi.WishlistItemCollection

Collection of wishlist items.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the product.|49.0|
|`currentPageToken`|String|Token identifying the current page.|49.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|49.0|
|`hasErrors`|Boolean|Specifies whether at least one of the results contains an error (`true`) or not (`false`).|49.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​WishlistItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wishlist-item.md)>|Collection of wishlist items.|49.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|49.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|49.0|
|`previousPageToken`|String|Token identifying the previous page, or `null` if there isn’t a previous page.|49.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|49.0|

**See Also**  


-   [ConnectApi.Wishlist](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-wishlist.md)

