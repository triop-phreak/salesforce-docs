---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9fceb072cbdcafa33cd99c49fd139683786825b1c71dd8986b63f58893a9c5f
title: CartExtension.QuantityScaleMethodEnum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/QuantityScaleMethodEnum.md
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
