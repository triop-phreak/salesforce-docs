---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e7e6e6ad5d2695812ad16296c1cdda07f767472e2e368cf02d47501e9257496
title: Configure Volume-Based Adjustments for Contract Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_configure_volume_adjustments_contract_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_configure_volume_adjustments_contract_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07762573d48380fc1da59f0c530d81bdb8b7576bf115c8c3d2d47159436a2cae
description: Offer more savings by applying volume-based discounts on top of contract prices when B2B buyers purchase in larger quantities. Volume-based adjustments apply to both subscription and non-subscription products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Volume-Based Adjustments for Contract Pricing

Offer more savings by applying volume-based discounts on top of contract prices when B2B buyers purchase in larger quantities. Volume-based adjustments apply to both subscription and non-subscription products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you configure volume-based adjustments, make sure that you have an active contract with contract item prices. See [Offer Contract-Based Pricing to a B2B Buyer](https://help.salesforce.com/s/articleView?id=commerce.comm_offer_contract_pricing_to_buyer.htm&release=264.0.0&type=5 "Create a contract to define negotiated prices for a specific buyer account. Contracts override standard price book prices, ensuring buyers see their negotiated prices across store pages.").

1. From the App Launcher, search and select **Contracts**.
2. Open the contract that you want to update.
3. In the **Contract Item Prices** related list, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/1cb2c_edit_action_arrow.png) for a product and click **Edit**.
4. In the **Adjustment Method** field, select the type of adjustment you want to apply.
    - Range: Select this option to apply a single discount to all units based on the total quantity purchased. For example, if a customer buys 15 items, all 15 items receive the 10% discount for the 11–20 tier.
    - Slab: Select this option to apply cumulative discounts where different portions of the total quantity receive different rates. For example, the first 10 items receive a 5% discount, and items 11–20 receive a 10% discount.
5. Save your changes.
6. In the Related tab, add a contract item price adjustment tier.
    
    1. Select whether the discount is a percentage or a fixed amount.
    2. In **Lower Bound**, enter the minimum quantity for this tier. For the first tier, enter 1.
    3. **Upper Bound**: Enter the maximum quantity for this tier. For an open-ended tier, leave this blank.
    4. **Tier Value**: Enter the discount applicable to the tier. For percentage discounts, enter the percentage (for example, 10 for 10%). For fixed amount discounts, enter the discount amount per unit.
    
    For example, to offer a 5% discount when buyers purchase 10 or more units, set **Lower Bound** to 10, leave **Upper Bound** blank, set **Tier Type** to Percent, and enter 5 in **Tier Value**.
7. Save your changes.
8. Repeat the previous steps to create more tiers for different quantity ranges.
    
    Make sure that your tiers don't overlap and that they cover the quantity ranges you want to offer discounts for.
9. After creating all adjustment tiers, refresh the decision tables.
    1. In Setup, in the Quick Find box, enter `Lookup Tables`, and select **Lookup Tables**.
    2. Select **Contract Pricing Entries** and click **Refresh**. Similarly, refresh **Contract Pricing Adjustment Tiers** and **Contract Pricing Volume Tiers**.

When the buyer purchases products covered by the contract, the volume-based adjustments are applied on top of the contract price based on the quantity purchased. The final price reflects both the negotiated contract price and any applicable volume discounts.

#### See Also

- [Configure Advanced Pricing for Commerce Powered by Revenue Cloud](https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_for_commerce_stores.htm&language=en_US&type=5)
- [Offer Contract-Based Pricing to a B2B Buyer](https://help.salesforce.com/s/articleView?id=commerce.comm_offer_contract_pricing_to_buyer.htm&release=264.0.0&type=5 "Create a contract to define negotiated prices for a specific buyer account. Contracts override standard price book prices, ensuring buyers see their negotiated prices across store pages.")
- [Considerations for Contract-Based Pricing](https://help.salesforce.com/s/articleView?id=commerce.comm_contract_pricing_considerations.htm&release=264.0.0&type=5 "Review these considerations before you offer contract-based pricing to B2B buyers.")