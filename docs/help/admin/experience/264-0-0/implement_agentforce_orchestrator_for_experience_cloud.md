---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 796c8fab16e4d6ae53816c3f51d05ecf6ce80df9fc73f71b508071ee3ae5617f
title: Implement Agentforce Orchestrator for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/implement_agentforce_orchestrator_for_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.implement_agentforce_orchestrator_for_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a4e3c166782a1ac9299b7669692ef7c44901118cef092dad3bce12b62b90bed
description: Deliver an autonomous, AI-driven service experience on your Experience Cloud site by implementing the Agentforce Orchestrator. This guide provides the end-to-end roadmap for connecting your customer relationship management (CRM) data, Enterprise Knowledge, and Self-Service agent logic.
products:
  - Experiences
release: "264"
---
# Implement Agentforce Orchestrator for Experience Cloud

Deliver an autonomous, AI-driven service experience on your Experience Cloud site by implementing the Agentforce Orchestrator. This guide provides the end-to-end roadmap for connecting your customer relationship management (CRM) data, Enterprise Knowledge, and Self-Service agent logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura Experience Cloud sites that use Build Your Own Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: LWR Experience Cloud sites that use Build Your Own Template</td></tr></tbody></table>

Implementing the orchestrator requires coordination across three major Salesforce areas: Data Cloud, Agentforce, and Experience Cloud. To make sure a successful rollout, use this implementation sequence:

- - Foundation (Data Cloud): Build the unified user profile using DataGraphs so the agent understands the user context.
    
    - Logic (Agentforce): Configure the Self-Service agent with the Smart Search Assistance sub-agent and Actionable Smart Search tools.
    
    - Connection (Orchestrator): Link your data and agent logic in the Agentforce Orchestrator Configuration.
    
    - Interface (Experience Cloud): Deploy the Concierge component and Unified Prompt Bar to your site.

The Agentforce Orchestrator transforms your site into an active service assistant by providing:

- - Agentic Enterprise Search: Summarizes results from Enterprise Knowledge and internal CRM data.
    
    - Contextual Personalization: Generates AI-driven greetings and Suggestion Themes based on real-time engagement data.
    
    - Unified Request Flows: Identifies user intent to start Service Processes and Unified Catalog intake forms directly from the chat interface.

- **[Self-Service Agent Actor](https://help.salesforce.com/s/articleView?id=experience.self_service_agent_actor.htm&release=264.0.0&type=5)**  
    Understand how the Self-Service agent functions as the central reasoning engine for your site. The agent evaluates user intent and orchestrates specialized sub-agents and tools to deliver a personalized, conversational experience.
- **[Smart Search Assistance Logic](https://help.salesforce.com/s/articleView?id=experience.smart_search_assistance_logic.htm&release=264.0.0&type=5)**  
    Learn how the Smart Search Assistance sub-agent uses semantic search and grounded AI to retrieve, summarize, and cite information while maintaining strict security for authenticated and guest users.
- **[Unified Catalog Integration](https://help.salesforce.com/s/articleView?id=experience.unified_catalog_integration.htm&release=264.0.0&type=5)**  
    Understand how the Agentforce Service agent leverages the Unified Catalog to surface service processes and request forms. This integration makes it possible for users to find and start intake forms through the natural language interface of your Experience Cloud site. results.
- **[Enterprise Knowledge in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.enterprise_knowledge_in_experience_cloud_sites.htm&release=264.0.0&type=5)**  
    Provide a unified Self-Service experience by surfacing articles from both Salesforce and external repositories. Enterprise Knowledge standardizes content from multiple sources, making it possible for users to access a single source of truth within your Experience Cloud site.
- **[Set Up Agentforce Orchestrator Configurations](https://help.salesforce.com/s/articleView?id=experience.set_up_agentforce_orchestrator_configurations.htm&release=264.0.0&type=5)**  
    Define how your Agentforce Orchestrator interacts with users by configuring greeting behaviors and linking Data Cloud personalization signals. This configuration serves as the engine that coordinates the conversational features of your Experience Cloud site.
- **[Turn On Agentic Enterprise Search for Agents](https://help.salesforce.com/s/articleView?id=experience.turn_on_agentic_enterprise_search_for_agents.htm&release=264.0.0&type=5)**  
    Enable the search logic that allows your agent to summarize articles and resolve queries using your customer relationship management (CRM) data. This setup provides the foundation for the Agentforce Service agent to retrieve results from your Enterprise Knowledge data.
- **[Assign API Permissions for Agentic Search](https://help.salesforce.com/s/articleView?id=experience.assign_api_permissions_for_agentic_search.htm&release=264.0.0&type=5)**  
    Assign the mandatory permissions required for portal users to access the Smart Search Assistance sub-agent.
- **[Configure the Smart Search Assistance Sub-Agent](https://help.salesforce.com/s/articleView?id=experience.configure_the_smart_search_assistance_sub_agent.htm&release=264.0.0&type=5)**  
    Add search and action capabilities to your agent by configuring the Smart Search Assistance sub-agent and mapping its associated variables. This configuration allows the agent to retrieve results specifically from your Experience Cloud site search profile and respects site-specific security boundaries and data sources.
- **[Configure Messaging Channels for Agentforce Orchestrator](https://help.salesforce.com/s/articleView?id=experience.configure_messaging_channels_for_agentforce_orchestrator.htm&release=264.0.0&type=5)**  
    Link your agent to specific communication channels to go live. This step makes sure that the Omni-Channel engine routes incoming conversations from your Experience Cloud site to your personalized AI agent and passes necessary site parameters for accurate search and personalization.
- **[Set Up Messaging Settings for Agentforce Orchestrator](https://help.salesforce.com/s/articleView?id=experience.set_up_messaging_settings_for_agentforce_orchestrator.htm&release=264.0.0&type=5)**  
    Configure a messaging channel to use Agentforce Orchestrator so that conversations from your Experience Cloud site are routed through the orchestrator.
- **[Set Up Experience Cloud Site for Agentforce Orchestrator](https://help.salesforce.com/s/articleView?id=experience.set_up_experience_cloud_site_for_agentforce_orchestrator.htm&release=264.0.0&type=5)**  
    Link your Experience Cloud site to the Agentforce Orchestrator and configure the required page components for autonomous AI interactions. This setup makes it possible for your site to host the conversational and search features needed for a personalized user experience.
- **[Add Agentforce Orchestrator Components to Your LWR Site](https://help.salesforce.com/s/articleView?id=experience.add_agentforce_orchestrator_components_to_your_lwr_site.htm&release=264.0.0&type=5)**  
    For Lightning Web Runtime (LWR) sites, manually add the Agentforce Orchestrator LWC components to your site pages in Experience Builder.
- **[Manage the Concierge Sidebar](https://help.salesforce.com/s/articleView?id=experience.manage_the_concierge_sidebar.htm&release=264.0.0&type=5)**  
    Define the proactive experience for your users. By configuring Suggestion Themes and the Concierge Sidebar, you provide users with "one-click" actions that trigger specific agent topics immediately, reducing the need for typing.
- **[Add Concierge Chat to an Experience Cloud Record Detail Page](https://help.salesforce.com/s/articleView?id=experience.add_concierge_chat_to_record_detail_page.htm&release=264.0.0&type=5)**  
    Place the Concierge Chat component on an Experience Cloud site record detail page so your users can interact with the Self-Service agent while viewing record information. The two-column arrangement is a recommended layout in Experience Builder, not a shipped layout feature.
- **[Custom Components in Self-Service Agent Responses](https://help.salesforce.com/s/articleView?id=experience.custom_components_in_self_service_agent_responses.htm&release=264.0.0&type=5)**  
    Your Self-Service agent can show interactive content directly inside the conversation by using the existing Custom Lightning Types and Lightning Web Components pattern. This capability isn't a new Agentforce Orchestrator feature, and it isn't configured in Experience Builder.
- **[Limitations for Autonomous AI on Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.limitations_for_autonomous_ai_on_experience_cloud_sites.htm&release=264.0.0&type=5)**  
    Review the mandatory constraints for search and orchestration features to make sure your Experience Cloud site functions as intended and maintains a secure guest user experience.