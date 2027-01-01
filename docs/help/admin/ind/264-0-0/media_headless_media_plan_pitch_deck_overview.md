---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98c2a61fb7e4b362b8065b4c55b8d803d59bb7123e78ad09ce3443eb636662e6
title: Create a Media Plan and Pitch Deck with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_pitch_deck_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a709ca3dec45727c0bdb500c8f140e3cf8853246a99072661bb11d533b5a98fd
description: Build and validate a complete media plan, and generate a pitch deck, in one conversation with an AI tool, instead of creating the plan manually. Working in an AI agent, such as Claude Code or Agentforce Vibes, you prompt the tool to create a media plan, add digital line items, and apply per-line audience targeting. You then validate the plan against your budget and flight dates before generating a pitch deck that reflects the finalized products and pricing. The workflow analyzes your campaign parameters, detects targeting conflicts and asks you how to resolve them. It then returns the media plan, the pitch deck, and a run summary in one guided flow. You spend less time on manual setup so you can focus on your customers.
products:
  - Media
release: "264"
---
# Create a Media Plan and Pitch Deck with AI Tools

Build and validate a complete media plan, and generate a pitch deck, in one conversation with an AI tool, instead of creating the plan manually. Working in an AI agent, such as Claude Code or Agentforce Vibes, you prompt the tool to create a media plan, add digital line items, and apply per-line audience targeting. You then validate the plan against your budget and flight dates before generating a pitch deck that reflects the finalized products and pricing. The workflow analyzes your campaign parameters, detects targeting conflicts and asks you how to resolve them. It then returns the media plan, the pitch deck, and a run summary in one guided flow. You spend less time on manual setup so you can focus on your customers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

## Scenario

Sarah, a media planner at Gotham Media, has a request from the account team for Acme Sportswear. The brand wants a $250,000 summer campaign built from digital display and digital video placements, with different targeting on each line. The pitch is due to the client the next morning. Sarah wants a validated media plan and a client-ready pitch deck without building each record by hand.

Building media plans by hand was slow and error-prone. Sarah previously created plan records, attached price books, set line-item targeting, and rebuilt figures in a separate pitch deck. Critical issues—such as budget overruns, mistyped flight dates, or locked targeting conflicts—were easy to miss. These mistakes often surfaced after reaching the client, leading to late-night rework before deadlines.

Sarah provides the AI tool with a single prompt containing full context. The prompt includes the opportunity, budget, flight dates, digital display, and digital video products. It also has the targeting parameters, the quantity for each product, and pitch deck specifications. The tool validates database records, assigns the standard price book, and adds media plan line items with targeted rules. The tool then verifies budget and date constraints before generating the final pitch deck. When a targeting rule conflict occurs on the digital display line, the tool immediately flags the issue and provides resolution options. It helps Sarah to resolve the conflict in seconds and continue the execution, so Sarah can deliver a validated plan and deck the same day.

- **[Requirements for Creating a Media Plan and Pitch Deck with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_requirements.htm&release=264.0.0&type=5)**  
    Before creating a media plan and a pitch deck, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.
- **[Design Considerations for Creating a Media Plan and Pitch Deck](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_design_cons.htm&release=264.0.0&type=5)**  
    Learn the essential scope guidelines and guardrails for AI-assisted media plan creation and pitch deck generation.
- **[Create a Media Plan and Generate a Pitch Deck by Using AI](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_set_up_with_ai.htm&release=264.0.0&type=5)**  
    Configure media plans, apply per-line targeting, and generate customer-ready pitch decks by using AI prompt workflows. Validate budget, flight dates, and line item count before building your presentation.