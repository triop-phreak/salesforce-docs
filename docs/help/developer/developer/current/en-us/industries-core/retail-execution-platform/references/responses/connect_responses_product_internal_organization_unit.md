---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45c7d9144a9a22cafc1827016d9c2b5c149336fef3b2d6f1d26b23d47bd351db
title: Product Internal Organization Unit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_product_internal_organization_unit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_internal_organization_unit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15f4f3a5d137010e5a83f9ed19c775fe6f38ef2c8b24304123292c37b87d09ae
products:
  - Consumer Goods
---
# Product Internal Organization Unit

Represents a product internal organization unit record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`recordId`|String|Identifies the product internal organization unit record.|68.0|
|`productId`|String|Identifies the associated product record.|68.0|
|`computedFields`|Object|Dynamically computed field values keyed by field name. Besides the requested "EntityName.FieldName" tokens, the server injects two reserved keys — "ProductCategory.Category" (the nearest Type=Category ProductCategory name the product rolls up to) and "ProductCategory.Brand" (the nearest Type=Brand name) — each a single string, or an empty string when the product has none. These keys are injected ONLY when the request asks for them via the identically named "ProductCategory.Category" / "ProductCategory.Brand" field tokens; they are absent otherwise.|68.0|
