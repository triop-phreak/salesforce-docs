---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ec7129153a452004b5e0cb1495af5887c8fccb9b5946490f84f669bb16dc253
title: Edit a Coupon for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_coupons.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_coupons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 453315e04b295bdaf22e3d17cf2e98f55348ee2e3ba07c9dcd31129e72399ee1
description: Create a coupon code that customers can manually enter to redeem a promotion. Control the coupon usage by setting redemption limits and specifying the start and end dates.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Edit a Coupon for a B2B Store

Create a coupon code that customers can manually enter to redeem a promotion. Control the coupon usage by setting redemption limits and specifying the start and end dates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Only manual promotions use coupons. To set a promotion to manual, deselect **Automatic**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note For subscription products, coupon codes apply only to new purchases. They don't apply to amendments or renewals.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Promotions**, and select the promotion.
3. On the Coupons tab, click **New**.
4. Enter a coupon code. This code is what customers use to redeem the promotion.
    
    A customer can add up to five coupons per cart.
5. Enter an optional description that customers don’t see.
6. Use the Status field to set the coupon as active or inactive.
7. (Optional) Enter a redemption limit per buyer and the maximum number of uses across all buyers up to 1000 for both fields.
    
    When the coupon meets your specified limit, it’s no longer valid. When you specify an all-buyer coupon limit, the limit per buyer can’t exceed it.
    
    After you create the coupon, you can’t decrease the redemption limit. If you create the coupon without a limit, any change to the redemption limit is considered a decrease. To change the limit, delete and recreate the coupon.
8. (Optional) Enter the start and end dates and time for the coupon.
9. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example With your Black Friday promotion, you want to create a coupon code called 20OFF that a limited number of customers can redeem days prior and through the biggest shopping day of the year.

- Enter 20OFF for the Coupon Code and Black Friday as the associated promotion.
- Set the status to **Active**.
- Enter 100 as the redemption limit for all buyers and 3 as the redemption limit per buyer.
- Enter 11/15/2023 at 12:00 AM as the start date and time and 11/25/23 at 12:00 AM as the end date and time.

![The Coupon page, showing fields for entering the coupon information and setting it to Active](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_coupons.png)

#### See Also

- [Commerce Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_create_manage.htm&release=264.0.0&type=5 "Enhance your B2B store by adding customized promotions. Create segments, discounts, qualifiers, and coupons for the right customers to receive the right deals. Highlight promotions for eligible customers on store pages and during checkout to boost engagement and sales.")