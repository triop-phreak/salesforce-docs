---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c23ba86070483b9f511760d6521eaaa5d2cbd256762db1216551446d9a1eaba2
title: Account Field Updates Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_mgmt_field_updates_headless_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_mgmt_field_updates_headless_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e66adae5d6edfc41debe79cb430fc15f245e553bac4a98c79f0426b53a4c15f5
description: Set up automated account field updates or field update suggestions through a guided conversation in an AI tool. In a headless session, you answer a few questions, and the AI tool turns on Account Management, configures the Sales agent, and assigns the required permissions. A few more prompts set up the account fields that get automated updates or suggestions.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Account Field Updates Setup with AI Tools

Set up automated account field updates or field update suggestions through a guided conversation in an AI tool. In a headless session, you answer a few questions, and the AI tool turns on Account Management, configures the Sales agent, and assigns the required permissions. A few more prompts set up the account fields that get automated updates or suggestions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales add-on, or included in Agentforce 1 Sales Edition</td></tr></tbody></table>

## Scenario

A Salesforce admin wants to set up automated account field updates so that sales reps can keep important fields up to date without manual data entry. Rather than completing several configuration steps across multiple Setup pages, the admin connects a coding agent to the Headless 360 MCP Server (Beta). The admin then describes the account field to update. The coding agent turns on Account Management, configures permissions and sharing, and sets up the field update as the admin specifies.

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
- [Agentforce Account Management](https://help.salesforce.com/s/articleView?id=sales.account_mgmt_parent.htm&type=5&language=en_US)
- [Account Intelligence View](https://help.salesforce.com/s/articleView?id=sales.account_intelligence_view.htm&type=5&language=en_US)
- [Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.call_coaching.htm&type=5&language=en_US)
- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?language=en_US&id=sales.einstein_sales_aac.htm&type=5)

## Agentic Tips

- Have these decisions ready before you start:
    - The account fields that you want to manage
    - Whether you want to update the field automatically or generate suggestions for reps to review
    - Any special instructions for how to write field updates
    - The data sources to use for the field update (notes, call recordings, emails, or a combination)
- Describe your goal in your own words. For example:
    - "Provide suggestions for updating the Account Sentiment field on an account using information from sales reps' notes."
    - "Select a value for the Health picklist field based on sentiment and signals from recent calls."
    - "Turn on the Budget Confirmed checkbox when a call confirms the account has approved budget."
- Have the agent explain before it acts. The agent describes what each feature does and lists a domain's sub-features. You decide which to include before anything changes.
- Approve each change. The agent pauses for your confirmation before configuring a feature. Read operations require no approval, but setup and configuration do.
- Never paste credentials, passwords, or tokens into a prompt. The coding agent connects to your org through the Salesforce CLI.

## Design Considerations

- The coding agent can turn on Account Management and configure account field updates. It doesn't set up other Account Management capabilities, manage user licenses, or configure Account Management in Slack.
- Field updates depend on recent grounding data. By default, the agent uses recent notes to generate suggestions and updates for account fields.
- To use call recordings or emails as data sources for field updates and suggestions, set up Einstein Conversation Insights, Einstein Activity Capture, or Momentum separately.
- Field updates support text, picklist, multi-select picklist, checkbox, number, percent, email, URL, and phone account fields.
- You can activate up to 15 account fields for updates and suggestions. The agent shows a running count of activated fields, and warns you when you attempt to activate a 16th field after already activating 15 fields.

## Configure Account Field Updates in a Guided Session

Ask your coding agent to turn on Account Management and set up account field updates or suggestions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales add-on, or included in Agentforce 1 Sales Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27280e339">User Permissions Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27280e342">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27280e339 ">To set up account field updates with a coding agent:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d27280e342 ">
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

Then, set up account field updates.

1. Ask the coding agent to set up account field updates.
2. Review any steps or prerequisites that the coding agent tells you to complete first. Then, confirm its plan to turn on Account Management.
    
    The coding agent checks for the required editions, licenses, and user permissions.
3. After the coding agent turns on Account Management, configure your account field updates.
    1. Specify the account fields that you want to manage.
    2. Say whether the agent suggests field updates or applies them automatically.
    3. Say which data sources you want to use as grounding data for field updates.
    4. Provide instructions for how the agent writes each suggestion or update.
    5. For each field you configure, review the prompts. Approve them or ask for changes.
4. After setting up your field updates, tell the coding agent which users you want to be able to use the feature.
5. Review the coding agent's plan to assign the Sales Management User permission set group to those users. Approve it, or ask to make changes.
6. Complete any manual follow-up steps reported in the coding agent's summary.