---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0c82434f24ee9562c317d605debee6f6d6eefa05220077eb4a94e1052926212
title: How to Map IsActive
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-how-to-map-isactive.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-how-to-map-isactive.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce4a6f25357654d86de1138660c67c19828fa6f76fb70dea872aec911e86c5b4
products:
  - Consumer Goods
---
# How to Map IsActive

The `IsActive` field on `Product2` in the Base Data Model maps to the lifecycle fields on Product Internal Organization Unit in the Consumer Goods Cloud Enhanced Platform Data Model.

1. Create or reuse a Product record.
2. Create a Product Internal Organization Unit record with `LifecyclePhase` set to Active.
3. Set `FieldSalesStartDate` and `FieldSalesEndDate` to a period that is valid for order taking.
4. Set `DeliveryPhaseStartDate` and `DeliveryPhaseEndDate` to a period that is valid for delivery of the product.
5. Set `PlanningStartDate` and `PlanningEndDate` to a period that is valid for key account planning.
