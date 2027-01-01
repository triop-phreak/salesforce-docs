---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e93df7b38055068d315a8772273aff179017ce64ccb7c36aa58bd383a7965e7
title: New Connections Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_new_connections_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_new_connections_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50de81d8f8cc0dc64941aaec8eec05edd0c41d6d00b8d215f123ec64e2a33e03
description: With an AI coding agent and Salesforce setup automation, the admin directs an interactive agent skill run from a command-line coding tool, such as Claude Code or Agentforce Vibes.
products:
  - Energy and Utilities
release: "264"
---
# New Connections Setup with AI Tools

With an AI coding agent and Salesforce setup automation, the admin directs an interactive agent skill run from a command-line coding tool, such as Claude Code or Agentforce Vibes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions with Energy &amp; Utilities - Growth</td></tr></tbody></table>

The agent authenticates to the target org and configures the org preferences, SLA milestone tracking, profile, permissions, field-level security, and record page that a new connection requires. The agent works headlessly through setup APIs, pauses at critical steps to ask the admin to confirm, and produces a summary of completed.

The agent executes predefined Setup Operation Recipe (SOR) files and sequences the setup steps to prevent admins from configuring dependencies out of sequence. Because the agent operates in defined roles, it pauses at critical junctures to ask the admin for permission or input. For example, it asks whether to assign permissions or run a simplified SLA setup. It also warns of actions that can be irreversible.

## Scenario

Maya, an Energy & Utilities admin, needs new connections enabled end-to-end in a fresh org so her team can manage customer connection applications without delay.

She doesn't want to navigate dozens of Setup pages by hand, enabling org preferences, configuring SLA and entitlement milestone tracking, cloning profiles, setting field-level security, packaging permission sets, and building record pages.

She directs an AI coding agent to set up new connections. The agent reads the execution plan and enables the Individual Application Milestone Enablement preference. It then configures simplified SLA tracking, clones the New Connection Manager profile, sets field-level security, packages, permission sets, and builds the Individual Application page, pausing for admin confirmation at critical steps.

What normally takes hours of tedious manual clicks becomes one guided conversation, leaving the org with a fully configured Individual Application setup, and an automated verification summary.

- **[New Connections Requirements](https://help.salesforce.com/s/articleView?id=ind.energy_new_connections_requirements.htm&release=264.0.0&type=5)**  
    Before you set up new connections with AI tools, confirm that your org has the required licenses, permissions, and a supported edition. You also need admin credentials, the Salesforce CLI, and an AI coding agent such as Claude Code or Agentforce Vibes to run the eu-new-connection-setup recipe.
- **[New Connections Design Considerations](https://help.salesforce.com/s/articleView?id=ind.energy_new_connections_design_considerations.htm&release=264.0.0&type=5)**  
    Keep these design considerations in mind when you set up new connections headlessly with AI tools.
- **[What the Agent Configures for New Connections](https://help.salesforce.com/s/articleView?id=ind.energy_new_connections_what_agent_configures.htm&release=264.0.0&type=5)**  
    Review each setup step that the agent runs, where it pauses for your confirmation, and what needs manual follow-up.
- **[Set Up New Connections with AI Tools](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_new_connections_ai_tools.htm&release=264.0.0&type=5)**  
    Use these steps to set up new connections with Claude or Agentforce Vibes and the Salesforce CLI.
- **[Manual Setup Tasks for New Connections](https://help.salesforce.com/s/articleView?id=ind.energy_manual_setup_tasks_new_connections.htm&release=264.0.0&type=5)**  
    After running the automated setup for new connections, complete these remaining manual tasks in Setup and the App Launcher to finalize your configuration.
- **[Validate the New Connections Setup in Salesforce UI](https://help.salesforce.com/s/articleView?id=ind.energy_verify_new_connections_setup.htm&release=264.0.0&type=5)**  
    Log in as a Salesforce admin and confirm the org preference, New Connection Manager profile, and SLA policy in Setup.