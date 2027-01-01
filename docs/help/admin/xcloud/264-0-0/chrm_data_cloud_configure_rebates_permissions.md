---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae7c14767b2762b36c35a9f3e36a0dd9e5524d33b50271ad559420b9a29d1579
title: Configure Core Rebates System Permissions for Data Cloud Salesforce Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_configure_rebates_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_configure_rebates_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffdee93219a4f781d9acbe810ad4e631b0fbff4f291bc8b2fff8d4f6643b8c45
description: Configure the core Rebates system permissions on the Data Cloud Salesforce Connector permission set to prevent object accessibility errors during installation or data stream deployment.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Configure Core Rebates System Permissions for Data Cloud Salesforce Connector

Configure the core Rebates system permissions on the Data Cloud Salesforce Connector permission set to prevent object accessibility errors during installation or data stream deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43562e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43562e66 ">To configure data kit installation permissions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43562e66 ">
              <p>Salesforce org: Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to the Salesforce core org that you connected to Data Cloud.
2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
3. Find and select the **Data Cloud Salesforce Connector** permission set.
4. Click **System Permissions**, and then click **Edit**.
5. Select the checkbox to enable the appropriate permission based on your active product license.
    - **Use Manufacturing Rebates** (if using Manufacturing Rebates)
    - **Use Rebate and Accrual Management Advanced** (if using Advanced Rebates)
6. Click **Save**.
7. Return to your Data Cloud org, go to **Data Cloud Setup** | **Data Kits**, and retry your target deployment or data stream initialization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note After these system permissions are enabled for the connector, you can also create standalone data streams for individual core Rebate objects directly from the Data Streams tab without installing the complete data kit.