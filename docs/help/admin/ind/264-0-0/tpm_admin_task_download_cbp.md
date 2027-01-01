---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76f6d454869ce819d85a98503d76009758b70e47ea70ffb4af6daf4465d74dee
title: Enable Downloads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_download_cbp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_download_cbp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e76e3cc668a18bc4fa486976a35f9c97a692a12663ed7a61376d76478b42400f
description: Let your KAMs download data from your account plan P&L and customer business plan scenarios and share valuable insights across product hierarchy levels.
products:
  - Consumer Goods
release: "264"
---
# Enable Downloads

Let your KAMs download data from your account plan P&L and customer business plan scenarios and share valuable insights across product hierarchy levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106714e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106714e67 ">To enable CSV download:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106714e67 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Customer Business Plan**.
2. Select the CBP where you want to enable the download button.
3. Select the gear icon in the upper-right corner, and select **Edit Page**.
4. Select the Customer Business Plan component in Lightning App Builder page.
5. Select **Enable Download Button**.
6. Save your changes.
    
    You can now use the download button to export your customer business plan.
7. From the App Launcher, find and select **Trade Calendar**.
8. Click **P&L**.
9. Select the gear icon in the upper-right corner, and select **Edit Page**.
10. Select the Trade Planning component in Lightning App Builder page and select **Account Plan - Enable Download Button**.
11. Save your changes.
    
    You can now use the download button to export your account plan P&L.

#### See Also

- [Download an Account Plan P&L](https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_export.htm&release=264.0.0&type=5 "Share key performance indicator (KPI) values for individual time periods and the total period of the account plan P&L view across product levels.")
- [Download a Scenario](https://help.salesforce.com/s/articleView?id=ind.tpm_cbp_scenario_export.htm&release=264.0.0&type=5 "Share key performance indicator (KPI) values for individual time periods and the total period of the customer business plan across product levels.")