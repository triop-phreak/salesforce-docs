---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95f714034921e67b94fd9645ca79ddae791d408f8512c11d0ca993364aaca76
title: ConnectApi.CommerceProductSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-commerce-product-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-product-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9b70f15ef7ed411e0169034faeeb39b16af66ee41ee2162f2216f847fe438bf
products:
  - Salesforce Platform
---

# ConnectApi.CommerceProductSummary

Summary of a product in product search results.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`defaultImage`|[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)|Default image of the product.|55.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​FieldValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-field-value.md)>|Map of fields belonging to the product.|55.0|
|`id`|String|ID of the product.|55.0|
|`name`|String|Name of the product.|55.0|
|`prices`|[`ConnectApi.​PricingResult​LineItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pricing-result-line-item.md)|Prices of the product.|55.0|
|`productClass`|[`ConnectApi.​ProductClass`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductclass)|Class of product. Values are:<ul><li>`Bundle`</li><li>`Set`</li><li>`Simple`</li><li>`Variation`</li><li>`VariationParent`</li></ul>|55.0|
|`productSelling​ModelInformation`|[`ConnectApi.​CommerceProduct​SellingModel`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-product-selling-model.md)|Product selling model information.|59.0|
|`productVariation​Info`|[ConnectApi.ProductVariationInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-variation-info.md)|Product variation attributes, metadata, and mappings of attribute combinations to variation product IDs. This field isn't available in stores with displayable fields enabled.|63.0|
|`purchaseQuantityRule`|[`ConnectApi.​PurchaseQuantity​Rule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-purchase-quantity-rule.md)|If one exists, purchase quantity rule for the product.|58.0|
|`urlName`|String|SEO-friendly URL name for the product.|59.0|
|`variationAttributeSet`|[`ConnectApi.​ProductAttribute​SetSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-set-summary.md)|Variation attribute set that’s associated with the product.|55.0|

