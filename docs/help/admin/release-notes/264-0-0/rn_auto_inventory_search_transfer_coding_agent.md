---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 743d4a250e1c722da827c62b3b687f28067e696e3b1a93791942a585a1619c52
title: Set Up Inventory Search and Transfer with a Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_inventory_search_transfer_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_inventory_search_transfer_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f908c22dfc8adebb74525f4e537aec2dae687b3f02a5066b94cf6400002778b
description: Give inventory managers a way to find stock across locations without a multi-page Setup path. The assistant enables the search features, clones and activates the DPE, and places the search component. If related add-ons are licensed in the org, you can also ask for inventory count, replenishment, allocation, or batch tracking.
products:
  - Cross Cloud
release: "264"
---
# Set Up Inventory Search and Transfer with a Coding Agent

Give inventory managers a way to find stock across locations without a multi-page Setup path. The assistant enables the search features, clones and activates the DPE, and places the search component. If related add-ons are licensed in the org, you can also ask for inventory count, replenishment, allocation, or batch tracking.

**Where:** This change applies to Agentforce Automotive and Agentforce Manufacturing. The skill runs from an AI coding assistant, such as Claude Code or Agentforce Vibes, that connects to your org through the Salesforce Hosted MCP Server. For Salesforce Hosted MCP Server usage, see [http://sfdc.co/usage\_headless](http://sfdc.co/usage_headless).

**Who:** Salesforce admins with the Customize Application permission who set up inventory management for an organization. The assistant assigns the permission sets for inventory management features such as inventory search and transfer, and inventory count.

**Why:**

Inventory search and transfer is the starting setup: enable the right features, assign permissions, clone and activate a DPE, and place a search component so inventory managers can search across locations.

- Enable criteria-based search, data pipelines, and inventory search and transfer, and assign the permission sets.
- Create and activate the product inventory search configuration, then clone and activate the data pipeline, with the required field permissions handled for you.
- Place the search component on a Lightning page so inventory managers can search across locations.

If inventory count, replenishment, allocation, or batch tracking add-ons are licensed in the org, you can ask the assistant to add those capabilities in the same conversation. Unusable quantity setup isn't part of this skill.

**How:** From an AI coding assistant connected to your org through the Salesforce Hosted MCP Server, describe your goal. For example: “Inventory managers need to manage stock across warehouses. Where do I start?” The assistant recognizes your org and recommends inventory search and transfer, lists the work, and completes each part. After setup, load data and complete a transfer to confirm that quantities update at both locations.