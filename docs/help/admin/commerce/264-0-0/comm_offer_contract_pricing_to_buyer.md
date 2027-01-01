---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6023415ef1096ee63b54c371d1d51a31a71674ba490c61ba62eb3704f482856a
title: Offer Contract-Based Pricing to a B2B Buyer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_offer_contract_pricing_to_buyer.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_offer_contract_pricing_to_buyer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6832b325727f6be4134bd6231c6e5bd3ae14b8da410c9891431c0a73b2187ce3
description: Create a contract to define negotiated prices for a specific buyer account. Contracts override standard price book prices, ensuring buyers see their negotiated prices across store pages.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Offer Contract-Based Pricing to a B2B Buyer

Create a contract to define negotiated prices for a specific buyer account. Contracts override standard price book prices, ensuring buyers see their negotiated prices across store pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Turn on and configure Advanced Pricing for Commerce Powered by Revenue Cloud. For details, see [Configure Advanced Pricing for Commerce in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_commerce_pricing_elements_in_your_b2b_or_d2c_store.htm&language=en_US).
2. From your store, go to **Settings** | **Store**.
3. Go to the Pricing tab.
4. Turn on **Contract Pricing**.
5. To create a contract, from the App Launcher, search and select **Contracts**.
6. Click **New**.
7. Enter the contract details.
    1. For Account Name, select the buyer account that receives the negotiated pricing.
    2. Specify a start date for the contract. The contract becomes effective on this date.
    3. Enter the duration of the contract in months. The contract end date is calculated automatically.
8. Save your changes.
9. On the contract record page, go to the Related tab.
10. In **Application User Assignments**, click **New**.
11. Set the application usage type to **B2B\_Commerce** and save the record.
    
    This assignment links the contract to your B2B store.
12. In the Related tab, go to **Contract Item Prices** and click **New**.
13. Configure the pricing:
    1. For **Item**, select **Product** and select the product for which you want to set a contract price.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
        
        Note Pricing for categories isn't supported.
    2. For subscription products, select a product selling model.
        
        Define a separate contract item price for each product selling model. If you don't select a product selling model, the contract item price applies only to non-subscription purchases.
    3. Enter the negotiated price per unit. For a multi-currency org, select a currency. The org's default currency is selected by default.
    4. For Start Date, specify when this price becomes effective. Make sure that the date falls within the contract period.
    5. If pricing applies to only part of the contract period, specify an end date.
14. Save your changes.
15. Repeat the previous steps to add more products as needed.
16. After adding the contract item prices, return to the contract record and click **Edit**.
17. Set the status to **Activated**.
    
    Prices take effect when you set the status to Activated. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note You can't change the contract status after activation.
18. Refresh the decision tables to ensure the latest contract pricing data is available.
    1. In Setup, in the Quick Find box, enter `Decision Tables`, and select **Decision Tables**.
    2. Select **Contract Pricing Entries** and click **Refresh**. Similarly, refresh **Contract Pricing Adjustment Tiers** and **Contract Pricing Volume Tiers**.

Buyers assigned to the contract see their negotiated prices instead of the standard prices when browsing and purchasing in your store.

#### See Also

- [Configure Advanced Pricing for Commerce Powered by Revenue Cloud](https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_for_commerce_stores.htm&language=en_US&type=5)
- [Configure Volume-Based Adjustments for Contract Pricing](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_volume_adjustments_contract_pricing.htm&release=264.0.0&type=5 "Offer more savings by applying volume-based discounts on top of contract prices when B2B buyers purchase in larger quantities. Volume-based adjustments apply to both subscription and non-subscription products.")
- [Considerations for Contract-Based Pricing](https://help.salesforce.com/s/articleView?id=commerce.comm_contract_pricing_considerations.htm&release=264.0.0&type=5 "Review these considerations before you offer contract-based pricing to B2B buyers.")
- [Contract-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_contract_based_pricing.htm&language=en_US)