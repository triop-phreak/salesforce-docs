---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fbb4baa984d38c2be7b94787d5f177f6fac4a9e6bb561176382be61908dd999
title: Tariff Comparison Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_tariff_comparison_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_tariff_comparison_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31cfce57b2f41dadca2ed9d7529e2a8225b747cfc937151a6a6c5ab3ed48e5c8
description: With an AI coding agent and headless Salesforce setup APIs, an Energy & Utilities admin takes a new org from no tariff comparison capability to an operable comparison experience. Instead of clicking through every setup node by hand, the admin directs the agent to read the org's current state and turn on Sales for Energy & Utilities and the tariff comparison feature.
products:
  - Energy and Utilities
release: "264"
---
# Tariff Comparison Setup with AI Tools

With an AI coding agent and headless Salesforce setup APIs, an Energy & Utilities admin takes a new org from no tariff comparison capability to an operable comparison experience. Instead of clicking through every setup node by hand, the admin directs the agent to read the org's current state and turn on Sales for Energy & Utilities and the tariff comparison feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The agent then assigns permissions, connects the dependency stack (external service integration, product and pricing data, and decision tables), and verifies the result. Working headlessly, the agent sequences the setup steps in the right order and confirms the end state, which reduces the manual, node-by-node effort of a fresh setup.

## Scenario

Maya, an Energy & Utilities admin, needs tariff comparison enabled end-to-end in a fresh org so her team can start quoting energy plans fast. She doesn't want to learn how to navigate and sequence dozens of setup nodes, enabling features and user access, configuring sharing, connecting external services, preparing product page layouts and decision tables, and activating price books.

With so many nodes, dependencies are easy to configure out of order. She directs a coding agent to set up tariff comparison. The agent reads the org state, enables Sales for Energy & Utilities and tariff comparison, assigns admin and standard-user permissions, configures the dependency stack, and verifies the end state.

The org moves from no tariff comparison capability to an operable tariff comparison experience. What normally takes hours of manual setup clicks becomes one guided conversation.

- **[Tariff Comparison Requirements](https://help.salesforce.com/s/articleView?id=ind.energy_tariff_comparison_requirements.htm&release=264.0.0&type=5)**  
    Before you set up tariff comparison with AI tools, confirm that your org has the required products, permissions, licenses, and a supported edition. You also need admin credentials, the Salesforce CLI, and an AI coding agent such as Claude Code or Agentforce Vibes to run the tariff-comparison-setup recipe.
- **[Tariff Comparison Design Considerations](https://help.salesforce.com/s/articleView?id=ind.energy_tariff_comparison_design_considerations.htm&release=264.0.0&type=5)**  
    Keep these design considerations in mind when you set up tariff comparison headlessly with AI tools.
- **[Set Up Tariff Comparison with AI Tools](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_tariff_comparison_ai_tools.htm&release=264.0.0&type=5)**  
    Use these steps to set up tariff comparison with Claude or Agentforce Vibes and the Salesforce CLI.
- **[Manual Setup Tasks for Tariff Comparison](https://help.salesforce.com/s/articleView?id=ind.energy_manual_setup_tasks_tariff_comparison.htm&release=264.0.0&type=5)**  
    After running the automated setup for tariff comparison, complete these remaining manual tasks in Setup and the App Launcher to finalize your configuration.