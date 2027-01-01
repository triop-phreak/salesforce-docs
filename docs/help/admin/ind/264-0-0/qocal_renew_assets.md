---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7350a94037ee1c9f7a6d59783bf67ab09c8204170d2e00b58f7e05b5456da8bb
title: Renew Assets with the Managed Asset Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_renew_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_renew_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 032bd736ec69b977932a158bb86c1f386412beef65ce32f19a5751213fd9dad6
description: To optimize revenue and manage products efficiently, use the asset lifecycle renewal action. The Managed Asset viewer on your Account or Contract page initiates these renewals directly within the asset lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Renew Assets with the Managed Asset Viewer

To optimize revenue and manage products efficiently, use the asset lifecycle renewal action. The Managed Asset viewer on your Account or Contract page initiates these renewals directly within the asset lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169125e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169125e69 ">To renew assets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169125e69 ">
              <p>InitiateRenewal API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales rep persona permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

## Prerequisites

Before you begin:

1. Add the Managed Asset viewer component to your preferred page layouts, such as the Account page layout.
2. Add the Assets related list to the Account page for the Managed Assets list to appear.
3. To complete asset renewals in Managed Assets, add the component to the Contract page layout.
4. To carry negotiated rates and grants from a usage-based asset to its renewal quote, set the asset's Pricing Source to **Last Transaction** before renewal. If Pricing Source is blank or uses catalog pricing, the renewal quote uses active catalog rates and grants.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note When the Create Quotes Without a Related Opportunity setting is true, select whether to create a related opportunity. If the setting is false or undefined, the system creates an opportunity for the renewal quote. However, when you use the Contract page layout, the system adds the contract number to the renewal quote or order automatically. See [Enable Quote Creation Without a Related Opportunity](https://help.salesforce.com/s/articleView?id=sales.cpq_quotes_without_opportunities.htm&type=5&language=en_US).

### Renew Assets

1. From the App Launcher, find, and select **Accounts**.
2. Click an account name in the Accounts list view.
3. Under Managed Assets, select the checkbox in the Asset Name column for the asset that you want to update. For bundled assets, select the parent asset instead of the child asset.
4. Select **Renew** and confirm the renewal if prompted.
    
    The quote or order inherits the renewal term and unit from the asset or the associated contract. Defining these values prevents errors.
5. Transaction Management copies the asset attribute values to line item attribute values. Deactivating a product attribute in the catalog doesn't affect existing attributes.
    
    For a usage-based asset with Pricing Source set to Last Transaction, the renewal quote also carries forward the negotiated rates and original sold grant quantities from the asset's last transaction. If a usage resource doesn't have an asset-level rate or grant, the quote uses the active catalog value for that resource.
6. Update the fields for renewal.
7. Add assets to the renewal quote if needed.
8. Review your renewal request and save your changes.

### Asset Renewal Scenarios and Requirements

Review how the system handles renewal data based on the original purchase method to avoid validation errors during the renewal process.

1. Asset created without a contract
    
    When the system creates an asset from a New Sale order without a contract, it copies the renewal term and unit from the order item’s pricing fields. If these values are present, the system marks the asset as renewal-ready, but if they’re missing, it creates the asset without renewal details. During a later renewal attempt via the Contract or Account Asset viewer, the system verifies these values. If they’re missing, it blocks the renewal and shows an error. To resolve this issue, update the asset with the required values in the viewer and resubmit the renewal.
2. Asset created with a contract
    
    For assets created from a New Sale order with a contract header, the system leaves the asset's renewal fields blank to derive them from the contract instead. When you initiate a renewal from the Contract Asset Viewer, the system reads values directly from the associated contract and proceeds if they’re valid. However, if both the asset and the contract lack these values, or if you initiate renewal from the Account Asset viewer with no contract passed, the system returns a validation error. In these cases, update the asset record with the required information to unblock the renewal.
3. Renewals with an expired component
    
    When renewing a bundle with expired components, those components continue to appear on any new renewal quote or order until they’re canceled.
4. Future-date assets
    
    Future-dated assets on a contract include an Asset Contract Relationship (ACR), and Salesforce blocks renewals if it can’t find a current ACR to copy. To resolve this error, update the Renewal Term and Renewal Term Unit in the Managed Asset viewer on the Account page. After you provide these values, you can proceed with the renewal. After completing the renewal, delete related opportunity line items to improve forecasting accuracy, unless your admin has automated renewals via a [renewal opportunity flow](https://help.salesforce.com/s/articleView?id=ind.qocal_flow_templates_automate_renewal_opportunity_creation_and_asset_renewal.htm&language=en_US&type=5).
    
    ![Use the Managed Assets transaction line editor's new Amend, Renew, and Cancel buttons to create transactions to update assets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_managed_assets_tlt.png)