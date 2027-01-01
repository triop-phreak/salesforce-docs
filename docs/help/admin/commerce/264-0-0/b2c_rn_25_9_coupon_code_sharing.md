---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 348766502341eee0d75c72f1529a5c42f7f51fd3195b83eb6810ac7ffb5a8af4
title: Simplify Coupon Management by Sharing Coupon Codes Across Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_9_coupon_code_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_9_coupon_code_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8b4c8d05e2897efc30cee3b9c12345857eed25bcc41e4cf4b5b0f2d656e4e3b
description: Share system-generated coupon codes across multiple sites. If a customer redeems a shared code on one site, that code can't be redeemed on another site unless it’s set to be redeemed more than once. You can import and export shared coupon codes, and you can set site-specific redemption limits.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Simplify Coupon Management by Sharing Coupon Codes Across Sites

Share system-generated coupon codes across multiple sites. If a customer redeems a shared code on one site, that code can't be redeemed on another site unless it’s set to be redeemed more than once. You can import and export shared coupon codes, and you can set site-specific redemption limits.

**Where:** This change applies to B2C Commerce.

**Who:** This feature is available to users with access to the Coupon Code Sharing Business Manager module.

**How:** To enable Coupon Code Sharing, in Business Manager, click the App Launcher, and then select **Administration** | **Global Preferences** | **Feature Switches** | **Coupon Code Sharing**. To share coupons, go to **Merchant Tools** | **Online Marketing** | **Coupon Code Sharing**. Search for a coupon by its ID (1), select the sites to share it with (2), and click **Share** (3).

![Coupon Code Sharing Screen in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/25_9/b2c_rn_coupon_code_sharing.png)

#### See Also

- [Configure a Coupon for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_coupons.htm&language=en_US)
- [Coupon Best Practices for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_coupon_best_practices.htm&language=en_US)