---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 284625698fb6b86294b824072ed520aa2b3b5eb4de55af8f4f17b9679f90a175
title: Get Started with Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_quickstart.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_quickstart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1102376cde09eeb3cbd4a77f71ae6655ecfa4f6cfa64376456c62449c4a06bf
description: Get up and running with Setup with Agentforce by setting up permissions and enabling the feature. See what the Setup agent can do through asking example questions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Started with Setup with Agentforce

Get up and running with Setup with Agentforce by setting up permissions and enabling the feature. See what the Setup agent can do through asking example questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83652e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83652e77 ">To enable Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83652e77 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83652e77 ">To use Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83652e77 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">View permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

## Verify Setup with Agentforce Availability

Setup with Agentforce is available in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

1. Check your Salesforce org’s edition. In Setup, in the Quick Find box, enter Company Information, and then select **Company Information**. Review the Organization Edition field.
2. If you don’t have a Salesforce org that meets the requirements, [sign up for a free Developer Edition org](http://developer.salesforce.com/signup).

## Enable Setup with Agentforce

Turn on Setup with Agentforce.

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US) if it isn’t already enabled. Wait for Data 360 setup to finish before you continue.
2. [Enable generative AI in your org](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
3. From Setup, in the Quick Find box, enter Setup with Agentforce, and then click **Setup with Agentforce**.
4. Click **Get Started**.
5. Complete the prerequisites.
6. Turn on Setup with Agentforce.

## Set Up Permissions

Before using Setup with Agentforce, make sure that you have the required permissions. Assign these permissions to all Setup with Agentforce users.

1. Review [Grant Permissions to Use Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&release=264.0.0&type=5 "Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.") in Salesforce Help for detailed instructions on assigning permissions and access.
2. Assign the Setup with Agentforce User permission set group.
3. Refresh your browser, and tell other assigned users to do the same.

## Learn What the Setup Agent Can Do

Explore how Setup with Agentforce can help with your administrative tasks by asking the Setup agent about its capabilities directly.

1. On Setup Home, type your question in the prompt bar. Or, from any page in Setup, click the Ask Agent for Setup button (![Ask Agent for Setup button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/setup_agentforce_chat_button.png)) to open the Agentforce panel.
2. In the prompt bar, type, “What can you do?”
3. Review the agent’s response to see all supported administrative tasks.
4. To learn more about specific areas, ask follow-up questions, such as:
    
    - “What can you do related to user access management?”
    - “How can you help me with flows?”
    - “What reporting tasks do you support?”

## Understand Your Salesforce Org

Ask the Setup agent questions to better understand your org’s configuration and current state. For these examples, the Setup agent only provides information without making any changes.

1. Ask questions about user access and permissions:
    
    - “What level of access does \[User\] have to the Account object?”
    - “Can \[User\] create permission sets?”
    - “List sharing rules for accounts.”
    - “What’s the organization-wide default for the Contact object?”
    - “Who has access to the \[Record Name\] account record and how do they have this access?”
    - “What permissions do I need to convert leads?”
2. Review recent changes in your org:
    
    - “What changes were made to user permissions in the last week?”
    - “Show me recent changes to organization-wide defaults.”
    - “What configuration changes were made in the Setup Audit Trail yesterday?”
3. Explore org health and usage:
    
    - “What is my org’s security health score?”
    - “How much data storage am I using?”
    - “Show me my license usage.”

## Preview a Configuration Change

When you ask the Setup agent to create or update something in your org, it shows exactly what it plans to do. You can review the suggested change before confirming it, or choose not to implement it.

1. Ask the agent to create a simple feature, such as:
    
    - “Create a custom object called Event Registration.”
    - “Create a permission set that grants read and edit permissions on Account.”
    - “Create a flow that sends an email notification when a case is created.”
2. Answer additional questions from the agent and review the proposed changes. The agent shows:
    
    - What will be created or modified
    - Field details, permissions, or configuration settings
    - A prompt asking you to confirm the changes
3. Instead of confirming, ask follow-up questions to understand the proposal:
    
    - “What fields would this object include?”
    - “Would this permission set include any other permissions?”
    - “Can you explain how this flow works?”
4. To finish the conversation, you can either:
    
    - Reply “Confirm,” “Proceed,” or “Yes” to implement the change
    - Close the conversation to cancel without making changes
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note The Setup agent never makes changes without your explicit approval. You can explore proposals without affecting your org.

Now that you understand how to talk with the Setup agent and preview changes, you’re ready to use Setup with Agentforce to streamline your administrative tasks. See [Explore What Setup with Agentforce Can Do](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_capabilities.htm&release=264.0.0&type=5 "Review all the available features and tasks that Setup with Agentforce supports. Setup with Agentforce can assist with many common administrative tasks in Setup to help streamline your work and increase efficiency.") for all supported capabilities.