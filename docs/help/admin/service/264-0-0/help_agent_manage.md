---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13da2d51b63ddb9bd461e54312cc7a58c1e60481800e02261f93ff51a65a360d
title: Manage Your Help Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 407b93aef7f71b0045b4220398b4af66b877a0095637e959617616fd5126cc1c
description: Manage your Help Agent to finish where you last left off or to improve its accuracy and effectiveness. For example, you can edit or delete an existing agent, view details for each agent version, and deactivate or activate an agent.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Manage Your Help Agent

Manage your Help Agent to finish where you last left off or to improve its accuracy and effectiveness. For example, you can edit or delete an existing agent, view details for each agent version, and deactivate or activate an agent.

1. In the Manage Agents section of the Help Agent Salesforce Go page, click **Go**.
    
    ![Help Agent Salesforce Go page showing the Build a Help Agent and Manage Agents sections with Go buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_go_page_manage_agents.png)
    
    The Build and Manage Your Agents page lists all Help Agents created with Quick Service Agent Configuration.
    
    ![Build and Manage Your Agents page in setup showing a list of Help Agents with their status, template, created date, and user record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_edit_agent.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)
    
    Tip To see all agents across your organization, go to Agentforce Studio.
2. To delete an agent, click the dropdown to the right of an agent and select **Delete**.
3. To view the agent details, create a new version, or deactivate the agent, click the name of the agent.
    
    The details show the current version, version’s status, knowledge sources, and channels on which the agent is deployed.
    
    ![The Build and Manage Your Agents page shows the agent details for the selected version.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_view_agent_details.png)
4. To edit the agent version with an Active status, click **New Version**. The new version is in the Draft state. When you’re done, you’ll have to activate it.
5. To save your changes to this version of the agent, click **Save**.
    
    Although these changes are saved, they aren’t applied to your agent in production until you activate the agent.
6. To activate the agent, click **Activate**, and then confirm by clicking **Activate** again.

- **[View and Edit a Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_edit.htm&release=264.0.0&type=5)**  
    View a Help Agent’s details, and edit the selected version from the Help Agents tab.
- **[Customize Escalations from a Help Agent to a Service Rep](https://help.salesforce.com/s/articleView?id=service.help_agent_default_settings.htm&release=264.0.0&type=5)**  
    While the Help Agent comes with default configurations designed to support common service workflows out of the box, you can tailor these settings to better align with your specific business requirements. To customize out-of-the-box solutions or create your own, use Agentforce Builder and agent assets, including subagents, actions, filters, and variables.
- **[Evaluate Your Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_evaluate.htm&release=264.0.0&type=5)**  
    For a quick functionality check, run test suites that test your agent against AI-generated scenarios. You can run a test suite against different agent versions. To ensure you are evaluating the right version, check the version before you compare results.
- **[Analyze Help Agent Performance And Resolution Metrics](https://help.salesforce.com/s/articleView?id=service.help_agent_analyze_performance.htm&release=264.0.0&type=5)**  
    The Resolution Analytics page provides details about Help Agent performance and billing outcomes that you can use to fine tune your Help Agent. You can also view performance and resolution metrics for Agentforce Service agents that opt in to resolution-based billing.

#### See Also

- [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&type=5&language=en_US)