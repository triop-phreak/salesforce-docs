---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11bffcd6f4c5a49e4a23a8b5347a85e3dca8fc5da4207a807d027954fdb3faa1
title: "Use Case: Offer Tiered Discounts to Boost Sales and Clear Inventory"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_uc_tiered_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_uc_tiered_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2313b859eceea9afcb3f6f78fdc1feaf74ef3530f7347a7c11cfacdec996812d
description: Encourage customers to increase their average order value in your D2C store by offering tiered discounts.Use this strategy to help improve overall sales and clear out excess inventory, especially for seasonal products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Use Case: Offer Tiered Discounts to Boost Sales and Clear Inventory

Encourage customers to increase their average order value in your D2C store by offering tiered discounts.Use this strategy to help improve overall sales and clear out excess inventory, especially for seasonal products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Merchandisers looking to increase the average order value and clear out excess inventory can benefit from creating tiered discounts. By doing so, they incentivize customers to purchase more from specific product categories, which helps them achieve sales goals and manage inventory effectively. In this example, we create a three-tiered promotion for an end-of-summer Alpine Energy Drinks promotion. See [Add a Promotion Tier for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_add_tier.htm&language=en_US).

1. In the navigation sidebar, select a store from the Store dropdown. Select **Promotions**, and then select how you want to create the promotion.
2. Enter the basic promotion details such as the name, title, display name for the tiered promotion, and active dates for the promotion.
3. Go to the Tiers tab and add these tiers for the promotion.
    1. For Tier 1, enter 10% off $100 of Alpine Energy Drinks for the tier name. Select the promotion you want to associate the tier with, and enter 1 as the rank.
    2. For Tier 2, enter 20% off $150 of Alpine Energy Drinks for the tier name. Select the promotion you want to associate the tier with, and enter 2 as the rank.
    3. For Tier 3, enter 30% off $200 of Alpine Energy Drinks for the tier name. Select the promotion you want to associate the tier with, and enter 3 as the rank.
4. Go to the Qualifiers tab to specify the amount that needs to be spent to qualify for the discounts within a tier rank. Select the promotion tier you're configuring. For Qualifier, select **Category**, and then choose the Alpine Energy Drinks category from the list. For the Qualifier Type, select **Product Category**. Then enter the minimum amount required for the tier: $100 for Tier 1, $150 for Tier 2, or $200 for Tier 3. See [Edit What Qualifies for a Promotion for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_qualifiers.htm&language=en_US)
5. Go to the Discounts tab to specify the percentage discount customers get at each tier rank. Select the promotion tier you're configuring. For the Target type, select **Transaction**. For Target, select **Category**, and then choose the Alpine Energy Drinks category from the list. For Adjustment Type, select **Percentage Discount**. Then enter the adjustment percentage for the tier: 10% for Tier 1, 20% for Tier 2, 30% for Tier 3. [Edit a Promotion Discount for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_discounts.htm&language=en_US)
6. Add a promotion segment to make this promotion available to specific shoppers. Click the Segments tab, and then click **Add Promotion Segment**. In the New Promotion Market Segment window, select a promotion segment and the promotion you want to attach to it. [Target Customers with a Promotion Segment](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_assign.htm&language=en_US)
7. To preview the promotion, go to the Promotions workspace and verify that the information on the Promotion Details record is correct. Go to the Details tab to make sure your promotion is active.