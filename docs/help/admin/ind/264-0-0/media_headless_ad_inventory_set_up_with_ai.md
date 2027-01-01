---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15dc57b065b3e51f3d836d4842c87ce20845e9d84396575573e40eec02892323
title: Set Up Inventory Data Building with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_ad_inventory_set_up_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_inventory_set_up_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d3560fc2ffa81ca3b7fd837a786bd6298361346b2cc4927922426e008330e25
description: Use these steps to set up advertising inventory data with Claude or Agentforce Vibes and the Salesforce CLI.
products:
  - Media
release: "264"
---
# Set Up Inventory Data Building with AI Tools

Use these steps to set up advertising inventory data with Claude or Agentforce Vibes and the Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, confirm that Claude or Agentforce Vibes and Salesforce CLI are installed. Then, verify that the agent is connected to your org as an authenticated admin. See [Requirements](https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_inventory_requirements.htm&release=264.0.0&type=5 "Before setting up ad inventory data, provision your Media Cloud org with required features and permissions, and configure your ad products. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.").

1. Read the org state and confirm prerequisites.
    
    Let the agent read the org state for Media Cloud, Advertising Inventory Management, and permissions prerequisites before changing any configuration.
2. Answer the agent's scoping prompts to define your data requirements:
    
    - Operation Type: Specify whether to create or edit records.
    
    - Products and Media: Select a single product or all active products, and specify the media type.
    
    - Calendar and Logic: Set the date range, select maximum availability or a mix, and select random values or guardrails.
3. The agent analyzes the data in the org and presents its findings.
4. The agent walks through each issue, suggests remediation steps, and runs the selected ones (product-setup fixes only—no inventory records created here).
5. After confirming readiness, the agent creates or updates the ad inventory records.