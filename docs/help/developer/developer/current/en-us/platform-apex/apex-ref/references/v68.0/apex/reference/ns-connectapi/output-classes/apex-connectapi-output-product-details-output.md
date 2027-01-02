---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6142b1eb2126a0a9934facd018e41b2a8ec60cb13844b5b8570bedafdb3e9780
title: ConnectApi.ProductDetailsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-details-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaf3fa397527e13110b91c9ff8644b71d5ea513caf5d258916d423ed8a290754
products:
  - Salesforce Platform
---

# ConnectApi.ProductDetailsOutputRepresentation

Details about a product.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-base-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ProductVariation​AttributeOutput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-variation-attribute-output.md)>|List of variation attributes that define variations of the product.|55.0|
|`currencyIsoCode`|String|Currency ISO code.|55.0|
|`childItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ProductBundleChild​AttributeOutput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-bundle-child-output.md)>|For bundle products only: an array of the individual products that are a part of the bundle. Only applicable for B2B or D2C stores. />|64.0|
|`description`|String|Description of the product.|55.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|List of the product’s fields.|55.0|
|`imageGroups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductImage​GroupOutput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-image-group-output.md)>|List of the product’s image groups.|55.0|
|`listPrice`|Double|List price.|55.0|
|`name`|String|Name.|55.0|
|`productClass`|String|The product’s class. Possible values are: Bundle, Simple, Variation, Variation Parent, or Set.|64.0|
|`productQuantityRule`|[Purchase Quantity Rule](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-purchase-quantity-rule.md)|If one exists, purchase quantity rule for the product.|55.0|
|`productId`|String|Product ID.|55.0|
|`stockKeepingUnit`|String|Stock keeping unit.|55.0|
|`totalChildrenCount`|[Enum](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/enum/apex-methods-system-enum.md)|For bundles only: the total number of child products in a bundle. Only applicable for B2B or D2C stores./>|64.0|
|`unitPrice`|Double|Unit price.|55.0|
|`variants`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductVariant​Output​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-variant-output.md)>|List of variations of the product.|55.0|

