---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 785a661aea6fb407a636845491355f319d4e05b2e2783cd98016d2a301533c6a
title: Set Up Tiered Contract Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_use_tiered_volume_and_pricing_in_contract_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_use_tiered_volume_and_pricing_in_contract_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1042dde6901a67a96671e3023fc1f9862a381abc823b09fc5dc98dda1e55562e
description: Negotiate prices and discounts based on purchase quantities to encourage larger sales and apply customer-specific adjustments to ongoing transactions. Managing these agreements helps you to create volume tiers against a contract item price record and view the calculations in the net unit price waterfall.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Tiered Contract Pricing

Negotiate prices and discounts based on purchase quantities to encourage larger sales and apply customer-specific adjustments to ongoing transactions. Managing these agreements helps you to create volume tiers against a contract item price record and view the calculations in the net unit price waterfall.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34703e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34703e71 ">To set up tiered volume adjustments to pricing in contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34703e71 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

## Verify Decision Tables

Before you begin, verify that the pricing procedure uses updated decision tables.

1. Open your pricing procedure.
2. Expand the Volume Discount element and review the Lookup Table Details.
3. Verify that the decision table selected is **Contract Pricing Volume Tiers.** If it isn’t, change accordingly.
4. Refresh the decision tables.
    1. From Setup, in the Quick Find box, search for and select **Decision Tables**.
    2. Select **Contract Pricing Volume Tiers**, and click **Refresh**.

## Apply Tiered Pricing to Quotes

1. From the App Launcher, find and select **Contracts**.
2. Click **New** to create a contract or select an existing contract from the list.
3. Associate the contract with the RevenueLifecycleManagement application usage assignment tag.
4. In the Contract Item Prices section on the Related tab, click **New** to create contract item price records or select an existing record.
    
    ![Related tab showing the sections for contracts including Contract Item Prices](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/RelatedCIP.png)
5. Enter values in the fields for the contract item price, and save your work.
6. On the contract item price record, select the Related tab and click **New** in the Contract Item Price Adjustment Tiers section.
    
    ![Related tab on Contract Item Price showing the Contract Item Price Adjustment Tiers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/RelatedCIPAT.png)
7. Enter values in the fields for the first tier and save your changes.
    
    ![New Contract Item Price Adjustment Tier page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/CIPAT_New.png)
8. Create more tiers.
    
    Set the value of the lower bound of the new tier to the same value as the upper bound of the previous tier.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The upper bound quantity is priced exclusively at run-time.
    
    ![Tiers created on the contract item price record for a volume discount](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/CIPATsOnContractItemPrice.png)
9. On the contract, select the Related tab, and then click **New** in the Quotes section.
10. Enter values in the fields for the quote, and save your changes.
11. Add the product as a quote line item and set the quantity.
12. Save your changes.
13. Move the quantity to the next volume tier and select the net unit price to see the price calculations change based on the product volume change.
    
    When you save, the volume-adjusted price discount is applied to the quote.
14. Create an order from the quote, save your changes, and activate the order.
    
    Volume-based price adjustments are included in the order.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

This table shows how to set up tiers to apply percentage discounts based on the quantity purchased.

   
| **TIER TYPE** | **LOWER BOUND** | **UPPER BOUND** | **TIER VALUE** |
| --- | --- | --- | --- |
| Percentage | 1 | 10 | 5 |
| Percentage | 10 | 20 | 10 |
| Percentage | 20 | 30 | 15 |

## Override Default Sequencing for Tiered or Volume Contractual Discounts

Specify the order in which the system applies tiered or volume contractual discounts to products in a transaction. By default, the system sorts transaction line items by quantity, but sales reps can define a custom order by using a field configured by contract managers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34703e458">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34703e458 ">To configure the sequencing on Transaction Line Editor for quotes and orders:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34703e458 ">
                <p>Edit on quotes</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Edit on orders</p>
              </td>

            </tr>
          </tbody>
        </table>

Before you begin, verify that your contract manager configured a field to override the default quantity-based sorting for tiered volume discounts. See [Manage Line Item Sequencing for Tiered Volume and Price Adjustments](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_sequencing_for_tiered_volume_discounts.htm&language=en_US).

1. Open a quote or order.
2. For each line item in the transaction, enter a sequence number starting with one in the field configured for sequencing tiered volume discounts. If you specify partial or no sequence numbers, the system sequences line items by quantity by default.
3. Save your changes.