---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4706b93484132698db0c39167214cedf4b37b4aa62cc4a8f2c5695f090113d0f
title: Track Reps with the Service Reps Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_track_reps.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_track_reps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9c0d9790a8f55f091a723be0d9d3806c6f3259c2b22f5e1d464b2ea81cca387
description: The Service Reps component allows supervisors to keep up with their reps' presence statuses, channels, assigned queues and skills, and occupied capacity. Supervisors can monitor how long their reps have been in an available status and when they last accepted new work. The service reps shown are based on the Public Groups selected in the Select Visible Service Reps section of the Supervisor Configuration. Filter options reflect the service reps, AI agents, queues, and skills selected in the associated Supervisor Configuration.
products:
  - Service Cloud
release: "264"
---
# Track Reps with the Service Reps Component

The Service Reps component allows supervisors to keep up with their reps' presence statuses, channels, assigned queues and skills, and occupied capacity. Supervisors can monitor how long their reps have been in an available status and when they last accepted new work. The service reps shown are based on the Public Groups selected in the Select Visible Service Reps section of the Supervisor Configuration. Filter options reflect the service reps, AI agents, queues, and skills selected in the associated Supervisor Configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188212e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188212e59 ">To customize Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188212e59 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188212e59 ">To access Command Center for Service V2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188212e59 ">Access Command Center for Service V2</td>

          </tr>
        </tbody>
      </table>

Before you begin, verify that your organization has Enhanced Omni-Channel and Command Center for Service V2 enabled, and that users have the Access Command Center for Service V2 permission assigned. To monitor conversations, enable Conversation Monitoring in your Supervisor Settings.

**Setup the Service Reps Component**

1. From Setup, enter Lightning App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Clone the existing Command Center for Service V2 Lightning App Builder page, or create a new one page.
3. From the left-hand component panel, drag the **Service Reps** component onto the page layout.
4. In the configuration panel on the right, customize the component:
    
    - **Columns:** Pick and choose which columns are shown, and the order they appear in. For a complete list of available columns, see Service Reps Component Fields.
    - **Actions:** Select which actions appear in the top component toolbar. Admins can choose from all active Screen Flows or default component actions. When an agent selects a record and runs an action, the action runs on the User object. See [Show Default Actions in Omni Supervisor](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_default_actions_omni_supervisor.htm&language=en_US) for more information.
5. Click **Save** and activate the page.

**Monitor and Manage Service Reps**

Supervisors can sort, filter, and take action on service reps from the list view interface.

- To narrow results, use the filter panel to filter rows by Service Rep, Presence Status, Channels, Queues, Skills, and Teams (Public Groups selected in your Supervisor Configurations). Filters display as removable pills above the list table.
- To sort the list, click a column header. Sortable columns include Rep (alphabetical), Status (alphabetical), State, Login, and Workload.
- To change a rep's presence status, click the down arrow in the Status column and select a new status. This is only available for reps who are currently online. The change applies in real time.
- To select multiple reps at once, use the row checkboxes, or the top checkbox in the column header row to select all reps, then trigger an action from the top toolbar.
- The Flag column shows whether a flag was raised on a rep's work, either by the rep or by a conversation intelligence rule. Click the caret next to the rep’s name to open an accordion view showing all their assigned work.
- To view all active work items for a rep, click the caret next to their name to expand an accordion view. Each item displays:
    - The channel icon for the work item
    - The workload the item takes up
    - The skills or queues it was routed through
    - Whether the work is interruptible
    - A Monitor action to open the live monitoring window.

**Understand Connection Status**

The Service Reps Work component shows a connection status indicator, so you always know if your data is staying up to date.

 
| Status | description |
| --- | --- |
| Live | The connection is active and healthy. |
| Connecting | The connection was interrupted and is attempting to reconnect automatically. |
| Offline | The automatic reconnection attempt failed. Click the refresh icon next to the status indicator to try again. |

If the status returns to Live after you click refresh, you're all set. If the status keeps cycling between Connecting and Offline, the issue is likely on the service side rather than your connection. Wait a few minutes and try again. If it doesn't resolve, contact Salesforce.

- **[Service Reps Component Fields](https://help.salesforce.com/s/articleView?id=service.omnichannel_ccv2_service_reps_component_fields.htm&release=264.0.0&type=5)**  
    The Service Reps component provides a live, consolidated list view of all service representatives visible to a supervisor in Command Center for Service V2. Supervisors can filter the list and take custom screen flow or default actions on individual reps.