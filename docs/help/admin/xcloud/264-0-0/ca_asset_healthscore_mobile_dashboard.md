---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bca076b2b1ade102abcade24e25b9f47c02dc3adea97f69dcfe44cdf6120f382
title: View the Asset Health Score on a Mobile Device
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_asset_healthscore_mobile_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_asset_healthscore_mobile_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 566a7d82b6b805326d70f833aad23e38598eba71869ad7dcc21673843c3bc5bb
description: The Asset Health Score dashboard uses CRM Analytics to provide an overview on the health of your assets. Mobile workers can use the asset health score to assess the asset’s performance and identify and prioritize which assets should be addressed first.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View the Asset Health Score on a Mobile Device

The Asset Health Score dashboard uses CRM Analytics to provide an overview on the health of your assets. Mobile workers can use the asset health score to assess the asset’s performance and identify and prioritize which assets should be addressed first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1200e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1200e67 "> To view the dashboard</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1200e67 ">
              <p style="margin-bottom:0;"> CRM Analytics license </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1200e67 ">To manage Data Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1200e67 ">
              <p style="margin-bottom:0;">Data Cloud User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

To view the asset health score dashboard on mobile ensure the asset page layout of the asset record page, is assigned to the Field Servcie Home app and to view the dashboard in full-screen mode, add the dashboard as an action for the asset.

1. In the Field Service mobile app, navigate to the Work Order page.
2. In the Overview tab, tap the asset associated with the work order.
3. In the Actions selector, click **Asset Health Score**.
4. To decide which asset to prioritize, review the status of the metrics for the asset: **Looking good**, **Warning**, or **Critical**.