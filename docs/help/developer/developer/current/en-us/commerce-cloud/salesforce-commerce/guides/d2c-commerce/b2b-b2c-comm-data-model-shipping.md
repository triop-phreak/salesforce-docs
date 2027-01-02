---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0adc98bfdbf41d1b9ec4d2a2d097fcb110064caafb63d6997aead77735df0964
title: Shipping Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-data-model-shipping.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-shipping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e34d7a4c3b09f360a9cb42d2c51f07431d4e20432193b9f52185748a62a8e9e
products:
  - B2B Commerce
---
# Shipping Data Model

The Shipping data model aligns objects with relationships that support shipping calculation throughout the cart-to-checkout sequence.

| Required Editions                                                       |
| ----------------------------------------------------------------------- |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions |
| Available in: B2B Commerce                                              |

Commerce standard objects in the Shipping data model require at least one of the following licenses: B2B Commerce.

![Diagram of the Shipping Data Model](https://developer.salesforce.com/media/d2c-commerce/commerce_cloud_shipping_zh.png)

- [ShippingConfigurationSet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingconfigurationset.htm) (the shipping profile)
- [ShippingRateGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingrategroup.htm)
- [ShippingRateArea](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingratearea.htm)
- [StandardShippingRate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_standardshippingrate.htm)
