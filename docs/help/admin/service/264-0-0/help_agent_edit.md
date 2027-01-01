---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1372878c7e41949b8d1b5e73799bf8410d8ed3589138dbbb92e8414a4725f7b3
title: View and Edit a Help Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ea4152aa702ebba76a1ae85383ee5e3932bc41328262baf6c920f866773a6c3
description: View a Help Agent’s details, and edit the selected version from the Help Agents tab.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# View and Edit a Help Agent

View a Help Agent’s details, and edit the selected version from the Help Agents tab.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important For advanced customizations—such as adding custom actions, subagents, or integrations—use Agentforce Builder. However, note that if you modify any part of the [Agent Script](https://help.salesforce.com/s/articleView?id=ai.agent_script.htm&language=en_US) in Agentforce Builder, you can no longer edit the agent with Quick Service Agent Configuration.

1. In the Service Console, open Help Agents.
    
    The list of agents displays in the Help Agents tab.
2. To filter the list of agents, select an agent status or search for the agent by name.
3. To view a Help Agent’s details, click the name of the Help Agent.
    
    The Help Agents tab displays multiple subtabs of agent details. By default, the Overview subtab appears.
    
    ![Edit agent details in the Help Agents tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_home.png)
4. To edit the agent, click **Edit**.
5. By default, you’re editing the latest version of the agent. To edit a different version, select the version from the dropdown and then click **Edit** again.
6. In the Overview subtab, review the key metrics and charts to determine how well the Help Agent is resolving customer issues.
    
    For details, see [Analyze Help Agent Performance And Resolution Metrics](https://help.salesforce.com/s/articleView?id=service.help_agent_analyze_performance.htm&release=264.0.0&type=5 "The Resolution Analytics page provides details about Help Agent performance and billing outcomes that you can use to fine tune your Help Agent. You can also view performance and resolution metrics for Agentforce Service agents that opt in to resolution-based billing.").
7. To export the billing details to a CSV, in the Overview subtab, click **Export to CSV**.
8. In the Instructions subtab, review the name, language, greeting, behavior, voice and tone, and goals for the Help Agent.
9. In the **Sources** subtab, review the grounding sources for the agent.
    
    For details, see step 5 in the “Build the Help Agent and Add It to Channels” section of [Build a Help Agent in Minutes with Quick Service Agent Configuration](https://help.salesforce.com/s/articleView?id=service.service_agent_quick_configuration.htm&release=264.0.0&type=5 "In a few quick steps, build AI-powered service channels grounded in your knowledge base by using Quick Service Agent Configuration. Build a Help Agent to resolve customer issues. To provide 24/7 support and deflect cases, deploy the agent to your channels, including Voice, web chat, help portal, SMS, and WhatsApp.").
10. In the **Voice** subtab, choose a different voice that your agent uses on phone calls. To configure additional voice settings, click **Open voice settings in Builder**.
11. In the **Preview** subtab, chat with the Help Agent before sharing it with your customers.
12. In the **Evaluations** subtab, run tests to check whether the selected version of the Help Agent is ready for customers.
    
    For details, see [Evaluate Your Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_evaluate.htm&release=264.0.0&type=5 "For a quick functionality check, run test suites that test your agent against AI-generated scenarios. You can run a test suite against different agent versions. To ensure you are evaluating the right version, check the version before you compare results.").
13. In the **Channels** subtab, review the channels to which the Help Agent is deployed.
    
    You can edit those channels or deploy the Help Agent to more channels. For details, see step 6 in the “Build the Help Agent and Add It to Channels” section of [Build a Help Agent in Minutes with Quick Service Agent Configuration](https://help.salesforce.com/s/articleView?id=service.service_agent_quick_configuration.htm&release=264.0.0&type=5 "In a few quick steps, build AI-powered service channels grounded in your knowledge base by using Quick Service Agent Configuration. Build a Help Agent to resolve customer issues. To provide 24/7 support and deflect cases, deploy the agent to your channels, including Voice, web chat, help portal, SMS, and WhatsApp.").
14. After you’re done editing, save your changes.
15. To apply the changes to the agent, click **Activate**.

#### See Also

- [Configure Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&type=5&language=en_US)
- [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&type=5&language=en_US)