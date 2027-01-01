---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1636be85d0153c31c5291df308325f0b7c37a6fa134c0af119e37076719bbf13
title: "Step 1: Strategize Your Visual Data Upload"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/power-agentforce-visual-data/guides/aes-strategize-visual-data.md
canonical_url: https://developer.salesforce.com/docs/ai/power-agentforce-visual-data/guide/aes-strategize-visual-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10a47bb46902f34f63c41a1decd1d0cc48cf5a05d3224b246e2fa004ac830631
products:
  - Agentforce
---
# Step 1: Strategize Your Visual Data Upload

Before ingesting visual data into Data 360, plan your content strategy. A well-defined strategy gives your agent access to the right information without unnecessary content that can dilute search results or increase costs. In this step, identify which content types to ingest, how to organize your files, and what scope to define for your agent's knowledge base.

## Supported Content Types Examples

Data 360 can ingest visual content to ground your agent.

- PDFs containing diagrams, annotated instructions, and step-by-step visuals
- Product images used in Commerce or CMS contexts
- Configuration or architecture diagrams

## Content Considerations

As you plan your content ingestion, keep these key considerations in mind to optimize your agent's performance and accuracy.

- Content scope: Don't upload all of your content to Data 360. Instead, define first what the agent should know. A focused knowledge base produces more accurate, relevant responses.
- Content organization: Organize files by topic or use case. For example, keep separate libraries for separate product categories, like Bathroom, Deck, and Kitchen.
- Name files clearly: Names carry through to chunk metadata.
- Make sure that diagrams are embedded in PDFs, and aren't dynamically rendered.

## Next Step

- [Step 2: Configure Data 360 and Intelligent Context](https://developer.salesforce.com/docs/ai/power-agentforce-visual-data/guide/aes-configure-data-360.md): Learn how to set up the context and data pipeline.
