---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9f41a306c88527df38e2a1d4ae59bcb2f70713e4fd01fd936fce476f168609d
title: Create an Agent from a Banking Service Assistant Template and Set Up Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_banking_ser_asst_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9556fa8436c14b66d1db4d6a4f2d533384cee44b64758ab6633de96b2f7a5842
description: Use the Banking Service Assistant template to build an agent that guides your service representatives, and configure Unified Catalog and flow routing settings.
products:
  - Financial Services
release: "264"
---
# Create an Agent from a Banking Service Assistant Template and Set Up Service Assistant

Use the Banking Service Assistant template to build an agent that guides your service representatives, and configure Unified Catalog and flow routing settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

1. Set up [Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
2. Enable [Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
3. Enable [Service AI Grounding](https://help.salesforce.com/s/articleView?id=service.einstein_generative_ai_enable_grounding.htm&language=en_US) Grounding lets Einstein draft reply recommendations using your Knowledge articles and case fields.
4. Turn on Banking Service Assistant to access the agent template with prebuilt subagents and actions.
    1. From Setup, in the Quick Find box, enter `Banking Service Assistant`, and then under Agentforce for Financial Services, select **Banking Service Assistant Settings**.
    2. Turn on **Banking Service Assistant**.
5. From Setup, in the Quick Find box, enter `Einstein Reply Recommendations`, and select **Einstein Reply Recommendations**.
6. Turn on **Enable Service Replies** preference.
7. Turn on **Hide Post Button** preference.
8. Turn on **Service Replies for Service Assistant on Messaging** preference.
9. Create an Agent by using the Banking Service Assistant template and configure the settings according to your needs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The Banking Service Assistant agent template and subagents are available only in the Legacy Agentforce Builder.
    
    1. From Setup, in the Quick Find box, enter `Agent`, and then select **Agentforce Agents**.
    2. Click **New Agent**.
    3. Select **Create from a Template**. Select the **Banking Service Assistant** template, and then click **Next**.
    4. Review the subagents that come with your template. You can customize these subagents and actions later, but if any of them don’t apply to your use cases, remove them. Then click **Next**.
    5. Give your agent a unique name, API name, description, role, and company.
    6. Under Agent User, select **New Agent User**. Then click **Next**.
        
        Creating a new agent user in the guided setup creates an agent user record with minimal access so that your agent is secure by default. Grant the agent the additional access that it needs. See [Best Practices for Agent User Permissions](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&language=en_US).
    7. Select **Keep a record of conversations with enhanced event logs to review agent behavior**.
        
        See [Enable Enhanced Event Logs](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_enhanced_event_logs.htm&language=en_US).
    8. Select a data source to ground your agent responses with the Answer Questions with Knowledge action. To continue without selecting any data sources, leave this field blank. You can add and remove data sources later. Then click **Create**.
        
        If you don’t want to use any of the available data sources, you can create a library to limit Agentforce Service agents to specific articles or uploaded files. See [Use the Answer Questions with Knowledge Action](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm&language=en_US).
    9. From the Settings page, define your agent’s settings, such as [system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US) and [language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&language=en_US). These settings determine how agents behave and present themselves in conversations.
    10. Back in the builder, [configure your agent with subagents, actions, and other agent assets](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US).
    11. For each subagent, click **Add Action** and select **Set Contact ID for Service Representative Agent on Messaging Session**.
    12. For each subagent, click **Set Contact ID for Service Representative Agent on Messaging Session** action and navigate to **Assign a Variable**.
    13. Map the input to **currentRecordId**, and the output to **VerifiedCustomerId**.
    14. For each subagent, navigate to **Subagent Configuration**.
    15. In the **Scope** section, add: _Run 'Set Contact Id for Service Representative Agent on Messaging Session' as the first action_.
    16. Test your agent in Agentforce Builder to confirm that your agent performs as expected and [meets your security standards](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm&language=en_US).
    17. [Connect your service agent to channels](https://help.salesforce.com/s/articleView?id=ai.agent_parent_deploy.htm&language=en_US) and [configure the escalation subagent](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&language=en_US) to transfer agent conversations.
    18. [Activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US).
10. After setting up your agent, enable Service Assistant. See [Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_setup_msg.htm&language=en_US).

**See also:**

- [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US)
- [Service Assistant for Messaging Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_messaging.htm&language=en_US)

#### See Also

- [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US)
- [Service Assistant for Messaging Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_messaging.htm&language=en_US)