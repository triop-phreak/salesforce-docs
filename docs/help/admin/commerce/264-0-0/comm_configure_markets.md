---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5356e53d5e9793dfa33c5a93fb8425b5e7e7c9ce6a54982492c177e62d96f00
title: Configure Markets for Your Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_configure_markets.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_configure_markets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe8ec6f11cf95c4d212fccd53c9efb3bc7dc6a7e570de6d76204f4a177c4c969
description: Use one B2B store to segment customers into markets based on their locale. When you create a market, assign a price book, an entitlement policy, a currency, ship-to countries, and the locales that it supports. After you create a market, you can also assign a promotion.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Markets for Your Commerce Store

Use one B2B store to segment customers into markets based on their locale. When you create a market, assign a price book, an entitlement policy, a currency, ship-to countries, and the locales that it supports. After you create a market, you can also assign a promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you create the market, create the price book and entitlement policy you want to use in the market so that they’re ready to assign.

Watch this video to understand how to segment your customers into markets based on locale.

If you can’t watch the video in full screen, open the video on a new tab: [Set Up Markets](https://salesforce.vidyard.com/watch/iiudE31LaoTJU4cQr5RKad).

1. Create a market.
    1. In the navigation sidebar, select a store from the **Store** dropdown.
    2. Select **Settings** | **Store**, and then click **Markets**.
    3. Click **Create Market**.
        
        A market is a special type of Buyer Group record where the Role field on the Buyer Group is set to Market.
    4. Enter a market name and description, and click **Save**.
2. Click **Related**.
3. Next to Price Books, click **Assign**, and select the price book for the market.
    
    Make sure that the price book has entries in the currency that you want to use for your market.
4. Next to Commerce Entitlement Policies, click **Assign**, and select the entitlement policy for the market.
5. Next to Supported Ship-To Countries, click **Assign**, and move the ship-to countries for your market to the Chosen list.
    
    Ship-to countries apply to all locales in the market.
6. (Optional) Select a market currency.
    
    If you don’t select a market currency, each locale in the market uses the currency assigned to that locale in the org. If you do select a market currency, it applies to all locales in the market and overrides the currency assigned to the locale in the org.
7. Click **Submit**.
8. Next to Locales, click **Assign**, select the locales for your market, and click **Assign**.
    
    You can have a total of up to 25 active locales for a store across all markets. For example, your store could have one market with 25 locales or 25 markets with one locale each. A locale can be used only one time across all markets assigned to a store.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important As soon as you add locales to a market, the market is active in the store.
9. From the store’s home page, click the **Experience Builder** tile.
10. From Settings, select **Languages**.
11. Click **Edit Languages**. If necessary, adjust the languages so that the Site Languages include every language that you assigned to all locales in the market, and click **Save**.
12. In the components palette, drag the Country Selector component to a page in your store.
    
    When a customer goes to your store, they can use the Country Selector to choose their locale. The locales available in the Country Selector are the locales that you added to the markets for the store.
13. At the top left of the Experience Builder, click **Publish**.
14. Rebuild the search index.
    1. In the navigation sidebar, select a store from the **Store** dropdown.
    2. Under Settings, click **Search**.
    3. Under Search Index, click **Update**.
    4. Click **Full Update**, and then click **Update**.

To add a promotion to the market, assign it to the Buyer Group record that represents the market. See [Target Customers with a Promotion Segment](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_assign.htm&release=264.0.0&type=5 "Use segments to associate your promotion with specific stores or buyer groups. Then only customers who are a member of the store or buyer group can see the promotion. You can apply one promotion segment at a time to a store. A promotion segment can have up to 50 automatic and 50 manual active promotions.").