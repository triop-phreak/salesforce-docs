---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1277da796dab86fae3812eaeb65e8a6db574a2546a34983dfa7bbcf288255677
title: Usage Management Fields on Product2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/usage-management-fields-on-product2.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/usage-management-fields-on-product2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab6eb1f3f90cbd42a5f0abc827ced8cfeb12943a728f7fc9413e20c14db42105
products:
  - Revenue Cloud
---

# Usage Management Fields on Product2

Standard and custom fields extend the standard Product2 object for use in Usage Management to represent information about products.

## UsageModelType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of usage model for a product or service.

Valid values are:

-   `Anchor`—The main subscription product or service. Available in API version 62.0 and later.
-   `Pack`—The add-on product or service that grants additional usage resources for consumption. Available in API version 62.0 and later.
-   `Monetary Commitment`—An agreement by a customer to spend a minimum amount for a product or service in a defined period. Available in API version 65.0 and later.
-   `Quantity Commitment`—An agreement by a customer to use a minimum quantity of a product or service in a defined period. Available in API version 65.0 and later.
-   `Token Commitement`—An agreement by a customer to use a minimum quantity of tokens for a product or service in a defined period. Available in API version 65.0 and later.

**See Also**  


-   [Product2](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_product2.htm)

