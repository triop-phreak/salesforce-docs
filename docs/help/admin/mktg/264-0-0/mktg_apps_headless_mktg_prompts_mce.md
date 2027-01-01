---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e20422360922b057b74d569ef0c42ac3b81bb6dddb8f082aa38ea93e79d33bc3
title: Use Headless Marketing with Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_prompts_mce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_prompts_mce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c52557856049c4b62e0d3429fbac8a366e99bbde289eea042050dd2228005f1b
description: Use natural-language requests in your AI app to plan, build, run, and measure Marketing Cloud Engagement campaigns.
products:
  - Marketing
release: "264"
---
# Use Headless Marketing with Marketing Cloud Engagement

Use natural-language requests in your AI app to plan, build, run, and measure Marketing Cloud Engagement campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud <strong>Engagement</strong> and <strong>Engagement+</strong> editions.</td></tr></tbody></table>

Describe what you want to do or know, and the agent reads your journeys, data extensions, Content Builder assets, automations, and tracking data through the MCP Server for Marketing Cloud Engagement. The agent answers your questions with data from your account and makes changes only with your approval.

Use these prompts at each phase of the campaign lifecycle, from planning to checking deliverability.

## Scenario

You're an email marketer who manages journeys, automations, and sends in Marketing Cloud Engagement. Before an important send, you want to check your audience data, review your email content, and make sure that your automations are running. After the send, you want to see a quick summary of the results, including deliverability issues. Instead of opening Journey Builder, Automation Studio, Content Builder, and your reports one at a time, you connect an AI agent to the MCP Server for Marketing Cloud Engagement. Then you ask your questions in your own words. The agent reads your account's data, summarizes what it finds, and flags anything that needs your attention.

## Requirements

- An AI agent, such as ChatGPT, connected to the MCP server for Marketing Cloud Engagement. To connect one, see [Connect Your AI App to Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_connect_agents.htm&release=264.0.0&type=5 "Connect your preferred AI interface to your Marketing Cloud account through a Model Context Protocol (MCP) server. An MCP server is a standardized way of connecting an AI agent to a platform such as Salesforce. It translates natural language into commands that run on the connected platform.").
- A Marketing Cloud Engagement installed package with scopes that match the tasks that you want the agent to complete.
- Marketing Cloud Engagement user permissions for the business unit and the tasks that you want to complete.

## Suggested Technology and Experience

Recommended for marketers who are comfortable describing a campaign goal in plain language. These prompts don't require you to have experience writing SQL, AMPscript, or any other type of code.

## Agentic Tips

- Ask the agent to explain what it plans to do before it changes anything.
- Read each proposed change and accept it only if you agree that it's necessary. Read operations don't require approval, but changes such as creating a data extension or publishing a journey do.
- Ask for a count or a preview before the agent builds an audience. Then decide whether to create the data extension or filter.
- Results reflect the business unit that's connected to the MCP server. To work in another business unit, connect to it first.
- Never paste credentials into a prompt. The agent acts as your authenticated user through the connected account.

## Suggested Prompts

Describe the task that you want to complete in your own words, or use these examples as a starting point.

## Planning

- Get an inventory of your journeys and find old drafts to clean up
    
    `List my running, draft, and stopped journeys with their last-modified dates, and flag any that haven't changed in 6 months.`
- Find the data that you can use to build an audience
    
    `Find the data extensions that hold customer or purchase data, and show me their fields and row counts.`
- Size a re-engagement audience before you build it
    
    `How many subscribers were sent an email in the last 30 days but haven't opened it? Show me the count before building anything.`

## Content Management

- Find existing emails to reuse instead of starting from scratch
    
    `Search Content Builder for loyalty emails. For each email, show me its name, subject line, and last modified date.`
- Catch personalization that renders blank for some subscribers
    
    `Review the HTML of my most recent loyalty email and flag AMPscript personalization that lacks a fallback.`

## Channel Configuration

- Check which SMS codes and keywords you can use for a conversation
    
    `Show me my SMS short and long codes and the keywords on each, and tell me which are available for a two-way conversation.`

## Automation

- Find automations that aren't running as expected
    
    `List my automations with their status, last run time, and schedule, and flag any that haven't run recently or have no schedule.`

## Orchestration

- Understand how a journey works before you change or rebuild it
    
    `Review my most recent journey and summarize its entry source, activities, wait times, and exit criteria. Don't make changes.`

## Measurement

- Get a quick read on your latest send without building a report
    
    `Summarize sends, opens, clicks, bounces, and unsubscribes for my most recent email send.`
- Find the email domains that cause the most bounces
    
    `Break down bounces from the last 30 days by email domain, and flag any domain with an unusual bounce rate.`

#### See Also

- [_Salesforce Help_: Get Started with Marketing Cloud Engagement+](https://help.salesforce.com/s/articleView?id=mktg.mke_learning_map.htm&language=en_US)
- [_Salesforce Developers_: MCP Server for Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/mce-mcp/guide/mce-mcp.html)
- [_Salesforce Developers_: MCP Server for Marketing Cloud Engagement: SMS Tools](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-sms.html)
- [_Salesforce Developers_: Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)