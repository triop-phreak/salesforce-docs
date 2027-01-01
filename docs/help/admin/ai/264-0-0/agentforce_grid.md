---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cfd8382bc78920e694cb9ba4ec3acfdbad328ca490585c7833ae5eae04f84ee
title: Agentforce Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bec4b011205ca0e2842d6ca3416341fdbc854ad28160ee7d29114782c6da4c8f
description: Agentforce Grid is a powerful spreadsheet-like tool for building and testing AI features, such as prompts and agents, quickly within Salesforce. You create AI workflows where each column builds on the last, taking you from raw data to insight to action.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Grid

Agentforce Grid is a powerful spreadsheet-like tool for building and testing AI features, such as prompts and agents, quickly within Salesforce. You create AI workflows where each column builds on the last, taking you from raw data to insight to action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Agentforce Grid is based on a familiar spreadsheet layout—organized into workbooks and worksheets—but reimagined for AI. In this smart workspace, rows represent jobs, while columns function as dynamic, sequential actions. Workflows process from left to right, using data and action columns. Data columns query standard Salesforce objects or Data Cloud data model objects and action columns calculate formulas, update records, and so on. Action columns also include AI columns that can generate LLM content or run agents.

Any column can run conditionally, with run criteria specified in a formula that uses Salesforce Expression Language. The run condition makes sure that resource-heavy AI steps only run on rows that meet specific criteria. Before running these operations, consult the built-in Billing Calculator for a real-time, credits-per-row estimate of your Flex Credit usage. You can proactively gauge the cost impact of your AI, Agent, and Prompt Template columns.