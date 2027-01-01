---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08dc989b883daa2b9f139abf3583b02d6ec355366eaf8e07c180bee07ce657b
title: "Use Case: Search and Filter Products with Agentforce"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_pcm_use_case_search_and_filter_products_with_ai_in_the_quoting_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_pcm_use_case_search_and_filter_products_with_ai_in_the_quoting_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23362e91493ad6159844a86467f36a8ad03055636462a0bcdfd8c9f62aef9953
description: Use AI-powered Product Selection in the Revenue Quote Management agent to search your catalog with natural language, filter results by customer criteria, ask clarifying questions about product attributes, and generate a shortlist of products to add to a quote.
products:
  - Revenue Cloud
release: "264"
---
# Use Case: Search and Filter Products with Agentforce

Use AI-powered Product Selection in the Revenue Quote Management agent to search your catalog with natural language, filter results by customer criteria, ask clarifying questions about product attributes, and generate a shortlist of products to add to a quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

As a sales representative preparing a quote for Cloud Kicks, use AI-powered Product Selection inside the Revenue Quote Management agent to search and filter products, validate details, and create a focused shortlist for quoting.

## Before You Begin

- Make sure the Revenue Quote Management agent template is available in your org.
- Confirm that you have Product Catalog Management Designer permission and agentforce permissions. See [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5&language=en_US) and Product Catalog Management Designer permissions.
- Ensure that product data exists in the catalog.
- For best results, enable [indexing](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&type=5&language=en_US) and [semantic search](https://help.salesforce.com/s/articleView?id=ind.product_catalog_semantic_search.htm&type=5&language=en_US).

## Goals

- Quickly find relevant products using natural language search.
- Filter products by customer-specific criteria.
- Ask clarifying questions to validate details.
- Create a concise shortlist for quoting.

## Search Products

In the Revenue Quote Management agent panel, enter a natural language query such as:

- “Find laptops with 16 GB RAM.”
- “Show me waterproof running shoes.”

Review the returned product names and descriptions, then select the most relevant matches to continue.

## Get Product Details

Narrow results with follow-up queries, such as:

- “Only show waterproof models.”
- “Exclude red color options.”

Review refined attributes such as memory size, price, color, and warranty.

## Ask Follow-Up Questions

Use natural language to validate product specifics before quoting:

- “What warranty is included with this laptop?”
- “Do these shoes come in size 10?”

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important AI answers are based on product catalog data. They don’t provide legal, commercial, or policy advice.

## Share the Shortlist

Summarize the top product candidates for quoting and use them to build a new quote or update an existing one.