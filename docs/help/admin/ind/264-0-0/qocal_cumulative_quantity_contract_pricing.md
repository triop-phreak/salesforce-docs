---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea44d7d2cfa4095eacd57219c6f0e835be8b18f9b49327bcefdf2e774b65305b
title: Calculate Cumulative Quantity Pricing for Contractual Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_cumulative_quantity_contract_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_cumulative_quantity_contract_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfaddf15ec769852da1f0855b1b3530c583790c0353ba3119359561f71d9d51c
description: Motivate larger purchases by aggregating product quantities across transactions and active assets to apply accurate negotiated price or discount tiers. This approach combines quantities from quote lines with existing active assets to make sure that the system applies the correct tier based on total purchase volume over time.
products:
  - Revenue Cloud
release: "264"
---
# Calculate Cumulative Quantity Pricing for Contractual Discounts

Motivate larger purchases by aggregating product quantities across transactions and active assets to apply accurate negotiated price or discount tiers. This approach combines quantities from quote lines with existing active assets to make sure that the system applies the correct tier based on total purchase volume over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153985e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153985e71 ">To use cumulative quantity pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153985e71 ">Sales Pricing Design Time User permission</td>

          </tr>
        </tbody>
      </table>

Cumulative pricing is designed to work with contract-based volume and tier pricing methods.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important For active orders or assets, cumulative pricing requires Contract Pricing Volume or Tiered Discounts. However, you can use it independently when simulating a pricing procedure.

1. From the App Launcher, find and select **Pricing Procedures**.
2. Select Default Pricing Procedure.
    
    If you’ve created a custom pricing procedure, select that procedure.
3. Select the **Volume Discount** or **Tier Discount** element.
4. Select **Use Cumulative Pricing**.
    
    Map the correct input and output variables in your pricing procedure.
5. Save your changes and activate the pricing procedure. Alternatively, if you want step-by-step instructions on creating a custom pricing procedure to perform cumulative pricing calculations, see [Calculate Volume or Tiered Discounts With Cumulative Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.htm&language=en_US).
6. Update your Contract page layout with the **Pricing Schedule** component to view and negotiate contractual pricing..
    1. In Setup, search for and select the **Contract** object in the Object Manager.
    2. Select **Lightning Record Pages**, and then the **Contract Record Page**.
    3. Select **Edit**, then select **Tabs** on the page layout of the Lightning App Builder.
    4. Select **Add Tab**, select the new tab, and select the **Pricing Schedule** tab label.
    5. Click **Done**, then select the new Pricing Schedule tab on the Lightning App Builder.
    6. Drag the **Contract Pricing Schedule** component from the Standard Components section to the new tab and save.
7. Return to the Contract page and select the **Pricing Schedule** tab.
8. Create contract pricing for a product by using the Pricing Schedule.
    1. Create contract-based volume tiers for a product.
    2. Select **New** or view existing Product Pricing Tiers.
    3. Select **Edit Tiers** under Adjustment Value to change tiers.
    4. Activate the contract and refresh the Contract Pricing decision tables.
9. On the Contract Details tab, set the Aggregation Strategy field to Cumulative. If you don’t set this field, the system prices each line item individually without cumulative quantity.
10. Create a quote.
11. Add the contract number to the Pricing Contract field on the quote to apply contract pricing.
12. Add at least two quote line items for the same product with a matching product selling model (PSM) and unit of measure (UOM).
    
    The system aggregates the total purchase quantity across matching quote lines and applies the tiers cumulatively. The quote’s Net Unit Price updates to the aggregated cumulative tier price.

When you set the Aggregation Strategy to Cumulative, the transaction system uses these rules to aggregate quantity:

- Aggregates quantities based on transaction line items with a matching product, PSM, and UOM.
- Bundle lines that meet the same matching criteria.
- Active assets on the account that meet the same matching criteria.