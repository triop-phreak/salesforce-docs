---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad0d384c40d3a32c41277e8dcb7f3c1a0f0415565925cfc8185a75fb628a6d6f
title: Run the Workspace Health Monitoring App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_wshealthmonitor_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_wshealthmonitor_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39a8bbd1f6adfd0e58cc51d4b9eb68e4ecc4082617381617b9578e38da0f1d91
description: Get an overall view of your workspace entities with the Workspace Health Monitoring app. View all successful and failed data streams, reports, actions, and workflows. Open an entity to view more details, and then fix an issue by opening a ticket or by sending an email to a colleague informing them of the issue.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Run the Workspace Health Monitoring App

Get an overall view of your workspace entities with the Workspace Health Monitoring app. View all successful and failed data streams, reports, actions, and workflows. Open an entity to view more details, and then fix an issue by opening a ticket or by sending an email to a colleague informing them of the issue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12243e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12243e38 ">To run the Workspace Health Monitoring app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12243e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
2. Click **Installed Solutions**, and then select the **Workspace Health Monitoring app**. The main page shows an overview of your workspace’s health.
    
    ![Workspace Health Monitoring main page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_wshealth.png)
3. To view more details about a specific entity, such as data streams, select the tabs at the top of the page, or click **Take Action**.
    
    The content changes per entity type, so not all filters and options are available for each tab.
    
    ![WS health app example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_wshealth_example.png)
4. Group the items by data source or error, and filter by different statuses, such as enabled or disabled.
5. Filter by the type of error:
    - **Failure**: The process failed and the entity wasn’t created.
    - **Inspect**: The process didn’t work as expected. For example, a data stream was processed successfully but didn’t log any new data.
6. Click the failed entity, and view more details.
    
    ![Example with failed entity.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_wshealth_fail.png)
    
    - **Edit**: Edit the entity. For example, if you’re viewing a data stream, this option takes you to the data stream to fix it.
    - **Disable**: Disable the entity and prevent it from running.
    - **Re-Process**: Reprocess the entity.
    - **Open Ticket**: Create a ticket, and send it directly to the Marketing Cloud Intelligence support team.
    - **Send Email**: Create and send an email to inform another admin in your account. Your local email provider opens up automatically.

Here’s a video about the Workspace Health Monitoring app “Inspect” Entities: