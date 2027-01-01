---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9388e277020e381715636364a16161c8d40d827c61f31799128b0d8168844dd0
title: Transfer Assets Between Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_transfer_assets_to_new_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_transfer_assets_to_new_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06e3f81bced38090dc6d65f44628d765544f0d3411d10dde6709cf90d696e900
description: To maintain compliance and streamline operations, your users can move asset quantities, product licenses, or subscriptions between different accounts or contracts.
products:
  - Revenue Cloud
release: "264"
---
# Transfer Assets Between Accounts

To maintain compliance and streamline operations, your users can move asset quantities, product licenses, or subscriptions between different accounts or contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121360e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121360e71 ">To create transfer quotes and orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121360e71 ">Amend Assets user permission</td>

          </tr>
        </tbody>
      </table>

For example, if Account A transfers 200 of its 500 Sales Cloud licenses to Account B, this process reduces Account A’s count by 200 and creates an asset for 200 licenses on Account B. This capability ensures SOX compliance by linking a quantity reduction in one account to an increase in another, eliminating manual "rip and replace" processes.

## Prerequisites

Before transferring assets, configure the environment to support the enhanced quote-to-order flow.

1. In Setup, find and select **Revenue Settings** and turn on Advanced Order Creation From Quote.
2. In Setup, find and select **Flows** and select the **Create Orders From Quote flow** template.
3. Select **Save as a New Flow**, enter a flow label and unique API name, and activate the flow.
    
    You can [customize flow screens](https://help.salesforce.com/s/articleView?id=platform.ls_flow_screen_customizations.htm&type=5&language=en_US) to configure the Order Creation method or Split field.
4. In Revenue Settings, add the API name of the new flow to the Set Up Flow for Creating Orders from Quotes setting.
5. Save your changes.

## Transfer an Asset

When you initiate a transfer, the system generates two quotes: a source quote (action: Amend, subtype: TransferFrom) and a destination quote (action: Add, subtype: TransferTo). The quote header action updates to Transfer. While quantities default to the full asset amount, users can adjust them for partial transfers.

1. From the App Launcher, find and select the **Accounts** page, then select an asset in the Managed Asset Viewer on the Assets tab.
2. From the Amend, Renew, Cancel dropdown list, select **Transfer**.
3. On the New Transfer Details page, enter the transfer details and click **Submit**.
4. On either the source or destination quote, select **Create Order** to generate both a source and a destination order.
    
    A success message confirms the creation of both orders.
5. Verify that the new orders appear in Draft status on the Related tab of the Account page.
6. Activate the source order first, and then activate the destination order. Follow this sequence to prevent transferring more quantity than exists on the source asset.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If a quantity or date mismatch occurs during destination order activation, perform manual error correction.
7. Assetize the source and destination orders in any sequence.
    
    To ensure data consistency, the system blocks other amend, renew, or cancel functions on these assets until you fully assetize both orders.