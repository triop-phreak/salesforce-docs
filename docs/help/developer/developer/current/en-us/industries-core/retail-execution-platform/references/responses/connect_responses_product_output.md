---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24ee2fcd59c6da75c1a5990a50b695fb544ecdd1ea6b47f2cbc366355f33b001
title: Product Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_product_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d02fdfd15c8face4ac4ab5eddc2e3494cd97f52ad374058da3fc82ce5ab20156
products:
  - Consumer Goods
---
# Product Output

Represents a product for the visit with its task definitions and indicators.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`productId`|String|Stores the Product2 record ID.|68.0|
|`productCategory`|String|Stores the product family field used for display grouping.|68.0|
|`computedFields`|Object|Contains configured product-field values, keyed by the fully-qualified token supplied in the fields parameter—either a Product2 field (for example Product2.ProductCode) or a ProductInternalOrgUnit (for example ProductInternalOrgUnit.LifecyclePhase). Values are the field value as a string. This field includes only the tokens the caller requested and only those with a non-null value. Empty or inaccessible fields are omitted. Product2.Name is always present as the product title. At most 6 entries are returned: 5 configurable fields plus the mandatory Product2.Name.|68.0|
|`productSource`|String|Indicates how this product was included. One of: Planned (AsmtTskDefProdt), Assortment (AssortmentProduct), Historical (StoreAssortment).|68.0|
|`imageUrl`|String|Stores the product icon download URL when available.|68.0|
|`taskDefinitions`|[Task Definition Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_task_definition_output.md)[]|Contains task definitions applicable to this product (AssessmentContext is StoreInStore). Each task definition contains its indicators with existing or preset values.|68.0|
