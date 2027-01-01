---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a103a00fc12cab1a65a974915344b7d1d91ed83d61c87a9abc5b04b2515403e7
title: Set Up Process Intelligence from the Process Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77e0d4d0b41acd8e0e4ccfd779e81b978078c9bf498adfaeeebc59ed2ee8bf41
description: "Use the process catalog to start analyzing a standard business process without building a data pipeline and analytics from scratch. Choose a process, schedule its pipeline template, and select the dashboards, KPIs, and metrics you want Apromore to create. The pipeline extracts data from Salesforce and produces an event log: a record of the activities team members perform for each case in your process. Apromore then creates your selected analytics against that log."
products:
  - Data 360
release: "264"
---
# Set Up Process Intelligence from the Process Catalog

Use the process catalog to start analyzing a standard business process without building a data pipeline and analytics from scratch. Choose a process, schedule its pipeline template, and select the dashboards, KPIs, and metrics you want Apromore to create. The pipeline extracts data from Salesforce and produces an event log: a record of the activities team members perform for each case in your process. Apromore then creates your selected analytics against that log.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17480e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17480e61 ">To configure pipelines and analytics from the process catalog:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17480e61 ">
              <ul>
                <li>Manage pipelines</li>

                <li>Edit dashboards</li>

                <li>Edit KPIs</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Verify that your organization's process catalog contains the process template you want to analyze.
- Make sure you have read access to the Salesforce objects required by the process template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note You can create and schedule a pipeline without selecting any analytics assets. You don't need dashboard or KPI permissions to complete pipeline setup.

1. In your Apromore workspace, open the folder where you want to store the pipeline and analytics assets.
    
    Your active folder is the default destination.
2. Click **\+ Add new**, and then select **From process catalog**.
3. Browse or search for the business process you want to analyze, such as Lead Qualification or Case to Resolution.
4. Click the process card to open the extraction source page.
5. Select **From Salesforce**.
6. Select **Create from template and schedule**.
7. In the **Pipeline name** field, enter a unique name for the pipeline.
8. Verify or change the destination folder.
9. Select a schedule frequency.
    
    The **Run now** option is selected and can't be changed, so the pipeline starts right away and creates the event log.
10. Click **Schedule**.
    
    If validation errors appear, correct the fields, and then click **Schedule** again.
11. On the **Assets** tab, review the dashboards, KPIs, and metrics.
    
    Dashboards appear first.
12. Deselect any asset you want to exclude.
    
    All assets you have permission to create are selected by default.
13. Click **Confirm**.

Monitor the pipeline execution logs until the first run finishes and creates an event log in your workspace folder. After the event log appears, open your destination folder to find the new dashboards, KPIs, and metrics. Each submission creates a new pipeline and a separate event log, so don't repeat these steps while you wait for assets to appear.