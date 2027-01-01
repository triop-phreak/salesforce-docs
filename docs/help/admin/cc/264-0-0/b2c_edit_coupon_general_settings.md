---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09fc2caabd65fb3473a3edbe8f52246df0e7a85215252c0292e620a8ce787842
title: Specify General Settings for B2C Commerce Coupons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_edit_coupon_general_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_edit_coupon_general_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d8a96103bea4b8df7fecb9e5ec2dc6cce7da34c17b1a03569b6399c8963dcb
description: Configure coupon descriptions, status, and redemption limits on the General tab.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Specify General Settings for B2C Commerce Coupons

Configure coupon descriptions, status, and redemption limits on the General tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note After the system generates the coupons, you can't change the coupon ID, case sensitivity, or coupon type.

1. For the relevant site, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Online Marketing** | **Coupons**.
2. On the Coupons page, click a coupon ID.
    
    The Edit Coupon page opens.
3. On the **General** tab, add a description.
4. Enable the coupon.
5. Specify redemption limits.
    
    - Redemption per Coupon Code—the number of total times a shopper can redeem a coupon code. For single-code coupons, enter a number large enough for your coupon code. For single-code coupons, enter a number large enough for your business requirements. For multiple code coupons, enter one.
    - Redemption per Customer—the number of times a single shopper can redeem this coupon.
    - Redemption per Time Period—the number of times a shopper can redeem a coupon within a given time period. The time period is in days and is a rolling window. For example, if the limit is one time per week, a shopper can use the coupon on the 16th and the 23rd of the month.
    - ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note The lower of the per-customer limit relative to the per-time period takes precedence. For example, a customer can redeem a coupon up to 10 times total, up to two times per week. So, the shopper can use the coupon over five weeks.
    - Redemption per order—the number of coupons redeemed per order.
        - One time per order: Shoppers can add only a single code for a specific coupon to a basket.
        - Multiple per Order: Shoppers can add a coupon to a basket multiple times, one time for each distinct coupon code. See [Redeem Multiple Coupons in the Same B2C Commerce Order](https://help.salesforce.com/s/articleView?id=cc.b2c_multiple_coupons_in_a_basket.htm&language=en_US).
6. Save your changes.

#### See Also

- [Configure Single or Multiple-Code Coupons for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_single_multiple_code_coupons.htm&language=en_US)
- [Configure System-Generated Coupon Codes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_system_generated_codes.htm&language=en_US)