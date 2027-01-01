---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8b31dfd02e26c702efc60d272848a6fc025b89f6cd5f9d717b0efa5ae9f7523
title: Deactivate or Delete Data Q&A Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disable_data_qna_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disable_data_qna_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ccf1a4619123b718d79827da51a8b101f07d49c112f1ae8b1913d0e1bb8eec8
description: Control whether the Data 360 Data Q&A Agent is active and accessible in your org, or remove it entirely.
products:
  - Data 360
release: "264"
---
# Deactivate or Delete Data Q&A Agent

Control whether the Data 360 Data Q&A Agent is active and accessible in your org, or remove it entirely.

You can control the agent's availability in two ways:

- **Deactivate:** Temporarily stop your users from accessing the agent. Salesforce preserves the agent's configuration, prompt templates, and settings so you can reactivate them later. Deactivation is immediate.
- **Delete:** Permanently delete the agent from your org. You can't undo this action. Deleting the agent also deletes its configuration and any customizations made in Agentforce Builder. Salesforce doesn't delete semantic enrichments; it stores them separately so they remain available if you re-enable the feature.

## Deactivate the Agent

Deactivating the agent prevents users from accessing it while preserving all configuration.

1. From Setup, in the Quick Find box, enter Agentforce Agents, and select **Agentforce Agents**.
2. Find **Data 360 Data Q&A Agent** in the list and click its name to open it.
3. Click **Deactivate** in the top toolbar.
4. Confirm the deactivation when prompted.

The agent is no longer accessible to users, but its configuration is preserved. You can reactivate it at any time by opening the agent and clicking **Activate**.

## Delete the Agent

Deleting the agent permanently removes it from your org. This action cannot be undone.

1. From Setup, in the Quick Find box, enter Feature Manager, and disable Data 360 Data Q&A Agent. **Agentforce Agents**.

The agent is permanently removed from your org.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)

Warning Deleting the agent removes its configuration, including any custom modifications you made in Agentforce Builder. Semantic enrichments aren't deleted. There's no rollback or restore option after deletion. If you're unsure, deactivate the agent instead of deleting it.

## Data Q&A Indexing and Semantic Enrichments

Even if you deactivate or delete the agent, Data Q&A Indexing and Semantic Enrichments continues to run every 2 hours (when metadata changes are detected) and consumes Flex Credits. To disable indexing, navigate to **Feature Manager** and disable Data Q&A Indexing and Semantic Enrichments.