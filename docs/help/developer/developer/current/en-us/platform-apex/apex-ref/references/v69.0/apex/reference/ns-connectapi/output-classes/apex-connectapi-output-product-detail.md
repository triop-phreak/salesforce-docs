---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8562e0cc117aa0958ee94e0e7bef0207df4f96d279c029902a127f47e1235885
title: ConnectApi.ProductDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-detail.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfc7ad2157b4ab826a9f29c7ae1c9faa9d34d181429dce7551098b90eefd83f7
products:
  - Salesforce Platform
---

# ConnectApi.ProductDetail

Details of a product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`attributeSetInfo`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ProductAttribute​SetInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-set-info.md)>|Map of the attribute set developer name to its metadata.|50.0|
|`defaultImage`|[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)|Default image of the product.|49.0|
|`entitlement`|[`ConnectApi.​ProductEntitlement`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-entitlement.md)|Entitlement details for the product.<br/>To get pricing information for products in version 57 and later, use the [CommerceStorePricing Class](https://developer.salesforce.com/docs/platform/apex-ref/references/classes/apex-connectapi-commercestorepricing-static-methods.md).|49.0–56.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|List of fields for the product.|49.0|
|`id`|String|ID of the product.|49.0|
|`mediaGroups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductMediaGroup`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media-group.md)>|List of media groups of the product.|49.0|
|`primaryProduct​CategoryPath`|[`ConnectApi.​ProductCategoryPath`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-category-path.md)|Primary category path of the product.|49.0|
|`productClass`|[`ConnectApi.​ProductClass`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductclass)|Class of product. Values are:<ul><li>`Bundle`</li><li>`Set`</li><li>`Simple`</li><li>`Variation`</li><li>`VariationParent`</li></ul>|50.0|
|`productSelling​Models`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductSelling​Model`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-selling-model.md)>|List of product selling models for the product.|56.0|
|`purchaseQuantity​Rule`|[`ConnectApi.​PurchaseQuantity​Rule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-purchase-quantity-rule.md)|If one exists, purchase quantity rule for the product.|52.0|
|`urlName`|String|SEO-friendly URL name for the product.|59.0|
|`variationAttribute​Set`|[`ConnectApi.​ProductAttributeSet`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-set.md)|Variation attribute set for the product.|50.0|
|`variationInfo`|[`ConnectApi.​ProductVariationInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-variation-info.md)|Available and allowable values for variation attributes and a map to resolve variation product IDs from attribute value combinations.|50.0|
|`variationParentId`|String|ID of the variation parent.|50.0|

