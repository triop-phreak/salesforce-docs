---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724edb84a70e2645ded23df31d62ce8f7640c94b10d2f2fd463e2d0caa56d0c5
title: Multisite Quoting Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_multisite_quoting_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_multisite_quoting_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55e08c161121eaf499204b9e190aba6dcbcf12edb861bc6ed71b89445e8b1c4e
description: With an AI coding agent and headless Salesforce setup APIs, a Salesforce admin takes a new org from no multisite quoting capability to an operable quoting experience. Instead of clicking through every setup node by hand, the admin directs the agent to read the org's current state and enable Sales for Energy & Utilities and the multisite quoting feature.
products:
  - Energy and Utilities
release: "264"
---
# Multisite Quoting Setup with AI Tools

With an AI coding agent and headless Salesforce setup APIs, a Salesforce admin takes a new org from no multisite quoting capability to an operable quoting experience. Instead of clicking through every setup node by hand, the admin directs the agent to read the org's current state and enable Sales for Energy & Utilities and the multisite quoting feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The agent then assigns permissions, connects the dependency stack (integration, product and pricing data, and context definitions), and verifies the result. Working headlessly, the agent sequences the setup steps in the right order and confirms the end state, which reduces the manual, node-by-node effort of a fresh setup.

## Scenario

Maya, an Energy & Utilities admin, needs multisite quoting enabled in a fresh org so her sales team can start quoting complex deals fast. She doesn't want to figure out how to sequence setup across multiple nodes, enabling features and user access, configuring sharing, connecting integrations, preparing product data and decision tables, and extending context definitions. She directs a coding agent to set up multisite quoting.

The agent reads the org state, enables Sales for Energy & Utilities and multisite quoting, assigns admin and standard-user permissions, configures the dependency stack, and verifies the end state. What normally takes hours of complex setup clicks becomes one guided conversation, leaving the org with an operable quoting experience.

- **[Multisite Quoting Requirements](https://help.salesforce.com/s/articleView?id=ind.energy_multisite_quoting_requirements.htm&release=264.0.0&type=5)**  
    Before you set up multisite quoting with AI tools, confirm that your org has the required products, permissions, licenses, and a supported edition. You also need admin credentials, the Salesforce CLI, and an AI coding agent such as Claude Code or Agentforce Vibes to run the configure-eu-cloud-multisite recipe.
- **[Multisite Quoting Design Considerations](https://help.salesforce.com/s/articleView?id=ind.energy_multisite_quoting_design_considerations.htm&release=264.0.0&type=5)**  
    Keep these design considerations in mind when you set up multisite quoting headlessly with AI tools.
- **[Set Up Multisite Quote with AI Tools](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_multisite_quoting_ai_tools.htm&release=264.0.0&type=5)**  
    Use these steps to set up multisite quoting with Claude or Agentforce Vibes and the Salesforce CLI.
- **[Manual Setup Tasks for Multisite Quote](https://help.salesforce.com/s/articleView?id=ind.energy_manual_setup_tasks_multisite_quoting.htm&release=264.0.0&type=5)**  
    After running the automated setup for multisite quoting, complete these remaining manual tasks in Setup and the App Launcher to finalize your configuration.