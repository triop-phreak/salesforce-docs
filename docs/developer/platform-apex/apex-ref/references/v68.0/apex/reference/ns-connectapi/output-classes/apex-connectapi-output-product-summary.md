---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71b9c24858f1399292c8dd47422139c7e3202e536df5af2ffdb8a267165a952d
title: ConnectApi.ProductSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eeffde0aa24501a877d64f2b7a825182ac761d2ea684f5490b627a8a31f16be0
products:
  - Salesforce Platform
---

# ConnectApi.ProductSummary

Product summary.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`defaultImage`|[`ConnectApi.​ProductMedia`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-media.md)|Default image of the product.|52.0|
|`fields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​FieldValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-field-value.md)>|Map of fields belonging to the product.|52.0|
|`id`|String|ID of the product.|52.0|
|`name`|String|Name of the product.|52.0|
|`prices`|[`ConnectApi.​PricingResult​LineItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-pricing-result-line-item.md)|Prices of the product.|52.0|
|`productClass`|[`ConnectApi.​ProductClass`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductclass)|Class of product. Values are:<ul><li>`Bundle`</li><li>`Set`</li><li>`Simple`</li><li>`Variation`</li><li>`VariationParent`</li></ul>|52.0|
|`productSelling​ModelInformation`|[`ConnectApi.​CommerceProduct​SellingModel`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-commerce-product-selling-model.md)|Product selling model information.|59.0|
|`purchaseQuantityRule`|[`ConnectApi.​PurchaseQuantity​Rule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-purchase-quantity-rule.md)|If one exists, purchase quantity rule for the product.|52.0|
|`urlName`|String|SEO-friendly URL name for the product.|59.0|
|`variationAttributeSet`|[`ConnectApi.​ProductAttribute​SetSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-set-summary.md)|Variation attribute set that’s associated with the product.|52.0|

**See Also**  


-   [ConnectApi.ProductSummaryPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-summary-collection.md)

