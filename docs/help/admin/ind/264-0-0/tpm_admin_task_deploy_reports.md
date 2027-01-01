---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 881371e452792c342a0fc5901206b4b0579a6852be691568cf21d045bed443ec
title: Deploy Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_deploy_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0d8bf06570066857e80cfbda33de412659eb1672d2530f892aeb3b2cb217d35
description: Deploy the CG managed package's report source code to your org to customize the out-of-the-box reports or add them to a dashboard.
products:
  - Consumer Goods
release: "264"
---
# Deploy Reports

Deploy the CG managed package's report source code to your org to customize the out-of-the-box reports or add them to a dashboard.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66331e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66331e66 ">To deploy reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66331e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

You can deploy these reports:

- Fund\_Claims: Shows funds and assigned payment tactics. The deductions are grouped by Claim Type.
    
    ![Fund claim](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/cg_addon_fund_claim.png)
- Fund\_Tactics: Shows funds and assigned tactics. The deductions are grouped by Tactic Type.
    
    ![Fund tactic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/cg_addon_fund_tactic.png)
- Funds: Shows aggregated Funding KPIs. Uses fund templates and the funds are grouped by Type.
- Claims: Shows claims. The claims are grouped based on the claims’ age.

You can deploy these report types:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Deploy all the report types corresponding to the reports that you want to deploy.

- Funds\_With\_Payment\_Tactic\_funds: Report type for funds and assigned Fund Payment Tactics template from add-ons. Use this report type to configure fund reports with claim-related information.
- Funds\_With\_Tactic\_Funds: Report type for funds and assigned Fund Tactics Template from add-ons. Use this report type to configure fund reports with Tactic-related information.
- Fund\_Template: Report type for Funds Template from add-ons. Use this report type to configure Fund reports.

You can use the out-of-the-box reports available in the CG managed package as-they are. However, to customize these out-of-the-box reports or to add these reports to a dashboard, deploy the report source code in your org.

After you deploy the report source code, make sure to verify that the reports are deployed successfully.

1. From the command prompt, go to **cgcloud\_CGCloudAddons** | **TPM** | **Reports** | **Fund Reports**.
2. Deploy these folders by using Salesforce CLI commands:
    - `sf project deploy start --source-dir ./force-app/main/default/reportTypes --target-org <username/alias>`
    - `sf project deploy start --source-dir ./force-app/main/default/reports --target-org <username/alias>`
3. From the App Launcher, find and select **Reports**.
4. In the navigation tree, click **All Folders**.
5. Share reports with Public Groups for All Internal Users:
    1. From the All Folders view, click the dropdown arrow on the TPM Reports row, and then click **Share**.
    2. For All Internal Users, give the Manage access.
    3. Click **Share**, and then click **Done**.