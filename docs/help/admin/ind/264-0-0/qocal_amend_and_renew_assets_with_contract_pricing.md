---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58f66f7d095d35ad31b1f5353a791596fb544aef5237ccc97d62608986cc2c4f
title: Apply Contract Pricing When Amending or Renewing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amend_and_renew_assets_with_contract_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amend_and_renew_assets_with_contract_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5da1fcd14481ecf8afc92f84d8feb36dea07d21dfd157e779b76f794e9bc4cac
description: Apply negotiated contract prices or discounts to amendments and renewals to ensure sales reps honor original customer agreements. Maintaining contracts with contract-based pricing includes these negotiated rates in all subsequent lifecycle transactions.
products:
  - Revenue Cloud
release: "264"
---
# Apply Contract Pricing When Amending or Renewing

Apply negotiated contract prices or discounts to amendments and renewals to ensure sales reps honor original customer agreements. Maintaining contracts with contract-based pricing includes these negotiated rates in all subsequent lifecycle transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128483e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128483e69 ">To use contract pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128483e69 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128483e69 ">To amend assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128483e69 ">Amend Assets and Sales Rep permission group</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128483e69 ">To renew assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128483e69 ">Renew Assets and Sales Rep permission group</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Refresh the decision table for contract pricing after activating a contract that contains contract item prices or price adjustment schedules.

When you initiate an amendment or renewal from a contract, the system creates a quote associated with that contract. All quote line products use the contract's item prices and price adjustment schedules unless the asset-level pricing source specifies otherwise. If the contract includes a specified renewal term, the system renews assets in the renewal quote for a length equal to that term.

1. From App Launcher, find and select **Contracts**.
2. From the Contract List view, select a contract.
3. On the Assets tab of the contract, select the assets that you want to amend or renew.
4. Select **Amend** or **Renew**.