---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f036c16cdac72476cac389271658fd599920a4bdf066f66e6f8ce9f99e936f6
title: Track Active Work with the In-Progress Work Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_cc_in_progress_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_in_progress_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab0754a8e005329a52ac9c0a972cd119aeac5d25dc7f40b074982f25f013a806
description: The In-Progress Work component gives supervisors a live, consolidated list view of all work items currently owned by human representatives and AI agents.
products:
  - Service Cloud
release: "264"
---
# Track Active Work with the In-Progress Work Component

The In-Progress Work component gives supervisors a live, consolidated list view of all work items currently owned by human representatives and AI agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54809e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54809e57 ">To customize Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54809e57 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54809e57 ">To access Command Center for Service V2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54809e57 ">
              <p>Command Center for Service</p>
              <p style="margin-bottom:0;">Access Command Center for Service
                V2</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, verify that your organization has Enhanced Omni-Channel and Command Center for Service V2 enabled, and that users have the Access Command Center for Service V2 permission assigned. To monitor conversations, enable Conversation Monitoring in your Supervisor Settings.

**Setup the In-Progress Work Component**

1. From Setup, enter Lightning App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Clone the existing Command Center for Service V2 flexipage, or create a new one.
3. From the left-hand component panel, drag the **In-Progress Work** component onto the page layout.
4. In the configuration panel on the right, customize the component:
    
    - **Columns:** Select a Service or Sales view as a starting point. If desired, add, remove, and reorder the visible columns. For a complete list of available columns, see [In-Progress Work Component Fields](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_work_tab_fields.htm&language=en_US).
    - **Actions:** Select which actions appear in the top component toolbar. Admins can choose from all active Screen Flows or default component actions. When an agent selects a record and runs an action, the action runs on the AgentWork object. See [Show Default Actions in Omni Supervisor](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_default_actions_omni_supervisor.htm&language=en_US) for more information.
5. Click **Save** and activate the page.

**Monitor and Manage Live Work**

Supervisors can sort, filter, and directly intervene in active interactions from the list view interface.

- To narrow results, use the filter panel to filter rows by Queue, Skill, Channel, Service Rep, and Teams (Public Groups selected in your Supervisor Configurations). Filters display as removable pills above the list table. Use the Human & AI Work toggle filter to isolate work to human-only or AI-agent-only allocations.
- To execute bulk actions, select one or more work items using the row checkboxes and trigger a Screen Flow action from the top toolbar.
- To manage an individual interaction, interact with the row columns directly:
    - Click a record's Flag column to view internal whisper messages and lower active flags.
    - Click **Monitor** to open live voice or messaging conversation transcripts. For case objects, Monitor opens the case in a new tab.
    - For AI-agent assignments, use the action menu to manually transfer the active work item to a human service representative.
- To return to the administrator's original layout configuration, clear selected filters or select **Remove All**.

**Understand Connection Status**

The In-Progress Work component shows a connection status indicator, so you always know if your data is staying up to date.

 
| Status | description |
| --- | --- |
| Live | The connection is active and healthy. |
| Connecting | The connection was interrupted and is attempting to reconnect automatically. |
| Offline | The automatic reconnection attempt failed. Click the refresh icon next to the status indicator to try again. |

If the status returns to Live after you click refresh, you're all set. If the status keeps cycling between Connecting and Offline, the issue is likely on the service side rather than your connection. Wait a few minutes and try again. If it doesn't resolve, contact Salesforce.

- **[In-Progress Work Component Fields](https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_in_progress_fields.htm&release=264.0.0&type=5)**  
    Fields for the In-Progress Work Lightning App Builder component. All columns are available in both Service View and Sales View. Selecting a view provides a pre-configured starting layout for quicker setup.