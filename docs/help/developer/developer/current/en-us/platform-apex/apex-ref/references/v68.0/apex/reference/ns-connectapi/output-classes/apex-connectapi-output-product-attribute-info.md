---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4654676909860b2f9a43fab911703430a1b03665b54b75c051b23ce7c25b7b7
title: ConnectApi.ProductAttributeInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-attribute-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-attribute-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69df44a3b2bc82967077c69cad123310a4241223e353966d5d6846c8a85671d3
products:
  - Salesforce Platform
---

# ConnectApi.ProductAttributeInfo

Product attribute information.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`allowableValues`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Active attribute picklist values that can be used to create variations. These values are determined by the order of the picklist values in Object Manager.|50.0|
|`apiName`|String|API name of the attribute.|50.0|
|`availableValues`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Attribute picklist values that are available for the product in the store. These values are sorted by the order of values in the `allowableValues` property.|50.0|
|`fieldEnumOrId`|String|Field ID for custom fields or enumeration value for standard fields.|50.0|
|`isGroupedBy`|Boolean|Indicates if product variations are grouped by a specific attribute.|64.0|
|`label`|String|Label of the attribute.|50.0|
|`objectName`|String|Name of the object that contains the field.|50.0|
|`options`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ProductAttribute​ValueMetadata​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-summary.md)>|List of product attribute value metadata.|63.0|
|`sequence`|Integer|Sequence value determined by the order of the attributes under Commerce Setup for the attribute set.|50.0|
|`viewType`|[`ConnectApi.​ProductAttributeViewType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiproductattributeviewtype)|View type for product attributes. Values are: <ul><li>`ColorSwatch`</li><li>`Dropdown`</li><li>`Pill`</li></ul>|63.0|

**See Also**  


-   [ConnectApi.ProductDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-detail.md)
-   [ConnectApi.ProductAttributeSetInfo](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-attribute-set-info.md)
-   [ConnectApi.ProductVariationInfo](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-product-variation-info.md)

