---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f904ffe714691708eaa82f36235c316896d7a74f6109932f6dba2fedad9d6273
title: Product Catalog Qualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-product-catalog-qualification.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-catalog-qualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 223f3ddbbaa98d11a60ee0f4f02a18645bbc5887e00fc01c8a770da30f77a7e9
products:
  - Consumer Goods
---
# Product Catalog Qualification

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`EffectiveFromDate`|Stores the first day when the catalog is valid. The system does not use catalogs that have not started.|Yes|
|`EffectiveToDate`|Stores the last day when the catalog is valid. The system does not use expired catalogs.|Yes|
|`InternalOrganizationUnitId`|Limits catalogs to the catalogs that are qualified for the sales organization of the sales representative.|Yes|
|`ProductCatalogId`|References the catalog that is qualified. Connects its product categories to the product information that appears on orders.|Yes|
