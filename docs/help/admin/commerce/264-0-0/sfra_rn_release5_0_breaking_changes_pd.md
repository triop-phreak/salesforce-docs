---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 998fbea44abf0bb68dc290467f1bdcd74a32fa593dd78e9a1986e45a4b8fcb4a
title: Breaking Changes Introduced in SFRA 5.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/sfra_rn_release5_0_breaking_changes_pd.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.sfra_rn_release5_0_breaking_changes_pd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b794e0fbbf640af2351033067d16be24c80899bdd6e8685778fac4e4154c802
description: SFRA 5.0 is a major release that introduces changes that are not backwards-compatible.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Breaking Changes Introduced in SFRA 5.0

SFRA 5.0 is a major release that introduces changes that are not backwards-compatible.

The breaking changes in SFRA 5.0 are as follows:

- The Checkout Services controller no longer requires the shopper to specify a credit card payment when the `SubmitPayment` method is called. Previously, the `SubmitPayment` method always required a credit card to be specified, even if the order balance could be paid off in full using another payment instrument, such as a gift card.
- For improved security, the `Order-Track` endpoint in the [app\_storefront\_base cartridge (requires login)](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture/tree/master/cartridges/app_storefront_base) now uses POST instead of GET.
- For improved security, the `Wishlist-Results` and `Wishlist-MoreResults` endpoints in the [plugin\_wishlists cartridge (requires login)](https://github.com/SalesforceCommerceCloud/plugin_wishlists/tree/master/cartridges/plugin_wishlists) now use POST instead of GET.