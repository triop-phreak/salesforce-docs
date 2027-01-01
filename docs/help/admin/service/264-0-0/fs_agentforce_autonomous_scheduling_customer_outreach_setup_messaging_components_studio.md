---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d4c16a89e739a11235bbc51a49215f6aa0f726bc5c324a0f50a568e510222a5
title: Create the Messaging Components for Customer Outreach in the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_customer_outreach_setup_messaging_components_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_outreach_setup_messaging_components_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07c6d9e28ee529c5066222afb1e3113f8f8b30939903b7633c37335f06fcc2ba
description: Set up a messaging component for every message that you want to send to your customers.
products:
  - Field Service
release: "264"
---
# Create the Messaging Components for Customer Outreach in the New Agentforce Builder

Set up a messaging component for every message that you want to send to your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167271e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167271e84 ">To create messaging components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167271e84 ">
              <p>Customize Application AND View Setup and Configuration</p>
              <p>OR</p>
              <p style="margin-bottom:0;">System
                Administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you’ve used Salesforce Go to set up an agent that lets dispatchers rebook appointments with Agentforce from the Gantt, all of these steps are already completed and you can skip to [Routing Your Agent](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_routing_studio.htm&release=264.0.0&type=5 "Set up flows to route conversations to the required agent and from the agent to an escalation queue, rep, or other destination you specify."). If you’re building this agent manually, follow these steps. If you’re building a Customer Outreach agent that coordinates asset maintenance appointments or sends customers reminders about their upcoming appointments, follow these steps.

1. In Setup, find and select **Messaging Components**.
2. Create your messaging components.
    1. Click **New Component**.
    2. Scroll down to select **Notification** and click **Next**.
    3. Enter the message that’s sent to your customers.
        
        You can edit this message to add parameters later on. At this point, just enter a temporary message to get to the next screen.
    4. Add an image and click **Next**.
    5. Give the component a name. The Developer Name is populated for you.
    6. Click **Done**.
    7. Repeat these steps for the remaining messaging components.
3. Add parameters and constants. See [Add Dynamic Content to Messaging Components](https://help.salesforce.com/s/articleView?id=service.messaging_components_formulas.htm&type=5&language=en_US).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_tip.png)
    
    Tip Copy the names. You’ll need them when setting up the flow that notifies customers.
4. Edit the messaging components that you created to form your outgoing messages. For example, you can use these messages:
    
    For rebooking appointments—initial message:
    
    ```
    Hi {!$Parameters.CustomerName}
    We apologize for the inconvenience, but we need to reschedule your upcoming {!$Parameters.WorkType} appointment on {!$Parameters.DateTime}.
    When are you next available for the appointment?
    Thank you, 
    {!$Constants.CompanyName}
    ```
    
    For rebooking appointments—second message:
    
    ```
    Hi {!$Parameters.CustomerName}, 
    Reminding you that we need to reschedule your upcoming {!$Parameters.WorkType} appointment on {!$Parameters.DateTime}. 
    When are you next available for the appointment?
    Thank you, 
    {!$Constants.CompanyName}
    ```
    
    For appointment reminders—initial message:
    
    ```
    Hi {!$Parameters.CustomerName},
    Reminding you that you have a {!$Parameters.WorkType} appointment tomorrow between {!$Parameters.ArrivalWindowStart} and {!$Parameters.ArrivalWindowEnd}.
    If you need to make any changes, please let us know.
    Thanks,
    {!$Constants.CompanyName}
    ```
    
    For appointment reminders—second message:
    
    ```
    Hi {!$Parameters.CustomerName},
    Our technician will arrive today between {!$Parameters.ArrivalWindowStart} and {!$Parameters.ArrivalWindowEnd}.
    Have a great day,
    {!$Constants.CompanyName}
    ```
    
    For asset maintenance—initial message:
    
    ```
    Hi {!$Parameters.CustomerName},
    According to maintenance plan {!$Parameters.MaintenancePlanName}, asset {!$Parameters.AssetName} is due for maintenance soon.
    When are you next available for the appointment?
    Thank you,
    {!$Constants.CompanyName}
    ```
    
    For asset maintenance—second message:
    
    ```
    Hi {!$Parameters.CustomerName}, 
    Reminding you that according to maintenance plan {!$Parameters.MaintenancePlanName}, asset {!$Parameters.AssetName} is due for maintenance soon.
    When are you next available for the appointment?
    Thank you, 
    {!$Constants.CompanyName} 
    ```
5. Activate the components.