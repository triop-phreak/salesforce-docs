---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 630268227d80a69d79c48364a7086a4a717cf7243b80d38b7c6b5d2f9baf9ec7
title: Create a Coupon for a B2B Store from Within the Guided Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_coupon_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_coupon_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d9b11c9f060a85aaa29940648ad50933298dd892e512d21b7f47aa43735d679
description: Create coupons that customers can redeem. The coupon has the same discount and qualifier rules as the promotion that it’s associated with.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Coupon for a B2B Store from Within the Guided Workflow

Create coupons that customers can redeem. The coupon has the same discount and qualifier rules as the promotion that it’s associated with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before beginning these steps, complete the steps in [Create a Promotion Using the Guided Workflow](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_template.htm&release=264.0.0&type=5 "Draft a promotion with products and categories from your B2B store.")or [Create a Promotion Using the Guided Workflow with Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_smart.htm&release=264.0.0&type=5 "Draft a promotion for your B2B store with just a few clicks by using Einstein and Commerce data. Quickly create basic and advanced promotions using natural language instructions and generative AI.")

1. In the promotion’s guided workflow, next to the coupon section, click **Add**.
2. Enter a coupon code. This code is what customers use to redeem the promotion.
    
    A customer can add up to five coupons per cart.
3. (Optional) Enter a description that customers don’t see.
4. Use the Status dropdown to set the coupon as active or inactive.
5. (Optional) Enter a redemption limit per buyer or the maximum number of uses across all buyers up to 1000 for both fields. You can apply both conditions.
    
    When the coupon meets your specified limit, it’s no longer valid.
    
    After you create the coupon, you can’t decrease the redemption limit. If you create the coupon without a limit, any change to the redemption limit is considered a decrease. To change the limit, delete and recreate the coupon.
6. (Optional) Enter the start and end dates.
7. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example With your Black Friday promotion, you want to create a coupon code called 20OFF that a limited number of customers can redeem manually days prior and through the biggest shopping day of the year.

- Enter 20OFF for the Coupon Code and Black Friday as the associated promotion.
- Set the status to **Active**.
- Enter 100 as the redemption limit for all buyers and 3 as the redemption limit per buyer.
- Enter 11/15/2023 at 12:00 AM as the start date and time and 11/25/23 at 12:00 AM as the end date and time.