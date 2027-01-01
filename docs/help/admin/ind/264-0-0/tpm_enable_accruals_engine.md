---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cb2f24eb76759360979051d3d7b810dd0bed6be2ade63d86b44a06b6d42ac0e
title: Enable the Accrual Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_enable_accruals_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_enable_accruals_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e96cb0bec15771d0a4156db5f84922f9c11441cf2a50c8bc44cd4fffc114eea9
description: To enable the accrual engine, a Salesforce admin must activate it from the accruals setup page.
products:
  - Consumer Goods
release: "264"
---
# Enable the Accrual Engine

To enable the accrual engine, a Salesforce admin must activate it from the accruals setup page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade
                Promotion Management, Data Cloud, and CRM Analytics are enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103481e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103481e66 ">To configure apps and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103481e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

You require the **Access Accrual Engine** and **Access TPM Accruals** licenses to get the Generic Accruals permission (OrgHasAccrualsProcessing).

1. From Setup, in the Quick Find box, enter Accruals Setup, and then select **Accruals Setup**.
2. Turn on Activate Accrual Engine.
    
    The accrual engine deployment takes a few minutes. After the deployment is successful, you can't deactivate the accrual engine from the setup page. The toggle is disabled.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)
    
    Important Activate the Accrual Engine only from Accrual Setup. Deploying the data kit directly from Data Cloud breaks required data transformations. If you deployed the kit outside Accrual Setup, see [Repair Accrual Engine Deployment](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_engine_deployment_repair.htm&type=5&language=en_US).
3. In Deployment History, verify that the Deployment Status for the 21 data lake objects and 2 data transformations is Successful. To verify the deployment status, use one of these methods.
    - From the UI: From the UI: Go to Data Cloud Setup, select **Data Kits**, and then select **Liability Accruals Engine**. In Deployment History, verify that the status is Successful.
    - From the database: In the Developer Console, run this query: `select id, DeploymentStatus, ComponentName, DeploymentError, CreatedDate from DataKitDeploymentLog order by CreatedDate desc`

For the list of data lake objects and data transformations, see [Deployed Accrual Data Components](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_data_component_deploy.htm&release=264.0.0&type=5 "Use this reference to verify that your data streams, data lake objects, and data transformations are deployed successfully.").

- **[Repair Accrual Engine Deployment](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_engine_deployment_repair.htm&release=264.0.0&type=5)**  
    Check whether you deployed the Accrual Engine data kit outside Accrual Setup, and then restore the short component names that the Trade Promotion Management (TPM) accrual process requires.