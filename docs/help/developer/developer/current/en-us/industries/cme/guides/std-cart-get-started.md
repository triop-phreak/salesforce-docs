---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63c35f0923ffebe0223f04176454bf7146f3b40e2b021470339290a74c3ecdba
title: Standard Cart APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/std-cart-get-started.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/std-cart-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a47fdf1c3c748dd9156952a40419da75eda826cb01cfd28afb1b3504bf9f7e5
products:
  - Industry Solutions
---
# Standard Cart APIs

The standard cart APIs leverage standard Salesforce libraries, Scale Cache for optimized processing, and refactored pricing and validation methods to minimize the number of SOQL queries and DML operations. These enhancements improve the performance of the APIs.
You can enable only the following standard cart APIs. Cart APIs that are not in this list continue to work using Apex libraries. See [Known Limitations](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md) and [Cart APIs vs Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-cart-based-apis-for-industries-cpq.md#cart-apis-vs-standard-cart-apis). We recommend that you review the usage considerations before enabling the standard cart APIs.

| API <br> <div style="width:150px"></div> | Resource <br> <div style="width:190px"></div>                                                                       | Available Version |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Get Cart Items                           | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items`                                                       | Winter'24         |
| Get Cart Summary                         | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}?headerFieldSet={field_set_feature}&validate={true or false}` | Winter'24         |
| Get List of Products                     | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/products`                                                    | Winter'24         |
| Add Items to Cart                        | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items`                                                       | Winter'24         |
| Asset to Order                           | `/services/apexrest/{namespace}/v2/carts`                                                                           | Winter'24         |
| Update Items in Cart                     | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items`                                                       | Winter'24         |
| Replace Offers                           | `/services/apexrest/{namespace}/v2/cpq/carts/offermigration/replacement`                                            | Winter'24         |
| Run Pricing for Items to Cart            | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/price`                                                       | Winter'24         |
| Get Line Items by ID                     | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items?id=<value>`                                            | Winter'24         |
| Checkout Items in Cart                   | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items/checkout`                                              | Spring'24         |
| Create Cart                              | `/services/apexrest/{namespace}/v2/carts`                                                                           | Spring'24         |
| Check Status of the Cart                 | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items/checkout`                                              | Spring'24         |
| Delete Items from Cart                   | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items`                                                       | Summer'24         |
| Delete Applied Promotion Items           | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/promotions`                                                  | Summer'24         |
| Delete Cart Discount                     | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/discounts`                                                   | Summer'24         |
| Multi-Edit Cart Line Items               | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items`                                                       | Summer'24         |
| Apply Adjustment                         | `/services/apexrest/{namespace}/v2/cpq/carts/{cart_ID}/items/{ID}/pricing`                                          | Winter'26         |

For required permission sets and licenses refer the following.

- [Communications Cloud Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.comms_t_communications_cloud_permission_set_licenses_244044.htm&type=5)
- [CPQ, EPC, DC, OM Sample Permission Sets and Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpqepcdcom_sample_permission_sets_and_groups_250705.htm&type=5)

To work with CPQ configuration settings refer [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&type=5).
