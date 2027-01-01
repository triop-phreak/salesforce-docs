---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 833bb8ce76977530c9bdb66926a6bf957c0f101277242a36f0e815f4b96c9e58
title: Plan Your AI Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04854ecbe87b59cdc5da477c4f7ee17bb0b6c5b29f0c63dba3499d49ffc6a903
description: Planning an AI agent is crucial for several reasons. It ensures that your AI project aligns with your company's overall AI strategy and business goals. It also helps you define the agent's work and assess its potential impact on the organization.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Plan Your AI Agent

Planning an AI agent is crucial for several reasons. It ensures that your AI project aligns with your company's overall AI strategy and business goals. It also helps you define the agent's work and assess its potential impact on the organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Addressing concerns and risks upfront by integrating risk management into the planning stage can accelerate projects and ensure they meet ethical, legal, regulatory, and security requirements. Without proper planning, an agentic AI project might fail to deploy or be scrapped entirely.

Although careful planning is important, try to strike a balance between experimentation and planning. When you’re getting started with Agentforce, hands-on learning and prototyping are essential for understanding AI agents and testing out ideas.

- **[What is an Agentforce Use Case?](https://help.salesforce.com/s/articleView?id=ai.agent_plan_use_case_about.htm&release=264.0.0&type=5)**  
    An Agentforce use case is an application of AI technology where an AI agent takes an action or series of actions that accomplish a goal or job-to-be-done on behalf of your employees, customers, or organization.
- **[Define an Agentforce Use Case](https://help.salesforce.com/s/articleView?id=ai.agent_plan_use_case_define.htm&release=264.0.0&type=5)**  
    After identifying your use case ideas for Agentforce, flesh out each of the use cases so your organization can assess and prioritize them. Remember, this stage of the planning process is about the project goals, not the technical solution.
- **[Define the Technical Requirements](https://help.salesforce.com/s/articleView?id=ai.agent_plan_requirements.htm&release=264.0.0&type=5)**  
    When planning an AI agent, gather technical requirements that will help you build the right solution. Key factors to explore include: data, channels, routing and escalation, and security controls.
- **[Salesforce Considerations for Agentforce Projects](https://help.salesforce.com/s/articleView?id=ai.agent_plan_considerations.htm&release=264.0.0&type=5)**  
    Your AI agent must coexist with your current Salesforce configuration and architecture. Consider Salesforce-specific factors that can influence your Agentforce implementation.
- **[Identify Risks and Guardrails for an Agentforce Project](https://help.salesforce.com/s/articleView?id=ai.agent_plan_risks_guardrails.htm&release=264.0.0&type=5)**  
    Autonomous AI agents come with risks, such as security threats, data breaches, reputational harm, financial loss, bias, hallucinations, and issues with transparency and accountability. When planning an AI agent, identify risks for your Agentforce use case and plan risk mitigation strategies.
- **[Map Business Processes for an Agentforce Project](https://help.salesforce.com/s/articleView?id=ai.agent_plan_map.htm&release=264.0.0&type=5)**  
    When planning an AI agent, it’s important to define the work the agent will do. One way to define the work is to map the business processes related to your Agentforce use case.
- **[Identify the Subagents and Actions](https://help.salesforce.com/s/articleView?id=ai.agent_plan_action_identify.htm&release=264.0.0&type=5)**  
    After determining your agent’s use case and the work the agent will do, you can identify the right subagents and actions for the agent. Agents are made up of subagents, which define the different jobs an agent can do. Subagents also contain a set of actions, which are the tools the agent can use to do its job.
- **[Design the Subagents and Actions](https://help.salesforce.com/s/articleView?id=ai.agent_plan_action_design.htm&release=264.0.0&type=5)**  
    After identifying the right subagents and actions for your AI agent, start planning how to build them. Following best practices when designing the subagents and actions can help your agent perform reliably and effectively.