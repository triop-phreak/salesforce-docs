---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a4f3df3646d2cfd2de3faa19b716c7f6ab9510cf0d1166e50d55b35d5991cda
title: Guidelines to Assign Featured Products to a Product in B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_guidelines_featuredprod.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_guidelines_featuredprod.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b357645136a5bba5f63e8c8744e453950c7b817127dd08035cd164717f00db9f
description: Consider these validations when you’re assigning featured products to a product.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Guidelines to Assign Featured Products to a Product in B2B Stores

Consider these validations when you’re assigning featured products to a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- You can't assign a product as its own featured product.
- You can assign up to 10 featured products for a product.
- Featured products must be sellable SKUs.
- Variation parents and sets can’t be assigned as featured products, as they aren’t sellable.
- Every parent-feature-relationship type combination must be unique.

#### See Also

- [Product Classes, Variations, and Attributes](https://help.salesforce.com/s/articleView?id=commerce.comm_product_class.htm&release=264.0.0&type=5 "A product class determines whether a product is sold individually or has variations. You can assign a product variation up to five attributes. Each variation has its own SKU so that you can track it.")