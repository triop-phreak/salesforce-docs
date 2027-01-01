---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c119d1c2085673ccf856a2cd6da34d7069607b487559f96c33029d31433a904
title: Deploy the Accrual and Payout Engine Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_deploy_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_deploy_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 841f19e07c918da51006052b62a1f95b4f1bd104b08f083de101a6b79beed01d
description: Streamline your Data Cloud configuration by deploying the predefined Data Kit, which creates the required DLOs and DMOs for advanced calculations.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Deploy the Accrual and Payout Engine Data Kit

Streamline your Data Cloud configuration by deploying the predefined Data Kit, which creates the required DLOs and DMOs for advanced calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17290e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17290e63 ">To deploy the Accrual and Payout Engine Data Kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17290e63 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Make sure that you're logged in to the Salesforce org where you want to install the package.

1. From Setup, enter Data Kits and select **Data Kits**.
2. Find and select the Accrual and Payout Engine data kit.
3. Click **Data Kit Deploy**.
4. Select the Data Space.
5. Enter the Org ID.
6. Click **Deploy** to create the necessary DLOs and DMOs.