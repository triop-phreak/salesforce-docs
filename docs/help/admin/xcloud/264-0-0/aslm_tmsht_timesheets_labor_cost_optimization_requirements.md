---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c14bca88224d8d5975dde11088b1266bdb064151262806924377b0421bdbe32
title: Timesheets and Labor Cost Optimization Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_timesheets_labor_cost_optimization_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_timesheets_labor_cost_optimization_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3005c908a7930c2f6e5aa11f4dd98f290e12a2235569cbfdfe5211b6dc9df32e
description: Before you set up timesheets and labor cost optimization with AI tools, confirm that your org has Field Service installed and the required licenses, features, and edition. You also need admin credentials, the Salesforce CLI, an AI coding agent, such as Claude Code or Agentforce Vibes, and at least one technician user and one admin user.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Timesheets and Labor Cost Optimization Requirements

Before you set up timesheets and labor cost optimization with AI tools, confirm that your org has Field Service installed and the required licenses, features, and edition. You also need admin credentials, the Salesforce CLI, an AI coding agent, such as Claude Code or Agentforce Vibes, and at least one technician user and one admin user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

Before you begin, see [AIforce documentation](https://help.salesforce.com/s/articleView?id=platform.aif_welcome.htm&language=en_US).

**Prerequisites**

- [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html) for the Salesforce Hosted MCP Servers.
- Activate the [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Access to a Salesforce Energy & Utilities org with all necessary licenses and Field Service installed.
- Login URL and admin credentials for the target org.
- Access to an AI agent tool configured to run the setup skill (for example, Claude Code or Agentforce Vibes running the setup skill that executes the Setup Operation Recipe (SOR) files).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.
- Salesforce CLI
- Permissions to authenticate the CLI tool against the target org.
- At least one technician user (Standard User profile)
- At least one Admin/Approver user (System Administrator profile)

**Products and features**

- Field Service
- Timesheets and Labor Cost Optimization
- Field Service mobile app

## Suggested Technology and Experience

An AI agent such as Claude Code or Agentforce Vibes runs this setup from a command-line interface. The agent connects to the org through a Model Context Protocol (MCP) server and uses the Salesforce CLI to authenticate to the org. The source doesn’t call out a required model or version. When a headless metadata call isn't available, the workflow falls back to the Salesforce CLI. See Agentic Tips for the fallback prompt.

The workflow relies on these components:

  
| Component | Purpose | Required? |
| --- | --- | --- |
| Coding agent (Claude Code or Agentforce Vibes) | Runs the multi-phase setup from a command line | Yes |
| Headless 360 MCP server | Exposes the headless setup/metadata routes the agent calls | Yes |
| Headless metadata skill (SOR steps that call the `/headless/metadata` route) | Applies setup metadata during the workflow | Yes |
| Timesheet recipe (`deploy-timesheets-end-to-end`) | Drives the timesheets and labor cost optimization setup path | Yes |
| Salesforce CLI | Authenticates the agent to the org (sfdx org login web) | Yes |

This solution is for a Salesforce admin (System Administrator) who is comfortable running commands in a terminal and validating configuration in Setup.

## Agentic Tips

- **Recommended prompt:** Start the setup with a setup time sheet end-to-end .
- **Approvals:** When the agent locates the recipe, it asks you to confirm, type Yes to proceed. During setup, the agent prompts you to choose how permissions are assigned (Permission Sets or Permission Set Groups), to provide the technician, supervisor, and admin user details, to confirm optional features (such as Mobile Crew Lead Time Management), and to set field values (such as the End Time Rounding Threshold in minutes).
- **Authentication:** The agent sometimes prompts you to authenticate the MCP server against your org. In a separate terminal window, run
    
    ```
    sfdx org login
    ```
    
    web to log in through your browser, then return to the agent terminal.
- **Context to provide:** The user details for the Time Logger (technician), Time Approver (supervisor), and admin; your permission-assignment preference; any optional features to turn on; and any field values to change. Never paste credentials into a prompt.
- **Interaction pattern:** The agent runs in three phases — assign permissions, turn on Labor Cost Optimization settings, then configure the Field Service mobile app — pausing for your input at each decision point. Afterward, verify the result in the Salesforce UI with the steps in [Validate the Timesheets and Labor Cost Optimization Setup in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_validate_timesheets_labor_cost_optimization_setup.htm&release=264.0.0&type=5 "Log in as a Salesforce admin and confirm the permission assignments, Labor Cost Optimization settings, and Field Service mobile app configuration in Setup.").
- **Model:** The source doesn't require a specific model. State a model only if testing shows that the workflow requires or performs best with one.