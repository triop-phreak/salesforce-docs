---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b40c12854bda71b35b1b0a60385e2f81bb5ed7a9cc96e69fd3309e9bbda4ba3f
title: ConnectApi.WishlistsSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-wishlist-summaries.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wishlist-summaries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3090230a4b173d7cd47643d7cc3c71172833e514f68de4cf79833ac6a8d784ea
products:
  - Salesforce Platform
---

# ConnectApi.WishlistsSummary

List of wishlist summaries and the displayed list for the context user.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`displayedList`|[`ConnectApi.​Wishlist`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wishlist.md)|Oldest wishlist displayed for the context user.|49.0|
|`summaries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​WishlistSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-wishlist-summary.md)>|Summary of wishlists belonging to the context user.|49.0|
|`wishlistCount`|Integer|Total number of wishlists belonging to the context user.|49.0|

