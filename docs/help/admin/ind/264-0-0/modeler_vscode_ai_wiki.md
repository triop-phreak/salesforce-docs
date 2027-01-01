---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c39cd9cd721c2e2ca73dd91f5537812ee14ac8a80e3ab2f4af5c032138568c45
title: Accelerate Mobile App Customizations with AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ai_wiki.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ai_wiki.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 319391d0b594a62d5dc506f361bd5b43312e9a8b490c29b1d150e218c6b76aa1
description: The ai-wiki/ directory gives you contextual guidance right inside your workspace. It speeds up customization, troubleshoots issues, and builds Consumer Goods Cloud mobile app features faster. When you install or update the Modeler Salesforce CLI plugin, the system automatically distributes and manages ai-wiki/ across your workspaces.
products:
  - Consumer Goods
release: "264"
---
# Accelerate Mobile App Customizations with AI

The ai-wiki/ directory gives you contextual guidance right inside your workspace. It speeds up customization, troubleshoots issues, and builds Consumer Goods Cloud mobile app features faster. When you install or update the Modeler Salesforce CLI plugin, the system automatically distributes and manages ai-wiki/ across your workspaces.

### Required Editions

Make sure that all the required setup and tool installations listed in [Prerequisites](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_prerequisites.htm&language=en_US&type=5) are complete.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

Follow these steps to set up a new workspace:

1. Run `sf plugins install <plugin_name>` in your Terminal or command prompt to install the Modeler CLI plugin.
2. Run `sf modeler workspace create` to initialize a workspace. This creates the `ai-wiki/` folder, populates all documentation templates, and generates the `ai-tools.md` pointer file.
3. Navigate to your workspace root directory and confirm that `ai-wiki/` and `ai-tools.md` are present to verify the setup.

To update an existing workspace:

- Run `sf plugins update` in your Terminal or command prompt to update the Modeler CLI plugin.
- Run `sf modeler workspace upgrade` to refresh and sync the workspace. This command deletes the existing `ai-wiki/` folder, copies fresh templates from the updated plugin package, and overwrites `ai-tools.md`.

Review these configurations and lifecycle behaviors for the AI knowledge base distribution:

- The knowledge base uses a neutral `ai-wiki/` directory paired with a root-level `ai-tools.md` pointer file. This structure allows you to use any AI coding assistant, such as Claude Code, GitHub Copilot, or Cursor. Read the `README.md` file in the `ai-wiki/` folder for guidelines and best practices.
- Don't edit files inside `ai-wiki/` manually. Workspace upgrades delete and recopy `ai-wiki/` to guarantee consistency and remove obsolete articles, which overwrites local edits.