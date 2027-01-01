---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91d4689f07b9478f36187e9b6c871074b72e27b2e02986ff51bc6604f3b302f9
title: Refresh B2B Store Pricing Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_refresh_your_b2b_or_d2c_store_pricing_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82131591cab8511917308ec7a19317f539ee081bb7bffc3efad44c19a5f27c33
description: To ensure accurate price calculations, map your price records to the correct pricing logic. Use the table to identify which Decision Table handles each pricing component type and when you should refresh each component type.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Refresh B2B Store Pricing Decision Tables

To ensure accurate price calculations, map your price records to the correct pricing logic. Use the table to identify which Decision Table handles each pricing component type and when you should refresh each component type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8832e62">Decision Table Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8832e65">Mapped Pricing Component Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8832e68">When to Refresh</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Decision Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e62 ">Price Book Entries Commerce V2</td>

            <td data-label="Mapped Pricing Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e65 ">List Price, Price Tracking</td>

            <td data-label="When to Refresh" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e68 ">Add a new active PriceBookEntry.</td>

          </tr>
          <tr class="">
            <td data-label="Decision Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e62 ">Price Book Entry For Unit Price Commerce V1</td>

            <td data-label="Mapped Pricing Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e65 ">List Price</td>

            <td data-label="When to Refresh" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e68 ">Add a new active PriceBookEntry.</td>

          </tr>
          <tr class="">
            <td data-label="Decision Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e62 ">Pricebook Entry Adjustment Commerce V1</td>

            <td data-label="Mapped Pricing Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e65 ">Custom Discount</td>

            <td data-label="When to Refresh" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e68 ">
              <ul>
                <li>Add or update a price adjustment schedule to a PriceBookEntry.</li>

                <li>Remove a price adjustment schedule from a PriceBookEntry.</li>

                <li>Update the scheduletype of a price adjustment schedule.</li>

                <li>Mark a price adjustment schedule as Inactive.</li>

                <li>Delete a price adjustment schedule.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e62 ">Range Based Adjustments Commerce V1</td>

            <td data-label="Mapped Pricing Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e65 ">Volume-Based Discount</td>

            <td data-label="When to Refresh" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e68 ">
              <ul>
                <li>AdjustmentMethod in PriceAdjustmentSchedule is equal to Range and the
                  LowerBound or UpperBound of a PriceAdjustmentTier is updated.</li>

                <li>AdjustmentMethod in PriceAdjustmentSchedule is equal to Range and the
                  TierType or TierValue of a PriceAdjustmentTier is updated.</li>

                <li>AdjustmentMethod in PriceAdjustmentSchedule is equal to Slab and the
                  LowerBound or UpperBound of a PriceAdjustmentTier is updated.</li>

                <li>AdjustmentMethod in PriceAdjustmentSchedule is equal to Slab and the TierType
                  or TierValue of a PriceAdjustmentTier is updated.</li>

                <li>Update the PriceAdjustmentSchedule Adjustment Method.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Decision Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e62 ">Slab Based Adjustments Commerce V1</td>

            <td data-label="Mapped Pricing Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e65 ">Tier Discount</td>

            <td data-label="When to Refresh" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e68 ">Update the PriceAdjustmentSchedule Adjustment Method.</td>

          </tr>
          <tr class="">
            <td data-label="Decision Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e62 ">EU Lowest Price Commerce V1</td>

            <td data-label="Mapped Pricing Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e65 ">Lowest Price Tracking</td>

            <td data-label="When to Refresh" class="slds-cell-wrap" style="vertical-align:top;" headers="d8832e68 ">
              <p>Update the lowest unit price on an active PriceBookEntry.</p>
              <p style="margin-bottom:0;"> When you announce
                a promotion or a price reduction, a European Union (EU) mandate requires that your
                stores show the lowest price for a product over the past 20 days. To remain
                compliant with this mandate, refresh the price book entries for the EU Lowest
                Price Commerce V1 decision table every day.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note If your org has multiple pricing recipes (for example, both Revenue Cloud and Commerce recipes), use the sync option on the Pricing Recipes page to refresh decision tables for a specific recipe. The sync option in Salesforce Pricing Setup refreshes decision tables only for the currently selected recipe.

To refresh decision tables:

1. From Setup, in the Quick Find box, enter Decision Tables and select it.
2. Click the decision table you want to refresh.
3. Click **Refresh**.

Alternatively, you can refresh all the decision tables that the currently active pricing recipe uses by syncing your pricing data. See [Sync Pricing Data](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_commerce_pricing_elements_in_your_b2b_or_d2c_store.htm&release=264.0.0&type=5 "When configuring Advanced Pricing for B2B Commerce, sync your pricing data to provide the most recent information to decision tables mapped to a pricing recipe.").

To verify that a decision table has been refreshed, check the time and date under the **Last Refreshed** column on the **Decision Tables** page. This column is updated every time the refresh action is complete.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note You can't refresh a decision table more than 20 times in an hour. Salesforce recommends that you refresh only the required decision tables.

#### See Also

- [Sync Pricing Data](https://help.salesforce.com/s/articleView?id=ind.pricing_sync_pricing_data.htm&language=en_US)
- [Set Up Lowest List Price Compliance](https://help.salesforce.com/s/articleView?id=commerce.comm_setup_lowest_list_price.htm&language=en_US)