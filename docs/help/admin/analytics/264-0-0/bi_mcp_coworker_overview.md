---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f91d6d7cd49f2c9aed51ad5a4404c96f1a0c7740aaff82cc76e0afe01e7ec05
title: CRM Analytics with Agentforce Coworker (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_mcp_coworker_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf995404c607b7d45315fd9099a6629a26f508d3bc0f010bae21f735be887e06
description: Connect Agentforce Coworker to a dedicated CRM Analytics agent that uses CRM Analytics MCP server so that your users can ask natural-language questions about their analytics data without leaving Coworker.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics with Agentforce Coworker (Beta)

Connect Agentforce Coworker to a dedicated CRM Analytics agent that uses CRM Analytics MCP server so that your users can ask natural-language questions about their analytics data without leaving Coworker.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note CRM Analytics MCP server is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## What Your Users Can Do

After you [set up the connection](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_setup.htm&release=264.0.0&type=5 "Turn on CRM Analytics MCP server, and connect it to Agentforce Coworker through a dedicated agent so that your users can ask CRM Analytics questions."), your users can ask Coworker to:

- Find datasets, dashboards, lenses, and apps.
- Get a summary of what a dashboard, lens, or app contains.
- Review a dataset's fields.
- Run a SAQL query on a dataset and see the results in Coworker.

For example, a user can ask, "Run a SAQL query on the Opportunity dataset to get the total Amount by StageName."

The connection is read-only. Users can look up and query analytics assets, but they can't create, change, delete, run, or schedule them.

## Components of the Connection

The three components in this table work together to get a question from Coworker to your analytics data.

 
| Component | What It Does |
| --- | --- |
| Agentforce Coworker | The AI assistant and enterprise search experience that your users ask questions in. Coworker can hand off a question to another Agentforce agent. |
| `crma_mcp` agent | An Agentforce Employee Agent with a CRM Analytics subagent and default fallback subagents. Its actions call the CRM Analytics MCP server tools. Coworker routes analytics questions to this agent. |
| CRM Analytics MCP server (`crma-beta`) | The Salesforce-hosted MCP server that provides 10 read-only tools to list and get datasets, dashboards, lenses, and apps, get dataset field schemas (XMD), and run SAQL queries. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important All three components are required. Coworker can't reach the tools if the MCP server or its registry entry is inactive, if the agent is only a draft, or if the agent isn't turned on for Coworker's channel.

## How the crma\_mcp Agent Is Structured

The `crma_mcp` agent has an agent router and the subagents in this table.

 
| Component | What It Does |
| --- | --- |
| Agent Router | Classifies the user's intent. Routes data and analytics questions to the CRM Analytics subagent. |
| CRM Analytics | Does read-only CRM Analytics work. Discovers and queries assets by using the 10 `crma-beta` MCP tools. |
| General FAQ | Answers company and product questions from knowledge articles. |
| Off Topic and Ambiguous Question | Politely redirects the user or asks for clarification. |

The CRM Analytics subagent has an action for each `crma-beta` tool. Its instructions set these rules.

- **Discovery first.** The agent lists an asset before it gets or queries the asset, so it doesn't guess dataset, dashboard, lens, or app IDs. To run a SAQL query, the agent calls `list_datasets`, then `get_dataset` or `get_xmd` for the exact field names, and then `execute_query`.
- **Correct SAQL usage.** The agent uses the dataset's current version ID and case-sensitive field names in its queries.
- **Read-only.** The agent refuses requests to create, update, delete, run, or schedule anything.
- **Grounded answers.** The agent bases every answer on data that an action returns.

For the list of tools, see [CRM Analytics MCP Server Tool Reference](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_tools.htm&release=264.0.0&type=5 "Read-only tools that let MCP-compliant AI clients discover apps, inspect schemas, run SAQL queries, and read dashboard and lens metadata.").

## How a Question Gets Answered

Coworker answers a CRM Analytics question in these stages.

- Coworker's Search Agent recognizes that the question is about analytics data and hands it off to the `crma_mcp` agent.
- The agent router in the `crma_mcp` agent routes the question to the CRM Analytics subagent.
- The CRM Analytics subagent calls its actions. Each action targets a `crma-beta` MCP tool, such as `platformMcpTool://analytics/crma-beta/list_datasets`.
- CRM Analytics MCP server runs the tool as the Coworker user and returns the results to the agent.
- The agent composes an answer from the returned data, and Coworker shows it to the user.

## Security and Billing

Queries run as the Coworker user, so CRM Analytics field-level security, row-level security, and sharing all apply. The agent can see only the assets that the user can see. Calls to CRM Analytics MCP server and Coworker interactions use Flex Credits.

Setup takes five steps: turn on the MCP server, register it, create the `crma_mcp` agent, turn on the agent for Coworker, and test it in Coworker. For the steps, see [Set Up Agentforce Coworker to Query CRM Analytics Data (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_setup.htm&release=264.0.0&type=5 "Turn on CRM Analytics MCP server, and connect it to Agentforce Coworker through a dedicated agent so that your users can ask CRM Analytics questions.").