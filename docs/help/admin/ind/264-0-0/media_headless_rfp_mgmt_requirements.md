---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05962b4df988027b6ccb461123bf3a38b9f0d9d61a70c366afc359fb9c4bc5e1
title: Requirements for Managing Request for Proposals with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_rfp_mgmt_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abe560a5e84fc737bd1cecf7b86384256d3498fad411fdcf27107f9e99cf018a
description: Before setting up and using the feature, provision your Media Cloud org with the required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.
products:
  - Media
release: "264"
---
# Requirements for Managing Request for Proposals with AI Tools

Before setting up and using the feature, provision your Media Cloud org with the required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, make sure that you have:

- Set up your org for the Salesforce Hosted MCP Servers. For information, see [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).
- Activated the [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Provisioned the Media Cloud org, and the RFP management feature is available.
- Collected the URL and admin credentials for the target org.
- Configured Claude Code or Agentforce Vibes to run the rfp-management Setup Operation Recipe (SOR) files).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.
- Make sure that Salesforce CLI is available.

Make sure that you have these permissions and permission sets turned on:

- Media Cloud Designer
- Media Cloud Base
- Media Cloud Runtime

## Suggested Technology and Experience

To run this setup, an admin directs an AI coding agent, such as Claude Code or Agentforce Vibes, that calls headless Salesforce setup APIs. The tested workflow uses Claude Code or Agentforce Vibes as the agent. When a headless metadata call isn't available, the workflow falls back to the Salesforce CLI.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| Coding agent (Claude Code or Agentforce Vibes) | Reads org state and runs the setup steps | Yes | Yes |
| Headless Model Context Protocol (MCP) server | Exposes the headless setup and metadata routes that the agent calls | Yes | Yes |
| Headless metadata skill (SOR steps that call the `/headless/metadata` route) | Applies setup metadata during the workflow | Yes | Yes |
| RFP Management recipe (`rfp-management`) | Drives the RFP management setup path | Yes | Yes |
| Salesforce CLI (`sf`) | Fall back to deploy metadata when a headless route is unavailable | Yes | Conditional (fallback) |

## Agentic Tips

Keep these tips in mind when you work with the tool:

- **Interaction pattern:** The tool first asks the scoping questions and summarizes what it understood. It then analyzes the org's current state and presents its findings and an execution plan. The tool then makes each change only after you approve it, and finally supports your verification in the UI.
- **Approvals:** The tool confirms your intent before analysis and presents an execution plan for your confirmation before making changes. During execution, it asks "OK to proceed?" before each individual change (adding fields, editing the Extraction Prompt Template, updating page layouts) and asks again before pushing all changes into the org. The tool makes updates only after you approve them.
- **Context to provide:** Be ready to answer the tool's scoping questions:
    - Which sections or attributes to add to the RFP Summary (for example, Target Audiences, Channels, Measurement)
    - The extraction instruction for each attribute: how to synthesize it from the source RFP files
    - (Optional) Whether to activate RFP intake by email by using Email-to-Case
    - (Optional) Whether the system automatically creates an opportunity for a new RFP after the initial synthesis, and how RFP summary data maps to it
- **Credentials:** Never paste credentials into a prompt.