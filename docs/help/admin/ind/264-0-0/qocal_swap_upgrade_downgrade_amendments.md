---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 495c5262b01d8c5b09ee2128d6780395ecded143e151eec4a08570c09b9071c0
title: Swap Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_swap_upgrade_downgrade_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_swap_upgrade_downgrade_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44a1241dbf1d5879163b790007d0b8d3d487ca0f38785455a166948e40160f6c
description: To maintain accurate records and streamline your sales process, use specific asset actions to capture the relationships between swapped-out and swapped-in assets.
products:
  - Revenue Cloud
release: "264"
---
# Swap Assets

To maintain accurate records and streamline your sales process, use specific asset actions to capture the relationships between swapped-out and swapped-in assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d202580e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202580e71 ">To create a swap amendment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202580e71 ">Initiate Amend user permission</td>

          </tr>
        </tbody>
      </table>

Before you begin, add the Type and Subtype columns to the Sales Transaction Line Table component. The Type column shows action types, while the Subtype column shows line groupings like SwapIn and SwapOut. See [Add and Customize the Transaction Line Editor or Sales Transaction Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&language=en_US&type=5).

Instead of "rip and replace," this feature tracks swaps across quote lines, order items, asset actions, and asset action sources.

Explicit labels for asset actions provide clarity for reports and audits. Business analysts and sales operations generate reports to differentiate products acquired through new sales versus amendments and to understand how these actions impact revenue.

1. From the App Launcher, find and select **Accounts**, click an account, and then select the Assets tab to open the Managed Assets viewer.
2. Select the assets to swap out and select **Swap** from the actions dropdown.
3. Select a date for the swap from the Swap Selections page.
4. Select the products to swap out, enter the quantity, and click **Next**.
5. Click **Add** for the products that you want to swap in, and click **Next**.
    
    The resulting quote shows the line item for the swapped-out product with a negative price and the swapped-in product with a positive price.
6. Click **Create Order**, and then click **Create Single Order** to initiate the quote-to-order process.
7. Select the new order, activate it, and mark it as complete.

Review the asset actions to verify the transaction details.

1. In the Managed Assets viewer, select **View** for the swapped-out asset and select the Related tab.
    - Confirm that a new asset action exists with a Swaps Business Category and a negative quantity.
2. In the Managed Assets viewer, select **View** for the swapped-in asset and select the Related tab.
    - Confirm that a new asset action exists with a Swaps Business Category and a positive quantity.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note The actions Upgrade and Downgrade, with subtypes of UpgradeFrom, UpgradeTo, DowngradeFrom, and DowngradeTo, are only available by using the APIs:
        
        - [Initiate Downgrade (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_initiate_downgrade.htm)
        - [Initiate Upgrade (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_initiate_upgrade.htm)