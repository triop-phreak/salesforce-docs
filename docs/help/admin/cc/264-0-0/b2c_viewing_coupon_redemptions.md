---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0044be0f8b70438299308b380b7110b953dbc9953369e047ef51e92c6eb847f1
title: Track and Manage Coupon Redemptions for B2C Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_viewing_coupon_redemptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_coupon_redemptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97e8b010a59d6c95094662be0809976abe910a435d541c40f2614311f27ad639
description: View coupon redemptions to track and manage who redeems coupons and when. You can search and analyze redemption data across all coupons, or view a coupon-specific redemption. You can also remove a shopper's email address from redeemed coupons. A redemption is tied to an order. The redemption is deleted if a shopper deletes their order. Deleted coupons and codes don't affect redeemed coupons.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Track and Manage Coupon Redemptions for B2C Storefronts

View coupon redemptions to track and manage who redeems coupons and when. You can search and analyze redemption data across all coupons, or view a coupon-specific redemption. You can also remove a shopper's email address from redeemed coupons. A redemption is tied to an order. The redemption is deleted if a shopper deletes their order. Deleted coupons and codes don't affect redeemed coupons.

You can't replicate coupon redemption data between staging and production. B2C Commerce treats redemptions as production data. You can test coupon behavior in staging, but only production creates the real, enforceable redemption records for limits and tracking.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Test coupon redemptions in the staging instance, but manage real-time coupons in the production instance.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Coupons**.
2. Click **View Redemptions**.
3. On the Redemptions page, complete the following tasks.
    
    - View all coupon redemptions, and sort the entries by the headers.
    - View redemptions for a specific coupon by clicking the coupon ID.
    - View a redemption by code, order number, time, or customer, represented by an email address.
    
    Updates to a coupon's total redemptions can experience a delay of up to an hour.
4. To remove a shopper's email address from past redemption data, click **Forget Email**.
    
    The email address is masked on all coupon redemptions, and you can no longer search redeemed coupons tied to the deleted email address.