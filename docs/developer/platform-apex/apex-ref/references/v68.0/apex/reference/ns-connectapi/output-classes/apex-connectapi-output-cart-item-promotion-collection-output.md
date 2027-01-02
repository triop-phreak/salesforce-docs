---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cb0cdb36e814ffa795ee30479fd1a23aa1b2fdfc1afddcc631819cebc161313
title: ConnectApi.CartItemPromotionCollectionOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-item-promotion-collection-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-promotion-collection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c698ed5f3f288e1a3833f2026215c2ddbe20b9b4a32a08c7cd44228b56b571f
products:
  - Salesforce Platform
---

# ConnectApi.CartItemPromotionCollectionOutputRepresentation

Promotions for the items in a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Currency code associated with the cart.|53.0|
|`items`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​CartPromotionList​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-promotion-list.md)>|Collection of promotions.|52.0|

