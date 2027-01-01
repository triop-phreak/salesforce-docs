---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 087e964f573b55fe146aa028f5b60d6a6ac0d0f43f2eb28b448cc2a4b2f4f1fa
title: Requirements for Creating a Media Plan and Pitch Deck with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_pitch_deck_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c585a1433db8bead25d39700f2589f6dcef46a9431027c12d24d447c43587312
description: Before creating a media plan and a pitch deck, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.
products:
  - Media
release: "264"
---
# Requirements for Creating a Media Plan and Pitch Deck with AI Tools

Before creating a media plan and a pitch deck, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

Before you begin, make sure that you have:

- Set up your org for the Salesforce Hosted MCP Servers. For information, see [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).
- Activated the Headless 360 MCP Server. For more information, see [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- Connected your coding agents. For more information, see [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    For Claude Code, install the Salesforce Development plugin, which provides Salesforce-specific skills and org context through hosted MCP servers.
- Set up the Media Cloud org, and configured:
    - An opportunity for the media plan. You can also let the tool create one (you provide the account, opportunity name, stage, and close date), or, if your org uses request for proposals (RFP), use the opportunity linked to an RFP.
    - Digital products, each with an active price book entry in the standard price book and a one-time product selling model. Bundles are supported. Targeting categories are needed only if you apply targeting.
    - Set a default rate type on each digital product or on its product classification, so line items get a rate type when the planner doesn't specify one.
- Collected your org URL, and a user account with the listed Media Cloud permissions. The AI tool runs as this user and respects their permissions and sharing settings.
- Enabled Agentforce for Media Cloud.
- Installed Salesforce CLI.
- Turned on server-side document generation.
- Configured at least one active document template of type PowerPoint or Word for the pitch deck.

Make sure that you’ve these permission set licenses (PSL) assigned:

- Media Cloud Runtime (Media Cloud - Advanced assigns this PSL to the user)
- Access Agentforce For Media Cloud (Agentforce For Media Add On assigns this PSL to the user)
- Request for Proposal (Optional - Request For Proposal Add On assigns this PSL to the user )

## Suggested Technology and Experience

A media planner works in a compatible AI tool, such as Claude Code or Agentforce Vibes, that connects to your org through the Headless 360 MCP server. The tool finds the media plan recipe, asks for any details it needs, and calls Media Cloud APIs as the connected user. The tested workflow uses Claude Code.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| AI tool (For example, Claude Code or Agentforce Vibes) | Runs the recipe steps for you, asks for missing details, and confirms before it saves | Yes | Yes |
| Headless 360 MCP Server | Serves the media plan recipes and the Salesforce APIs that the AI tool calls | Yes | Yes |
| Media plan recipe (`media-plan-lifecycle-create-validate-pitchdeck`) | Defines the steps for creating, validating, and generating media plan and pitch deck | Yes | Yes |

## Agentic Tips

Keep these tips in mind when you work with the agent:

- **Prompts**: Use one of these ways to prompt the tool:
    - Step by step: Start with a short prompt, such as "create a media plan, add line items with targeting, and generate the pitch deck." The tool locates the matching procedure and then asks you for the details it needs.
    - All: Provide the full context in your first prompt. The tool validates it and runs the workflow directly, skipping the back-and-forth.
- **Checkpoints**:
    
    Targeting conflict: The tool explains the conflict and asks whether to keep the product's include/exclude setting or drop that segment.
    
    Over budget: Validation reports the total and the percentage of the budget. The tool offers to update the budget or line items (through the update workflow) and validates again.
- **Context to provide**: Be ready to answer the agent's scoping questions:
    
    - The name of the target opportunity
    - Name of the media plan
    - The total allocated budget amount
    - The start and end dates (from and to) for the campaign
    - The products, quantity, or line items to add
    - The digital products to add, and a quantity for each (required)
    - Whether to use an existing opportunity, create one, or use an RFP's opportunity
    - The same targeting for every line item (default), different targeting per line item, or no targeting. You can select multiple values for each line item
    - For each targeting segment, whether to include or exclude the values
    - Document type: Specify PowerPoint or Word
    - (Optional) A rate type per product, if you don't want the default
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Don't paste the credentials into a prompt.
- **Output**: Confirm that the media plan exists with the expected line items, and verify that targeting and pricing are attached to each line. Then confirm that the validated total matches expectations. The tool generates the pitch deck in the background. When it's ready, it appears in the opportunity's Files (Notes& Attachments) related list. Use the generation status link to check progress.