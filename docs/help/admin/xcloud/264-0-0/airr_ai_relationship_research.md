---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6668440ac076f8653f311dc908d948c3b2283648bbe4ed13586d516d830dc9a1
title: AI Relationship Research
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/airr_ai_relationship_research.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.airr_ai_relationship_research.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fd97d45e1a96c217c2d6d78b9715bf32adcc566743d4547910237195baed687
description: AI Relationship Research is an AI-powered feature that automatically discovers, analyzes, and presents relationship intelligence about the people and organizations connected to your Salesforce records.
products:
  - Cross Cloud
release: "264"
---
# AI Relationship Research

AI Relationship Research is an AI-powered feature that automatically discovers, analyzes, and presents relationship intelligence about the people and organizations connected to your Salesforce records.

AI Relationship Research scans multiple data sources such as your CRM records, public web content, and Data 360 simultaneously and provides the top-ranked connections directly within your workflow, so you can act on them without leaving Salesforce.

AI Relationship Research has two main parts:

- Research service: Uses generative AI to find and analyze relationships connected to your Account, Contact, Lead, and Opportunity records, drawing on your CRM data, public web content, and Data 360 objects and documents.
- Relationship graph component: A Lightning web component that displays those relationships as an interactive graph visualization, with relationship analysis, strength indicators, and source citations for each connection.

When you open an Account, Opportunity, Contact, or Lead record, click **Start Research** in the AI Relationship Research component to start research. AI Relationship Research searches across your configured data sources and generates a relationship graph showing the top eight people and organizations connected to your record. Each connection includes a plain-language description of the relationship, evidence links to the source data, and options to act directly, such as confirming a suggested record match, creating a new Salesforce record from a discovered entity, or continuing the conversation in Agentforce.

AI Relationship Research is highly configurable. Admins can tailor the feature to the specific needs of their organization by selecting which object types to research, which data sources to search across, and which relationship types to prioritize, such as company leadership, prior employers, educational affiliations, non-profit associations, or investors.

- **[Key Benefits of AI Relationship Research](https://help.salesforce.com/s/articleView?id=xcloud.airr_key_benefits.htm&release=264.0.0&type=5)**  
    AI Relationship Research surfaces hidden connections, replaces manual research, and enables you to act on relationship insights without leaving Salesforce.
- **[Target Audience](https://help.salesforce.com/s/articleView?id=xcloud.airr_target_audience.htm&release=264.0.0&type=5)**  
    AI Relationship Research is designed for anyone who needs to better understand the people and organizations connected to a Salesforce record and act on those connections.
- **[How AI Relationship Research Works](https://help.salesforce.com/s/articleView?id=xcloud.airr_how_it_works.htm&release=264.0.0&type=5)**  
    AI Relationship Research uses generative AI and large language models to search across multiple data sources simultaneously and generate an interactive relationship graph.
- **[AI Relationship Research Relationship Graph](https://help.salesforce.com/s/articleView?id=xcloud.airr_relationship_graph.htm&release=264.0.0&type=5)**  
    The relationship graph is the primary way you interact with AI Relationship Research, displaying up to eight related people and organizations as nodes around your target record.