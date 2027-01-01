---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c4a21093ea64bc68dcb3634f3b78e342792b8aa2450da8e2b860e99771a92d7
title: Set Up Tiered Pricing for a B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_pas.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_pas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c357ea34c8237d74786d1bfb9599a7b5809d31d585f58630c24c1061906ea17f
description: Offer your buyers discounts for bulk purchases by setting up tiered pricing based on the number of items purchased.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Tiered Pricing for a B2B Commerce Store

Offer your buyers discounts for bulk purchases by setting up tiered pricing based on the number of items purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the App Launcher, find and select **Price Adjustment Schedules**, and click **New**.
2. Name the price adjustment schedule, and select the currency.
3. Click **Save**.
4. In the Related tab, click **New** for **Price Adjustment Tiers**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note
    
    When you use fractional quantities with tiered pricing, the quantity rounds down to the nearest whole number to determine the tier and apply the appropriate price. For example:
    
    Default Price: 200
    
    Tier 1: 1–10 is 10% off
    
    Tier 2: 11–20 is 20% off
    
    If a buyer enters a quantity of 10.5, 10% off (Tier 1) is applied. However, the 10.5 quantity is shown in the cart and in checkout.
5. Select a tier type:
    
    - Percentage: Apply a percentage discount from the current price.
    - Amount: Apply a fixed amount discount from the current price.
    - Override: Set an exact selling price regardless of the current price.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
        
        Note Tier type **Override** is available only if you've configured Advanced Pricing. See [Configure Advanced Pricing for Commerce in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_commerce_pricing_elements_in_your_b2b_or_d2c_store.htm&language=en_US).
    
    ![Example price adjustment schedule with percentage tiers.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_lex_pas.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important
    
    Make sure that tier boundaries don't overlap. For example, if one tier is 1–10, set the next tier's Lower Bound to 11, not 10. Overlapping boundaries (such as 1–10 and 10–20) create duplicate pricing entries, causing the pricing call to fail, and preventing buyers from seeing prices.
6. For the lower bound, enter the number of items that must be purchased to reach the first pricing tier.
7. For the upper bound, enter the number of items that must be purchased before the buyer reaches the next tier. If there's no limit, the upper bound isn't required.
8. Save your adjustment schedule.
9. Under Is Active, click **Edit**, activate your schedule, and click **Save**.
10. Select **Add Price Book Entries**.
11. Select the price book that you want to add the price adjustment schedule to.
12. In the Add Price Book Entries window, select the products that you want to add the price adjustment to.
    
    For subscription products, select the product selling model that the adjustment applies to. If you don’t select a product selling model, the adjustment applies only to non-subscription purchases.
13. Click **Finish**.
14. You can manage your price adjustment schedules from the store.
    1. From the Commerce app, in the navigation sidebar, select a store from the **Store** dropdown.
    2. Select **Merchandising** | **Pricing**, and then click the price book you want to manage.
    3. On the **Related** tab, in the Price Book Entries section, select the action dropdown for a product.
    4. Select **Manage Price Adjustments**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

You want to reduce the price by 10% when a buyer purchases more than 100 items, and 15% for more than 200 items. An item that costs $100 is reduced to $90 after the customer meets the 100-item threshold. It’s reduced to $85 dollars when the 200-item amount is met.

You could also choose a fixed amount, such as reducing the price by $10 at every tier level. In that case, an item costs $90 after 100 items, and $80 after 200 items.

You can also use the Override tier type to set a flat price. For example, to sell items at exactly $75 when a buyer purchases 100 or more, set the tier type to **Override** and enter 75 as the tier value. Buyers see $75 regardless of its original price when they meet the quantity threshold.

#### See Also

- [Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricebooks.htm&release=264.0.0&type=5 "B2B Commerce offers two pricing models: standard pricing and advanced pricing. Advanced pricing doesn’t replace standard pricing. Instead, advanced pricing adds capabilities to standard pricing. If you use advanced pricing, you set up price books just as you do for standard pricing. When you enable advanced pricing, it’s enabled for all stores in your org. Compare the two approaches to choose the model that best fits your store's pricing needs.")
- [Volume and Tier Based Discounts](https://help.salesforce.com/s/articleView?id=ind.pricing_add_volume_discount_element.htm&language=en_US)