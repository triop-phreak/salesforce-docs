---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87bc70cdcc12137f01e9e7ae6e8eb84d674d79b78a5012f09b56bc1980e643cf
title: Types of Products in a Bundle in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_types_of_products_in_a_bundle_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_types_of_products_in_a_bundle_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f081f25e81fb392969285f587647bc3dfdd559317bb14d763ea4ae8ed2881b2
description: When adding products to a bundle, you can mark them as optional, required, or virtual.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Types of Products in a Bundle in EPC

When adding products to a bundle, you can mark them as optional, required, or virtual.

- An optional item is an item that is not required by the product definition and is defined by having Min Quantity = 0 in the PCI record.
    
    An optional item may have Default Quantity = 1 and therefore show up by default when added to cart. This does not make it mandatory. It is still an optional item and can be deleted from the cart.
- A required item is an item which has the Min Quantity > 0. A special case of required items is when Min = Max (= Def). In this case, not only is the item required but users cannot change the quantity at run time.
- A virtual item is used as a grouping mechanism for like products using the minimum and maximum children quantity to define the allowable items in the group. Virtual items only appear as products during the [product design phase](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_product_bundle_in_the_product_console.htm&release=264.0.0&type=5 "Creating a product bundle as an offer involves creating the structure of the bundle, including the main product and the product child items that comprise the bundle offer."). In the cart, virtual items appear as grouping categories, no line items are created for virtual products. Virtual products are not assetized. When migrating assets, you must take virtual products in consideration when you populate the product hierarchy path field for the assets (for example, CHILD\_OFFER).