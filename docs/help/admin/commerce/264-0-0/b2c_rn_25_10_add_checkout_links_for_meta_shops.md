---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 810f35aadec7950a08f9124a2e06a57cbe795cf6e8fe4e3fcadd59397bcc4a94
title: Add Checkout Links to Facebook and Instagram
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_add_checkout_links_for_meta_shops.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_add_checkout_links_for_meta_shops.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb7602f7ef9a5cd0468d17247a32adca088d9d56c8666630a70b327da1a4c26d
description: Meta retired on-site checkout on Facebook and Instagram in September 2025. To send shoppers to your website to complete purchases, add checkout links.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add Checkout Links to Facebook and Instagram

Meta retired on-site checkout on Facebook and Instagram in September 2025. To send shoppers to your website to complete purchases, add checkout links.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, go to **Administration** | **Global Preferences** | **Feature Switches**. Select **Enable Permalinks Integration**. Then go to **Merchant Tools** | **Site** | **SEO** | **URL Rules** | **Pipeline URLs** and create a pipeline alias to direct shoppers from Meta to your storefront.

![Feature Switches Screen in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/25_10/b2c_rn_25_10_add_checkout_links_for_meta_shops.png)

#### See Also

- [_B2C Commerce Developer Guide_: Configure Permalink Checkout URLs for Social Sites](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-third-party.html#configure-permalink-checkout-urls-for-social-sites)