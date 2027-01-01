---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9319d253d31c5056163fc8a35e08d422d224aa65ad172b535e782775dd691f72
title: Use Lot-Based Renewals to Preserve Original Prices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_enable_lot_based_renewals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_enable_lot_based_renewals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 031f30f054024b9062decbfa19b7749a2052ae9b9326e29bb0e45e6001e79d8c
description: To honor existing prices at renewal time, use lot-based or As-Is renewals to renew asset lot quantities at their original purchase prices. For example, if a sales rep sells an asset across multiple transactions, a lot-based renewal includes both the initial sale and subsequent amendments. The system applies a price uplift individually to each lot based on the renewal uplift.
products:
  - Revenue Cloud
release: "264"
---
# Use Lot-Based Renewals to Preserve Original Prices

To honor existing prices at renewal time, use lot-based or As-Is renewals to renew asset lot quantities at their original purchase prices. For example, if a sales rep sells an asset across multiple transactions, a lot-based renewal includes both the initial sale and subsequent amendments. The system applies a price uplift individually to each lot based on the renewal uplift.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206597e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206597e71 ">To create as-is renewals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206597e71 ">
              <p>InitiateRenewal API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep persona permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You use lot-based renewals only when you turn on the As-Is renewals setting. See [Enable Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&language=en_US). Before you generate a renewal with As-Is Renewals enabled, set the asset's Pricing Source field to Last Transaction Price. If you leave Pricing Source blank or set it to another value, the renewal will be priced at the current list price instead of preserving the original purchase prices.

1. In the App Launcher, search for and select **Assets**.
2. To view all sales transactions for an asset, select an asset and select the Related tab.
3. Review Asset Actions to see prior sales transactions.
    
    **Asset Record**
    
    ![Asset related tab showing the asset action records for initial sale and upsells.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_asset_actions.png)
4. In App Launcher, search for and select **Accounts**. On the Account page under the Assets tab, select the asset that you want to renew.
5. To generate a new quote, in the Managed Assets viewer, select **Renew**.
6. Under the Quote Line Items tab, on the renewal quote, select **View** on the product's line.
7. To review the quote line detail records, under the Related tab, select **View All**.
    
    The quote line details show the breakdown of the prices honored for lot-based pricing.