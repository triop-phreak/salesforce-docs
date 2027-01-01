---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2643bcd2a0f541263562d5634610881c5f50762cf5571c9415578e3d3b10e17
title: Backdate Asset Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_backdate_asset_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_backdate_asset_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed0e2d4c1f903d4be318bb7e75b9ad88a42053d1a583f62ce9d35c4a8e9dd536
description: Apply an amendment, renewal, or cancellation to an asset with a past effective date so that the asset reflects the change from the date it took effect.
products:
  - Revenue Cloud
release: "264"
---
# Backdate Asset Transactions

Apply an amendment, renewal, or cancellation to an asset with a past effective date so that the asset reflects the change from the date it took effect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d89129e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89129e81 ">To amend, transfer, or swap assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89129e81 ">
              <p>Initiate Amend user permission</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">initiateAmendment API access</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89129e81 ">To renew and cancel assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89129e81 ">
              <p>Initiate Renew and Initiate Cancel user permissions</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">initiateRenew API and
                initiateCancel API access</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you backdate a change, review [Considerations for Assets with Backdated Changes](https://help.salesforce.com/s/articleView?id=ind.qocal_backdated_order_amendments_important_considerations.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Backdated changes require the standard flow for managing assets. In Revenue Settings, under Set Up Flow for Managing Assets, confirm that the flow API name is `runtime_revenue_arcflows__arcFlow`. If your org uses a custom or earlier flow, such as `RLM_ARC_Assets`, enter the new API name and save.

A backdated change is a transaction with an effective date in the past. It records an update that already took effect for the customer so the asset reflects the correct pricing, quantities, or status from the backdated effective date. You can backdate amendment, renewal, and cancellation transactions for standard and ramped assets. You can also backdate transfer and swap transactions for standard assets.

Backdated transactions can have a revenue recognition impact for your business. Consider adding a confirmation dialog to the user experience when they create a backdated amendment. The Salesforce Flow drives the amendment, renewal, and cancellation user experience. Add a confirmation dialog box to the flow specifically for backdated transactions.

If your org uses Revenue Cloud Billing, billing schedules and invoices align with the backdated effective date. The system prorates amounts for the affected period and generates credit memos for previously invoiced periods.

1. For the account that you want to change, go to the Assets tab and open the Managed Asset viewer.
2. Select the assets, and then select **Amend**, **Renew**, or **Cancel**.
3. Enter the effective date for the change.
    
    Enter a date in the past and on or after the asset's start date.
4. Select **Create Order**, and then select **Create Single Order**.
5. Select the new order and activate it.
    
    The asset state periods update so the asset reflects the change as of the backdated effective date.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Today is November 12, 2025. A customer canceled a product effective November 1, 2025, so that they aren't billed for access after that date. You select the asset in the Managed Asset viewer, select Cancel, and enter a cancellation date of November 1, 2025. Then, you create the cancellation order and activate it. The asset reflects the cancellation as of November 1, 2025, even though you entered the change on November 12, 2025.

To make a change that takes effect today or later, see [Future-Dated Changes](https://help.salesforce.com/s/articleView?id=ind.qocal_future_dated_order_amendments.htm&language=en_US).