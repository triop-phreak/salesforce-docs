---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa49dbdded683911fe1a57d8c1f1f00d1a650103458a7de92a9912dd92e33c80
title: Determine Flow Usage in a Flow Approval Process Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_flow_approval_process_flow_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_flow_approval_process_flow_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd37d0ca43c1b2f681cea0f379cecb66db275dace6c462487be429171d8472c9
description: Flow approval process versions use flows to run approval and background steps. Flow approval process version stages and steps can use flows to evaluate complex criteria. Those criteria can determine when a background or approval step starts and when to mark a stage or approval step as completed. View the flows that a flow approval process version uses to understand these relationships.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Determine Flow Usage in a Flow Approval Process Version

Flow approval process versions use flows to run approval and background steps. Flow approval process version stages and steps can use flows to evaluate complex criteria. Those criteria can determine when a background or approval step starts and when to mark a stage or approval step as completed. View the flows that a flow approval process version uses to understand these relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note This feature is supported in Government Cloud and Government Cloud Plus.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108297e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108297e66 ">To view usage details for all flow approval processes in the Approvals app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108297e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108297e66 ">To view usage details for the flow approval processes that you created in the
              Approvals app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108297e66 ">Approval Designer</td>

          </tr>
        </tbody>
      </table>

The Uses Flows list depends on whether the selected flow approval process version was created in your org. If Salesforce or a managed package provided the flow approval process version, then the Uses Flows list contains no items.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. Select the **Manage All Flow Approval Processes** tile.
    
    The All Flow Approval Processes list view opens.
4. Click a flow approval process label, and then select the **Versions** tab.
    
    The Orchestration page opens and shows a list of versions for the selected flow approval process.
5. Click the link of a flow approval process version name, and then select the **Usage** tab.
    
    The tab shows the flows that the flow approval process version uses.
    
    ![A list of flows that a sample flow approval process version uses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automated_approvals/automated_approvals_flow_approval_process_flow_usage.png)