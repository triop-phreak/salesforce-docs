---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cd63c69cf566671015815da43b8f2ed791c7102c1a67b7edb43c91b33986e57
title: Deploy Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_deploy_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01bc2ad5288d88d766b53d9e935fb148c4c1b1364e774a8380007f35a61673ff
description: Deploy dashboard source code in your org.
products:
  - Consumer Goods
release: "264"
---
# Deploy Dashboards

Deploy dashboard source code in your org.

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
      </table>

The dashboards for the Trade Promotion Management (TPM) package are:

- Checkbook: Shows overview of funds and claims.
- Claims: Shows claims overview.

1. Go to **cgcloud\_\_CGCloudAddons** | **TPM** | **Reports** | **Fund Reports** | **force-app** | **main** | **default** | **dashboards** | **TPM\_Dashboards\_Template**.
2. Open the **Checkbook\_Template.dashboard-meta.xml** file.
3. Replace the value of the runningUser element with the username of an existing user.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note All existing users can import and deploy TPM dashboards. But to view or edit these dashboards, you need the CGCloud\_FA permission set. As these dashboards have data on sample data of accounts, depending on your use case, replace this data.
4. Open the **Payments\_Dashboard.dashboard-meta.xml** file.
5. Replace the value of the runningUser element with the username of an existing user.
6. Deploy source code into your org:
    1. From the command prompt, go to **cgcloud\_CGCloudAddons** | **TPM** | **Reports** | **Fund Reports**.
    2. Deploy this folder by using this Salesforce CLI command:
        
        ```
        sf project deploy start --source-dir ./force-app/main/default/dashboards  --target-org <username/alias>
        ```
7. From the App Launcher, find and select **Dashboards**.
8. In the navigation tree, click **All Folders**.
9. From the All Folders view, click the dropdown arrow on the TPM Dashboards Template row, and then click **Share**.
10. Share dashboards with Public Groups for All Internal Users:
    1. Set the dropdown for All Internal Users to **Manage**.
    2. Click **Share**, and then click **Done**.