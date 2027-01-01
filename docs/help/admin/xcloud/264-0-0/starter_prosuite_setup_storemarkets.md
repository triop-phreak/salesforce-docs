---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5148e2e7cfa0a0689a078e7b422bb33e5752817e1a3dba2f4b811fc0380a6b50
title: Create More Markets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_setup_storemarkets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storemarkets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 714a45113ab3ea0317df3e88c82a68a39c1f656a5dfd2929e3342a325b5f5778
description: Instead of standing up multiple stores for different regions, use one store and segment your customers into markets based on locale. To create a market, assign the price book, entitlement policy, currency, ship-to countries, and locales that it supports. Additional markets are available only for Pro Suite customers.
products:
  - Cross Cloud
release: "264"
---
# Create More Markets

Instead of standing up multiple stores for different regions, use one store and segment your customers into markets based on locale. To create a market, assign the price book, entitlement policy, currency, ship-to countries, and locales that it supports. Additional markets are available only for Pro Suite customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Pro Suite</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6454e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6454e53 ">To set up or edit an online store:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6454e53 ">Commerce Admin or Commerce Starter App</td>
          </tr>
        </tbody>
      </table>

The store setup process generates one market for you. If you’re using Pro Suite, you can create two additional markets.

1. From the Commerce app, select the **Store** tab.
2. From the left-hand navigation menu, select **Settings.**
3. From the left-hand navigation menu, select select **Store.**
4. Select the **Markets** tab.
5. Select **Create Market.**
6. Enter a market name and description, and click **Save.**
7. Next to Locales, click **Assign.**
8. Select the locales for your market, and click **Assign.** As soon as you add locales to a market, the market is active in the store.
9. Select **Save** to continue.
10. Next to Supported Ship-To Countries, click **Assign**, and move the ship-to countries for your market to the Chosen list. Ship-to countries apply to all locales in the market.
11. Select **Save** to continue.
12. Next to Price Books, click **Assign**, and select the price book for the market. Make sure that the price book has entries in the currency that you want to use for your market.
13. Select **Save** to continue.
14. Next to Commerce Entitlement Policies, click **Assign**, and select the entitlement policy for the market.
15. Select **Save** to continue.
16. To add a promotion to the market, assign it to the Buyer Group record that represents the market.