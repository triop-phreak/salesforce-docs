---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cd7fd4714042745d9e4537fd6e7c97e0432a71f8a465967d4b746d01f593118
title: Clean Energy Program Management Console Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_clean_energy_pmc_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_clean_energy_pmc_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea2a7c17302906f0312c04ad9fa5570fc946950534dcf3e7cb409a7625e51791
description: Before you set up a clean energy program management console with AI tools, confirm that your org has the required licenses and a supported edition. You also need admin credentials, the Salesforce CLI with permission to authenticate it to your org, and an AI coding agent such as Claude Code or Agentforce Vibes to run the setup recipe.
products:
  - Energy and Utilities
release: "264"
---
# Clean Energy Program Management Console Requirements

Before you set up a clean energy program management console with AI tools, confirm that your org has the required licenses and a supported edition. You also need admin credentials, the Salesforce CLI with permission to authenticate it to your org, and an AI coding agent such as Claude Code or Agentforce Vibes to run the setup recipe.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Performance</strong> Editions</td></tr></tbody></table>

**Prerequisites**

- [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html) for the Salesforce Hosted MCP Servers.
- Activate the [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Access to a Salesforce Energy & Utilities org with all necessary licenses.
- Login URL and admin credentials for the target org.
- Access to an AI agent tool configured to run the setup skill (for example, Claude Code or Agentforce Vibes running the setup skill that executes the **_deploy-pmc-clean-energy-end-to-end_** Setup Operation Recipe (SOR) files).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.
- Salesforce CLI
- Permissions to authenticate the CLI tool against the target org.

## Suggested Technology and Experience

The source demonstrates an interactive AI agent skill run from a command-line coding tool, such as Claude Code or Agentforce Vibes, that executes a `deploy-pmc-clean-energy-end-to-end` setup recipe through a Model Context Protocol (MCP) server and uses the Salesforce CLI to authenticate to the org. When a headless metadata call isn't available, the workflow falls back to the Salesforce CLI. See Agentic Tips for the fallback prompt.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| Coding agent (Claude Code or Agentforce Vibes) | Reads org state and executes the setup steps | Yes | Yes |
| Headless 360 MCP server | Exposes the headless setup/metadata routes the agent calls | Yes | Yes |
| Headless metadata skill (SOR steps that call the `/headless/metadata` route) | Applies setup metadata during the workflow | Yes | Yes |
| Clean Energy Program Management Console recipe (`deploy-pmc-clean-energy-end-to-end`) | Drives the clean energy program management console setup path | Yes | Yes |
| Salesforce CLI (`sf`) | Fallback to deploy metadata when a headless route is unavailable | Yes | Conditional (fallback) |

## Agentic Tips

- **Recommended initiating prompt:** `Set up PMC Clean Energy Program for Internal utility administrators on following org: [Your-Org-Alias] using project-codey mcp`
- **Interaction pattern:** The agent first runs a read-only baseline check, analyzes the org, and proposes the required settings. It narrates each step live with the actual API responses, so you can see what it's doing.
- **Approvals:** The agent pauses at critical points and asks you to confirm (type `Yes`). Confirmation points in the tested path include locating the recipe and proceeding (Phase 0), enabling preferences and other irreversible steps such as user creation and metadata deployment (Phase 1), and creating the Program Manager user (Phase 2).
- **Context to provide:** The target org alias or URL. For Program Manager user creation, provide the username, email, last name, and alias when prompted. Authenticate through the browser sign-in that `sfdx org login web` opens; never paste credentials into a prompt.
- **Verify:** On completion, the agent prints a color-coded final status table and lists the manual tasks to finish in the UI.