---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8500539241b988751f18374b2d03da66f98f14f7d2df0e034ca969026762d81d
title: Generate a Quote or Order from a Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_start_quote_in_contract_to_use_contract_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_start_quote_in_contract_to_use_contract_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 090f55b35a79dc9d22b71d9d007ab351795e11278fae0e1233650a965a796777
description: Create quotes or orders from an active contract with contract-based pricing to include negotiated contract prices in your new transaction. Sales reps use existing contract-based pricing to ensure financial accuracy for specific customers.
products:
  - Revenue Cloud
release: "264"
---
# Generate a Quote or Order from a Contract

Create quotes or orders from an active contract with contract-based pricing to include negotiated contract prices in your new transaction. Sales reps use existing contract-based pricing to ensure financial accuracy for specific customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170499e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170499e69 ">To use contract pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170499e69 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170499e69 ">To create quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170499e69 ">Create on Quotes</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- Refresh the decision table for contract pricing after activating a contract that contains contract item prices or price adjustment schedules.
- Avoid removing or changing a contract ID assigned to a quote or order, as this action impacts pricing during recalculation.

Generate a new transaction record that inherits negotiated pricing directly from an active contract.

1. From the App Launcher, search for and select **Contracts**.
2. From the Contracts list view, select **All Activated Contracts**.
3. Select an activated contract that contains contract-based pricing.
4. On the Related tab, go to the quotes or orders related list and click **New**.
5. Enter a name for the quote or order and save your changes.
6. Add products to the quote or order.
    
    The system applies existing contract prices, discounts, or adjustments to the added products.
7. Hover over the Net Unit Price to view the pricing waterfall and verify the pricing calculations.
8. Save your changes.