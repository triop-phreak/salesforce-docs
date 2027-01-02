---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f082eb8dff3a01b41d731e9984aa06b74f8b308e7ad9e7febb934e95e1d1ffb
title: CartExtension.QuantityScaleMethodEnum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/QuantityScaleMethodEnum.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/QuantityScaleMethodEnum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c13b67fff170ebaa81d9fae3af9ed4f8dafe32224126504bafc60f0871713e3
products:
  - B2B Commerce
---
# CartExtension.QuantityScaleMethodEnum

Specifies how the quantity of a child [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) changes when the parent bundle quantity changes.

- `CONSTANT` means the child quantity stays the same.
- `PROPORTIONAL` means the child quantity changes in proportion to the parent quantity.
