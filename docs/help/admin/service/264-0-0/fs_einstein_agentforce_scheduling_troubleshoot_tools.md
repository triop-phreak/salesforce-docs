---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63d6e684a4af073846ef0865edf5a2077050925480c7f6b57cf4f8a3878ff191
title: Troubleshooting Steps for Autonomous Scheduling in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_einstein_agentforce_scheduling_troubleshoot_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_troubleshoot_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b13e46f1a3da5588a177a28ddb62cc964dd4a51b86bf60b648865a8a6339c3bd
description: Use the Agent Builder’s event logs to locate the name of the action that failed, or to view the last action that was triggered. Then use the Flow Builder to debug the flow that this action triggers.
products:
  - Field Service
release: "264"
---
# Troubleshooting Steps for Autonomous Scheduling in the Legacy Agentforce Builder

Use the Agent Builder’s event logs to locate the name of the action that failed, or to view the last action that was triggered. Then use the Flow Builder to debug the flow that this action triggers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86205e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86205e83 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86205e83 ">Manage Flow </td>

          </tr>
        </tbody>
      </table>

For more information about actions and flows, see [Agent Template: Scheduling Agent for Field Service in the Legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_agent.htm&release=264.0.0&type=5 "Quickly answer customer requests made in natural language by working with the Scheduling agent that manages appointments directly and intelligently with your customers. You can use the Scheduling agent for Field Service or Salesforce Scheduler. This AI-driven approach speeds up response times and optimizes resource allocation. Complex issues are seamlessly escalated to a representative. Customers benefit from faster resolutions and more efficient service. And, your customer service teams are freed up to work on other tasks.")

1. Open the Agent Builder and click **Events**.
2. Open the latest session, scroll until you see the last event whose type is Agent Action and note the name of the action that was triggered. It can take several minutes to see events of type Agent Action. Refresh the window until you see all events. In this example, a problem occurred while trying to cancel an appointment and the last action that was triggered is fieldservice\_CancelApptForFieldService.
    
    ![Event logs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_scheduling_event_log.png)
3. Access the Flow Builder and open the flow corresponding to the action that failed. In our example, the flow is called Field Service: Cancel Service Appointment.
4. Click **Debug**, and then select **Run flow as another user**. See [Debug a Flow in Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&type=5&language=en_US) for information about enabling this option.
5. Select the AI agent user, for example, EinsteinServiceAgent user, and run the flow.
6. If the flow fails, check the error message for more information. If the error message doesn’t help locate the issue, continue to the next step.
    
    If the flow succeeds, the problem isn’t in this flow. In our example, the error shows that there was a problem changing the status from Scheduled to Canceled.
    
    ![Error in Flow Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_scheduling_flow_builder.png)
7. Debug the flow again, but this time as the Admin user (this is the default). If the flow succeeds, investigate user permission errors. See [Assign Permissions for Autonomous Scheduling in the Legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_perms.htm&release=264.0.0&type=5 "Create and assign permissions to users."). If it fails, investigate configuration and permission issues.