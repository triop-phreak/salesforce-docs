---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5edd5ab3ff7962d3e1d01926f39f353d627baba51949a6c0fbdff4817c208c4
title: Order Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-order-management.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-order-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1552b449b5f4cc41e8a134ac7c5ca7bba41e1c6c85137fd811bcdec4ce02da1e
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# Order Management

Order Management combines store check with quotes and pricing so field reps can assess a retail location and capture a priced quoted order from the same visit. Store check surfaces products, and quotes and pricing apply price books, pricing recipes, and sales transaction types to build, discount, and lock a quoted order. Both capabilities share visit and account, so a field rep can complete a store check and create a quoted order without switching context.

## Store Check

Field reps use store check to assess product availability, display, and promotional compliance during a store visit. Store check structures those assessments so field reps see only the products and checks that apply to the store, based on products, territories, assortments, assessment tasks, and key performance indicators (KPIs).

![Store Check entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_store_check_data_model.png)

Objects included in the license are either from Consumer Goods or Life Sciences.

- For more information on Consumer Goods objects, see [Get Started with Consumer Goods Cloud](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/retail_get_started_with_cg.htm).
- For more information on Life Sciences Cloud standard objects, see [Life Sciences Cloud Standard Objects](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-sforce-api-objects.md).

Life Sciences Cloud adds fields to these Consumer Goods objects. These fields are available only in orgs where Life Sciences Cloud is enabled.

- [Fields on AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-assessmentindicatordefinition-custom-fields.md)
- [Fields on Assortment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-assortment-custom-fields.md)
- [Fields on AssortmentProduct](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-assortmentproduct-custom-fields.md)
- [Fields on RetailStoreKpi](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-retailstorekpi-custom-fields.md)
- [Fields on RetailVisitKpi](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-retailvisitkpi-custom-fields.md)
- [Fields on StoreAssortment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-storeassortment-custom-fields.md)

## Pricing

A pricing recipe determines which pricing operations run for a quoted order. A pricing procedure inside that recipe defines the sequence of pricing elements that run against each quote line (including list price, volume discounts, tiered volume discounts, condition-based discounts through a Price Adjustment Matrix) and header-level discounts.

![Pricing entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_pricing_data_model.png)

Objects included in the license are either from Revenue Lifecycle Management or Life Sciences.

- For more information on Revenue Lifecycle Management objects, see [Get Started with Revenue Management Developer Resources](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/rlm_get_started.htm).
- For more information on Life Sciences Cloud objects, see [Life Sciences Cloud Standard Objects](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-sforce-api-objects.md).

## Quotes

In Life Sciences, an order is referred to as a quoted order because the Quote object is used to create an order. Quote and quote line item store the quoted order and its products, quantities, prices, and discounts. From the same visit or account used for a store check, a field rep builds a quoted order, then submits it.

![Quotes entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_quotes_data_model.png)

Objects included in the license are either from Revenue Lifecycle Management or Life Sciences.

- For more information on Revenue Management objects, see [Get Started with Revenue Management Developer Resources](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/rlm_get_started.htm).
- For more information on Life Sciences Cloud standard objects, see [Life Sciences Cloud Standard Objects](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-sforce-api-objects.md).

Life Sciences Cloud adds fields to these standard objects. These fields are available only in orgs where Life Sciences Cloud is enabled.

- [Fields on Quote](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-quote-custom-fields.md)
- [Fields on QuoteLineItem](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-quotelineitem-custom-fields.md)

## Product Catalog

Product catalogs control which products field reps can see and add to a quoted order, based on territory and account.

![Product Catalog entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_product_catalog_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/product-catalog.html).

Objects included in the license are either from Revenue Lifecycle Management or Life Sciences.

- For more information on Revenue Management objects, see [Get Started with Revenue Management Developer Resources](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/rlm_get_started.htm).
- For more information on Life Sciences Cloud objects, see [Life Sciences Cloud Standard Objects](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-sforce-api-objects.md).

## Order Management Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-order-management }}

- [Quote Line Group](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_quotelinegroup.htm)

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).
