---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e2aebba22bafae8103bd6996c8372363931c2a628a4112859d4a1d3b80b26c4
title: Set Up Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_prepare_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_prepare_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5c30195a3fc02e7089ddafb09c2c4d4f8bb201ac34ec042944737742e211a00
description: Verify that your org has the required licenses and that both Data Cloud and CRM Analytics are set up and available.
products:
  - Consumer Goods
release: "264"
---
# Set Up Your Org

Verify that your org has the required licenses and that both Data Cloud and CRM Analytics are set up and available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion Management, CRM Analytics, and Data Cloud are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42093e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42093e66 ">To access Data Cloud and CRM Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42093e66 ">
              <p>Data Cloud Architect</p>
              <p style="margin-bottom:0;">CRM Analytics Plus Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42093e66 ">To configure apps and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42093e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Verify that you have set up Data Cloud correctly.

1. Click the **gear icon** and go to Data Cloud Setup.
    
    If you don't see Data Cloud Setup, your user profile may be missing the required permissions.
2. Make sure that you have the required permission sets.
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Assign the Data Cloud Architect permission set to the appropriate users, such as the Salesforce admin.
    3. Assign the Data Cloud Architect permission set to the Accrual Ingestion Process User.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you can't find the **Data Cloud Architect** permission sets, your org may not have the necessary licenses. Contact your Salesforce account executive for assistance.
3. Add the Data Cloud scopes to the external client app that connects Salesforce to Processing Services.
    1. From **Setup**, in the Quick Find box, enter External Client App Manager, and then select **External Client App Manager**.
    2. Click the name of your external client app to open it.
    3. Under Settings, find **OAuth Settings**, and then click **Edit**.
    4. Add the scopes `cdp_ingest_api` (Manage Data Cloud Ingestion API data) to load accrual data into Data Cloud, and `cdp_query_api` (Perform ANSI SQL queries on Data Cloud data) to show calculated accruals in promotion P&Ls.
4. If you upgraded an existing org, manually configure the Data Cloud Read picklist values.
    
    The Data Cloud Read picklist changes are not installed automatically.
    
    - On the **KPI Definition** object, for the **Data Cloud Read** record type, add the Table Name value `dataclouddlo` (Data Cloud DLO).
    - On **Table Name** and **Monthly Table Name**, deactivate `accrualoutput`.
    - Confirm the **Data Cloud Read** record type is available on the record type checklist.
5. Click **Save**.
6. Go to **Data Cloud Setup** and confirm that the setup checklist is complete.

Verify that you have set up CRM Analytics correctly.

1. From the App Launcher, find and open **Analytics Studio**.
2. If you can't find Analytics Studio, make sure that you’ve assigned the CG Analytics Admin permission set to the admin.
3. From Setup, in the Quick Find box, enter Analytics, and then select **Analytics**.
4. Click **Getting Started**.
5. Click **Enable CRM Analytics**.
    
    Check if Analytics Studio is available in the App Launcher.

#### See Also

- [Pair CG Cloud Processing Services with Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_tenant_pairing.htm&release=264.0.0&type=5 "When you pair your org with the CG Cloud Processing Services, tenants are created in the CG Cloud Processing Services")