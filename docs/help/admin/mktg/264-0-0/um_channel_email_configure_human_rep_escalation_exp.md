---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80b6dec66b446b9aec9f9e312dd2e8df87c98ad01ef942a3fd42ebda6874237b
title: Configure the Human Rep Escalation Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_configure_human_rep_escalation_exp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_configure_human_rep_escalation_exp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53fed8d6bcb3a9249514c90986ed7b8de36c084f4461bac7352653d551d77906
description: You must configure the human escalation experience before enabling conversational email. Configuring the human escalation experience ensures that end-users or customers can reach a human representative when the Agentforce agent can’t resolve an inquiry. Escalated emails are ongoing conversations that transfer from an Agentforce agent to a human rep’s queue. Escalation occurs when a user needs complex support, requests human assistance, or meets specific routing criteria.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure the Human Rep Escalation Experience

You must configure the human escalation experience before enabling conversational email. Configuring the human escalation experience ensures that end-users or customers can reach a human representative when the Agentforce agent can’t resolve an inquiry. Escalated emails are ongoing conversations that transfer from an Agentforce agent to a human rep’s queue. Escalation occurs when a user needs complex support, requests human assistance, or meets specific routing criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

Use Service Cloud Omni-Channel to define routing rules, rep permissions, and service queues for these escalated conversations.

- **[Human Rep Experience](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_human_rep_experience.htm&release=264.0.0&type=5)**  
    Agentforce agents respond within the original email thread using the same From Address and From Name as the marketing email. They have access to the full conversation history and use plain-text response templates when replying.

## Step 1: Assign Messaging Permissions to Service Reps

Service reps who handle escalated emails must have the required messaging permissions.

1. From **Setup**, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Click **New** and create a permission set.
3. Open the permission set and select **App Permissions**.
4. Click **Edit**, and select these permissions:
    
    - Agent Initiated Outbound Messaging
    - Configure Messaging
    - Messaging Agent
5. Save your changes.
6. Assign this new permission set and the standard Messaging User permission set to users who handle escalated emails.

For more information, see [Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_perms_assign.htm&type=5&language=en_US).

## Step 2: Enable Core Service Features

Enable Messaging and Omni-Channel to support conversational routing.

1. From **Setup**, enter Messaging Settings in the Quick Find box, then select **Messaging Settings**.
2. Turn on **Messaging** and save your changes.
    
    Enabling Messaging allows your org to process conversational messaging sessions.
3. From **Setup**, enter Omni-Channel Settings in the Quick Find box, then select **Omni-Channel Settings**.
4. Select **Enable Omni-Channel**, then save your changes.
    
    Omni-Channel is the routing engine that automatically pushes incoming work items (like escalated emails) to the right available rep.

For more information, see [Messaging in Service Cloud](https://help.salesforce.com/s/articleView?id=service.livemessage_intro.htm&type=5&language=en_US) and [Omni-Channel Routing](https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&language=en_US&type=5).

## Step 3: Manage Routing Configurations and Queues

Define how escalated email sessions are prioritized and assigned.

1. From **Setup**, enter Routing Configurations in the Quick Find box, then select **Routing Configurations**.
2. Click **New**.
3. Select a routing model (for example, Least Active).
    
    A routing configuration determines the priority and size of work items and how they’re routed to reps.
4. Save your changes.
5. From **Setup**, enter Queues in the Quick Find box, then select **Queues**.
6. Click **New**.
    
    Queues hold incoming work items, such as escalated email sessions, until an rep is available to accept them.
7. Associate the queue with your new routing configuration.
8. Under **Supported Objects**, add a **Messaging Session**.
9. Save your changes.

For more information, see [Routing Configuration Settings](https://help.salesforce.com/s/articleView?id=service.service_presence_routing_configuration_settings.htm&type=5&language=en_US) and [Set Up Queues](https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&type=5&language=en_US).

## Step 4: Configure Rep Presence and Capacity

To receive escalated email cases, your reps need a designated presence status to indicate they’re online and available for work.

1. From **Setup**, enter Presence Configurations in the Quick Find box, then select **Presence Configurations**.
2. Edit the **Default Presence Configuration** (or create one) to set appropriate rep capacity and work item limits.
3. From **Setup**, enter Presence Statuses in the Quick Find box, then select **Presence Statuses**.
4. Click **New**.
5. Enter a status name, such as Available for Escalations.
6. Under **Status Options**, select **Online**.
7. Under Selected Channels, add the **Case** service channel to the Selected Channels list, and click **Save**.
8. From **Setup**, enter Profiles in the Quick Find box, then select **Profiles** (or enter Permission Sets to use permission sets).
9. Select the profile (or permission set) used by your reps.
10. Click **Enabled Service Presence Status Access** (or **Service Presence Statuses**).
11. Click Edit, move your new presence status to the Enabled Service Presence Statuses list, and click **Save**.

Fore more information, see [Set Up Service Rep Statuses and Capacity](https://help.salesforce.com/s/articleView?id=service.service_set_up_agent_status_and_capacity.htm&type=5&language=en_US).

## Step 5: Create an Escalation Flow Through Omni Routing

Create the flow that routes escalated email sessions to the appropriate queue.

1. From **Setup**, enter Flows in the Quick Find box, then select Flows.
2. Click **New Flow**.
3. Select **Omni-Channel Flow**.
4. Add a **Route Work** action to the canvas.
    
    Configure it to route the incoming Messaging Session record to the queue you created in the previous step.
5. Save and activate the flow.

For more information, see [How Omni-Channel Flow Works](https://help.salesforce.com/s/articleView?id=service.how_does_an_omni_channel_flow_work.htm&type=5&language=en_US) and[Creating an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.messaging_routing_flows.htm&type=5&language=en_US).

## Step 6: Configure the Service Representative Console

Give your service representatives the interface that they use accept and reply to escalated emails.

1. From **Setup**, enter App Manager in the Quick Find box, then select **App Manager**.
2. Locate your Service Console app, click the dropdown arrow next to it, and select **Edit**.
3. Select **Navigation Items**. Select **Cases** and add it to the Selected Items list so reps can access their escalated email queues.
4. Select **Utility Items (Desktop Only)**.
5. Click **Add Utility Item** and select **Omni-Channel**.
6. Select **User Profiles** and add the profiles of the reps responsible for handling escalated emails to the Selected Profiles list.
7. Click **Save**.
    
    This adds the Omni-Channel widget to the bottom utility bar, allowing reps to log in, change their status, and accept incoming escalated email conversations.

For more information, see [Add the Omni-Channel Widget](https://help.salesforce.com/s/articleView?id=service.omnichannel_add_to_service_console.htm&type=5&language=en_US).