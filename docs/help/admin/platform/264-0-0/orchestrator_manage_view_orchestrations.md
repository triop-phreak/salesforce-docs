---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98d87b25ab59beeec4c12723a9c2f394148cb36941cf624cf018f9690d73aeae
title: View Orchestration Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_view_orchestrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_view_orchestrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c6e8cab48c31be82681c1d1aae65c0ebfdb50a83a2a82a13ca39ea8b77d1de0
description: Use the Orchestration Runs list view to see all in-progress, canceled, and completed orchestration runs in your org. Access orchestration details and history through the orchestration runs list view.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Orchestration Runs

Use the Orchestration Runs list view to see all in-progress, canceled, and completed orchestration runs in your org. Access orchestration details and history through the orchestration runs list view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d261192e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261192e62 ">To view orchestration runs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261192e62 ">View access is based on sharing settings</td>

          </tr>
        </tbody>
      </table>

1. In the App Launcher, find and select **Orchestration Runs**.
    
    ![The All Orchestration Runs list view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_orchestration_runs_listview.png)
2. To see details for a specific orchestration run, on the All Orchestration Runs list view, click the link for an orchestration, and then click the **Related** tab.
    
    ![The Related tab for an orchestration run.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_orchestration_run_related_history.png)
3. To see the full orchestration run history, under **Orchestration Run Log**, click **View All**.

- **[Add Comments to the Orchestration Run Log](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_add_comments_to_run_log.htm&release=264.0.0&type=5)**  
    Add custom comments to the Orchestration Run Log using variables in flows called by orchestration steps.
- **[Add a Comments Column to the Orchestration Run Log](https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_add_comments_column_to_run_log.htm&release=264.0.0&type=5)**  
    Add comments from flows called by orchestration steps to the Orchestration Run Log to customize log information.