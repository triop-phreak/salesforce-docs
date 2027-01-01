---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 404e81020f582a8a0912a87eb32a65256b7ef9298a6bd456075e481a860e371c
title: Leverage Data Graphs for Context-Aware AI Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e354118616be930bd7612ad939c2fa151726e9a985bf81d350633c9ffc0a899
description: Data graphs bridge the gap between raw data and AI agents. By aggregating disconnected engagement data such as browsing history, cart activity, and past conversations into a single structure, data graphs provide agents with the real-time context needed to personalize interactions.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Leverage Data Graphs for Context-Aware AI Agents

Data graphs bridge the gap between raw data and AI agents. By aggregating disconnected engagement data such as browsing history, cart activity, and past conversations into a single structure, data graphs provide agents with the real-time context needed to personalize interactions.

To know more about real-time data graphs, see [Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&language=en_US) and [Grounding with Data Graphs](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_data_graphs.htm&language=en_US).

## Integration Process

The data graph acts as a real-time context engine to capture context, query data, and enrich the profile.

1. The Web Connector SDK captures the user session and passes the `IndividualId` to the agent.
2. The agent uses the `IndividualId` to query the data graph in real time.
3. The data graph returns a structured behavioral profile to the agent's context variables.

## Implementation Example: Northern Trail Outfitters (NTO)

**Scenario:**

On NTO's site, a user opens the chat and enters "I need hiking boots for an upcoming trip." Without a data graph, the agent could provide only a generic list of hiking boots. Because NTO set up a data graph based on previous views, chats, and cart engagement, the agent knows that this customer recently did XYZ. The agent replies,

`Based on your interest in the Women's RidgeWalker Pro and the trail running shoes in your cart, I'd recommend the Women's FrostStep Thermal Boot (SKU: 9988776) for $130. It offers the same protection you were looking for, plus insulation for cold trail conditions.`

## Data Graph Structure and Output

Review the data graph's hierarchical structure and the JSON output that provides real-time context to the agent.

**Structure:**

The data graph organizes engagement data hierarchically under the `Individual` entity.

```
Individual
  ├── CatalogEngagement
  ├── CartEngagement
  └── AgentEngagement
```

**JSON Output:** This payload represents the data returned to the agent.

```
{
  "ssot__Id__c": "abc123",
  "CatalogEngagement__dlm": [
    {
      "catalog_id__c": "PROD001",
      "catalog_interactionName__c": "ViewCatalogObject",
      "eventType__c": "product-view"
    }
  ],
  "AgentEngagement__dlm": [
    {
      "agentEngagement_conversationId__c": "CONV001",
      "eventType__c": "agentEngagement",
      "ssot__ConversationEntry__dlm": [
        {
          "ssot__PayloadText__c": "I'm interested in Sales Cloud pricing"
        }
      ]
    }
  ]
}
```

#### See Also

- [_Salesforce Help:_ Build and Manage Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_build_and_manage_data_graphs.htm&language=en_US)