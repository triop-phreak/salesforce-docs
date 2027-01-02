---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5937fbb7e6fb1532b7e65b631c8385d24eb14c528439759693684df07712f14f
title: Importing Custom Order Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-importing-custom-order-data.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-importing-custom-order-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c6ae10cfeeeff97a28c607f574e41a00dad32d82e36039768b611663d63f741
products:
  - Salesforce Order Management
---

# Importing Custom Order Data

To import custom order data, add a custom field to Order, OrderItem, or OrderDeliveryGroup and a matching custom field to the corresponding summary object. When you set the custom value on the base record, the Create Order Summary action or API copies it to the matching field on the corresponding summary record.

## Importing Custom Order Data

For example, your storefront data includes an order value called Shopper Category. You can add a custom field called `ShopperCategory__c` to both Order and OrderSummary. When you import an order, set the `ShopperCategory__c` value on the Order record. When you run the Create Order Summary action or call the API for that order, it copies that value to the `ShopperCategory__c` field on the OrderSummary record.

Order summary creation supports custom fields for these data types:

-   Boolean
-   Currency
-   Datetime (Date isn’t supported)
-   Double
-   Email
-   Multipicklist
-   Phone
-   Picklist
-   Reference
-   String
-   TextArea
-   URL

