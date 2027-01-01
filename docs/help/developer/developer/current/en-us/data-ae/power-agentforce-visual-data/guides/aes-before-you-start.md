---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d783243fa3924aa9c76edef5c4f87cc464a480f191c6cdde914c5538a0605089
title: Before You Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/power-agentforce-visual-data/guides/aes-before-you-start.md
canonical_url: https://developer.salesforce.com/docs/ai/power-agentforce-visual-data/guide/aes-before-you-start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2215e079712eeb4d884ad70f87f8930270c98cf3c8a60d43a72af090058b9ab0
products:
  - Agentforce
---
# Before You Start

Before you can ground Agentforce in visual data, activate several Salesforce platforms. These platforms provide product catalog management, AI capabilities, and agent functionality. These essential building blocks help create personalized, data-driven agent conversations. Complete these steps to prepare your org for the implementation.

## Enable Data 360

Data 360 powers the indexing and retrieval infrastructure that transforms your visual content into searchable, structured data for your agent. Verify and enable it for your Salesforce org.

1. Go to **Data Cloud Setup**.
2. If you see a **Get Started** button, click it and wait for the process to finish. This can take up to ten minutes.

## Turn On Einstein

Einstein powers the AI capabilities that enable Agentforce to understand, reason, and respond intelligently to customer questions. By turning on Einstein, you activate the foundational AI services that support semantic search, natural language understanding, and intelligent recommendations to ground your agent in complex visual data.

1. Go to **Setup**.
2. In the quick find box, find and select **Einstein Setup**.
3. Click **Turn On Einstein**.

## Turn On Agentforce

Agentforce is Salesforce's enterprise agentic AI platform that helps you build, deploy, and manage autonomous AI agents at scale. When you turn on Agentforce, you enable your org to create agents.

1. Go to **Setup**.
2. In the quick find box, find and select **Agentforce Agents**.
3. Turn on **Agentforce**.

**note:** Refresh the page if you don't see your Agentforce agents.

## Next Steps

- [Step 1: Strategize Your Visual Data Upload](https://developer.salesforce.com/docs/ai/power-agentforce-visual-data/guide/aes-strategize-visual-data.md): Plan the types, structure, and location of the visual data you will ingest.
