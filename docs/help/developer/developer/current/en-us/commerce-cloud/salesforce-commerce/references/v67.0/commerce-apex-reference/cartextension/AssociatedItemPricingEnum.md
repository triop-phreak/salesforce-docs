---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b99120356b1bd5fc45b03c6d42c13a0b32118f078af6048b2c1b1c123b9a3658
title: CartExtension.AssociatedItemPricingEnum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/AssociatedItemPricingEnum.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/AssociatedItemPricingEnum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d8172967857ed4237a08ab9e0ddcd34760cc2db683232fa88df1a02f7a665ad
products:
  - B2B Commerce
---
# CartExtension.AssociatedItemPricingEnum

Specifies how a child [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) is priced within a bundle. This field is `null` for a standalone item.

- `INCLUDED_IN_BUNDLE_PRICE` means the parent bundle price includes the child's price.
- `NOT_INCLUDED_IN_BUNDLE_PRICE` means the parent bundle price excludes the child's price.
