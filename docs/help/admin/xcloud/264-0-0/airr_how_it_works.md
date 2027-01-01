---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08f12728035740c3b16028d43fd2289c81af50c75f5967467d601564c9a0ac2d
title: How AI Relationship Research Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4290019bc06b314a411e95873976deca70013b2b077451bc6b12a1264833f585
description: AI Relationship Research uses generative AI and large language models to search across multiple data sources simultaneously and generate an interactive relationship graph.
products:
  - Cross Cloud
release: "264"
---
# How AI Relationship Research Works

AI Relationship Research uses generative AI and large language models to search across multiple data sources simultaneously and generate an interactive relationship graph.

AI Relationship Research uses generative AI and large language models (LLMs) to search across multiple data sources simultaneously: public web content, your Salesforce CRM records, and optionally, Data 360 objects. The results appear as an interactive relationship graph centered on the record you are researching.

When AI Relationship Research identifies a related person or organization, you can take action directly from the component:

- Select a node to view details about the person or organization and open or create a matching Salesforce record.
- Select an edge to view the nature of the connection between the node and your research target, its strength, and the source evidence.
- Confirm a suggested match between a discovered person or organization and an existing CRM record.
- Create a new contact, account, opportunity, or lead record from a person or organization discovered in external sources.
- Click **Ask** to pass the relationship graph context to Agentforce and ask follow-up questions.

You can generate or refresh relationship insights for a record at any time by selecting the refresh button in the AI Relationship Research component. Insight generation runs in the background. You receive an in-app notification when results are ready.