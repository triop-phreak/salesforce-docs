---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 221a7a72a3071b7ffc93967dbc64ac6b667e322e43b5ee007b3a12dcc2ae6d7b
title: Simulate and Live Test Modes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_simulate_and_live_modes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_simulate_and_live_modes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9891315b49743f47bdfa72dc4205157285947b812fc955a108545b7da4a4fc03
description: "Agentforce Builder includes two different modes to test your agent: Simulate and Live Test. Simulate mode helps you verify that your agent has the right configuration without risking any changes to your actual data or org. Live Test mode actually runs the actions and changes your org so you can see how the agent performs when it’s active."
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Simulate and Live Test Modes

Agentforce Builder includes two different modes to test your agent: Simulate and Live Test. Simulate mode helps you verify that your agent has the right configuration without risking any changes to your actual data or org. Live Test mode actually runs the actions and changes your org so you can see how the agent performs when it’s active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

![The testing panel with a dropdown open to show options for Simulate or Live Test modes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_test_modes.png)

## Simulate Mode

Simulate mode offers a risk-free testing space. It's designed to check the agent's setup—including its underlying logic and workflow—without changing your data. Use this mode to verify that the agent is selecting the right subagents and actions and responding how you want it to.

Working in this mode enables quick adjustments, troubleshooting, and confirmation of fixes or new logic. It’s the best place to confirm the agent's initial configuration and validate all setup parameters. When you’re confident your agent is behaving as expected, you’re ready to move to Live Test mode.

## Live Test Mode

Live Test mode is designed to test the agent's performance and behavior under conditions that are similar to the production environment. When you’re testing in this mode, the agent behaves as if it’s activated. The tests check its ability to run subagents and perform actions and it actively updates Salesforce data. This step is important for a complete check of actions and confirming that data is correct and system integration is working well.