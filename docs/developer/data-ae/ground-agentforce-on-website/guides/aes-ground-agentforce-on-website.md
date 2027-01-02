---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14679b49bf1a2c26030be8f9d38c072c2442a736352a91e5f526e37c599c5058
title: Ground Agentforce on Your Own Website
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/ground-agentforce-on-website/guides/aes-ground-agentforce-on-website.md
canonical_url: https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-ground-agentforce-on-website.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbe0640c028948230f9dd33ff19baee4446bb5018f54cc9b6dfb7be8bd23cf6c
products:
  - Agentforce
---
# Ground Agentforce on Your Own Website

Ground Agentforce on your own website to provide users with reliable, scoped responses. With Data 360's Web Content connectors, you can ingest content from your organization's marketing, ecommerce, documentation, or other website. Offer your users an agentic experience in Salesforce or on any other site.

Learn the entire process for grounding Agentforce on your website, from content ingestion strategy to building a prompt with Data 360 and Agentforce. This workflow can vary, depending on which website you use as a content source. Throughout this guide, examples show steps applied in practice.

## Why Ground Agentforce on Your Website?

Deploying an AI agent that’s grounded on your own website provides users with accurate, relevant responses.

- Grounding Agentforce on your own website provides users with up-to-date scoped responses, based on your organization's trusted information sources.
- Keeping users on your site discourages them from searching elsewhere for answers about your products or services.
- Improve user trust by generating inline citations that link directly to sources on your website.
- With this approach, you employ your existing content investments and maximize their value, helping you reduce overall operational and maintenance costs.

## Required Editions

Available in: All Editions supported by Data 360, excluding [Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_overview.htm&type=5). See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## User Permissions Needed

**note:** Make sure that you have the Data Cloud Provisioning license.

| Task                                      | User Permissions                         |
| ----------------------------------------- | ---------------------------------------- |
| To create a Web Content connection        | System Admin or Data 360 Architect       |
| To create a UDLO and UDMO                 | Data 360 Architect                       |
| To create a search index                  | Data 360 Architect                       |
| To create a retriever (Agentforce Studio) | Data 360 Architect and Data Space access |

## Next Steps

- [Step 1: Strategize Website Ingestion](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-strategize.md): Plan your website ingestion, select a Web Content connector, and define filtering for the content you want to ground on.
- [Step 2: Set Up a Web Content Connector and Verify Content Ingestion](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-set-up-web-content-connector.md): Create the connector, apply your filtering decisions, and confirm that the content ingests into Data 360.
- [Step 3: Create Search Index and Retriever](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-create-search-index-and-retriever.md): Create the search index and retriever that your agent will use over the ingested website content.
- [Step 4: Build and Test a Prompt in Prompt Builder](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-create-prompt.md): Build and test the Flex prompt that connects the user’s question to retrieved website content.
- [Step 5: Implement the Prompt Template in Your Agent](https://developer.salesforce.com/docs/ai/ground-agentforce-on-website/guide/aes-implement-prompt-template-in-agent.md): Create an action from the prompt template, create a subagent, and assign them to your agent.
