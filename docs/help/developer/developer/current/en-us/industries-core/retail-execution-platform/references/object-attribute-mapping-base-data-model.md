---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38c71fcb96431339f2d1eba7ae81a99b83174d67be7e3c287a83a725d9e168e4
title: Object and Attribute Mapping for Base Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/object-attribute-mapping-base-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object-attribute-mapping-base-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d8011e7a3de8a1fd70fe73a28425980e3eb2ec429d8b857bae83450d6affce6
products:
  - Consumer Goods
---
# Object and Attribute Mapping for Base Data Model

Maps each Base Data Model object to its corresponding object in the Consumer Goods Cloud Enhanced Platform Data Model. For each Consumer Goods Cloud Enhanced Platform Data Model object, the topic lists the existing fields that carry over from the Base Data Model and the new fields that the Consumer Goods Cloud Enhanced Platform Data Model adds.

## Object Mapping

|Enhanced Platform Data Model Object|Base Data Model Object|Additional Information|
|---|---|---|
|[Visit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-visit.md)|Visit|-|
|[Assessment Task](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task.md)|Assessment Task|-|
|[Assessment Task Definition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task-definition.md)|Assessment Task Definition|-|
|[Assessment Indicator Definition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-indicator-definition.md)|Assessment Indicator Definition|-|
|[Assessment Task Indicator Definition](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task-indicator-definition.md)|Assessment Task Indicator Definition|-|
|[Retail Visit KPI](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-retail-visit-kpi.md)|Retail Visit KPI|-|
|[Assessment Indicator Value](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-indicator-value.md)|Assessment Indicator Value|-|
|[Assessment Indicator Defined Value](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-indicator-defined-value.md)|Assessment Indicator Defined Value|-|
|[Assortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assortment.md)|Assortment|-|
|[Assortment Product](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assortment-product.md)|Assortment Product|-|
|[Store Assortment](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-store-assortment.md)|Store Assortment|-|
|[Assessment Task Content Document](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assessment-task-content-document.md)|Assessment Task Content Document|-|
|[Product Catalog](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-catalog.md)|Product Catalog|-|
|[Product Category](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-category.md)|Product Category|-|
|[Product Category Product](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-category-product.md)|Product Category Product|-|
|[Product](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product.md)|Product|-|
|[Promotion Channel](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion-channel.md)|Promotion Channel|-|
|[Order](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-order.md)|Order|-|
|[Order Item](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-order-item.md)|Order Item|-|
|[Operating Hours](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-operating-hours.md)|Operating Hours|-|
|[Time Slot](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-time-slot.md)|Time Slot|-|
|[Contact](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-contact.md)|Contact|-|
|[Location](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-location.md)|Location|-|
|[Account](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account.md), [Account Internal Organization Unit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account-internal-organization-unit.md), [Account Role](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account-role.md)|Retail Store|See [How to Map Retail Store](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-how-to-map-retail-store.md).|
|[Actionable List](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-actionable-list.md)|Retail Store Group|Each Retail Store Group maps to one Actionable List.|
|[Actionable List Member](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-actionable-list-member.md)|Retail Store Group Assignment|Each Retail Store Group Assignment maps to one Actionable List Member.|
|[Promotion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion.md), [Trade Promotion](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-trade-promotion.md)|Promotion|Create a Trade Promotion record for each Promotion and for each Internal Organization Unit.|
|[Product Catalog Qualification](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-catalog-qualification.md)|None|Create a Product Catalog Qualification record for each product catalog and each Internal Organization Unit. Use valid dates and set IsQualified to true.|
|[Promotion Tactic](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion-tactic.md), [Promotion Tactic Product](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion-tactic-product.md)|Promotion Product|Create a Promotion Tactic record for each promotion. Associate the existing Promotion Product records with Promotion Tactic Product records.|
|[Merchandising Section](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-merchandising-section.md)|In-Store Location|Create a Merchandising Section record on the Account for each In-Store Location of the Retail Store.|
|[Account Account Relation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account-account-relation.md), [Party Role Relation](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-party-role-relation.md)|Account (Account to Parent Account)|See [How to Map the Account Hierarchy](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-how-to-map-the-account-hierarchy.md).|
|[Product](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product.md), [Product Internal Organization Unit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-product-internal-organization-unit.md)|Product|See [How to Map IsActive](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-how-to-map-isactive.md).|
