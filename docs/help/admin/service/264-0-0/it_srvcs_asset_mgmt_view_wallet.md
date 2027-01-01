---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 674668df66981109e42c60feb34b344a1bdd4650c161280e44d6102e7d16a7bb
title: View Managed Assets in Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_view_wallet.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_view_wallet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 088a2a77fc7cb125269cf4de270bfcb9568e2d00ef62570634687ac9ba526175
description: Track your managed hardware asset count over a specific time frame to monitor consumption and make sure that billing scales with operational needs. Use these metrics to compare current usage against a purchased entitlement and identify inventory spikes that affect your high water mark.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# View Managed Assets in Digital Wallet

Track your managed hardware asset count over a specific time frame to monitor consumption and make sure that billing scales with operational needs. Use these metrics to compare current usage against a purchased entitlement and identify inventory spikes that affect your high water mark.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85999e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85999e72 ">To view consumption</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85999e72 "><strong>View Consumption</strong></td>

          </tr>
        </tbody>
      </table>

Hardware Asset Management uses a high water mark billing model. Your credit consumption is determined based on the highest number of managed assets in the system during the billing period

1. From **App Launcher**, find and select **Digital Wallet**.
2. In Consumption Cards, select the **Hardware Asset Management** card.
    
    - **IT Hardware Assets Consumed** shows your peak asset count for the period.
    - **IT Hardware Assets Remaining** indicates the capacity left before you reach your entitlement limit.
3. Click **View Consumption Details** to view the number of managed assets for each day in the selected time frame.
    
    - Review daily snapshots to identify spikes in inventory from activities like bulk imports.
    - Verify that active usage counts no longer include disposed assets.

See Also:

- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)
- [Digital Wallet-Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&type=5&language=en_US)

#### See Also

- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)
- [Enabled Products and Rate Cards](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&type=5&language=en_US)