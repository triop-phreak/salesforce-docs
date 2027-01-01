---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c3f0fadab5d808d4a4450bbf0a16276a1b6bb5383f98a1bfaa85c285aabf920
title: Agentforce Builder Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_preview_and_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbdcc24ffb5df5e59d79660e93a7779d75f9d50ddf63b4a381e5f219cbc4563a
description: Manual testing, like you do in Agentforce Builder, is the starting point for validating your agent’s performance. It offers a detailed, step-by-step evaluation of your agent's interactions and utterances and is especially effective for confirming configurations and exploring how the agent responds to different inputs. Throughout the agent lifecycle, plan to revisit manual testing in Agentforce Builder, especially after making changes to your agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Builder Testing

Manual testing, like you do in Agentforce Builder, is the starting point for validating your agent’s performance. It offers a detailed, step-by-step evaluation of your agent's interactions and utterances and is especially effective for confirming configurations and exploring how the agent responds to different inputs. Throughout the agent lifecycle, plan to revisit manual testing in Agentforce Builder, especially after making changes to your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip

You can test agents at any stage of the publishing lifecycle, including draft, committed, active, or inactive agents. To iterate on your agent after you have [committed a version](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&language=en_US), create another draft version of your agent.

- **[Simulate and Live Test Modes](https://help.salesforce.com/s/articleView?id=ai.agent_simulate_and_live_modes.htm&release=264.0.0&type=5)**  
    Agentforce Builder includes two different modes to test your agent: Simulate and Live Test. Simulate mode helps you verify that your agent has the right configuration without risking any changes to your actual data or org. Live Test mode actually runs the actions and changes your org so you can see how the agent performs when it’s active.
- **[Trace Panel in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_trace_panel.htm&release=264.0.0&type=5)**  
    The Trace panel is the reasoning debugger built into the Preview and Live Test experience in Agentforce Builder. It shows how your agent made decisions, including selected subagents, which actions triggered, when topic transitions happened, and how variable values changed.
- **[Test Your Agent in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&release=264.0.0&type=5)**  
    Manually testing your agent in Agentforce Builder provides a detailed, step-by-step trace of your agent's interactions and processes. Use the Preview panel to chat with your agent, then review subagent selection, action execution, and reasoning on the Interaction Summary panel. For more details about any step, converse with the Agentforce Assistant.