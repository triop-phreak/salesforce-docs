---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecd251aeba9577c3d8beae64514002cc3dc5f6f6419cd43a741316d60cf393aa
title: Product Internal Organization Unit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-product-internal-organization-unit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-internal-organization-unit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5169f084b2d6111d124890c7e83cc4cf73102f0cda7bdbd5fdfa38073d3fa27
products:
  - Consumer Goods
---
# Product Internal Organization Unit

To map the lifecycle of a product, see How to Map IsActive.

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`DeliveryPhaseEndDate`|Stores the end of the period in which the product can be delivered. Determines whether the product appears as available for delivery.||
|`DeliveryPhaseStartDate`|Stores the start of the delivery period of the product.||
|`FieldSalesEndDate`|Stores the end of the period in which field sales can sell the product.|Yes|
|`FieldSalesStartDate`|Stores the start of the period in which field sales can sell the product.|Yes|
|`InternalOrganizationUnitId`|Limits product data to the sales organization of the sales representative.|Yes|
|`LaunchPhaseEndDate`|Stores the end of the product launch period. The system flags products inside the period as new.||
|`LaunchPhaseStartDate`|Stores the start of the product launch period.||
|`LifecyclePhase`|Stores the lifecycle state of the product. The system offers only active products when users order or scan.|Yes|
|`PlanningEndDate`|Stores the end of the key account planning validity of the product.||
|`PlanningStartDate`|Stores the start of the key account planning validity of the product.||
|`ProductId`|References the product that this sales organization data belongs to.|Yes|
|`TaxClassification`|Stores the tax class of the product. The system uses it for order pricing and tax.||
