---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c20164d2fed9bf4b9fe92e73948bdc2eb9f5e5a80ee8a645ac0b6d0ef646d2cc
title: ConnectApi.WishlistInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-wishlist.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-wishlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 903be3256664279304be7eb278041f33a81bf4a8b8bce468e7d72a956b7f9af4
products:
  - Salesforce Platform
---

# ConnectApi.WishlistInput

Create a wishlist.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`name`|String|Name of the wishlist.|Required|49.0|
|`products`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​WishlistItem​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-wishlist-item.md)>|List of products to add to the wishlist.|Optional|49.0|

