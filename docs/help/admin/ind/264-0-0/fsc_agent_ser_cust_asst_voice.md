---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3aaeb584b7904b7cc6a68f5146a1098ef41d52915a5047d0750552c4ef3cb04
title: Turn on Voice Conversations for Banking Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b9f054d06a2c0c81a18174606260b435a7146a876a24a6666f3a0b42e55fc5f
description: Set up Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), and then deploy a voice-enabled Banking Service Customer Assistance agent. Your agent can then answer inbound calls from banking customers and verify each caller's identity before it helps.
products:
  - Financial Services
release: "264"
---
# Turn on Voice Conversations for Banking Service Customer Assistance

Set up Salesforce Voice with Amazon Connect (formerly Service Cloud Voice with Amazon Connect), and then deploy a voice-enabled Banking Service Customer Assistance agent. Your agent can then answer inbound calls from banking customers and verify each caller's identity before it helps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Agentforce for Financial Services or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Service Cloud Voice add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d320496e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320496e79 ">To build and manage Service Agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320496e79 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320496e79 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320496e79 ">Agentforce Service Agent User</td>

          </tr>
        </tbody>
      </table>

Prerequisite:

- [Prepare Your Network for Service Cloud Voice](https://help.salesforce.com/s/articleView?id=service.voice_prepare_network.htm&language=en_US)
- [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.voice_omni_channel_enable.htm&language=en_US)
- [Set Up Identity Provider](https://help.salesforce.com/s/articleView?id=service.voice_setup_idp.htm&language=en_US)
- [Prepare Your Org for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_prepare.htm&release=264.0.0&type=5 "Before you get started with Agentforce Banking Service Customer Assistance, configure field-level security for the Case object and prepare your data records to support banking inquiries. If you use FSC Standard objects, add picklist values to the Issued Card object and enable the required financial account settings.")
- [Configure Agent User Permissions for Agentforce Banking Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_permissions.htm&release=264.0.0&type=5 "Give your agent the access it needs to handle banking service requests by assigning the required permission sets, object permissions, and field-level security.")
- [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US)
- [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US)
- [Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice.htm&language=en_US)

1. [Set Up Service Cloud Voice with Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_turn_on_parent.htm&language=en_US) that leverages the power of Amazon Connect telephony to give customers a seamless service experience.
2. [Assign permission sets to control access to your voice contact center](https://help.salesforce.com/s/articleView?id=service.voice_setup_assign_permissions.htm&language=en_US).
3. To claim phone numbers and set up outbound queues, [configure the Amazon Connect instance](https://help.salesforce.com/s/articleView?id=service.voice_setup_amazon_connect_details.htm&language=en_US). This ensures your contact center can receive or make calls, sets your outbound caller ID, and enables transcription.
4. [Create a Routing Configuration for the outbound queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US). This determines how work items are directed to service reps, allowing for the prioritization and even distribution of work.
5. Create and configure a voice-enabled agent.
    1. From the App Launcher, enter Agent, and then select the **Agentforce Studio app**.
    2. On the Agents tab, click **New Agent**.
    3. Select an Banking Service Customer Assistance template.
    4. Under Agent Details, select or create an Agent's User Record for this agent. To securely access data and perform actions, Service agents operate as an agent user, or a Salesforce integration user with all the permissions that the agent needs to do its job. See [Best Practices for Agent User Permissions](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&language=en_US).
    5. Enter the agent's name and then click **Let's Go**.
    6. In the Settings section, define the settings that determine how your agent behaves in conversations, such as [system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US) and [language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&language=en_US). Under language settings, set the default language or allowed languages to a supported language for voice.
    7. In the Subagents section, manage and customize your agent's [subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics.htm&language=en_US) and [actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&language=en_US).
    8. Add the Customer Verification Subagent so that every caller is verified before the agent routes the request.
    9. Click **Add or create subagent**.
    10. Select **Add from Asset Library**, and add the **Customer Verification**subagent.
    11. In the Agent Router, update the reasoning instructions so that the agent confirms the caller's identity before it determines which subagent should handle the request. This routing order stops the agent from sending unverified callers to the wrong subagent. This example shows the reasoning instructions to add:
        
        ```
        # 1) HARD GATE — runs before classification, every turn.
        #    Unverified callers are forced into verification first.
        if @variables.isVerified == False:
            transition to @subagent.CustomerVerification
        
        # 2) Only reached once isVerified == True:
        Classify the customer's intent and transition to exactly one subagent.
        If request clearly matches → transition immediately.
        Never fulfill directly — always transition.
        ```
    12. Save your changes.
    13. Connect your agent to a voice-enabled channel, such as [Telephony](https://help.salesforce.com/s/articleView?id=ai.agent_add_telephony_connection.htm&language=en_US), to enable voice functionality.
    14. Use voice settings to customize and align with your brand and use case. This is required, if your agent requires a language other than English (United States). See [Customize the Voice for Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_configure_voice_settings.htm&language=en_US).
    15. When you’re ready to use your agent outside of the builder, click **Commit Version**.
    16. When you're ready, activate your agent.
6. Connect the voice-enabled agent to your telephony solution so that callers reach the agent through the claimed phone numbers. See [Connect a Service Agent to Telephony](https://help.salesforce.com/s/articleView?id=ai.agent_connect_telephony_parent.htm&language=en_US).
7. If you want your agent to escalate the topics that it can’t resolve, see [Transfer Conversations from an Agent with an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&language=en_US).

#### See Also

- [Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?language=en_US&id=ai.service_agent_voice.htm)