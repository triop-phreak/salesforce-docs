---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d4e951d62632bf8b457409f78a0ea1e9790c045b99605f7f240ab5bb355f0fd
title: Explore Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_builder_tour.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_builder_tour.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f238e4750b3305951641ba3b331f0290d7dca37f517a27ecbfc4d51ce86a38d3
description: Agentforce Builder is where you build, customize, and test predictable, context-aware agents. Learn about the intuitive text editor interface, built-in AI assistance, and more.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Explore Agentforce Builder

Agentforce Builder is where you build, customize, and test predictable, context-aware agents. Learn about the intuitive text editor interface, built-in AI assistance, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Agentforce Builder improves productivity by helping you build agents that operate within your business rules. The builder offers:

- Guided setup for agent creation
- Customization of your agent's building blocks, including subagents, actions, supported languages, and channels
- Tools to preview, test, and troubleshoot agent behavior
- Scalable way to deploy agents across channels

The new builder also includes:

- [Built-in assistance](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_dev.htm&release=264.0.0&type=5 "Focus on what you want your agent to do, not how to configure or fix it. Agent Optimizer is a built-in coding agent that extends, refines, and troubleshoots your agents directly in Agentforce Builder, at no additional cost. Explore use cases and considerations for working with Optimizer."): Build your agent with the help of Agentforce embedded right into the user interface. Tell Agentforce what you want your agent to do, and it converts your request into subagents, actions, and more. Create, test, troubleshoot, and refine, all with the help of Agentforce.
- Agent Script: Agent Script combines the flexibility of natural language instructions with the reliability of programmatic logic for handling business rules. Use Agent Script to define if-else conditions; set, modify, and compare variables; and chain subagents or actions together in sequence.
- Powerful agent previews and testing: Simulate your agent’s performance and view a detailed breakdown of the interaction, including which subagents and actions the agent used to create its response. Get the details the revamped debugging panel, tracking each moment of the interaction so you can see precisely how the agent spent its time replying.
- Flat navigation: The file explorer and text editor interface gives you an overview of your agent at a glance, so there's less digging and searching for the information you need.

## New Agentforce Builder Tour

![The new Agentforce Builder page with callouts for Explorer, Canvas, Preview, Canvas and Script toggle, Agentforce assistance, Save, Commit Version, Settings, and Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_builder_tour.png)

- Explorer(1): See all the details of your agent, including the subagents and their actions, in a single place. Use the Agent Definition section to get an overview of your agent and summary of its capabilities.
- Canvas (2): Use the natural language editor to modify your agent. It includes shortcuts for common tasks, including quick actions for adding logic to your agent, and a picker for resources like subagents, actions, and variables.
- Preview (3): Test your agent by inputting utterances. The details of what and why it selected the subagents and reasoning show in the canvas.
- Canvas and Script (4): Switch between the natural language-based Canvas and the code-based Script views. Your configuration is consistent across both views.
- Agent Optimizer (5): Ask the integrated AI assisstant questions or direct it to help you build and debug your agent.
- Save (6): Save the current draft of your agent.
- Commit Version (7): Compile a version of your agent that you can activate and make available to your customers. You can’t modify this version. To make further changes, create a draft of it and modify the draft.
- Settings (8): Edit Agent Details such as your agent’s name and description, System Settings such as Welcome and Error messages, and Language Settings to control the languages your agent responds in.
- Console (9): Address errors and warnings that could interfere with your agent’s performance, such as syntax errors or unexpected values. When you click an error or warning in the console, the builder opens the element or line with the issue.

## Explorer

Explorer contains all the information about your agent in one place.

![The Explorer panel on its own with callouts for Search, Settings, Subagents, Connections, and Variables.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_explorer.png)

- Search (1): A way for you to search for the elements of your agent.
- Settings (2): A section containing various configuration details about your agent.
- Subagents (3): A section containing all of your agent’s subagents. Each subagent has its own folder containing subagents configuration and actions.
- Actions (4): Actions are listed under their respective subagents. Select an action to configure its description, inputs, and outputs.
- Variables (5): Variables associated with your agent. Variables store values that can help you control how your agent performs.
- Connections (6): A section containing information on agent connections and channels.
- Data (7): Structured data sources that your agent can reference.