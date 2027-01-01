---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9c4e274663b3fd38855c0d99bc2e75371cce4b75e3d07d715c971b27e4c648b
title: Create and Update Custom Pricing for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_create_and_update_custom_pricing_for_work_order_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_create_and_update_custom_pricing_for_work_order_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8c4399c36422a1b295b2aa260a8661b461134e3755af88996444301b70bca28
description: Get your pricing outcome by creating or updating your own pricing API with or without customizations. Launch the work order estimation flow by using accounts, assets, quote, order, or worktypegroup.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Update Custom Pricing for Work Order Estimation

Get your pricing outcome by creating or updating your own pricing API with or without customizations. Launch the work order estimation flow by using accounts, assets, quote, order, or worktypegroup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12142e67">REQUIRED USER PERMISSIONS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12142e70">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER PERMISSIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d12142e67 ">To create and update custom pricing:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12142e70 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p>Salesforce Pricing Manager</p>
              <p>AND</p>
              <p>Salesforce Pricing Design Time User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">NGP License</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisite:

Before you begin, in the account console, create a page for Work Estimation.

1. Open the [Work Order Estimation Flow](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&language=en_US) from accounts, assets, or worktypegroup, and select and open the record.
2. From the New Case dropdown, select the page that you created for Work Estimation.
3. Enter the quote name, find and select the price book, and click **Next**.
4. On the Add Work Source, Work Types & Coverages page, click **Add Work Source**.
5. Select the work source type, find and select the quote or order, and click **Next**.
6. Select the work source, and click **Add**.
7. Similarly, add more work sources if needed.
8. On the Add Work Source, Work Types & Coverages page, from the dropdown for the work source, select **Add Work Type**.
9. Find and select the work type, select the product, enter the quantity, and save your changes.
10. From the dropdown for the work source, select **Select Coverages**.
11. Add the service contracts, entitlements, and warranties, and save the changes.
    
    A selectedcoverages event is generated. The pricing API is controlled by the Pricing Orchestrator for Work Estimation Lightning web component. The Pricing Orchestrator for Work Estimation Lightning web component responds to this event. Here’s a sample of the selectedcoverages event.
    
    ```
    
    {
    "name": "selectedcoverages",
    "coRelationId": "eventCoRelationId",
    "detail": {
    "1Nlxx0000004CVcCAM": {
    "entitlementId": "550xx0000004E6OAAU",
    "serviceContractId": "",
    "assetWarrantyIds": [
    "4xoxx00000000EaAAI",
    "4xoxx00000000EwAAI",
    "4xoxx00000000EyAAI"
    ]
    }
    }
    }
    ```
12. After you add the work sources, click **Next**.
    
    An initiatepricing event is created. This event manages the request internally. Pricing APIs are triggered by the Pricing Orchestrator for Work Estimation Lightning web component after the initiatepricing event is generated.
13. To create a custom pricing event, in the Pricing Orchestrator for Work Estimation Lightning web component, set Disable Pricing to True.

Now, you can manage pricing directly from your custom components. This customized pricing orchestrator triggers the pricing APIs and manages the retrieval of the pricing data.