---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdfb052987fef3b715f223a5f7bb661243c6488e8c870ed0619be600be26a89d
title: Set Up Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_accruals_prepare_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_accruals_prepare_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 065bf2e0dbf3cbf19e22fb5a7a4980370ee7358986ae05704d9047e2ceeaa67c
description: Configure data governance and data mapping so you can report on accrual data.
products:
  - Consumer Goods
release: "264"
---
# Set Up Reporting

Configure data governance and data mapping so you can report on accrual data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion Management, CRM Analytics, and Data Cloud are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73973e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73973e66 ">To Access Data Cloud and CRM Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73973e66 ">
              <p>Data Cloud Architect</p>
              <p>CRM Analytics Platform Admin</p>
              <p style="margin-bottom:0;">CRM Analytics Plus Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73973e66 ">To configure apps and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73973e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important By default, users can access all records in Data 360. To control which records your users can see, define a data governance policy. For more information, see [Add Row-Level Security with a Data Governance Policy](https://help.salesforce.com/s/articleView?id=sales.sales_insights_role_access.htm&type=5&language=en_US)

1. Create a data space for accruals.
    1. From **Setup**, in the Quick Find box, enter Data Spaces, and select **Data Spaces**.
    2. Click **New**.
    3. Enter a **Name** (for example, Accrual Data Space) and a **Prefix**.
    4. Click **Save**.
2. Add the accrual data lake objects to the new data space.
    1. From the App Launcher, find and select **Data Spaces**.
    2. Open the data space that you created.
    3. In the **Data Lake Objects** section, click **Add Data Lake Object**.
    4. Select **accrualoutput\_decorated** and click **Next**.
    5. Click **Add Filter**.
    6. Set the filter to: **Usage Tag** **Equals** Your Accrual Usage Tag.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note Use the same accrual Usage Tag that you set on your sales organization record.
    7. Click **Save**.
3. Deploy the data model and the CRM Analytics dashboards.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)
    
    Important Deploy the Accruals Reports folders sequentially in the order shown. A single deployment of the entire Accruals Reports folder fails. Repeated failed deployments can leave the data model object in a state that can't be repaired or deleted.
    
    1. In your local copy of the CGCloudAddons/TPM/Accruals/Accruals Reports folder, replace these placeholders in the file names, folder names, and file contents.
        
        - \_DATASPACE\_PREFIX\_: The prefix for your data space, including the trailing underscore. For the default data space, use an empty string.
        - \_DATASPACE\_NAME\_: The API name of your data space. For the default data space, use default.
        - \_ORG\_NS\_: Your org's namespace. If your org doesn't have a namespace, use an empty string.
    2. In a terminal, navigate to the Accruals Reports folder.
    3. Deploy the data model object.
        
        ```
        sf project deploy start -d force-app/main/default/objects -o org_alias
        ```
    4. Query the status of the data model object.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note For the default data space, the developer name is `accrualoutput_decorated`. For a dedicated data space, the developer name is `prefix_without_trailing_underscore_accrualoutput_decorated` (for example, `DS1_accrualoutput_decorated`).
        
        ```
        sf data query --use-tooling-api -o org_alias -q "SELECT Id, IsEnabled, DataModelObjectStatus FROM MktDataModelObject WHERE DeveloperName = 'accrualoutput_decorated'"
        ```
    5. If the data model object isn't enabled or active, activate it.
        
        ```
        sf data update record --use-tooling-api -o org_alias -s MktDataModelObject -i Id -v "IsEnabled=true DataModelObjectStatus=ACTIVE RefEntityDeveloperName=accrualoutput_decorated"
        ```
    6. Deploy the object source target map.
        
        ```
        sf project deploy start -d force-app/main/default/objectSourceTargetMaps -o org_alias
        ```
    7. Deploy the CRM Analytics app and dashboards.
        
        ```
        sf project deploy start -m WaveApplication -m WaveDashboard -o org_alias
        ```
    8. Deploy the CRM Analytics extended metadata (XMD).
        
        ```
        sf project deploy start -m WaveXmd -o org_alias
        ```
4. Verify the deployment in Analytics Studio.
    1. From the App Launcher, find and select **Analytics Studio**.
    2. Open the **TPM Accrual Reports** app.
    3. Open **Accrued Month End Report**, **Promotion Tactic Accrual Dashboard**, and **Promotion Tactic Accrual Summary**.
    4. Verify that each dashboard opens without an error.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note The dashboards remain empty until the accrual calculation chain runs.
5. Verify the setup in Analytics Studio.
    1. From the App Launcher, find and select **Analytics Studio**.
    2. Open the **Promotion Tactic Summary** report.
    3. Verify that the accrual data is visible and filtered according to your data space settings.
6. After deployment, add the dashboards to a new or existing Lightning app to make them available to your users.
    1. Create a Lightning app.
    2. From the app page editor, drag the **CRM Analytics Dashboard** component onto the page.
    3. In the component's properties, for **Dashboard**, select **Accrued Month End Report \[DATASPACE\_NAME\]**.
        
        Replace \[\_DATASPACE\_NAME\_\] with your Dataspace name.
    4. Set the **Height** to 800.
    5. Save your changes and activate the page.
7. Configure the Promotion Tactic Accrual Summary component, which requires a custom Lightning web component.
    1. Deploy the UI component from the CGCloudAddons/TPM/Accruals/UI folder.
    2. Configure the component controller to map the correct report and filters for your sales org. Open the controller file and find the `component.CONFIGURATION_BY_SALESORG` code block.
        
        Use these replacement tokens:
        
        - \_DATASPACE\_PREFIX\_: Replace with the prefix for your Dataspace. For the default Dataspace, use an empty string.
        - \_DATASPACE\_NAME\_: Replace with the API name of your Dataspace. For the default Dataspace, use default.
        - \_ORG\_NS\_: Replace with your org's namespace. If your org doesn't have a namespace, use an empty string.
        
        Add new entries for all your sales orgs. Make sure that the `DASHBOARD_DEVELOPER_NAME` matches the dashboard you deployed.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note If your org uses a namespace, the dashboard developer name, Data Cloud data model object (DMO) API Name (`__dlm`), and Data Cloud DMO Field API Name (`__c`) also have the namespace.
    3. Deploy the updated component.
8. Add the configured component to the Promotion page layout.
    
    1. Click **Setup**, and then select **Edit Page**.
    2. From the Components pane, drag the **TPM Accrual Tactic Summary** component onto the page, placing it under the **Tactic Funds** card.
    3. Save the page.
    
    When a user selects a tactic for a promotion, the Tactic Accrual Summary is shown on the promotion's page.