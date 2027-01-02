---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a4d96c2134305da58e1833b0e88ed8d7df0a9d20b72f64df9fdff8168481e34
title: Pricing Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-data-model-pricing.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-pricing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd2ecac175cca65cd68a519b6f3681ffddb41f660086ad10e8038dd83cc0ea0d
products:
  - B2B Commerce
---
# Pricing Data Model

The Pricing data model connects objects and relationships that support pricing definitions. These attributes determine how pricing appears to the customer in places like the Product Listing Page, Product Details Page, Product Recommendations, and Cart.

| Required Editions                                                       |
| ----------------------------------------------------------------------- |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions |
| Available in: B2B Commerce                                              |

Commerce standard objects in the cart data model require at least one of the following licenses: B2B Commerce, Salesforce Order Management, or Salesforce Payments.

![Diagram of the Pricing data model](https://developer.salesforce.com/media/d2c-commerce/pricing_data_model_2.png)

- [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm)
- [Buyer Group](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergroup.htm)
- [Buyer Group Member](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergroupmember.htm)
- [Buyer Group Price Book](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_buyergrouppricebook.htm)
- [Price Book 2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebook2.htm)
- [Web Store Price Book](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstorepricebook.htm)
- [Web Store](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstore.htm)
- [Price Book Entry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentry.htm)
- [Product Selling Model](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productsellingmodel.htm)
- [Price Book Entry Adjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pricebookentryadjustment.htm)
- [Price Adjustment Schedule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_priceadjustmentschedule.htm)
- [Price Adjustment Tier](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_priceadjustmenttier.htm)
