---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d59d5ebe2a2a032fca03d0ba14cd99edc6de92b13f005bfc65ed580f845ee96
title: Tax Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-data-model-tax.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 239bd8ed27627278e83f702b439b6f19836c0ec42e8f1fcdb86fcfb3ab0505ca
products:
  - B2B Commerce
---
# Tax Data Model

The Tax data model connects objects with relationships that support tax calculation throughout the cart-to-checkout sequence.

| Required Editions                                                       |
| ----------------------------------------------------------------------- |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions |
| Available in: B2B Commerce                                              |

Commerce standard objects in the Tax data model require at least one of the following licenses: B2B Commerce.

![Diagram of the Tax data model.](https://developer.salesforce.com/media/d2c-commerce/commerce_cloud_tax_zh.png)

- [Product (Product2)](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm) - used for subscription management only.
- [WebStore](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstore.htm)(Store Settings)
- [TaxPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxpolicy.htm)
- [TaxTreatment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxtreatment.htm)
- [LegalEntity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_legalentity.htm)
- [TaxRate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taxrate.htm)
- [GeoState](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_geostate.htm)
- [GeoCountry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_geocountry.htm)
