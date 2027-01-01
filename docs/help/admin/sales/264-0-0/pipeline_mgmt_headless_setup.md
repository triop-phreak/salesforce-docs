---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f26778b02808e2204db9fa26b963e652ede3288e9d621e00a614b7f9ea8f184
title: Pipeline Management Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_mgmt_headless_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_headless_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 137fe116e23bc7fb1b29c24011c3ca5bbc246e7d1e5f5eae01d0ddb506f8e457
description: Set up Pipeline Management through a guided conversation in an AI tool, such as Claude Code, instead of working through the Setup page. In a headless session, you answer a few questions and the AI tool turns on the feature, configures the Sales agent, and assigns permissions. A few more prompts set up the opportunity fields that get automated updates or suggestions.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Pipeline Management Setup with AI Tools

Set up Pipeline Management through a guided conversation in an AI tool, such as Claude Code, instead of working through the Setup page. In a headless session, you answer a few questions and the AI tool turns on the feature, configures the Sales agent, and assigns permissions. A few more prompts set up the opportunity fields that get automated updates or suggestions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales add-on, or included in Agentforce 1 Sales Edition</td></tr></tbody></table>

## Scenario

A Salesforce admin at your company hears that sales reps spend too much time manually updating opportunity records. They want to set up an agent that keeps fields such as Next Steps and Stage current based on reps' notes. Rather than completing several configuration steps manually, the admin uses the Pipeline Management setup skill in Claude Code. In one guided session, they turn on the feature, select the fields to manage, and decide which fields update automatically and which go to reps as suggestions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- Enterprise, Performance, Unlimited, and Developer editions with the Agentforce for Sales add-on, or Agentforce 1 Sales Edition
- These permissions:
    - View Setup
    - Modify All Data OR Customize Application
    - Manage AI Agents
    - Manage Agentforce Employee Agents OR Customize Application
    - Assign Permission Sets
- These tools:
    - Claude Code connected to the Headless 360 MCP Server (Beta) with access to Sales Cloud setup skills. Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.
    - Salesforce CLI

## Suggested Technology and Experience

Recommended for Salesforce admins who set up Agentforce features for a sales team, and are comfortable navigating Salesforce Setup and running AI coding tools. Use Claude Code running against your connected org through the Salesforce CLI. No prior experience with a specific skill is required.

## Related Documentation

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_parent.htm&type=5&language=en_US)
- [Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection.htm&type=5&language=en_US)
- [Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.call_coaching.htm&type=5&language=en_US)
- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?language=en_US&id=sales.einstein_sales_aac.htm&type=5)

## Agentic Tips

- Have these decisions ready before you start:
    - The opportunity fields that you want to manage
    - Whether you want to update the field automatically or generate suggestions for reps to review
    - Any special instructions for how to write field updates
    - The data sources to use for the field update
- Describe your goal in your own words. For example:
    - "Set up Pipeline Management for this org."
    - "Provide suggestions for updating the Stage field on an opportunity by using information from sales reps' notes."
    - "Set up and activate automatic updates for the Description field. Only update the deal's description based on recent calls with customers."
    - "Set the Target Go-Live Date field based on the go-live date discussed in recent calls."
    - "Tag every product discussed in the Products Discussed multi-select picklist based on the account's conversations."
- Have the agent explain before it acts. The agent describes what each feature does and lists a domain's sub-features. You decide which to include before anything changes.
- Approve each change. The agent pauses for your confirmation before configuring a feature. Read operations require no approval, but setup and configuration do.
- Never paste credentials, passwords, or tokens into a prompt. The coding agent connects to your org through the Salesforce CLI.

## Design Considerations

- The coding agent completes the initial setup of Pipeline Management and configures opportunity field updates. It doesn't set up other supporting features, manage user licenses, or configure Pipeline Management in Slack.
- Field updates depend on recent grounding data. By default, the agent uses recent notes to generate suggestions and updates for opportunity fields.
- To use call recordings or emails as data sources for field updates and suggestions, set up Einstein Conversation Insights, Einstein Activity Capture, or Momentum separately.
- Field updates support text, picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone opportunity fields.
- You can activate up to 15 opportunity fields for updates and suggestions. The agent shows a running count of activated fields, and warns you when you attempt to activate a 16th field after already activating 15 fields.

## Configure Pipeline Management in a Guided Session

Ask your coding agent to set up Pipeline Management and opportunity field updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales add-on, or included in Agentforce 1 Sales Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24403e345">User Permissions Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24403e348">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24403e345 ">To set up Pipeline Management with a coding agent:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d24403e348 ">
                  <p>View Setup </p>
                  <p>AND</p>
                  <p> Modify All Data OR Customize Application </p>
                  <p>AND</p>
                  <p> Manage
                    AI Agents </p>
                  <p>AND</p>
                  <p> Manage Agentforce Employee Agents OR Customize Application
                  </p>
                  <p style="margin-bottom:0;">AND</p>
                  <p style="margin-bottom:0;"> Assign Permission Sets</p>
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

Before you begin:

- [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5&language=en_US) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5&language=en_US) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org. When you register a third-party agent, the app sets up an external client app (ECA) for you. You also get Agentic Security, which helps you identify, scope, and review that agent’s activity. Registration also gives the agent access to Salesforce tools, such as the Salesforce MCP Server and Metadata Grounding MCP, that it needs to work in your org.
- Activate the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- Connect your Salesforce org to Salesforce CLI.
- [Connect your coding agents.](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html) Claude Code is recommended.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

Then, set up Pipeline Management.

1. Ask the coding agent to set up Pipeline Management.
2. Review any steps or prerequisites that the coding agent tells you to complete first. Then, confirm its plan to turn on the feature.
    
    The coding agent checks for the required editions, licenses, and user permissions.
3. After the coding agent turns on the feature, configure your opportunity field updates.
    1. Specify the opportunity fields that you want to manage.
    2. Say whether the agent suggests field updates or applies them automatically.
    3. Say which data sources you want to use as grounding data for field updates.
    4. Provide instructions for how the agent writes each suggestion or update.
    5. For each field you configure, review the prompts. Approve them or ask for changes.
4. After setting up your field updates, tell the coding agent which users you want to be able to use the feature.
5. Review the coding agent's plan to assign the Sales Management User permission set group to those users. Approve it, or ask to make changes.
6. Complete any manual follow-up steps reported in the coding agent's summary.