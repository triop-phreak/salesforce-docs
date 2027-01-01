---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d224d5fed60e211dd803c1aaa6f4f66fbb4cf5344fd2af012a028d872e6db03
title: Gauge Your Backlog with the Backlog Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_ccv2_backlog_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_ccv2_backlog_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07d687b0da902ad6e015bccf831af4bd68777e08d6499658b1c46d13c23ebb9b
description: Take a look at all the work items waiting to be routed to your service reps, using the Backlog Lightning App Builder component in Command Center for Service V2.
products:
  - Service Cloud
release: "264"
---
# Gauge Your Backlog with the Backlog Component

Take a look at all the work items waiting to be routed to your service reps, using the Backlog Lightning App Builder component in Command Center for Service V2.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136954e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136954e59 ">To customize Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136954e59 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136954e59 ">To access Command Center for Service V2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136954e59 ">
              <p>Command Center for Service</p>
              <p style="margin-bottom:0;">Access Command Center for Service
                V2</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, verify that your organization has Enhanced Omni-Channel and Command Center for Service V2 enabled, and that users have the Access Command Center for Service V2 permission assigned. To monitor conversations, enable Conversation Monitoring in your Supervisor Settings.

**Setup the Backlog Component**

1. From Setup, enter Lightning App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Use the Command Center for Service V2 Lightning App Builder page, or create a new one. See [Create Command Center for Service V2 Pages](https://help.salesforce.com/s/articleView?id=service.omnichannel_ccv2_create_pages.htm&language=en_US) for details on the out-of-the-box V2 page, or [Assign a New Page to the Command Center for Service V2 Navigation Option](https://help.salesforce.com/s/articleView?id=service.omnichannel_ccfsv2_assign_new_page.htm&language=en_US) if you're building and assigning a custom page.
3. If you have created a new page, drag the Backlog component onto the page layout from the left-hand component panel.
4. In the configuration panel on the right, customize the component:
    
    - **Actions:** Select which actions appear in the top component toolbar. Admins can choose from all active Screen Flows or default component actions. When an agent selects a record and runs an action, the action runs on the PendingServiceRouting object. See [Show Default Actions in Omni Supervisor](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_default_actions_omni_supervisor.htm&language=en_US) for more information.
5. Click **Save** and activate the page.

**Understand Connection Status**

The Backlog component shows a connection status indicator, so you always know if your data is staying up to date.

 
| Status | description |
| --- | --- |
| Live | The connection is active and healthy. |
| Connecting | The connection was interrupted and is attempting to reconnect automatically. |
| Offline | The automatic reconnection attempt failed. Click the refresh icon next to the status indicator to try again. |

If the status returns to Live after you click refresh, you're all set. If the status keeps cycling between Connecting and Offline, the issue is likely on the service side rather than your connection. Wait a few minutes and try again. If it doesn't resolve, contact Salesforce.

- **[Backlog Component Fields](https://help.salesforce.com/s/articleView?id=service.omnichannel_ccv2_backlog_component_fields.htm&release=264.0.0&type=5)**  
    Fields for the Backlog Lightning App Builder component.