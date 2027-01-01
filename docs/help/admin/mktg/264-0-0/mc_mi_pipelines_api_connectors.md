---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 123468a3e9a3c37ede36ce59935bbf2ef71430f7b28c1e75bb3543640a9be7ae
title: Create Data Pipelines With Third-Party Vendors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_pipelines_api_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51e119afc6af54cdabac94c1d11e5321f806b88909a9556d90e9dbcc560bb53b
description: Connect to a marketing data source by setting up a data pipeline. After creating a data pipeline, DLOs, DMOs, and transforms are generated and automatically connect your data to the data model. You can monitor the pipeline’s performance and health through the Pipeline Record Page.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Create Data Pipelines With Third-Party Vendors

Connect to a marketing data source by setting up a data pipeline. After creating a data pipeline, DLOs, DMOs, and transforms are generated and automatically connect your data to the data model. You can monitor the pipeline’s performance and health through the Pipeline Record Page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11959e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11959e66 ">To create a data pipeline with an API connector</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11959e66 ">Marketing Intelligence Data Specialist</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11959e66 ">To create a new connection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11959e66 ">Marketing Intelligence Data Specialist</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_tip.png)

Tip For Google Ads and Meta Ads, authenticate once and include multiple ad accounts in a single data pipeline. Reduce setup and maintenance time by managing and monitoring your accounts together.

1. From the App Launcher, find and select **Marketing Intelligence**.
2. On the Data Management tab, select **Data Pipelines**.
3. Click **New Pipeline**.
4. Select a connector, and then click **Next**.
5. To use an existing connection, select a connection.
    1. For Google Ads and Meta Ads, select the ad accounts to include in the data pipeline.
    2. Click **Next**.
6. To create a connection, click **New Connection**.
    1. Enter a connection name.
    2. Select a named credential. If required, click **Authenticate** and complete the authentication process.
    3. To add a new named credential, click **\+ New Named Credential**, and complete the connection process with the provider.
    4. For Google Ads and Meta Ads, select the ad accounts to include in the data pipeline.
    5. Enter the remaining required fields. Required fields vary by provider.
    6. Click **Next**.
7. Select the data space.
8. To view the data sets and how they are mapped in Marketing Intelligence, select the **Data Sets** tab (1).
9. To customize data fields and refine segmentation, select the **Extended Attributes** tab (2).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_important.png)
    
    Important For data pipelines with multiple ad accounts, extended attributes apply to all accounts in the pipeline. You can't apply extended attributes to individual accounts.
10. To schedule when the data pipeline runs, select the **Run Schedule** tab (3), and set the start date. The time zone is determined by the data space.
    
    ![image showing the side tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/mc_mi/images/mc_mi_pipeline_tabs.jpg)
11. Customize field mapping.
    1. Under Mapping select **Custom**, and then click **Custom Mapping**.
    2. Map the fields as needed.
12. Add a new data object.
    1. Click **\+ New Object**.
    2. Enter a name and description, and then click **Add**.
        
        The object is created with three default fields: ID, Currency, and Name. Map the fields as needed.
    3. To add additional fields to the data object, click the **+** icon next to the object.
    4. Enter a field name and description, select a data type and then click **Add**.
        
        The field is added to the object and is available for mapping.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)
        
        Note
        
        The source and target data types must match to complete the mapping.
13. To validate the mapping, click **Validate**.
14. Click **Save and Deploy** and then review the mappings.
15. Click **Deploy**.

The pipeline appears in the table, where you can monitor performance and health from the pipeline record page. For Google Ads and Meta Ads data pipelines, use the **Accounts** tab to view connection statuses and add or remove ad accounts.