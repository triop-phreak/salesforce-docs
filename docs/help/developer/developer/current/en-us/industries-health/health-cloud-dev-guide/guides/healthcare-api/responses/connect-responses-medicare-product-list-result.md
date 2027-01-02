---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a390773bad99565edf29515c259b5db1f59c8343035f53ec25f1095f2abcceb
title: Medicare Product List Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-medicare-product-list-result.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-medicare-product-list-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d23a778b635bd7b30a4d2e7daec8a30529009e273d330b146e8da6531f5e95c
products:
  - Health
---

# Medicare Product List Result

The response representation containing ranked Medicare products that match the request filters.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`is​Success`|Boolean|Indicates whether the request succeeded (`true`) or failed (`false`).|
|`message`|String|Error or status message returned when `isSuccess` is `false`.|
|`offset`|Integer|Zero-based offset of the first product on this page.|
|`page​Size`|Integer|Number of products returned on this page.|
|`products`|List\<MedicareProduct>|List of Medicare products sorted by match score, with the highest score first.|
|`total`|Integer|Total number of products that match the request across all pages.|

## Medicare Product

Medicare product enriched with medications and providers.

|Property Name|Type|Description|
|-------------|----|-----------|
|`contri​bution​Cost​Attributes`|List\<AttributeNameValue>|Dynamic contribution cost attributes, such as premium cost, deductibles, and employer contribution.|
|`description`|String|Product description.|
|`id`|String|Product2 ID.|
|`match​Score`|Integer|Ranking score based on matched medications and providers. Providers are weighted 2x.|
|`matched​Medication​Count`|Integer|Count of input medications covered by this product.|
|`matched​Provider​Count`|Integer|Count of input providers in this product's network.|
|`medication​Coverage​Details`|List\<MedicationCoverageDetail>|Medication coverage details for all requested medications when a `medicationIds` filter is provided. Shows whether each medication is covered by this product.|
|`name`|String|Product name.|
|`prices`|List\<MedicareProductPriceDetail>|Pricing information for this product.|
|`product​Code`|String|Product code.|
|`providers`|List\<HealthcareProviderDetail>|Associated healthcare providers that match the input criteria.|

## Attribute Name Value

Attribute name and value for contribution cost or another product attribute.

|Property Name|Type|Description|
|-------------|----|-----------|
|`name`|String|Attribute name, such as Premium Cost, Deductibles, or Employer Contribution.|
|`value`|String|Attribute value.|

## Medication Coverage Detail

Medication coverage detail that indicates whether a requested medication is covered by the product.

|Property Name|Type|Description|
|-------------|----|-----------|
|`formulary​Item​Id`|String|FormularyItem ID requested by the user.|
|`id`|String|PlanMedications record ID. Null if the medication isn't covered.|
|`is​Covered`|Boolean|Indicates whether the medication is covered by this product (`true`) or not covered (`false`).|
|`medication​Id`|String|Medication ID. Null if the medication isn't covered.|
|`name`|String|Formulary item name. Null if the medication isn't covered.|

## Medicare Product Price Detail

Pricing details for a Medicare product.

|Property Name|Type|Description|
|-------------|----|-----------|
|`currency​Iso​Code`|String|Currency ISO code for the price.|
|`is​Default`|Boolean|Indicates whether this is the default price.|
|`is​Derived`|Boolean|Indicates whether this price was derived.|
|`is​Selected`|Boolean|Indicates whether this price is currently selected.|
|`price`|Double|List price of the product.|
|`price​Book​Entry​Id`|String|Price book entry ID.|
|`price​Book​Id`|String|Price book ID.|
|`pricing​Model`|MedicareProductPricingModelDetail|Pricing model details.|

## Medicare Product Pricing Model Detail

Pricing model details.

|Property Name|Type|Description|
|-------------|----|-----------|
|`id`|String|Pricing model ID (ProductSellingModel ID).|
|`name`|String|Pricing model name, such as One Time or Monthly.|
|`pricing​Model​Type`|String|Pricing model type, such as OneTime, TermDefined, or Evergreen.|

## Healthcare Provider Detail

Healthcare provider detail associated with a product.

|Property Name|Type|Description|
|-------------|----|-----------|
|`healthcare​Provider​Id`|String|HealthcareProvider ID.|
|`id`|String|PlanHlthCareFacilityNtwrk record ID.|
|`name`|String|Healthcare provider name.|
|`network​Id`|String|Healthcare facility network ID.|
|`provider​Type`|String|Provider type or specialty.|

