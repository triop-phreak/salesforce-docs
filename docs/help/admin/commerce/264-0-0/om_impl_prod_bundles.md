---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e164747df907c4fd038c2d0e9c7662c14327796d53d8f78453562c10b235fcfd
title: Product Bundle Associations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_prod_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_prod_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b89447eeec719bb05c8b993f7ba66c0378215fa16884d6441b1ffb6653eab02a
description: Order Management doesn’t support custom attributes on B2C product options. To use product bundles, you can pass the information as custom data.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Product Bundle Associations

Order Management doesn’t support custom attributes on B2C product options. To use product bundles, you can pass the information as custom data.

To set up product bundle associations, define a custom guid attribute for the line item object in your storefront. In Salesforce, define a matching field on Order Product and Order Product Summary. When creating an order, assign the same value to the custom attribute on line items that belong together. You can define another custom attribute to identify a line item as part of a bundle. Then build logic into your fulfillment process to handle them accordingly.

When using custom attributes to support bundles, customize your return and cancel flows to handle them according to your business rules. For example, design your cancel process so that when you cancel a bundle product, the associated bundle products are also canceled. Likewise, you can design your return process to disallow the return of only some of the products in a bundle.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")