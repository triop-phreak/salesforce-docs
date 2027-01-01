---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4be02f33f24ee4ea74aed53e5c3e4e19c0e7ff902ededf756c99f8b56566ce2a
title: Headless Marketing with Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_mcp_headless360.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_mcp_headless360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c2369f100006ae80b7674d6996c00b9e8b5c12c1c8bdab4d02d782f1468e0b5
description: Use the Headless 360 MCP Server (Beta) with an AI coding agent, such as Claude Code or Agentforce Vibes, to work in Marketing Intelligence without opening the app for every task. Ask questions about campaign performance, check pipeline health, find and apply campaign-name patterns, and use the Paid Media Optimization Agent (Beta) to review and pause ads.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Headless Marketing with Marketing Intelligence

Use the Headless 360 MCP Server (Beta) with an AI coding agent, such as Claude Code or Agentforce Vibes, to work in Marketing Intelligence without opening the app for every task. Ask questions about campaign performance, check pipeline health, find and apply campaign-name patterns, and use the Paid Media Optimization Agent (Beta) to review and pause ads.

The agent uses your existing Salesforce permissions and requests your approval before making changes.

## Supported Capabilities and Restrictions

With Headless Marketing, you can complete these workflows from a supported AI coding agent.

 
| Capability | Support |
| --- | --- |
| Data pipeline setup | Create data pipelines for Google Ads, Meta Ads, and TikTok Ads. Default semantic model mappings are applied automatically for API connectors. |
| Pipeline health monitoring | Identify expired credentials, API rate limits, upstream schema changes, and missing date ranges. Reauthorize connections and reprocess data after you approve the change. |
| Campaign performance analysis | Query harmonized marketing data using natural language. |
| Campaign naming patterns | Identify naming patterns, extract dimensions, and apply the pattern after you approve it. |
| Paid media optimization | Set or change cost-per-acquisition and return-on-ad-spend thresholds. Review and pause ads in Google Ads, Meta Ads, and LinkedIn Ads through the Paid Media Optimization Agent (Beta), with your approval. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

The agent doesn't predict pipeline failures. It reauthorizes connections and reprocesses data only after you approve the change. It doesn't rename campaigns in advertising platforms, create custom dashboards, or change advertising budgets or bids.

- **[Use Headless Marketing with Marketing Intelligence from an AI Coding Agent](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_use_ai_coding_agent.htm&release=264.0.0&type=5)**  
    Use natural-language requests in a supported AI coding agent to connect advertising accounts, manage data pipelines, find and apply campaign-name patterns, analyze performance, and pause ads in Marketing Intelligence. Review the results and approve changes when prompted.

#### See Also

- [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.html)
- [Connect Your Data to Marketing Intelligence with Data Pipelines](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_concept_pipeline.htm&release=264.0.0&type=5 "Data pipelines automate the collection, transformation, and organization of marketing data to prepare it for analysis in Marketing Intelligence in Marketing Cloud Next. By using a predefined API connector or TotalConnect, pipelines structure data with entities like data streams and transforms. This process ensures accuracy, consistency, and alignment with the Marketing Intelligence data model, delivering faster insights and more reliable campaign optimization.")
- [Third-Party API Connectors for Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_api_list.htm&release=264.0.0&type=5 "Marketing Intelligence provides third-party API connectors that help you bring data from ad networks, analytics tools, and social media platforms into a unified view. By connecting these sources, you can analyze performance across channels and see how fields are mapped.")
- [Monitor Data Pipeline Health](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipeline_metadata_logs.htm&release=264.0.0&type=5 "Identify pipelines that need attention, investigate failed runs, and determine whether to reprocess or retransform data.")
- [Patterns in Marketing Intelligence (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_patterns.htm&release=264.0.0&type=5 "Make data more structured and easier to analyze by creating naming conventions in fields like campaign names, ad names, and ad group names. By defining these patterns, you can extract key attributes, such as a product type, region, or business unit, from lengthy text strings. Using patterns improves data consistency, reduces errors, saves time, and ensures uniform classification across marketing campaigns.")
- [Set Up the Paid Media Optimization Agent (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_set_up_paid_media_optimization_agent.htm&release=264.0.0&type=5 "Use the Paid Media Optimization Agent to review low-performing ads, see pause recommendations, and pause ads directly from Marketing Intelligence in supported channels. The agent helps you optimize campaigns and manage budgets without switching between reports or dashboards.")