---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06f2931228eba43173a183385028faa295ee2a361fe1445ff0da10bc37c92ff5
title: Create a Media Plan and Generate a Pitch Deck by Using AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_pitch_deck_set_up_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_set_up_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fc1fb0c4e7e264d28ce2aa233dc72a7c68f1476360112dc2ec47de498c581fd
description: Configure media plans, apply per-line targeting, and generate customer-ready pitch decks by using AI prompt workflows. Validate budget, flight dates, and line item count before building your presentation.
products:
  - Media
release: "264"
---
# Create a Media Plan and Generate a Pitch Deck by Using AI

Configure media plans, apply per-line targeting, and generate customer-ready pitch decks by using AI prompt workflows. Validate budget, flight dates, and line item count before building your presentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Addon and Request For Proposal Add On.</td></tr></tbody></table>

Before you begin, confirm that a compatible AI agent, such as Claude or Agentforce Vibes, and Salesforce CLI are installed. Then, verify that the agent is connected to your org as a user with the permissions in [Requirements for Creating a Media Plan and Pitch Deck with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_pitch_deck_requirements.htm&release=264.0.0&type=5 "Before creating a media plan and a pitch deck, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.").

1. Start the workflow. In natural language, describe what you want to do.
    
    For example, enter Create a media plan, add line items with targeting, and generate the pitch deck. You can include all the details in your first prompt, or you can answer the tool's questions as it asks them. See Agentic Tips.
2. Provide the required details.
    
    If you didn't include them in your first prompt, the tool asks for these details:
    
    1. Products and a quantity for each
    2. Opportunity: existing, new, or the opportunity associated with a request for proposal
    3. Plan name
    4. Flight dates (from and to)
    5. Budget
    6. Targeting strategy (the same across all line items, or different for each line item or product)
    7. Include or exclude for each targeting segment
    8. Pitch deck template (if more than one exists)
    9. Document type for the pitch deck: PowerPoint or Word
3. Wait for the tool to validate your input.
    
    The tool analyzes your input and checks it against your org. It confirms that the opportunity, products, and targeting criteria exist.
    
    If you don't specify a rate type, the tool uses the product's default rate type or the default from its product classification. When you specify a rate type, make sure that it matches one of your org's rate types. Otherwise, the tool lists the valid values and prompts you to select one. Set a default rate type on the product or its classification to make sure that line items price correctly.
    
    Before it creates anything, the tool shows the rate type for each line item and where it comes from: your choice, the product default, or the classification default.
4. Create the media plan.
    
    The tool creates the base media plan and assigns the standard price book. If your org prices line items in the background, the tool waits for the pricing to finish.
5. Add digital line items.
    
    The tool adds each requested product to the media plan as a line item.
6. Apply targeting to each line item.
    
    The tool applies your targeting criteria to each line item. It also checks for conflicts with any predefined or embedded targeting. It explains the conflict and asks whether to keep the product's include or exclude setting or drop that segment.
7. Validate the plan.
    
    The tool checks that the plan has the expected number of line items and compares the total price with your budget. The tool also shows the percentage allocated and checks the flight dates against your request. If a check fails, the tool can update the plan or line items for you and then validate again.
8. Generate the pitch deck.
    
    If more than one template of the selected type exists, the tool asks you to select. If only one exists, the tool uses it. If none exists, the tool asks you to select the other document type. The tool generates the deck in the background.
9. Review the results.
    
    When the workflow finishes, the tool gives you a link to the media plan. It also gives you the pitch deck generation status and the Files list of the opportunity, where the deck appears when it's ready. It also gives you a summary of the steps it ran, the products it added, and the targeting it applied. Open the links to check the plan and deck before you share them.