---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7ed9bc65c8bfb12f380852dd1b38408e525c06eb8381f90cf55805bd3f99260
title: Create the Notification Flow for Customer Outreach in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_einstein_agentforce_scheduling_customer_outreach_setup_notification_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_customer_outreach_setup_notification_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b8ef4328f5f0c88d253fbf3a05df8c1a522b2cffcbaf9baea324bf13abc8fb8
description: Create a notification flow that sends notifications to the customer when triggered.
products:
  - Field Service
release: "264"
---
# Create the Notification Flow for Customer Outreach in the Legacy Agentforce Builder

Create a notification flow that sends notifications to the customer when triggered.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170702e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170702e84 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170702e84 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Open the **Field Service: Notify Customer** flow.
3. Click **Save As New Flow**.
4. Enter a label. The API name is populated for you.
5. In the Get Messaging Channel element, under Filter Messaging Channel Records, add the SMS messaging channel’s developer name as the value of the Developer Name field.
    
    ![Get Messaging Channel element in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_scheduling_messaging_channel.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_tip.png)
    
    Tip You can find the messaging channel’s developer name in Messaging Settings in Setup.
    
    ![Messaging Channel developer name in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/agentforce_messaging_settings.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The default messaging channel is SMS. To use a different channel, see the Messaging Channels for Customer Outreach section in [Configure Autonomous Scheduling](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_configure.htm&release=264.0.0&type=5 "By default, the notification flow that’s used for Customer Outreach messages is set up to use the SMS messaging channel. You can set up any of the messaging channels that Agentforce Service agents support besides the standard and enhanced Facebook Messenger channel. Then, connect your preferred messaging channel to the flow.").
6. For rebooking:
    1. After the Which Operation Type? decision element, go to the Rebook Appointment decision outcome path of the flow.
    2. In the Send Message to Customer element, under Select a Messaging Component, select the messaging component that you set up for the initial message that’s sent to the customer for rebooking. Add the parameters that you set up when you created the messaging component.
    3. In the Send Reminder to Customer element, under Select a Messaging Component, select the messaging component that you set up for the reminder message that’s sent to the customer for rebooking. Add the parameters that you set up when you created the messaging component.
    4. In the Escalate element at the end of the path, enter your Queue ID.
        
        ![Route Work action in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_scheduling_route_work.png)
7. For asset maintenance:
    1. After the Which Operation Type? decision element, go to the Asset Maintenance decision outcome path of the flow.
    2. In the Send Message to Customer element, under Select a Messaging Component, select the messaging component that you set up for the initial message that’s sent to the customer for Asset Maintenance. Add the parameters that you set up when you created the messaging component.
    3. In the Send Reminder to Customer element, under Select a Messaging Component, select the messaging component that you set up for the reminder message that’s sent to the customer for Asset Maintenance. Add the parameters that you set up when you created the messaging component.
    4. In the Escalate Based On Initial Message and the Escalate Based On Reminder Message elements at the end of the path, enter your Queue ID.
        
        ![Queue ID field in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_scheduling_set_input_values.png)
8. Save and activate the flow.
9. Connect the flow to your settings.
    1. From the App Launcher, find and select **Field Service Settings**.
    2. In Global Actions, open the **Agentforce** tab.
    3. In Name of Notification Flow, select the flow that you created.
        
        ![Name of Notification Flow field in Field Service Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_scheduling_fs_settings.png)
    4. Save your changes.