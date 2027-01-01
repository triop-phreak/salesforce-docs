---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cabd4c65341b731d33c8120ce580c375579914f1bbe93aa8d3c46a1f61cd6f87
title: Build a Complete Customer View with Enhanced Customer 360 Profile Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_enhanced_customer360.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_enhanced_customer360.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a3b8a72b8a23b45c3f9e6050d139f187104cf7a8c4cc3e6bc9fafe04d3d362c
description: Customer 360 now displays richer customer information and cross-channel shopping activity. Configure PS tags to show government ID and company details including tax IDs and business addresses. You can also view customer wishlists from your commerce system, and add those items directly to the cart.
products:
  - Cross Cloud
release: "262"
---
# Build a Complete Customer View with Enhanced Customer 360 Profile Capabilities

Customer 360 now displays richer customer information and cross-channel shopping activity. Configure PS tags to show government ID and company details including tax IDs and business addresses. You can also view customer wishlists from your commerce system, and add those items directly to the cart.

**Where:** This change applies to Point of Sale.

**How:** To show the customer’s wishlist, go to **CMS | Integrations | Custom Connectors** and configure the Wishlist SPI. To show the customer’s government ID and company details, go to **CMS | Layouts | Layout Pages**. Edit a layout and add these PS tags:

- :ps\_government\_id
- :ps\_company\_name
- :ps\_company\_phone
- :ps\_company\_email
- :ps\_company\_addressline1
- :ps\_company\_addressline2
- :ps\_company\_country
- :ps\_company\_city
- :ps\_company\_state
- :ps\_company\_zip
- :ps\_company\_tax\_vat\_id

![Customer Connectors Screen in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_pos_wishlistSPI.png) ![Native Text Editor Window in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_pos_pstags.png)

#### See Also

- [_Salesforce Help:_ Comprehensive Print Tags List (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&language=en_US)
- [_Salesforce Developer:_ Clienteling SPI (can be out of date or unavailable during preview)](https://developer.salesforce.com/docs/commerce/retail-cloud/references/clienteling-spi?meta=Summary)
- [_Salesforce Developer:_ Wishlist SPI (can be out of date or unavailable during preview)](https://developer.salesforce.com/docs/commerce/retail-cloud/references/wishlist-spi?meta=Summary)