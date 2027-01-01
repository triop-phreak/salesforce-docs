---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1373a7abb685f5221410f80d0b839d55ebbbd72f4b1f069f1192f5cf44493906
title: Set Up Customer Outreach with Email in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_autonomous_scheduling_email_customer_outreach.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_email_customer_outreach.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d177425f0475954645bef48341dbf1efed966eb0d7740bc9bbf913afbe167c82
description: Set up a Customer Outreach agent that connects to email.
products:
  - Field Service
release: "264"
---
# Set Up Customer Outreach with Email in the Legacy Agentforce Builder

Set up a Customer Outreach agent that connects to email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Starting the week of July 13, 2026, you can no longer create agents in the legacy Agentforce Builder. To complete this implementation, use an existing legacy agent and modify it.

## Modify the Agent

By default, Customer Outreach works with Engagement Topics that are connected to messaging sessions. Email-to-Case doesn’t work with messaging sessions. Therefore, the agent that you’re setting up for connecting to email must be modified.

1. In Setup, find and select **Agentforce Agents**.
2. Open your agent.
3. Click **Open in Builder**.
4. In Agentforce Builder, click **Subagents**.
5. Open the **Appointment Management for Field Service** subagent.
6. Remove the action.
    1. Click **This Subagent’s Actions**.
    2. For the Get Engagement Topics action, click the arrow at the end of the row and select **Remove From Subagent**.
7. Modify the instructions.
    1. Click **Subagent Configuration**.
    2. Delete the DD SCENARIO GUIDELINES instruction.
    3. In the Mandatory Guidelines instruction, delete the first bullet that references the Get Engagement Topics action.

## Set Up the Notification Flow

The notification flow is triggered when a dispatcher requests to rebook an appointment and sends the customer an SMS. Configure the flow so that it sends the customer an email instead with a predefined subject and body.

1. In Setup, find and select **Flows**.
2. Open the **Field Service: Notify Customer** flow.
3. Click **Save As New Flow** and enter a label.
4. Delete unnecessary elements.
    1. In the Does Contact Exist? element, click the menu and select **Delete Element**. All the elements under it are deleted subsequently.
    2. In the Get Contact element, click the menu and select **Delete Element**.
5. Open the Toolbox.
6. Delete all the formulas.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_tip.png)
    
    Tip Start from the bottom of the list to avoid dependency errors.
7. Create a variable.
    1. Click **New Resource**.
    2. For Resource Type, select **Variable**.
    3. For API Name, enter appointmentNumber.
    4. For Data Type, select **Text**.
    5. Click **Done**.
8. Create an email template for the subject of the email.
    1. Click **New Resource**.
    2. For Resource Type, select **Text Template**.
    3. For API Name, enter SubjectTextTemplate.
    4. For Body, enter the subject of the email, for example: Your upcoming {!workType} appointment ({!appointmentNumber}) needs to be rescheduled
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note It’s important to include these variables in your subject. In the Case that’s created, you won’t be able to see the original email that was sent to the customer. By adding these variables to the subject, when the customer replies to the email, you’ll see the details in the subject of the email that they reply to (Re: Your upcoming {!workType} appointment ({!serviceAppointmentId}) needs to be rescheduled).
9. Create an email template for the body of the email.
    1. Click **New Resource**.
    2. For Resource Type, select **Text Template**.
    3. For API Name, enter BodyTextTemplate.
    4. For Body, enter the body of the email, for example:
        
        We apologize for the inconvenience, but we need to reschedule your upcoming {!workType} appointment on {!scheduledStartTime}. What date and time would be good for you?
10. After the Get Service Appointment element, add an Assignment element with these details.
    1. **Label:** Assign Variables from Appointment
    2. **Variable:** scheduledStartTime, **Operator:** Equals, **Value:** Service Appointment from Get Service Appointment > Scheduled Start
    3. **Variable:** workType, **Operator:** Equals, **Value:** Service Appointment from Get Service Appointment > Work Type ID > Work Type Name
    4. **Variable:** appointmentNumber, **Operator:** Equals, **Value:** Service Appointment from Get Service Appointment > Appointment Number
11. After the Assignment element, add an Action element.
    1. **Action:** Send Email
    2. **Label:** Send Email
    3. **Recipient Addresses:** Service Appointment from Get Service Appointment > Contact ID > Email
    4. **Sender Type:** OrgWideEmailAddress
    5. **Sender Email Address:** Enter the required email address
    6. **Subject:** SubjectTextTemplate
    7. **Body:** BodyTextTemplate
    8. **Rich-Text-Formatted Body:** False
12. Save the flow. Your flow should look like this.
    
    ![Notification flow for email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_email_notification_flow.png)
13. Activate the flow.
14. Connect the flow to your settings.
    1. From the App Launcher, find and select **Field Service Settings**.
    2. In Global Actions, open the **Agentforce** tab.
    3. In Name of Notification Flow, select the flow that you created.
        
        ![Name of Notification Flow field in Field Service Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_scheduling_fs_settings.png)
    4. Save your changes.